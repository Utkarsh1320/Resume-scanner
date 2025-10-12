import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useResumeEditor } from '@/hooks/useResumeEditor';
import {
    ResumeEditorHeader,
    ResumeDocument,
    MatchingScoreCard,
    KeywordAnalysisCard
} from '@/components/resume-editor';
import { Loader2, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

const ResumeEditor: React.FC = () => {
    const { resumeId } = useParams<{ resumeId: string }>();
    const {
        resumeData,
        matchingScore,
        keywords,
        isLoading,
        isSaving,
        error,
        loadResumeData,
        saveResumeData,
        clearError
    } = useResumeEditor();

    useEffect(() => {
        if (resumeId) {
            loadResumeData(resumeId);
        }
    }, [resumeId]);

    const handleSave = async () => {
        if (resumeId && resumeData) {
            await saveResumeData(resumeId, resumeData);
        }
    };

    const handleExport = () => {
        // TODO: Implement PDF export
        console.log('Exporting resume as PDF...');
        alert('PDF export functionality will be implemented soon!');
    };

    // Loading State
    if (isLoading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
                <div className="text-center">
                    <Loader2 className="h-12 w-12 animate-spin text-blue-600 mx-auto mb-4" />
                    <p className="text-gray-600">Loading resume...</p>
                </div>
            </div>
        );
    }

    // Error State
    if (error) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center p-4">
                <Alert variant="destructive" className="max-w-md">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                        {error}
                        <button
                            onClick={() => {
                                clearError();
                                if (resumeId) loadResumeData(resumeId);
                            }}
                            className="ml-4 underline"
                        >
                            Retry
                        </button>
                    </AlertDescription>
                </Alert>
            </div>
        );
    }

    // No Data State
    if (!resumeData) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
                <p className="text-gray-600">No resume data found.</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex flex-col">
            {/* Header */}
            <ResumeEditorHeader
                onSave={handleSave}
                onExport={handleExport}
                isSaving={isSaving}
            />

            {/* Main Content */}
            <div className="flex-1 overflow-y-auto">
                <div className="max-w-[1600px] mx-auto p-6">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                        {/* Resume Document - Takes up more space */}
                        <div className="lg:col-span-8 xl:col-span-9">
                            <ResumeDocument />
                        </div>

                        {/* Sidebar - Score and Keywords */}
                        <div className="lg:col-span-4 xl:col-span-3 space-y-4">
                            {/* Sticky Sidebar */}
                            <div className="lg:sticky lg:top-6 space-y-4">
                                {/* Matching Score */}
                                <MatchingScoreCard score={matchingScore} />

                                {/* Keyword Analysis */}
                                <KeywordAnalysisCard keywords={keywords} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ResumeEditor;

