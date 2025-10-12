import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectItem, SelectTrigger, SelectValue, SelectContent } from "@/components/ui/select"
import { X, FileText, Target } from "lucide-react"
import { type RootState, type AppDispatch } from "@/store/store"
import {
    closeModal,
    updateFormData,
    resetFormData,
    clearError,
    clearSuccess,
    setResumeFile,
    setSelectedResume,
    uploadResume,
    fetchExistingResumes
} from "@/store/slice/resumeDetailsSlice"

interface ResumeDetailsUploadModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function ResumeDetailsUploadModal({ isOpen, onClose }: ResumeDetailsUploadModalProps) {
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();
    const {
        isModalOpen,
        isUploading,
        formData,
        error,
        success,
        uploadedResumeId,
        existingResumes
    } = useSelector((state: RootState) => state.resumeDetails);

    // Sync Redux modal state with prop
    useEffect(() => {
        if (isOpen && !isModalOpen) {
            dispatch({ type: 'resumeDetails/openModal' });
        }
    }, [isOpen, isModalOpen, dispatch]);

    // Fetch existing resumes when modal opens
    useEffect(() => {
        if (isOpen) {
            dispatch(fetchExistingResumes());
        }
    }, [isOpen, dispatch]);

    // Handle successful upload - Navigate to editor
    useEffect(() => {
        if (success && uploadedResumeId) {
            // Add small delay for user to see success message
            const timer = setTimeout(() => {
                dispatch(resetFormData());
                dispatch(clearSuccess());
                onClose();
                // Navigate to resume editor with the uploaded resume ID
                navigate(`/resume-editor/${uploadedResumeId}`);
            }, 800);

            return () => clearTimeout(timer);
        }
    }, [success, uploadedResumeId, dispatch, onClose, navigate]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        dispatch(updateFormData({ [name]: value }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;
        dispatch(setResumeFile(file));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        dispatch(clearError());

        // Validate form data
        if (!formData.resumeText && !formData.selectedResume && !formData.resumeFile) {
            dispatch(updateFormData({ error: 'Please provide resume content, select an existing resume, or upload a file' }));
            return;
        }

        if (!formData.jobTitle || !formData.company) {
            dispatch(updateFormData({ error: 'Please fill in job title and company' }));
            return;
        }

        // Dispatch upload action
        dispatch(uploadResume({
            resumeText: formData.resumeText,
            jobTitle: formData.jobTitle,
            company: formData.company,
            jobDescription: formData.jobDescription,
            selectedResume: formData.selectedResume,
            resumeFile: formData.resumeFile || undefined
        }));
    };

    const handleClose = () => {
        dispatch(closeModal());
        dispatch(resetFormData());
        dispatch(clearError());
        dispatch(clearSuccess());
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <Card className="w-full max-w-5xl max-h-full overflow-y-auto bg-white/95 backdrop-blur-md border border-white/20 shadow-2xl">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                    <CardTitle className="text-xl font-semibold text-slate-800">
                        Tailor New Resume
                    </CardTitle>
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={handleClose}
                        className="h-8 w-8 hover:bg-slate-100"
                    >
                        <X className="h-4 w-4" />
                    </Button>
                </CardHeader>

                <CardContent>
                    {/* Error Display */}
                    {error && (
                        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
                            <p className="text-sm text-red-600">{error}</p>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-8">
                        {/* Main Content - Side by Side Layout */}
                        <div className="flex flex-col lg:flex-row gap-8">
                            {/* Resume Section */}
                            <div className="flex-1 space-y-4">
                                <div className="flex items-center space-x-2 mb-4">
                                    <div className="h-8 w-8 bg-blue-100 rounded-lg flex items-center justify-center">
                                        <FileText className="h-4 w-4 text-blue-600" />
                                    </div>
                                    <h3 className="text-lg font-semibold text-slate-800">Resume Input</h3>
                                </div>

                                {/* Resume Text Area */}
                                <div className="space-y-3">
                                    <Label htmlFor="resumeText" className="text-sm font-medium text-slate-700">
                                        Resume Content
                                    </Label>
                                    <Textarea
                                        id="resumeText"
                                        name="resumeText"
                                        value={formData.resumeText}
                                        onChange={handleInputChange}
                                        placeholder="Paste your resume content here..."
                                        className="min-h-[200px] resize-none border-slate-300 focus:border-blue-500 focus:ring-blue-500"
                                    />
                                    <p className="text-xs text-slate-500">
                                        Paste your resume content directly or use the options below
                                    </p>
                                </div>

                                {/* Resume Options */}
                                <div className="space-y-4">
                                    <Label className="text-sm font-medium text-slate-700">
                                        Resume Options
                                    </Label>

                                    {/* Existing Resume Selection */}
                                    <div className="space-y-2">
                                        <Label htmlFor="existingResume" className="text-xs text-slate-600">
                                            Select Existing Resume
                                        </Label>
                                        <Select value={formData.selectedResume} onValueChange={(value) => dispatch(setSelectedResume(value))}>
                                            <SelectTrigger className="w-full border-slate-300 focus:border-blue-500 focus:ring-blue-500">
                                                <SelectValue placeholder="Choose from existing resumes" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {existingResumes.map((resume) => (
                                                    <SelectItem key={resume.id} value={resume.name}>
                                                        {resume.name}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    {/* File Upload */}
                                    <div className="space-y-2">
                                        <Label htmlFor="resumeFile" className="text-xs text-slate-600">
                                            Upload Resume File
                                        </Label>
                                        <div className="flex items-center space-x-2">
                                            <Input
                                                id="resumeFile"
                                                name="resumeFile"
                                                type="file"
                                                accept=".pdf,.doc,.docx,.txt"
                                                onChange={handleFileChange}
                                                className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                                            />
                                        </div>
                                        <p className="text-xs text-slate-500">
                                            Supported: PDF, DOC, DOCX, TXT (Max 10MB)
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Job Information Section */}
                            <div className="flex-1 space-y-4">
                                <div className="flex items-center space-x-2 mb-4">
                                    <div className="h-8 w-8 bg-green-100 rounded-lg flex items-center justify-center">
                                        <Target className="h-4 w-4 text-green-600" />
                                    </div>
                                    <h3 className="text-lg font-semibold text-slate-800">Target Job Information</h3>
                                </div>

                                {/* Company */}
                                <div className="space-y-3">
                                    <Label htmlFor="company" className="text-sm font-medium text-slate-700">
                                        Company
                                    </Label>
                                    <Input
                                        id="company"
                                        name="company"
                                        value={formData.company}
                                        onChange={handleInputChange}
                                        placeholder="e.g., Google, Microsoft, Apple"
                                        className="border-slate-300 focus:border-blue-500 focus:ring-blue-500"
                                    />
                                    <p className="text-xs text-slate-500">
                                        The company you're applying to
                                    </p>
                                </div>

                                {/* Job Title */}
                                <div className="space-y-3">
                                    <Label htmlFor="jobTitle" className="text-sm font-medium text-slate-700">
                                        Job Title
                                    </Label>
                                    <Input
                                        id="jobTitle"
                                        name="jobTitle"
                                        value={formData.jobTitle}
                                        onChange={handleInputChange}
                                        placeholder="e.g., Senior Software Engineer"
                                        className="border-slate-300 focus:border-blue-500 focus:ring-blue-500"
                                    />
                                    <p className="text-xs text-slate-500">
                                        The specific position you're applying for
                                    </p>
                                </div>

                                {/* Job Description */}
                                <div className="space-y-3">
                                    <Label htmlFor="jobDescription" className="text-sm font-medium text-slate-700">
                                        Job Description
                                    </Label>
                                    <Textarea
                                        id="jobDescription"
                                        name="jobDescription"
                                        value={formData.jobDescription}
                                        onChange={handleInputChange}
                                        placeholder="Paste the job description here to tailor your resume..."
                                        className="min-h-[200px] resize-none border-slate-300 focus:border-blue-500 focus:ring-blue-500"
                                    />
                                    <p className="text-xs text-slate-500">
                                        Paste the job posting to help AI optimize your resume
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex justify-end space-x-3 pt-6 border-t border-slate-200">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={handleClose}
                                disabled={isUploading}
                                className="px-6 py-2 hover:bg-slate-50 border-slate-300"
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                disabled={isUploading}
                                className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50"
                            >
                                {isUploading ? (
                                    <>
                                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                                        Tailoring Resume...
                                    </>
                                ) : (
                                    <>
                                        <Target className="mr-2 h-4 w-4" />
                                        Tailor Resume
                                    </>
                                )}
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
