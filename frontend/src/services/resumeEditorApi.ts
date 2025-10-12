// Mock API Services for Resume Editor

import type { ResumeData, MatchingScoreResponse, KeywordAnalysis, FetchResumeResponse } from '@/types/resumeEditorTypes';

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock resume data
const mockResumeData: ResumeData = {
  id: '1',
  header: {
    name: 'utkarsh more',
    location: 'Kitchener, Canada',
    phone: 'Phone #',
    email: 'moreutkarsh1@gmail.com',
    linkedin: 'LinkedIn Link'
  },
  education: [
    {
      id: 'edu-1',
      university: 'University',
      degree: 'Degree',
      location: 'City, State',
      graduationDate: 'Graduation Date: Date'
    }
  ],
  workExperience: [
    {
      id: 'work-1',
      company: 'Company',
      jobTitle: 'Job title',
      location: 'City, State',
      startDate: 'Start Date',
      endDate: 'Finish Date',
      bullets: [
        'Bullet point 1',
        'Bullet point 2',
        'Bullet point 3'
      ]
    },
    {
      id: 'work-2',
      company: 'Company',
      jobTitle: 'Job title',
      location: 'City, State',
      startDate: 'Start Date',
      endDate: 'Finish Date',
      bullets: [
        'Bullet point 1',
        'Bullet point 2',
        'Bullet point 3'
      ]
    },
    {
      id: 'work-3',
      company: 'Company',
      jobTitle: 'Job title',
      location: 'City, State',
      startDate: 'Start Date',
      endDate: 'Finish Date',
      bullets: [
        'Bullet point 1',
        'Bullet point 2',
        'Bullet point 3'
      ]
    }
  ],
  projectExperience: [
    {
      id: 'proj-1',
      organization: 'Organization',
      title: 'Title',
      location: 'City, State',
      startDate: 'Start Date',
      endDate: 'Finish Date',
      experiences: [
        'Experience 1',
        'Experience 2',
        'Experience 3'
      ]
    },
    {
      id: 'proj-2',
      organization: 'Organization',
      title: 'Title',
      location: 'City, State',
      startDate: 'Start Date',
      endDate: 'Finish Date',
      experiences: [
        'Experience 1',
        'Experience 2',
        'Experience 3'
      ]
    }
  ]
};

const mockKeywords: KeywordAnalysis = {
  'java': 0,
  'python': 3,
  'react': 5,
  'aws': 0,
  'typescript': 2,
  'docker': 0,
  'kubernetes': 1
};

/**
 * Fetch complete resume data including score and keywords
 */
export const fetchResumeData = async (resumeId: string): Promise<FetchResumeResponse> => {
  await delay(800); // Simulate network delay
  
  return {
    resume: { ...mockResumeData, id: resumeId },
    matchingScore: 14,
    keywords: mockKeywords
  };
};

/**
 * Fetch matching score only
 */
export const fetchMatchingScore = async (resumeId: string): Promise<MatchingScoreResponse> => {
  await delay(500);
  
  return {
    score: 14,
    maxScore: 100
  };
};

/**
 * Fetch keyword analysis only
 */
export const fetchKeywordAnalysis = async (resumeId: string): Promise<KeywordAnalysis> => {
  await delay(500);
  
  return mockKeywords;
};

/**
 * Update resume data (mock save)
 */
export const updateResumeData = async (resumeId: string, data: Partial<ResumeData>): Promise<{ success: boolean; message: string }> => {
  await delay(1000);
  
  console.log('Saving resume data:', { resumeId, data });
  
  return {
    success: true,
    message: 'Resume updated successfully'
  };
};

/**
 * Export resume as PDF (mock)
 */
export const exportResumePDF = async (resumeId: string): Promise<{ success: boolean; url: string }> => {
  await delay(1500);
  
  return {
    success: true,
    url: `https://example.com/resumes/${resumeId}.pdf`
  };
};

