from fastapi import APIRouter, UploadFile, Form, HTTPException, File
from typing import Optional
from app.resume.service import (
    process_resume_upload,
    get_structured_resume,
    update_resume,
    get_user_resumes
)
from app.resume.schemas import (
    ResumeUploadResponse,
    ResumeEditorResponse,
    ResumeUpdateRequest,
    UpdateResponse
)

router = APIRouter()

@router.post("/upload", response_model=ResumeUploadResponse, summary="Upload and process resume with job details")
async def upload_and_process_resume(
    user_id: str = Form(..., description="User ID"),
    jobTitle: str = Form(..., description="Target job title"),
    company: str = Form(..., description="Target company name"),
    jobDescription: str = Form(..., description="Job description text"),
    resumeText: Optional[str] = Form(None, description="Resume text content"),
    resumeFile: Optional[UploadFile] = File(None, description="Resume file (PDF, DOCX, TXT)"),
    selectedResume: Optional[str] = Form(None, description="Existing resume ID to use")
):
    """
    Upload and process a resume:
    1. Accept resume (text, file, or existing)
    2. Accept job details (title, company, description)
    3. Parse resume into structured sections
    4. Calculate matching score
    5. Analyze keywords
    6. Save to database
    7. Return resume ID for frontend navigation
    """
    try:
        # Process the resume
        resume_id = await process_resume_upload(
            user_id=user_id,
            job_title=jobTitle,
            company=company,
            job_description=jobDescription,
            resume_text=resumeText,
            resume_file=resumeFile,
            selected_resume_id=selectedResume,
            filename=resumeFile.filename if resumeFile else "resume.txt"
        )
        
        return ResumeUploadResponse(
            success=True,
            message="Resume processed successfully",
            resumeId=resume_id
        )
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to process resume: {str(e)}")

@router.get("/{resume_id}", response_model=ResumeEditorResponse, summary="Get structured resume for editor")
async def get_resume_for_editor(
    resume_id: str,
    user_id: str
):
    """
    Fetch complete structured resume data for the editor:
    - Header (name, contact info)
    - Education sections
    - Work experience sections
    - Project experience sections
    - Matching score
    - Keyword analysis
    """
    try:
        # Get structured resume
        resume_response = await get_structured_resume(resume_id, user_id)
        
        return resume_response
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to fetch resume: {str(e)}")

@router.put("/{resume_id}", response_model=UpdateResponse, summary="Update resume sections")
async def update_resume_sections(
    resume_id: str,
    user_id: str,
    updates: ResumeUpdateRequest
):
    """
    Update resume sections:
    - Header information
    - Education entries
    - Work experience entries
    - Project experience entries
    """
    try:
        # Update resume
        success = await update_resume(resume_id, user_id, updates)
        
        if success:
            return UpdateResponse(
                success=True,
                message="Resume updated successfully",
                resumeId=resume_id
            )
        else:
            raise HTTPException(status_code=500, detail="Failed to update resume")
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to update resume: {str(e)}")

@router.get("/user/list", summary="Get all resumes for current user")
async def list_user_resumes(
    user_id: str
):
    """
    Get list of all resumes for the current user
    Used for "My Resumes" page
    """
    try:
        resumes = await get_user_resumes(user_id)
        
        return {
            "success": True,
            "resumes": resumes,
            "count": len(resumes)
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to fetch resumes: {str(e)}")

