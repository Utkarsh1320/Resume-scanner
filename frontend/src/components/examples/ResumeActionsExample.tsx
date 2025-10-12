/**
 * Example component showing how to use the ResumeDetails slice
 * This demonstrates how other components can interact with the modal and resume data
 */

import React from 'react';
import { Button } from '@/components/ui/button';
import { useResumeDetails } from '@/hooks/useResumeDetails';

export const ResumeActionsExample: React.FC = () => {
    const {
        isModalOpen,
        openModal,
        closeModal,
        formData,
        isUploading,
        error,
        success,
        existingResumes
    } = useResumeDetails();

    const handleQuickUpload = () => {
        // Example: Pre-fill form data and open modal
        openModal();
        // You could also pre-populate form data here
    };

    return (
        <div className="space-y-4">
            <h3 className="text-lg font-semibold">Resume Actions</h3>

            {/* Status Display */}
            <div className="space-y-2">
                <p>Modal Open: {isModalOpen ? 'Yes' : 'No'}</p>
                <p>Uploading: {isUploading ? 'Yes' : 'No'}</p>
                <p>Existing Resumes: {existingResumes.length}</p>
                {error && <p className="text-red-600">Error: {error}</p>}
                {success && <p className="text-green-600">Success!</p>}
            </div>

            {/* Action Buttons */}
            <div className="space-x-2">
                <Button onClick={openModal}>
                    Open Resume Modal
                </Button>
                <Button onClick={closeModal} variant="outline">
                    Close Modal
                </Button>
                <Button onClick={handleQuickUpload} variant="secondary">
                    Quick Upload
                </Button>
            </div>

            {/* Form Data Preview */}
            {formData.jobTitle && (
                <div className="p-3 bg-gray-50 rounded">
                    <h4 className="font-medium">Current Form Data:</h4>
                    <p>Job Title: {formData.jobTitle}</p>
                    <p>Company: {formData.company}</p>
                    <p>Resume Text Length: {formData.resumeText.length} characters</p>
                </div>
            )}
        </div>
    );
};
