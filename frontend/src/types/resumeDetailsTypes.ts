export interface ResumeFormData {
  resumeText: string;
  jobTitle: string;
  company: string;
  jobDescription: string;
  selectedResume: string;
  resumeFile: File | null;
}

export interface ResumeDetailsState {
  isModalOpen: boolean;
  isUploading: boolean;
  formData: ResumeFormData;
  error: string | null;
  success: boolean;
  uploadedResumeId: string | null;
  existingResumes: Array<{ id: number; name: string }>;
}

export interface ResumeUploadResponse {
  success: boolean;
  message: string;
  resumeId?: string;
}

export interface ResumeUploadRequest {
  resumeText: string;
  jobTitle: string;
  company: string;
  jobDescription: string;
  selectedResume?: string;
  resumeFile?: File;
}
