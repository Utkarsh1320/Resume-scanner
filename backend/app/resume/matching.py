import yake
import re
from typing import Dict, List, Tuple
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import numpy as np

# Initialize YAKE keyword extractor
kw_extractor = yake.KeywordExtractor(
    lan="en",           # Language
    n=2,                # Max n-gram size (1 or 2 words)
    dedupLim=0.9,       # Deduplication threshold
    top=30,             # Number of keywords to extract
    features=None
)

def extract_keywords_from_job_description(job_description: str, top_n: int = 20) -> List[str]:
    """
    Extract important keywords from job description using YAKE
    
    Returns: List of keywords sorted by importance
    """
    if not job_description or len(job_description) < 10:
        return []
    
    # Clean the text
    cleaned_text = clean_text_for_analysis(job_description)
    
    # Extract keywords using YAKE
    keywords_with_scores = kw_extractor.extract_keywords(cleaned_text)
    
    # YAKE returns (keyword, score) where lower score = more important
    # Sort by score and return top N keywords
    keywords_with_scores.sort(key=lambda x: x[1])
    keywords = [kw.lower() for kw, score in keywords_with_scores[:top_n]]
    
    # Filter out very short keywords (less than 3 characters)
    keywords = [kw for kw in keywords if len(kw) >= 3]
    
    return keywords[:top_n]

def analyze_keywords(resume_text: str, job_description: str) -> Dict[str, int]:
    """
    Extract keywords from job description and count their occurrences in resume
    
    Returns: Dictionary of {keyword: count}
    """
    # Extract keywords from job description
    keywords = extract_keywords_from_job_description(job_description, top_n=20)
    
    if not keywords:
        # Fallback: extract common technical terms from job description
        keywords = extract_fallback_keywords(job_description)
    
    # Count each keyword in resume (case-insensitive)
    resume_lower = resume_text.lower()
    keyword_counts = {}
    
    for keyword in keywords:
        # Count whole word occurrences
        pattern = r'\b' + re.escape(keyword.lower()) + r'\b'
        count = len(re.findall(pattern, resume_lower))
        keyword_counts[keyword] = count
    
    return keyword_counts

def extract_fallback_keywords(text: str) -> List[str]:
    """
    Fallback keyword extraction using simple frequency analysis
    """
    # Common technical and skill keywords
    common_skills = [
        'python', 'java', 'javascript', 'react', 'angular', 'vue',
        'node', 'docker', 'kubernetes', 'aws', 'azure', 'gcp',
        'sql', 'mongodb', 'postgresql', 'redis', 'git',
        'agile', 'scrum', 'ci/cd', 'devops', 'machine learning',
        'data science', 'api', 'rest', 'graphql', 'microservices'
    ]
    
    text_lower = text.lower()
    found_keywords = []
    
    for skill in common_skills:
        if skill in text_lower:
            found_keywords.append(skill)
    
    return found_keywords[:20]

def calculate_matching_score(resume_text: str, job_description: str) -> int:
    """
    Calculate matching score between resume and job description (0-100)
    
    Uses a combination of:
    1. Keyword matching
    2. TF-IDF cosine similarity
    """
    if not resume_text or not job_description:
        return 0
    
    # Clean texts
    resume_clean = clean_text_for_analysis(resume_text)
    job_clean = clean_text_for_analysis(job_description)
    
    # Method 1: Keyword matching score (50% weight)
    keyword_score = calculate_keyword_match_score(resume_clean, job_clean)
    
    # Method 2: TF-IDF cosine similarity (50% weight)
    tfidf_score = calculate_tfidf_similarity(resume_clean, job_clean)
    
    # Combine scores (weighted average)
    final_score = int((keyword_score * 0.5 + tfidf_score * 0.5))
    
    # Ensure score is between 0 and 100
    return max(0, min(100, final_score))

def calculate_keyword_match_score(resume_text: str, job_description: str) -> int:
    """
    Calculate score based on keyword matching
    """
    # Extract keywords from job description
    job_keywords = extract_keywords_from_job_description(job_description, top_n=30)
    
    if not job_keywords:
        return 0
    
    resume_lower = resume_text.lower()
    
    # Count how many job keywords appear in resume
    matched_keywords = 0
    total_occurrences = 0
    
    for keyword in job_keywords:
        pattern = r'\b' + re.escape(keyword.lower()) + r'\b'
        count = len(re.findall(pattern, resume_lower))
        if count > 0:
            matched_keywords += 1
            total_occurrences += count
    
    # Calculate score
    # Base score: percentage of keywords found
    base_score = (matched_keywords / len(job_keywords)) * 100
    
    # Bonus for multiple occurrences (up to 20 points)
    occurrence_bonus = min(20, (total_occurrences / len(job_keywords)) * 10)
    
    return int(base_score + occurrence_bonus)

def calculate_tfidf_similarity(resume_text: str, job_description: str) -> int:
    """
    Calculate TF-IDF cosine similarity between resume and job description
    """
    try:
        # Create TF-IDF vectorizer
        vectorizer = TfidfVectorizer(
            max_features=100,
            stop_words='english',
            ngram_range=(1, 2)
        )
        
        # Fit and transform both texts
        tfidf_matrix = vectorizer.fit_transform([resume_text, job_description])
        
        # Calculate cosine similarity
        similarity = cosine_similarity(tfidf_matrix[0:1], tfidf_matrix[1:2])[0][0]
        
        # Convert to 0-100 scale
        return int(similarity * 100)
    
    except Exception as e:
        print(f"TF-IDF calculation error: {e}")
        return 0

def clean_text_for_analysis(text: str) -> str:
    """
    Clean text for keyword extraction and analysis
    """
    # Remove extra whitespace
    text = re.sub(r'\s+', ' ', text)
    
    # Remove special characters but keep alphanumeric and basic punctuation
    text = re.sub(r'[^\w\s\-\+\#]', ' ', text)
    
    # Remove URLs
    text = re.sub(r'http\S+|www\S+', '', text)
    
    # Remove email addresses
    text = re.sub(r'\S+@\S+', '', text)
    
    return text.strip()

def get_keyword_statistics(keywords_dict: Dict[str, int]) -> Dict[str, any]:
    """
    Get statistics about the keywords
    """
    total_keywords = len(keywords_dict)
    present_keywords = sum(1 for count in keywords_dict.values() if count > 0)
    missing_keywords = total_keywords - present_keywords
    total_occurrences = sum(keywords_dict.values())
    
    return {
        'total_keywords': total_keywords,
        'present_keywords': present_keywords,
        'missing_keywords': missing_keywords,
        'total_occurrences': total_occurrences,
        'presence_rate': (present_keywords / total_keywords * 100) if total_keywords > 0 else 0
    }

