import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { clearError, clearResendSuccess, clearSignupSuccess, resendVerificationEmail, signupUser } from "@/store/slice/authSlice"
import { Label } from "@radix-ui/react-label"
import { CheckCircle, Eye, FileText, Lock, Mail, UserPlus } from "lucide-react"
import React, { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import type { AppDispatch, RootState } from "@/store/store"
import { Link, useNavigate } from "react-router"
import { toast } from "sonner"
import type { FormData } from "@/types/signupTypes"

const Signup = () => {
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();
    const { loading, signupSuccess, isAuthenticated, resendLoading, resendSuccess } = useSelector((state: RootState) => state.auth);
    const [formData, setFormData] = useState<FormData>({
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [maskPassword, setMaskPassword] = useState<string>('password');
    useEffect(() => {
        if (isAuthenticated) {
            navigate('/dashboard');
        }
    }, [isAuthenticated, navigate]);
    useEffect(() => {
        dispatch(clearError());
        dispatch(clearSignupSuccess());
        dispatch(clearResendSuccess());
    }, [dispatch]);
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    }
    const validateForm = (): boolean => {
        if (!formData.email || !formData.password || !formData.confirmPassword) {
            toast.error('Please fill all fields');
            return false;
        }
        if (formData.password.length <= 8) {
            toast.error('Password must be at least 8 characters long');
            return false;
        }
        if (formData.password !== formData.confirmPassword) {
            toast.error("Passwords don't match");
            return false;
        }
        return true;
    }
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
        e.preventDefault();
        if (!validateForm()) return;
        try {
            const result = await dispatch(signupUser({
                email: formData.email,
                password: formData.password
            }));
            if (result.type === 'auth/signup/fulfilled') {
                toast.success('Account created! Please check your email for verification');
            }
        } catch {
            toast.error('Signup Failed');
        }
    };
    const handleResendEmail = async (): Promise<void> => {
        try {
            const result = await dispatch(resendVerificationEmail({ email: formData.email }));
            if (result.type === 'auth/resendVerification/fulfilled') {
                toast.success('Verification email sent! Please check your inbox.');
            }
        } catch {
            toast.error('Failed to send the verification email.');
        }
    };
    const togglePasswordMask = (): void => {
        setMaskPassword((prev) => prev === 'password' ? 'text' : 'password');
    }

    if (signupSuccess) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center p-4">
                <div className="w-full max-w-md">
                    <Card className="card-shadow-lg success-glow">
                        <CardContent className="p-8 text-center">
                            <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                                <CheckCircle className="h-8 w-8 text-green-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-slate-800 mb-4">Check Your Email!</h2>
                            <p className="text-slate-600 mb-6">
                                We've sent a verification link to <strong>{formData.email}</strong>.
                                Click the link to activate your account.
                            </p>
                            <div className="space-y-3">
                                <p className="text-sm text-slate-500">
                                    Didn't receive the email? Check your spam folder or resend it.
                                </p>
                                <div className="flex space-x-2">
                                    <Button
                                        onClick={handleResendEmail}
                                        disabled={resendLoading}
                                        variant="outline"
                                        className="flex-1"
                                    >
                                        {resendLoading ? (
                                            <div className="flex items-center space-x-2">
                                                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-slate-600"></div>
                                                <span>Sending...</span>
                                            </div>
                                        ) : (
                                            'Resend Email'
                                        )}
                                    </Button>
                                    <Link to="/login" className="flex-1">
                                        <Button className="w-full">
                                            Back to Sign In
                                        </Button>
                                    </Link>
                                </div>
                                {resendSuccess && (
                                    <p className="text-sm text-green-600 text-center">
                                        ✅ Verification email sent successfully!
                                    </p>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        );
    }
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                    <Link to="/" className="inline-flex items-center space-x-2 mb-4">
                        <FileText className="h-8 w-8 text-blue-600" />
                        <span className="text-2xl font-bold text-gradient">ResumeAI</span>
                    </Link>
                    <h1 className="text-3xl font-bold text-slate-800 mb-2">Create Account</h1>
                    <p className="text-slate-600">Start optimizing your resume with AI today</p>

                    <Card className="card-shadow-lg">
                        <CardHeader className="space-y-1">
                            <CardTitle className="text-2xl font-semibold text-center">Sign Up</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="space-y-2 text-left">
                                    <Label htmlFor="email" className="text-sm font-medium text-slate-700">
                                        Email Address
                                    </Label>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                                        <Input
                                            id="email"
                                            name="email"
                                            type="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="Enter your email"
                                            className="pl-10 h-12 rounded-lg border-slate-300 focus:border-blue-500 focus:ring-blue-500"
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2 text-left">
                                    <Label htmlFor="password" className="text-sm font-medium text-slate-700">
                                        Password
                                    </Label>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                                        <Input
                                            id="password"
                                            name="password"
                                            type={maskPassword}
                                            value={formData.password}
                                            onChange={handleChange}
                                            placeholder="Create a password"
                                            className="pl-10 pr-10 h-12 rounded-lg border-slate-300 focus:border-blue-500 focus:ring-blue-500"
                                            required
                                        />
                                        <button
                                            type="button"
                                            onClick={togglePasswordMask}
                                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                                        >
                                            <Eye className="h-4 w-4" />
                                        </button>
                                    </div>
                                    <p className="text-xs text-slate-500">Must be at least 8 characters long</p>
                                </div>
                                <div className="space-y-2 text-left">
                                    <Label htmlFor="confirmPassword" className="text-sm font-medium text-slate-700">
                                        Confirm Password
                                    </Label>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                                        <Input
                                            id="confirmPassword"
                                            name="confirmPassword"
                                            type={maskPassword}
                                            value={formData.confirmPassword}
                                            onChange={handleChange}
                                            placeholder="Confirm your password"
                                            className="pl-10 pr-10 h-12 rounded-lg border-slate-300 focus:border-blue-500 focus:ring-blue-500"
                                            required
                                        />
                                        <button
                                            type="button"
                                            onClick={togglePasswordMask}
                                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                                        >
                                            <Eye className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>
                                <Button
                                    type="submit"
                                    className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md hover-lift"
                                >
                                    {loading ? (
                                        <div className="flex items-center justify-center space-x-2">
                                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                                            <span>Creating Account...</span>
                                        </div>
                                    ) : (
                                        <div className="flex items-center justify-center space-x-2">
                                            <UserPlus className="h-4 w-4" />
                                            <span>Create Account</span>
                                        </div>
                                    )}
                                </Button>
                            </form>
                            <div className="mt-6 text-center">
                                <p className="text-slate-600">
                                    Already have an account?{' '}
                                    <Link
                                        to="/login"
                                        className="text-blue-600 hover:text-blue-700 font-medium hover:underline"
                                    >
                                        Sign in here
                                    </Link>
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="mt-6 border-green-200 bg-green-50">
                        <CardContent className="p-4">
                            <div className="text-sm text-green-800 space-y-1">
                                <p><strong>✓</strong> Free forever with essential features</p>
                                <p><strong>✓</strong> AI-powered resume analysis</p>
                                <p><strong>✓</strong> Unlimited resume uploads</p>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}

export default Signup
