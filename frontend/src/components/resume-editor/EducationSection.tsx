import React from 'react';
import { GraduationCap } from 'lucide-react';
import { SectionTitle } from './SectionTitle';
import { EditableField } from './EditableField';
import { AddButton } from './AddButton';
import { DeleteButton } from './DeleteButton';
import type { Education } from '@/types/resumeEditorTypes';

interface EducationSectionProps {
    education: Education[];
    onAdd: () => void;
    onUpdate: (id: string, data: Partial<Education>) => void;
    onDelete: (id: string) => void;
}

export const EducationSection: React.FC<EducationSectionProps> = ({
    education,
    onAdd,
    onUpdate,
    onDelete
}) => {
    return (
        <div className="mb-6">
            <SectionTitle icon={<GraduationCap className="h-4 w-4" />}>
                Education
            </SectionTitle>

            <div className="space-y-4">
                {education.map((edu) => (
                    <div key={edu.id} className="relative group">
                        {/* Delete Button */}
                        {education.length > 1 && (
                            <div className="absolute -right-2 -top-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <DeleteButton onClick={() => onDelete(edu.id)} />
                            </div>
                        )}

                        <div className="flex justify-between items-start">
                            {/* Left side - University and Degree */}
                            <div className="flex-1">
                                <EditableField
                                    value={edu.university}
                                    onChange={(value) => onUpdate(edu.id, { university: value })}
                                    placeholder="University Name"
                                    className="font-semibold text-gray-900 italic"
                                    style={{ fontFamily: 'serif' }}
                                />
                                <EditableField
                                    value={edu.degree}
                                    onChange={(value) => onUpdate(edu.id, { degree: value })}
                                    placeholder="Degree"
                                    className="text-gray-700 italic text-sm"
                                    style={{ fontFamily: 'serif' }}
                                />
                            </div>

                            {/* Right side - Location and Date */}
                            <div className="text-right ml-4">
                                <EditableField
                                    value={edu.location}
                                    onChange={(value) => onUpdate(edu.id, { location: value })}
                                    placeholder="City, State"
                                    className="text-gray-700 italic text-sm text-right"
                                    style={{ fontFamily: 'serif' }}
                                />
                                <EditableField
                                    value={edu.graduationDate}
                                    onChange={(value) => onUpdate(edu.id, { graduationDate: value })}
                                    placeholder="Graduation Date"
                                    className="text-gray-700 italic text-sm text-right"
                                    style={{ fontFamily: 'serif' }}
                                />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Add Button */}
            <div className="mt-3">
                <AddButton onClick={onAdd} label="Add Education" />
            </div>
        </div>
    );
};

export default EducationSection;

