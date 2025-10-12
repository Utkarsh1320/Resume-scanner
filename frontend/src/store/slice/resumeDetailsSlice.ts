/**
 * Resume Details Redux Slice
 * 
 * This slice manages the state for the ResumeDetailsUploadModal and resume-related operations.
 * It provides centralized state management for:
 * - Modal open/close state
 * - Form data (resume content, job details, file uploads)
 * - Upload progress and status
 * - Error handling
 * - Existing resumes list
 * 
 * Usage:
 * 1. Import the hook: import { useResumeDetails } from '@/hooks/useResumeDetails'
 * 2. Use in components: const { isModalOpen, openModal, formData, uploadResume } = useResumeDetails()
 * 
 * Actions available:
 * - openModal/closeModal: Control modal visibility
 * - updateFormData: Update form fields
 * - uploadResume: Submit resume for processing
 * - fetchExistingResumes: Load user's existing resumes
 * - clearError/clearSuccess: Reset status messages
 */

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from 'axios';
import type { 
  ResumeDetailsState,  
  ResumeUploadResponse, 
  ResumeUploadRequest 
} from '@/types/resumeDetailsTypes';

const BACKENDURL = import.meta.env.VITE_BACKEND_URL_DEV;
const API = `${BACKENDURL}`;

const initialState: ResumeDetailsState = {
  isModalOpen: false,
  isUploading: false,
  formData: {
    resumeText: '',
    jobTitle: '',
    company: '',
    jobDescription: '',
    selectedResume: '',
    resumeFile: null
  },
  error: null,
  success: false,
  uploadedResumeId: null,
  existingResumes: [
    { id: 1, name: "Resume 1" },
    { id: 2, name: "Resume 2" },
    { id: 3, name: "Resume 3" },
    { id: 4, name: "Resume 4" }
  ]
};

// Async thunk for uploading resume
export const uploadResume = createAsyncThunk<
  ResumeUploadResponse,
  ResumeUploadRequest,
  { rejectValue: string }
>(
  'resumeDetails/uploadResume',
  async (uploadData, { rejectWithValue }) => {
    try {
      // Get user_id from localStorage
      const userId = localStorage.getItem('userId');
      if (!userId) {
        return rejectWithValue('User not authenticated');
      }
      
      // Create FormData for file upload
      const formData = new FormData();
      formData.append('user_id', userId);
      formData.append('resumeText', uploadData.resumeText);
      formData.append('jobTitle', uploadData.jobTitle);
      formData.append('company', uploadData.company);
      formData.append('jobDescription', uploadData.jobDescription);
      
      if (uploadData.selectedResume) {
        formData.append('selectedResume', uploadData.selectedResume);
      }
      
      if (uploadData.resumeFile) {
        formData.append('resumeFile', uploadData.resumeFile);
      }

      const response = await axios.post<ResumeUploadResponse>(`${API}/resume/upload`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        return rejectWithValue(error.response?.data?.detail || 'Upload failed');
      }
      return rejectWithValue('Upload failed');
    }
  }
);

// Async thunk for fetching existing resumes
export const fetchExistingResumes = createAsyncThunk<
  Array<{ id: number; name: string }>,
  void,
  { rejectValue: string }
>(
  'resumeDetails/fetchExistingResumes',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get<Array<{ id: number; name: string }>>(`${API}/resume/list`);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        return rejectWithValue(error.response?.data?.detail || 'Failed to fetch resumes');
      }
      return rejectWithValue('Failed to fetch resumes');
    }
  }
);

const resumeDetailsSlice = createSlice({
  name: 'resumeDetails',
  initialState,
  reducers: {
    // Modal control actions
    openModal: (state) => {
      state.isModalOpen = true;
      state.error = null;
      state.success = false;
    },
    closeModal: (state) => {
      state.isModalOpen = false;
      state.error = null;
      state.success = false;
      state.uploadedResumeId = null;
    },
    
    // Form data actions
    updateFormData: (state, action) => {
      state.formData = { ...state.formData, ...action.payload };
    },
    resetFormData: (state) => {
      state.formData = {
        resumeText: '',
        jobTitle: '',
        company: '',
        jobDescription: '',
        selectedResume: '',
        resumeFile: null
      };
    },
    
    // Error and success management
    clearError: (state) => {
      state.error = null;
    },
    clearSuccess: (state) => {
      state.success = false;
    },
    
    // File handling
    setResumeFile: (state, action) => {
      state.formData.resumeFile = action.payload;
    },
    clearResumeFile: (state) => {
      state.formData.resumeFile = null;
    },
    
    // Resume selection
    setSelectedResume: (state, action) => {
      state.formData.selectedResume = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Upload resume
      .addCase(uploadResume.pending, (state) => {
        state.isUploading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(uploadResume.fulfilled, (state, action) => {
        state.isUploading = false;
        state.success = true;
        state.error = null;
        state.uploadedResumeId = action.payload.resumeId || null;
        // Optionally close modal on success
        // state.isModalOpen = false;
      })
      .addCase(uploadResume.rejected, (state, action) => {
        state.isUploading = false;
        state.error = action.payload || 'Upload failed';
        state.success = false;
      })
      
      // Fetch existing resumes
      .addCase(fetchExistingResumes.fulfilled, (state, action) => {
        state.existingResumes = action.payload;
      })
      .addCase(fetchExistingResumes.rejected, (_state, action) => {
        // Keep existing resumes on error, just log the error
        console.error('Failed to fetch resumes:', action.payload);
      });
  }
});

export const {
  openModal,
  closeModal,
  updateFormData,
  resetFormData,
  clearError,
  clearSuccess,
  setResumeFile,
  clearResumeFile,
  setSelectedResume
} = resumeDetailsSlice.actions;

export default resumeDetailsSlice.reducer;
