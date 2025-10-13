import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from 'axios';

const BACKENDURL = import.meta.env.VITE_BACKEND_URL_DEV;
const API = `${BACKENDURL}`;

// Types matching the backend response
export interface UserResume {
  id: string;
  companyName: string;
  jobTitle: string;
  status: 'applied' | 'in-progress' | 'rejected';
  createdAt: string;
  updatedAt: string;
  matchingScore: number;
}

export interface UserResumesResponse {
  success: boolean;
  resumes: UserResume[];
  count: number;
}

interface UserResumesState {
  resumes: UserResume[];
  isLoading: boolean;
  error: string | null;
  lastFetched: string | null;
}

const initialState: UserResumesState = {
  resumes: [],
  isLoading: false,
  error: null,
  lastFetched: null
};

// Async thunk for fetching user resumes
export const fetchUserResumes = createAsyncThunk<
  UserResume[],
  void,
  { rejectValue: string }
>(
  'userResumes/fetchUserResumes',
  async (_, { rejectWithValue }) => {
    try {
      // Get user_id from localStorage
      const userId = localStorage.getItem('userId');
      if (!userId) {
        return rejectWithValue('User not authenticated');
      }

      const response = await axios.get<UserResumesResponse>(`${API}/resume/user/list`, {
        params: { user_id: userId }
      });
      
      return response.data.resumes;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        return rejectWithValue(error.response?.data?.detail || 'Failed to fetch resumes');
      }
      return rejectWithValue('Failed to fetch resumes');
    }
  }
);

// Async thunk for deleting a resume
export const deleteUserResume = createAsyncThunk<
  string,
  string,
  { rejectValue: string }
>(
  'userResumes/deleteUserResume',
  async (resumeId, { rejectWithValue }) => {
    try {
      const userId = localStorage.getItem('userId');
      if (!userId) {
        return rejectWithValue('User not authenticated');
      }

      await axios.delete(`${API}/resume/${resumeId}`, {
        params: { user_id: userId }
      });
      
      return resumeId;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        return rejectWithValue(error.response?.data?.detail || 'Failed to delete resume');
      }
      return rejectWithValue('Failed to delete resume');
    }
  }
);

// Async thunk for updating resume status
export const updateResumeStatus = createAsyncThunk<
  { id: string; status: 'applied' | 'in-progress' | 'rejected' },
  { id: string; status: 'applied' | 'in-progress' | 'rejected' },
  { rejectValue: string }
>(
  'userResumes/updateResumeStatus',
  async ({ id, status }, { rejectWithValue }) => {
    try {
      const userId = localStorage.getItem('userId');
      if (!userId) {
        return rejectWithValue('User not authenticated');
      }

      await axios.patch(`${API}/resume/${id}/status`, {
        status,
        user_id: userId
      });
      
      return { id, status };
    } catch (error) {
      if (axios.isAxiosError(error)) {
        return rejectWithValue(error.response?.data?.detail || 'Failed to update resume status');
      }
      return rejectWithValue('Failed to update resume status');
    }
  }
);

const userResumesSlice = createSlice({
  name: 'userResumes',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearResumes: (state) => {
      state.resumes = [];
      state.lastFetched = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch user resumes
      .addCase(fetchUserResumes.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchUserResumes.fulfilled, (state, action) => {
        state.isLoading = false;
        state.resumes = action.payload;
        state.error = null;
        state.lastFetched = new Date().toISOString();
      })
      .addCase(fetchUserResumes.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || 'Failed to fetch resumes';
      })
      
      // Delete resume
      .addCase(deleteUserResume.fulfilled, (state, action) => {
        state.resumes = state.resumes.filter(resume => resume.id !== action.payload);
      })
      .addCase(deleteUserResume.rejected, (state, action) => {
        state.error = action.payload || 'Failed to delete resume';
      })
      
      // Update resume status
      .addCase(updateResumeStatus.fulfilled, (state, action) => {
        const { id, status } = action.payload;
        const resume = state.resumes.find(r => r.id === id);
        if (resume) {
          resume.status = status;
          resume.updatedAt = new Date().toISOString();
        }
      })
      .addCase(updateResumeStatus.rejected, (state, action) => {
        state.error = action.payload || 'Failed to update resume status';
      });
  }
});

export const { clearError, clearResumes } = userResumesSlice.actions;
export default userResumesSlice.reducer;

