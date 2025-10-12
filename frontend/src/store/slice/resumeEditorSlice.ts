/**
 * Resume Editor Redux Slice
 * 
 * This slice manages the state for the Resume Editor page.
 * It provides centralized state management for:
 * - Resume data (header, education, work experience, projects)
 * - Matching score
 * - Keyword analysis
 * - Loading and saving states
 * - Error handling
 */

import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { 
  ResumeEditorState, 
  ResumeData,
  Education,
  WorkExperience,
  ProjectExperience,
  ResumeHeader
} from '@/types/resumeEditorTypes';
import { fetchResumeData, updateResumeData } from '@/services/resumeEditorApi';

const initialState: ResumeEditorState = {
  resumeData: null,
  matchingScore: 0,
  keywords: {},
  isLoading: false,
  isSaving: false,
  error: null,
  selectedResumeId: null
};

// Async thunk for fetching resume data
export const loadResumeData = createAsyncThunk(
  'resumeEditor/loadResumeData',
  async (resumeId: string, { rejectWithValue }) => {
    try {
      const response = await fetchResumeData(resumeId);
      return response;
    } catch (error) {
      return rejectWithValue('Failed to load resume data');
    }
  }
);

// Async thunk for saving resume data
export const saveResumeData = createAsyncThunk(
  'resumeEditor/saveResumeData',
  async ({ resumeId, data }: { resumeId: string; data: Partial<ResumeData> }, { rejectWithValue }) => {
    try {
      await updateResumeData(resumeId, data);
      return { success: true };
    } catch (error) {
      return rejectWithValue('Failed to save resume data');
    }
  }
);

const resumeEditorSlice = createSlice({
  name: 'resumeEditor',
  initialState,
  reducers: {
    // Update header
    updateHeader: (state, action: PayloadAction<Partial<ResumeHeader>>) => {
      if (state.resumeData) {
        state.resumeData.header = { ...state.resumeData.header, ...action.payload };
      }
    },

    // Education actions
    addEducation: (state, action: PayloadAction<Education>) => {
      if (state.resumeData) {
        state.resumeData.education.push(action.payload);
      }
    },
    updateEducation: (state, action: PayloadAction<{ id: string; data: Partial<Education> }>) => {
      if (state.resumeData) {
        const index = state.resumeData.education.findIndex(edu => edu.id === action.payload.id);
        if (index !== -1) {
          state.resumeData.education[index] = { ...state.resumeData.education[index], ...action.payload.data };
        }
      }
    },
    deleteEducation: (state, action: PayloadAction<string>) => {
      if (state.resumeData) {
        state.resumeData.education = state.resumeData.education.filter(edu => edu.id !== action.payload);
      }
    },

    // Work Experience actions
    addWorkExperience: (state, action: PayloadAction<WorkExperience>) => {
      if (state.resumeData) {
        state.resumeData.workExperience.push(action.payload);
      }
    },
    updateWorkExperience: (state, action: PayloadAction<{ id: string; data: Partial<WorkExperience> }>) => {
      if (state.resumeData) {
        const index = state.resumeData.workExperience.findIndex(work => work.id === action.payload.id);
        if (index !== -1) {
          state.resumeData.workExperience[index] = { ...state.resumeData.workExperience[index], ...action.payload.data };
        }
      }
    },
    deleteWorkExperience: (state, action: PayloadAction<string>) => {
      if (state.resumeData) {
        state.resumeData.workExperience = state.resumeData.workExperience.filter(work => work.id !== action.payload);
      }
    },
    addBulletPoint: (state, action: PayloadAction<{ workId: string; bullet: string }>) => {
      if (state.resumeData) {
        const work = state.resumeData.workExperience.find(w => w.id === action.payload.workId);
        if (work) {
          work.bullets.push(action.payload.bullet);
        }
      }
    },
    updateBulletPoint: (state, action: PayloadAction<{ workId: string; bulletIndex: number; text: string }>) => {
      if (state.resumeData) {
        const work = state.resumeData.workExperience.find(w => w.id === action.payload.workId);
        if (work && work.bullets[action.payload.bulletIndex] !== undefined) {
          work.bullets[action.payload.bulletIndex] = action.payload.text;
        }
      }
    },
    deleteBulletPoint: (state, action: PayloadAction<{ workId: string; bulletIndex: number }>) => {
      if (state.resumeData) {
        const work = state.resumeData.workExperience.find(w => w.id === action.payload.workId);
        if (work) {
          work.bullets.splice(action.payload.bulletIndex, 1);
        }
      }
    },

    // Project Experience actions
    addProjectExperience: (state, action: PayloadAction<ProjectExperience>) => {
      if (state.resumeData) {
        state.resumeData.projectExperience.push(action.payload);
      }
    },
    updateProjectExperience: (state, action: PayloadAction<{ id: string; data: Partial<ProjectExperience> }>) => {
      if (state.resumeData) {
        const index = state.resumeData.projectExperience.findIndex(proj => proj.id === action.payload.id);
        if (index !== -1) {
          state.resumeData.projectExperience[index] = { ...state.resumeData.projectExperience[index], ...action.payload.data };
        }
      }
    },
    deleteProjectExperience: (state, action: PayloadAction<string>) => {
      if (state.resumeData) {
        state.resumeData.projectExperience = state.resumeData.projectExperience.filter(proj => proj.id !== action.payload);
      }
    },
    addProjectLine: (state, action: PayloadAction<{ projectId: string; experience: string }>) => {
      if (state.resumeData) {
        const project = state.resumeData.projectExperience.find(p => p.id === action.payload.projectId);
        if (project) {
          project.experiences.push(action.payload.experience);
        }
      }
    },
    updateProjectLine: (state, action: PayloadAction<{ projectId: string; lineIndex: number; text: string }>) => {
      if (state.resumeData) {
        const project = state.resumeData.projectExperience.find(p => p.id === action.payload.projectId);
        if (project && project.experiences[action.payload.lineIndex] !== undefined) {
          project.experiences[action.payload.lineIndex] = action.payload.text;
        }
      }
    },
    deleteProjectLine: (state, action: PayloadAction<{ projectId: string; lineIndex: number }>) => {
      if (state.resumeData) {
        const project = state.resumeData.projectExperience.find(p => p.id === action.payload.projectId);
        if (project) {
          project.experiences.splice(action.payload.lineIndex, 1);
        }
      }
    },

    // Clear error
    clearError: (state) => {
      state.error = null;
    },

    // Reset state
    resetEditor: () => initialState
  },
  extraReducers: (builder) => {
    builder
      // Load resume data
      .addCase(loadResumeData.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loadResumeData.fulfilled, (state, action) => {
        state.isLoading = false;
        state.resumeData = action.payload.resume;
        state.matchingScore = action.payload.matchingScore;
        state.keywords = action.payload.keywords;
        state.selectedResumeId = action.payload.resume.id;
      })
      .addCase(loadResumeData.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Save resume data
      .addCase(saveResumeData.pending, (state) => {
        state.isSaving = true;
        state.error = null;
      })
      .addCase(saveResumeData.fulfilled, (state) => {
        state.isSaving = false;
      })
      .addCase(saveResumeData.rejected, (state, action) => {
        state.isSaving = false;
        state.error = action.payload as string;
      });
  }
});

export const {
  updateHeader,
  addEducation,
  updateEducation,
  deleteEducation,
  addWorkExperience,
  updateWorkExperience,
  deleteWorkExperience,
  addBulletPoint,
  updateBulletPoint,
  deleteBulletPoint,
  addProjectExperience,
  updateProjectExperience,
  deleteProjectExperience,
  addProjectLine,
  updateProjectLine,
  deleteProjectLine,
  clearError,
  resetEditor
} = resumeEditorSlice.actions;

export default resumeEditorSlice.reducer;

