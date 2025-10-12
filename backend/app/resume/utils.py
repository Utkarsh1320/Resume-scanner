import re
from typing import List, Optional
from dateutil import parser as date_parser

def extract_email(text: str) -> str:
    """Extract email address from text"""
    email_pattern = r'\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b'
    match = re.search(email_pattern, text)
    return match.group(0) if match else "email@example.com"

def extract_phone(text: str) -> str:
    """Extract phone number from text"""
    # Multiple phone formats
    phone_patterns = [
        r'\+?1?\s*\(?(\d{3})\)?[\s.-]?(\d{3})[\s.-]?(\d{4})',  # US format
        r'\(\d{3}\)\s*\d{3}-\d{4}',  # (123) 456-7890
        r'\d{3}[-.\s]?\d{3}[-.\s]?\d{4}',  # 123-456-7890
        r'\+\d{1,3}\s?\d{1,14}',  # International format
    ]
    
    for pattern in phone_patterns:
        match = re.search(pattern, text)
        if match:
            return match.group(0)
    
    return "Phone #"

def extract_name(text: str) -> str:
    """
    Extract name from resume text (usually first line)
    """
    lines = text.strip().split('\n')
    if lines:
        first_line = lines[0].strip()
        # Remove common prefixes
        first_line = re.sub(r'^(resume|cv|curriculum vitae)\s*', '', first_line, flags=re.IGNORECASE)
        # Name is usually 2-4 words at the start
        words = first_line.split()
        if 2 <= len(words) <= 4 and all(word.istitle() or word.isupper() for word in words[:2]):
            return ' '.join(words[:min(len(words), 3)])
    
    return "Your Name"

def extract_location(text: str) -> str:
    """Extract location (City, State or City, Country)"""
    # Pattern: City, State/Country (e.g., "San Francisco, CA" or "New York, NY")
    location_pattern = r'([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*),\s*([A-Z]{2}|[A-Z][a-z]+)'
    match = re.search(location_pattern, text[:500])  # Search in first 500 chars
    
    if match:
        return match.group(0)
    
    return "City, State"

def extract_linkedin(text: str) -> str:
    """Extract LinkedIn URL from text"""
    linkedin_pattern = r'(?:https?://)?(?:www\.)?linkedin\.com/in/[A-Za-z0-9_-]+'
    match = re.search(linkedin_pattern, text, re.IGNORECASE)
    return match.group(0) if match else "LinkedIn Link"

def extract_dates(text: str) -> List[str]:
    """Extract dates from text"""
    # Common date patterns
    date_patterns = [
        r'\b(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s+\d{4}\b',  # Jan 2020
        r'\b\d{1,2}/\d{1,2}/\d{2,4}\b',  # 01/15/2020
        r'\b\d{4}\b',  # 2020
        r'\bPresent\b',
        r'\bCurrent\b',
    ]
    
    dates = []
    for pattern in date_patterns:
        matches = re.findall(pattern, text, re.IGNORECASE)
        dates.extend(matches)
    
    return dates[:2] if dates else ["Start Date", "End Date"]

def split_into_bullets(text: str) -> List[str]:
    """Split text into bullet points"""
    # Split by bullet point markers
    bullets = re.split(r'[\n•\-\*]\s*', text)
    
    # Clean and filter
    bullets = [b.strip() for b in bullets if b.strip() and len(b.strip()) > 10]
    
    # If no bullets found, return the text as single bullet
    if not bullets:
        return [text.strip()] if text.strip() else ["Bullet point"]
    
    return bullets[:10]  # Limit to 10 bullets

def clean_text(text: str) -> str:
    """Clean and normalize text"""
    # Remove extra whitespace
    text = re.sub(r'\s+', ' ', text)
    # Remove special characters but keep basic punctuation
    text = re.sub(r'[^\w\s.,;:()\-]', '', text)
    return text.strip()

def standardize_date(date_str: str) -> str:
    """Standardize date format"""
    date_str = date_str.strip()
    
    # If already in nice format, keep it
    if date_str.lower() in ['present', 'current']:
        return "Present"
    
    try:
        # Try to parse the date
        parsed_date = date_parser.parse(date_str, fuzzy=True)
        return parsed_date.strftime("%B %Y")  # "January 2020"
    except:
        return date_str

def generate_id(prefix: str, index: int) -> str:
    """Generate unique ID for resume sections"""
    import time
    timestamp = int(time.time() * 1000)  # Milliseconds
    return f"{prefix}-{timestamp}-{index}"

