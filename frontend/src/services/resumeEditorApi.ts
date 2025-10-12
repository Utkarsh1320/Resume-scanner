// API Services for Resume Editor

import axios from 'axios';
import type { ResumeData, MatchingScoreResponse, KeywordAnalysis, FetchResumeResponse } from '@/types/resumeEditorTypes';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL_DEV || 'http://localhost:8000';
const API = `${BACKEND_URL}/resume`;

// Get auth token from localStorage
const getAuthToken = () => {
  return localStorage.getItem('token');
};

// Get user ID from localStorage
const getUserId = () => {
  return localStorage.getItem('userId');
};

// Simulate API delay for fallback/mock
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
  try {
    const token = getAuthToken();
    const userId = getUserId();
    const response = await axios.get(`${API}/${resumeId}`, {
      params: {
        user_id: userId
      },
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    return {
      resume: response.data.resume,
      matchingScore: response.data.matchingScore,
      keywords: response.data.keywords
    };
  } catch (error) {
    console.error('Failed to fetch resume data:', error);
    // Fallback to mock data for development
    await delay(800);
    return {
      resume: { ...mockResumeData, id: resumeId },
      matchingScore: 14,
      keywords: mockKeywords
    };
  }
};

/**
 * Fetch matching score only
 */
export const fetchMatchingScore = async (_resumeId: string): Promise<MatchingScoreResponse> => {
  await delay(500);
  
  return {
    score: 14,
    maxScore: 100
  };
};

/**
 * Fetch keyword analysis only
 */
export const fetchKeywordAnalysis = async (_resumeId: string): Promise<KeywordAnalysis> => {
  await delay(500);
  
  return mockKeywords;
};

/**
 * Update resume data
 */
export const updateResumeData = async (resumeId: string, data: Partial<ResumeData>): Promise<{ success: boolean; message: string }> => {
  try {
    const token = getAuthToken();
    const userId = getUserId();
    const response = await axios.put(`${API}/${resumeId}`, data, {
      params: {
        user_id: userId
      },
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    
    return {
      success: response.data.success,
      message: response.data.message
    };
  } catch (error) {
    console.error('Failed to update resume:', error);
    // Fallback for development
    await delay(1000);
    console.log('Saving resume data (mock):', { resumeId, data });
    return {
      success: true,
      message: 'Resume updated successfully (mock)'
    };
  }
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

