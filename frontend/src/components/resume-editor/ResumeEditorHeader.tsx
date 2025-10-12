import React from 'react';
import { Button } from '@/components/ui/button';
import { Save, Download, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface ResumeEditorHeaderProps {
    onSave: () => void;
    onExport: () => void;
    isSaving?: boolean;
}

export const ResumeEditorHeader: React.FC<ResumeEditorHeaderProps> = ({
    onSave,
    onExport,
    isSaving = false
}) => {
    const navigate = useNavigate();

    return (
        <div className="bg-white border-b border-gray-200 shadow-sm px-6 py-3 flex items-center justify-between">
            {/* Left - Back Button */}
            <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate('/dashboard/my-resumes')}
                className="text-gray-600 hover:text-gray-900"
            >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to My Resumes
            </Button>

            {/* Center - Title */}
            <h1 className="text-lg font-semibold text-gray-800">
                Resume Editor
            </h1>

            {/* Right - Action Buttons */}
            <div className="flex items-center space-x-2">
                <Button
                    variant="outline"
                    size="sm"
                    onClick={onExport}
                    className="text-gray-700"
                >
                    <Download className="h-4 w-4 mr-2" />
                    Export PDF
                </Button>

                <Button
                    size="sm"
                    onClick={onSave}
                    disabled={isSaving}
                    className="bg-blue-600 hover:bg-blue-700"
                >
                    <Save className="h-4 w-4 mr-2" />
                    {isSaving ? 'Saving...' : 'Save'}
                </Button>
            </div>
        </div>
    );
};

export default ResumeEditorHeader;

