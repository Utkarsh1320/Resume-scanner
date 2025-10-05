import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { verifyEmail } from "@/store/slice/authSlice";
import type { AppDispatch, RootState } from "@/store/store";
import { CheckCircle, FileText, Loader2, XCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux"
import { Link, useNavigate, useSearchParams } from "react-router";
import { toast } from "sonner";

const EmailVerification = () => {
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const { loading, verificationSuccess, error } = useSelector((state: RootState) => state.auth);
    const [verificationAttempted, setVerificaitonAttempted] = useState(false);
    const token = searchParams.get('token');
    useEffect(() => {
        if (token && !verificationAttempted) {
            setVerificaitonAttempted(true);
            dispatch(verifyEmail({ email: token }));
        }
    }, [token, dispatch, verificationAttempted]);
    useEffect(() => {
        if (verificationSuccess) {
            toast.success('Email verified successfully! You can now sign in.');
            setTimeout(() => {
                navigate('/login');
            }, 3000);
        }
    }, [verificationSuccess, navigate]);
    if (!token) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center p-4">
                <div className="w-full max-w-md">
                    <Card className="card-shadow-lg error-glow">
                        <CardContent className="p-8 text-center">
                            <div className="bg-red-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                                <XCircle className="h-8 w-8 text-red-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-slate-800 mb-4">Invalid Link</h2>
                            <p className="text-slate-600 mb-6">
                                This verification link is invalid or has expired.
                            </p>
                            <Link to="/signup">
                                <Button className="w-full">
                                    Back to Sign Up
                                </Button>
                            </Link>
                        </CardContent>
                    </Card>
                </div>
            </div>
        );
    }
    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center p-4">
                <div className="w-full max-w-md">
                    <Card className="card-shadow-lg">
                        <CardContent className="p-8 text-center">
                            <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                                <Loader2 className="h-8 w-8 text-blue-600 animate-spin" />
                            </div>
                            <h2 className="text-2xl font-bold text-slate-800 mb-4">Verifying Email...</h2>
                            <p className="text-slate-600">
                                Please wait while we verify your email address.
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        );
    }
    if (error) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center p-4">
                <div className="w-full max-w-md">
                    <Card className="card-shadow-lg error-glow">
                        <CardContent className="p-8 text-center">
                            <div className="bg-red-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                                <XCircle className="h-8 w-8 text-red-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-slate-800 mb-4">Verification Failed</h2>
                            <p className="text-slate-600 mb-6">
                                {error}
                            </p>
                            <div className="space-y-3">
                                <Link to="/signup">
                                    <Button className="w-full">
                                        Try Sign Up Again
                                    </Button>
                                </Link>
                                <Link to="/login">
                                    <Button variant="outline" className="w-full">
                                        Back to Sign In
                                    </Button>
                                </Link>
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
                {/* Header */}
                <div className="text-center mb-8">
                    <Link to="/" className="inline-flex items-center space-x-2 mb-4">
                        <FileText className="h-8 w-8 text-blue-600" />
                        <span className="text-2xl font-bold text-gradient">ResumeAI</span>
                    </Link>
                </div>

                <Card className="card-shadow-lg success-glow">
                    <CardContent className="p-8 text-center">
                        <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                            <CheckCircle className="h-8 w-8 text-green-600" />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-800 mb-4">Email Verified!</h2>
                        <p className="text-slate-600 mb-6">
                            Your email has been successfully verified. You can now sign in to your account
                            and start optimizing your resume with AI.
                        </p>
                        <div className="space-y-3">
                            <p className="text-sm text-slate-500">
                                Redirecting to sign in page in 3 seconds...
                            </p>
                            <Link to="/login">
                                <Button className="w-full">
                                    Sign In Now
                                </Button>
                            </Link>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
export default EmailVerification;
