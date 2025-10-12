import React from 'react';
import { EditableField } from './EditableField';
import type { ResumeHeader as ResumeHeaderType } from '@/types/resumeEditorTypes';

interface ResumeHeaderProps {
    header: ResumeHeaderType;
    onUpdate: (data: Partial<ResumeHeaderType>) => void;
}

export const ResumeHeader: React.FC<ResumeHeaderProps> = ({ header, onUpdate }) => {
    return (
        <div className="text-center mb-6 pb-4 border-b border-gray-300">
            {/* Name */}
            <EditableField
                value={header.name}
                onChange={(value) => onUpdate({ name: value })}
                placeholder="Your Name"
                className="text-2xl font-bold text-gray-900 text-center"
                style={{ fontFamily: 'serif' }}
            />

            {/* Contact Information */}
            <div className="mt-2 text-sm text-gray-600 space-y-1">
                <div className="flex items-center justify-center space-x-4 flex-wrap">
                    <EditableField
                        value={header.location}
                        onChange={(value) => onUpdate({ location: value })}
                        placeholder="Location"
                        className="inline-block text-center"
                    />
                    <span>|</span>
                    <EditableField
                        value={header.phone}
                        onChange={(value) => onUpdate({ phone: value })}
                        placeholder="Phone Number"
                        className="inline-block text-center"
                    />
                </div>

                <div className="flex items-center justify-center space-x-4 flex-wrap">
                    <EditableField
                        value={header.email}
                        onChange={(value) => onUpdate({ email: value })}
                        placeholder="email@example.com"
                        className="inline-block text-center"
                    />
                    <span>|</span>
                    <EditableField
                        value={header.linkedin}
                        onChange={(value) => onUpdate({ linkedin: value })}
                        placeholder="LinkedIn URL"
                        className="inline-block text-center"
                    />
                </div>
            </div>
        </div>
    );
};

export default ResumeHeader;

