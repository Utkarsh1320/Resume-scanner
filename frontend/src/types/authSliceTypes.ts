export type SignupResponse = {
    message: string;
};
export type LoginResponse = {
    access_token: string;
    user_id: string;
};
export type verifyEmailResponse = {
    token: string;
};
export type resendVerificationEmailResponse = {
    messages: string;
};
export type AuthState = {
    user: { id: string } | null;
    token: string | null;
    isAuthenticated: boolean;
    loading: boolean;
    error: string | null;
    signupSuccess: boolean;
    verificationSucess: boolean;
    resendLoading: boolean;
    resendSuccess: boolean;
  };