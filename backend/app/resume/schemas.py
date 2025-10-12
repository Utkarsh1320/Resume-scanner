from pydantic import BaseModel, Field
from typing import List, Optional, Dict
from datetime import datetime

# ============= Resume Components =============

class ResumeHeader(BaseModel):
    """Contact information and header details"""
    name: str
    location: str
    phone: str
    email: str
    linkedin: str

class Education(BaseModel):
    """Education entry"""
    id: str
    university: str
    degree: str
    location: str
    graduationDate: str

class WorkExperience(BaseModel):
    """Work experience entry"""
    id: str
    company: str
    jobTitle: str
    location: str
    startDate: str
    endDate: str
    bullets: List[str]

class ProjectExperience(BaseModel):
    """Project experience entry"""
    id: str
    organization: str
    title: str
    location: str
    startDate: str
    endDate: str
    experiences: List[str]

# ============= Structured Resume =============

class StructuredResume(BaseModel):
    """Complete structured resume data"""
    id: str
    header: ResumeHeader
    education: List[Education]
    workExperience: List[WorkExperience]
    projectExperience: List[ProjectExperience]

# ============= API Requests =============

class ResumeUploadRequest(BaseModel):
    """Request for uploading and processing a resume"""
    jobTitle: str = Field(..., description="Target job title")
    company: str = Field(..., description="Target company name")
    jobDescription: str = Field(..., description="Job description text")
    resumeText: Optional[str] = Field(None, description="Resume text content")
    selectedResume: Optional[str] = Field(None, description="Existing resume ID to use")

class ResumeUpdateRequest(BaseModel):
    """Request for updating resume sections"""
    header: Optional[ResumeHeader] = None
    education: Optional[List[Education]] = None
    workExperience: Optional[List[WorkExperience]] = None
    projectExperience: Optional[List[ProjectExperience]] = None

# ============= API Responses =============

class ResumeUploadResponse(BaseModel):
    """Response after uploading and processing resume"""
    success: bool
    message: str
    resumeId: str

class ResumeEditorResponse(BaseModel):
    """Complete response for resume editor"""
    resume: StructuredResume
    matchingScore: int = Field(..., ge=0, le=100, description="Matching score 0-100")
    keywords: Dict[str, int] = Field(..., description="Keyword counts from job description")

class UpdateResponse(BaseModel):
    """Response after updating resume"""
    success: bool
    message: str
    resumeId: str

# ============= Database Models =============

class ResumeInDB(BaseModel):
    """Resume document structure in MongoDB"""
    user_id: str
    filename: Optional[str] = None
    text_content: str
    job_title: str
    company: str
    job_description: str
    structured_data: Dict  # Will contain StructuredResume dict
    matching_score: int
    keywords: Dict[str, int]
    created_at: datetime
    updated_at: datetime

