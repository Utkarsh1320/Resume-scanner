import re
import spacy
from typing import Dict, List, Tuple
from app.resume.schemas import (
    StructuredResume, ResumeHeader, Education, 
    WorkExperience, ProjectExperience
)
from app.resume.utils import (
    extract_email, extract_phone, extract_name, extract_location,
    extract_linkedin, extract_dates, split_into_bullets, clean_text,
    standardize_date, generate_id
)

# Load spaCy model
try:
    nlp = spacy.load("en_core_web_sm")
except OSError:
    print("Downloading spaCy model...")
    import subprocess
    subprocess.run(["python", "-m", "spacy", "download", "en_core_web_sm"])
    nlp = spacy.load("en_core_web_sm")

def split_resume_into_sections(text: str) -> Dict[str, str]:
    """
    Split resume into main sections: header, education, work, projects
    """
    text = text.strip()
    
    # Define section headers to look for
    section_patterns = {
        'education': r'\b(EDUCATION|ACADEMIC|QUALIFICATIONS|DEGREE)\b',
        'work': r'\b(EXPERIENCE|EMPLOYMENT|WORK HISTORY|PROFESSIONAL EXPERIENCE|CAREER)\b',
        'projects': r'\b(PROJECTS?|PORTFOLIO|TECHNICAL PROJECTS?)\b',
    }
    
    sections = {
        'header': '',
        'education': '',
        'work': '',
        'projects': ''
    }
    
    # Find all section positions
    section_positions = []
    for section_name, pattern in section_patterns.items():
        matches = list(re.finditer(pattern, text, re.IGNORECASE | re.MULTILINE))
        for match in matches:
            section_positions.append((match.start(), section_name, match.group()))
    
    # Sort by position
    section_positions.sort()
    
    # Extract header (everything before first section)
    if section_positions:
        sections['header'] = text[:section_positions[0][0]].strip()
    else:
        # No sections found, treat first 500 chars as header
        sections['header'] = text[:500].strip()
        return sections
    
    # Extract each section
    for i, (start_pos, section_name, _) in enumerate(section_positions):
        # Get end position (start of next section or end of text)
        if i + 1 < len(section_positions):
            end_pos = section_positions[i + 1][0]
        else:
            end_pos = len(text)
        
        section_content = text[start_pos:end_pos].strip()
        
        # Map work experience variations to 'work'
        if section_name == 'work':
            sections['work'] += '\n\n' + section_content
        else:
            sections[section_name] += '\n\n' + section_content
    
    return sections

def parse_header(text: str) -> ResumeHeader:
    """Parse resume header to extract contact information"""
    return ResumeHeader(
        name=extract_name(text),
        location=extract_location(text),
        phone=extract_phone(text),
        email=extract_email(text),
        linkedin=extract_linkedin(text)
    )

def parse_education_section(text: str) -> List[Education]:
    """Parse education section into structured data"""
    if not text or len(text) < 10:
        # Return default education entry
        return [Education(
            id=generate_id("edu", 0),
            university="University",
            degree="Degree",
            location="City, State",
            graduationDate="Graduation Date: Date"
        )]
    
    # Split into individual education entries (by blank lines or degree keywords)
    entries = re.split(r'\n\s*\n|\n(?=(?:Bachelor|Master|PhD|B\.S\.|M\.S\.|Ph\.D\.))', text)
    
    education_list = []
    
    for idx, entry in enumerate(entries):
        if not entry.strip() or len(entry.strip()) < 20:
            continue
        
        lines = [line.strip() for line in entry.strip().split('\n') if line.strip()]
        
        # Extract university (usually first significant line)
        university = lines[0] if lines else "University"
        
        # Extract degree (look for degree keywords)
        degree = "Degree"
        for line in lines:
            if any(kw in line for kw in ['Bachelor', 'Master', 'PhD', 'B.S.', 'M.S.', 'Degree']):
                degree = line
                break
        
        # Extract dates
        dates = extract_dates(entry)
        grad_date = dates[-1] if dates else "Graduation Date"
        grad_date = standardize_date(grad_date)
        
        # Extract location
        location = extract_location(entry) or "City, State"
        
        education_list.append(Education(
            id=generate_id("edu", idx),
            university=clean_text(university),
            degree=clean_text(degree),
            location=location,
            graduationDate=f"Graduation Date: {grad_date}" if "Graduation" not in grad_date else grad_date
        ))
    
    # Ensure at least one education entry
    if not education_list:
        education_list.append(Education(
            id=generate_id("edu", 0),
            university="University",
            degree="Degree",
            location="City, State",
            graduationDate="Graduation Date: Date"
        ))
    
    return education_list

def parse_work_section(text: str) -> List[WorkExperience]:
    """Parse work experience section into structured data"""
    if not text or len(text) < 10:
        # Return default work entry
        return [WorkExperience(
            id=generate_id("work", 0),
            company="Company",
            jobTitle="Job title",
            location="City, State",
            startDate="Start Date",
            endDate="Finish Date",
            bullets=["Bullet point 1", "Bullet point 2", "Bullet point 3"]
        )]
    
    # Split into individual work entries
    # Look for company/position patterns or double line breaks
    entries = re.split(r'\n\s*\n+', text)
    
    work_list = []
    
    for idx, entry in enumerate(entries):
        if not entry.strip() or len(entry.strip()) < 30:
            continue
        
        lines = [line.strip() for line in entry.strip().split('\n') if line.strip()]
        
        # First line usually has company or job title
        company = lines[0] if lines else "Company"
        job_title = lines[1] if len(lines) > 1 else "Job title"
        
        # Sometimes they're swapped, try to detect
        if any(kw in lines[0].lower() for kw in ['engineer', 'developer', 'manager', 'analyst', 'designer']):
            job_title, company = company, job_title
        
        # Extract dates
        dates = extract_dates(entry)
        start_date = standardize_date(dates[0]) if dates else "Start Date"
        end_date = standardize_date(dates[-1]) if len(dates) > 1 else "Finish Date"
        
        # Extract location
        location = extract_location(entry) or "City, State"
        
        # Extract bullet points (everything after first 2-3 lines)
        bullet_text = '\n'.join(lines[3:]) if len(lines) > 3 else entry
        bullets = split_into_bullets(bullet_text)
        
        # Ensure at least 3 bullets
        while len(bullets) < 3:
            bullets.append(f"Bullet point {len(bullets) + 1}")
        
        work_list.append(WorkExperience(
            id=generate_id("work", idx),
            company=clean_text(company),
            jobTitle=clean_text(job_title),
            location=location,
            startDate=start_date,
            endDate=end_date,
            bullets=bullets[:10]  # Limit to 10 bullets
        ))
    
    # Ensure at least one work entry
    if not work_list:
        work_list.append(WorkExperience(
            id=generate_id("work", 0),
            company="Company",
            jobTitle="Job title",
            location="City, State",
            startDate="Start Date",
            endDate="Finish Date",
            bullets=["Bullet point 1", "Bullet point 2", "Bullet point 3"]
        ))
    
    return work_list

def parse_projects_section(text: str) -> List[ProjectExperience]:
    """Parse projects section into structured data"""
    if not text or len(text) < 10:
        # Return default project entry
        return [ProjectExperience(
            id=generate_id("proj", 0),
            organization="Organization",
            title="Title",
            location="City, State",
            startDate="Start Date",
            endDate="Finish Date",
            experiences=["Experience 1", "Experience 2", "Experience 3"]
        )]
    
    # Split into individual project entries
    entries = re.split(r'\n\s*\n+', text)
    
    project_list = []
    
    for idx, entry in enumerate(entries):
        if not entry.strip() or len(entry.strip()) < 30:
            continue
        
        lines = [line.strip() for line in entry.strip().split('\n') if line.strip()]
        
        # First line usually has project title
        title = lines[0] if lines else "Title"
        organization = lines[1] if len(lines) > 1 else "Organization"
        
        # Extract dates
        dates = extract_dates(entry)
        start_date = standardize_date(dates[0]) if dates else "Start Date"
        end_date = standardize_date(dates[-1]) if len(dates) > 1 else "Finish Date"
        
        # Extract location
        location = extract_location(entry) or "City, State"
        
        # Extract experience lines
        exp_text = '\n'.join(lines[2:]) if len(lines) > 2 else entry
        experiences = split_into_bullets(exp_text)
        
        # Ensure at least 3 experiences
        while len(experiences) < 3:
            experiences.append(f"Experience {len(experiences) + 1}")
        
        project_list.append(ProjectExperience(
            id=generate_id("proj", idx),
            organization=clean_text(organization),
            title=clean_text(title),
            location=location,
            startDate=start_date,
            endDate=end_date,
            experiences=experiences[:10]  # Limit to 10
        ))
    
    # Ensure at least one project entry
    if not project_list:
        project_list.append(ProjectExperience(
            id=generate_id("proj", 0),
            organization="Organization",
            title="Title",
            location="City, State",
            startDate="Start Date",
            endDate="Finish Date",
            experiences=["Experience 1", "Experience 2", "Experience 3"]
        ))
    
    return project_list

def parse_resume_sections(text: str, resume_id: str) -> StructuredResume:
    """
    Main function to parse resume text into structured sections
    """
    # Split into sections
    sections = split_resume_into_sections(text)
    
    # Parse each section
    header = parse_header(sections['header'])
    education = parse_education_section(sections['education'])
    work_experience = parse_work_section(sections['work'])
    project_experience = parse_projects_section(sections['projects'])
    
    return StructuredResume(
        id=resume_id,
        header=header,
        education=education,
        workExperience=work_experience,
        projectExperience=project_experience
    )

def clean_resume_data(structured_data: Dict) -> Dict:
    """Clean and standardize the structured resume data"""
    # This function can be extended to do additional cleaning
    # For now, the parsing functions already do basic cleaning
    return structured_data

