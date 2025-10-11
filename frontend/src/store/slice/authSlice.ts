import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from 'axios';
import type { SignupResponse, LoginResponse, verifyEmailResponse, resendVerificationEmailResponse, AuthState } from '@/types/authSliceTypes';
const BACKENDURL = import.meta.env.VITE_BACKEND_URL_DEV;
const API = `${BACKENDURL}`;


const initialState: AuthState = {
    user: null as { id: string } | null,
    token: localStorage.getItem('token'),
    isAuthenticated: !!localStorage.getItem('token'),
    loading: false,
    error: null as string | null,
    signupSuccess: false,
    verificationSuccess: false,
    resendLoading: false, 
    resendSuccess: false,
}

export const signupUser = createAsyncThunk<
    SignupResponse,
    { email: string; password: string },
    { rejectValue: string }
>(
    'auth/signup',
    async ({ email, password }, { rejectWithValue }) => {
        try {
            const response = await axios.post<SignupResponse>(`${API}/auth/register`, { email, password });
            return response.data;
        } catch (error) {
            if (axios.isAxiosError(error)) {
                return rejectWithValue(error.response?.data?.detail || 'Signup Failed');
            }
            return rejectWithValue('Signup Failed');
        }
    }
);
export const loginUser = createAsyncThunk<
    LoginResponse,
    { email: string, password: string }
    >(
        'auth/login',
        async ({ email, password }, { rejectWithValue }) => {
            try {
                const resposen = await axios.post(`${API}/auth/login`, { email, password });
                localStorage.setItem('token', resposen.data.access_token);
                localStorage.setItem('userId', resposen.data.user_id);
                return resposen.data;
            } catch (error) {
                if (axios.isAxiosError(error)) {
                    return rejectWithValue(error.response?.data?.detail || 'Login Failed');
                }
                return rejectWithValue('Login Failed');
            }
        }
);
export const resendVerificationEmail = createAsyncThunk<
    resendVerificationEmailResponse,
    { email: string },
    { rejectValue: string }
>(
    'auth/resendVerificationEmail',
    async ({ email }, { rejectWithValue }) => {
        try {
            const response = await axios.post<resendVerificationEmailResponse>(`${API}/auth/resend-verification`, { email });
            return response.data;
        } catch (error) {
            if (axios.isAxiosError(error)) {
                return rejectWithValue(error.response?.data?.detail || 'Email verification failed');
            }
            return rejectWithValue('Email verification failed');
        }
    }
);
export const verifyEmail = createAsyncThunk<
    verifyEmailResponse,
    { email: string }>(
    'auth/verifyEmail',
    async ({ email }, { rejectWithValue }) => {
        try {
            const response = await axios.post<verifyEmailResponse>(`${API}/auth/verify-email`, { email });
            return response.data;
        } catch (error) {
            if (axios.isAxiosError(error)) {
                return rejectWithValue(error.response?.data?.detail || 'Email verification failed');
            }
            return rejectWithValue('Email verification failed');
        }
    }
);
export const logoutUser = createAsyncThunk<
    void,
    void,
    { rejectValue: string }
>(
    'auth/logout',
    async (_, { rejectWithValue }) => {
        try {
            await axios.post(`${API}/auth/logout`);
        } catch (error) {
            if (axios.isAxiosError(error)) {
                return rejectWithValue(error.response?.data?.detail || 'Logout failed');
            }
            return rejectWithValue('Logout failed');
        }
    }
);

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        logout: (state) => {
            localStorage.removeItem('token');
            localStorage.removeItem('userId');
            state.user = null;
            state.token = null;
            state.isAuthenticated = false;
        },
        clearError: (state) => {
            state.error = null;
        },
        clearSignupSuccess: (state) => {
            state.signupSuccess = false;
        },
        clearResendSuccess: (state) => {
            state.resendSuccess = false;
        },
    },
    extraReducers: (builder) => {
        builder
            // Signup
            .addCase(signupUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(signupUser.fulfilled, (state) => {
                state.loading = false;
                state.signupSuccess = true;
            })
            .addCase(signupUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || 'Signup Failed';
            })
            // Login
            .addCase(loginUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false;
                state.token = action.payload.access_token;
                state.user = { id: action.payload.user_id };
                state.isAuthenticated = true;
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false;
                state.error = typeof action.payload === 'string'
                    ? action.payload
                    : 'Login Failed';
            })
            // Email verification
            .addCase(verifyEmail.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(verifyEmail.fulfilled, (state) => {
                state.loading = false;
                state.verificationSuccess = true;
            })
            .addCase(verifyEmail.rejected, (state, action) => {
                state.loading = false;
                state.error = typeof action.payload === 'string'
                    ? action.payload
                    : 'Email verification failed';
            })
            // Resend verification
            .addCase(resendVerificationEmail.pending, (state) => {
                state.resendLoading = true;
                state.error = null;
                state.resendSuccess = false;
            })
            .addCase(resendVerificationEmail.fulfilled, (state) => {
                state.resendLoading = false;
                state.resendSuccess = true;
            })
            .addCase(resendVerificationEmail.rejected, (state, action) => {
                state.resendLoading = false;
                state.error = typeof action.payload === 'string'
                    ? action.payload
                    : 'Email verification failed';
            })
            // Logout
            .addCase(logoutUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(logoutUser.fulfilled, (state) => {
                state.loading = false;
                state.user = null;
                state.token = null;
                state.isAuthenticated = false;
            })
            .addCase(logoutUser.rejected, (state, action) => {
                state.loading = false;
                state.error = typeof action.payload === 'string'
                    ? action.payload
                    : 'Logout failed';
            });
    }
});

export const { logout, clearError, clearSignupSuccess, clearResendSuccess } = authSlice.actions;
export default authSlice.reducer;