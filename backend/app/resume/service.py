from typing import Optional
from datetime import datetime
from bson import ObjectId
from fastapi import HTTPException

from app.database import resumes_collection
from app.upload.utlis import extract_text_from_file
from app.resume.parser import parse_resume_sections
from app.resume.matching import calculate_matching_score, analyze_keywords
from app.resume.schemas import (
    StructuredResume, ResumeEditorResponse,
    ResumeUpdateRequest
)

async def process_resume_upload(
    user_id: str,
    job_title: str,
    company: str,
    job_description: str,
    resume_text: Optional[str] = None,
    resume_file: Optional[any] = None,
    selected_resume_id: Optional[str] = None,
    filename: str = "resume.txt"
) -> str:
    """
    Process resume upload: extract text, parse, calculate score, analyze keywords, save to DB
    
    Returns: resume_id
    """
    
    # Step 1: Get resume text
    if resume_file:
        # Extract text from uploaded file
        file_content = await resume_file.read()
        text_content = await extract_text_from_file(file_content, resume_file.filename)
        filename = resume_file.filename
    elif resume_text:
        # Use provided text
        text_content = resume_text
    elif selected_resume_id:
        # Load existing resume
        if not ObjectId.is_valid(selected_resume_id):
            raise HTTPException(status_code=400, detail="Invalid resume ID")
        
        existing_resume = await resumes_collection.find_one({"_id": ObjectId(selected_resume_id)})
        if not existing_resume:
            raise HTTPException(status_code=404, detail="Resume not found")
        
        text_content = existing_resume.get("text_content", "")
        filename = existing_resume.get("filename", "resume.txt")
    else:
        raise HTTPException(status_code=400, detail="Must provide resume_text, resume_file, or selected_resume")
    
    if not text_content or len(text_content) < 50:
        raise HTTPException(status_code=400, detail="Resume content is too short or empty")
    
    # Step 2: Parse resume into structured format
    # Generate temporary ID for parsing
    temp_id = str(ObjectId())
    structured_resume = parse_resume_sections(text_content, temp_id)
    
    # Step 3: Calculate matching score
    matching_score = calculate_matching_score(text_content, job_description)
    
    # Step 4: Analyze keywords
    keywords = analyze_keywords(text_content, job_description)
    
    # Step 5: Prepare document for database
    resume_doc = {
        "user_id": user_id,
        "filename": filename,
        "text_content": text_content,
        "job_title": job_title,
        "company": company,
        "job_description": job_description,
        "structured_data": structured_resume.model_dump(),
        "matching_score": matching_score,
        "keywords": keywords,
        "status": "applied",  # Default status for new resumes
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    }
    
    # Step 6: Insert into MongoDB
    result = await resumes_collection.insert_one(resume_doc)
    resume_id = str(result.inserted_id)
    
    # Update the structured_data with the actual resume_id
    structured_resume.id = resume_id
    await resumes_collection.update_one(
        {"_id": result.inserted_id},
        {"$set": {"structured_data.id": resume_id}}
    )
    
    return resume_id

async def get_structured_resume(resume_id: str, user_id: str) -> ResumeEditorResponse:
    """
    Fetch structured resume data for the editor
    
    Returns: Complete resume with score and keywords
    """
    # Validate resume_id
    if not ObjectId.is_valid(resume_id):
        raise HTTPException(status_code=400, detail="Invalid resume ID")
    
    # Fetch resume from database
    resume_doc = await resumes_collection.find_one({"_id": ObjectId(resume_id)})
    
    if not resume_doc:
        raise HTTPException(status_code=404, detail="Resume not found")
    
    # Security check: ensure user owns this resume
    if resume_doc.get("user_id") != user_id:
        raise HTTPException(status_code=403, detail="Unauthorized access to resume")
    
    # Extract structured data
    structured_data = resume_doc.get("structured_data", {})
    matching_score = resume_doc.get("matching_score", 0)
    keywords = resume_doc.get("keywords", {})
    
    # Create StructuredResume object
    structured_resume = StructuredResume(**structured_data)
    
    # Return response
    return ResumeEditorResponse(
        resume=structured_resume,
        matchingScore=matching_score,
        keywords=keywords
    )

async def update_resume(
    resume_id: str,
    user_id: str,
    updates: ResumeUpdateRequest
) -> bool:
    """
    Update resume sections in the database
    
    Returns: Success boolean
    """
    # Validate resume_id
    if not ObjectId.is_valid(resume_id):
        raise HTTPException(status_code=400, detail="Invalid resume ID")
    
    # Fetch resume to verify ownership
    resume_doc = await resumes_collection.find_one({"_id": ObjectId(resume_id)})
    
    if not resume_doc:
        raise HTTPException(status_code=404, detail="Resume not found")
    
    if resume_doc.get("user_id") != user_id:
        raise HTTPException(status_code=403, detail="Unauthorized access to resume")
    
    # Prepare update document
    update_doc = {
        "updated_at": datetime.utcnow()
    }
    
    # Update structured_data sections
    if updates.header:
        update_doc["structured_data.header"] = updates.header.model_dump()
    
    if updates.education is not None:
        update_doc["structured_data.education"] = [edu.model_dump() for edu in updates.education]
    
    if updates.workExperience is not None:
        update_doc["structured_data.workExperience"] = [work.model_dump() for work in updates.workExperience]
    
    if updates.projectExperience is not None:
        update_doc["structured_data.projectExperience"] = [proj.model_dump() for proj in updates.projectExperience]
    
    # Perform update
    result = await resumes_collection.update_one(
        {"_id": ObjectId(resume_id)},
        {"$set": update_doc}
    )
    
    return result.modified_count > 0

async def get_user_resumes(user_id: str, limit: int = 50):
    """
    Get all resumes for a user (for listing in My Resumes page)
    """
    cursor = resumes_collection.find({"user_id": user_id}).sort("created_at", -1).limit(limit)
    resumes = await cursor.to_list(length=limit)
    
    # Format for frontend
    formatted_resumes = []
    for resume in resumes:
        formatted_resumes.append({
            "id": str(resume["_id"]),
            "companyName": resume.get("company", "Unknown"),
            "jobTitle": resume.get("job_title", "Unknown Position"),
            "status": resume.get("status", "applied"),  # Default to in-progress if not set
            "createdAt": resume.get("created_at", datetime.utcnow()).isoformat(),
            "updatedAt": resume.get("updated_at", datetime.utcnow()).isoformat(),
            "matchingScore": resume.get("matching_score", 0)
        })
    
    return formatted_resumes

