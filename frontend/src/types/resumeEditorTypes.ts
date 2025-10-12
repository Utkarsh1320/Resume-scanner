// Resume Editor Type Definitions

export interface ResumeHeader {
  name: string;
  location: string;
  phone: string;
  email: string;
  linkedin: string;
}

export interface Education {
  id: string;
  university: string;
  degree: string;
  location: string;
  graduationDate: string;
}

export interface WorkExperience {
  id: string;
  company: string;
  jobTitle: string;
  location: string;
  startDate: string;
  endDate: string;
  bullets: string[];
}

export interface ProjectExperience {
  id: string;
  organization: string;
  title: string;
  location: string;
  startDate: string;
  endDate: string;
  experiences: string[];
}

export interface ResumeData {
  id: string;
  header: ResumeHeader;
  education: Education[];
  workExperience: WorkExperience[];
  projectExperience: ProjectExperience[];
}

export interface MatchingScoreResponse {
  score: number;
  maxScore: number;
}

export interface KeywordAnalysis {
  [keyword: string]: number;
}

export interface ResumeEditorState {
  resumeData: ResumeData | null;
  matchingScore: number;
  keywords: KeywordAnalysis;
  isLoading: boolean;
  isSaving: boolean;
  error: string | null;
  selectedResumeId: string | null;
}

export interface FetchResumeResponse {
  resume: ResumeData;
  matchingScore: number;
  keywords: KeywordAnalysis;
}

