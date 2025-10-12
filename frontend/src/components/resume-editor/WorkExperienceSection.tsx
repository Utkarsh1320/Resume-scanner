import React from 'react';
import { Briefcase } from 'lucide-react';
import { SectionTitle } from './SectionTitle';
import { EditableField } from './EditableField';
import { AddButton } from './AddButton';
import { DeleteButton } from './DeleteButton';
import type { WorkExperience } from '@/types/resumeEditorTypes';

interface WorkExperienceSectionProps {
    workExperience: WorkExperience[];
    onAdd: () => void;
    onUpdate: (id: string, data: Partial<WorkExperience>) => void;
    onDelete: (id: string) => void;
    onAddBullet: (workId: string) => void;
    onUpdateBullet: (workId: string, bulletIndex: number, text: string) => void;
    onDeleteBullet: (workId: string, bulletIndex: number) => void;
}

export const WorkExperienceSection: React.FC<WorkExperienceSectionProps> = ({
    workExperience,
    onAdd,
    onUpdate,
    onDelete,
    onAddBullet,
    onUpdateBullet,
    onDeleteBullet
}) => {
    return (
        <div className="mb-6">
            <SectionTitle icon={<Briefcase className="h-4 w-4" />}>
                Work Experience
            </SectionTitle>

            <div className="space-y-5">
                {workExperience.map((work) => (
                    <div key={work.id} className="relative group">
                        {/* Delete Button */}
                        {workExperience.length > 1 && (
                            <div className="absolute -right-2 -top-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                                <DeleteButton onClick={() => onDelete(work.id)} />
                            </div>
                        )}

                        <div className="flex justify-between items-start mb-1">
                            {/* Left side - Company and Job Title */}
                            <div className="flex-1">
                                <EditableField
                                    value={work.company}
                                    onChange={(value) => onUpdate(work.id, { company: value })}
                                    placeholder="Company Name"
                                    className="font-semibold text-gray-900 italic"
                                    style={{ fontFamily: 'serif' }}
                                />
                                <EditableField
                                    value={work.jobTitle}
                                    onChange={(value) => onUpdate(work.id, { jobTitle: value })}
                                    placeholder="Job Title"
                                    className="text-gray-700 italic text-sm"
                                    style={{ fontFamily: 'serif' }}
                                />
                            </div>

                            {/* Right side - Location and Dates */}
                            <div className="text-right ml-4">
                                <EditableField
                                    value={work.location}
                                    onChange={(value) => onUpdate(work.id, { location: value })}
                                    placeholder="City, State"
                                    className="text-gray-700 italic text-sm text-right"
                                    style={{ fontFamily: 'serif' }}
                                />
                                <EditableField
                                    value={`${work.startDate} - ${work.endDate}`}
                                    onChange={(value) => {
                                        const [start, end] = value.split(' - ');
                                        onUpdate(work.id, {
                                            startDate: start?.trim() || work.startDate,
                                            endDate: end?.trim() || work.endDate
                                        });
                                    }}
                                    placeholder="Start Date - End Date"
                                    className="text-gray-700 italic text-sm text-right"
                                    style={{ fontFamily: 'serif' }}
                                />
                            </div>
                        </div>

                        {/* Bullet Points */}
                        <ul className="list-disc list-inside space-y-1 ml-2">
                            {work.bullets.map((bullet, index) => (
                                <li key={index} className="text-gray-700 text-sm flex items-start group/bullet">
                                    <span className="mr-1">•</span>
                                    <div className="flex-1 flex items-center">
                                        <EditableField
                                            value={bullet}
                                            onChange={(value) => onUpdateBullet(work.id, index, value)}
                                            placeholder="Bullet point"
                                            className="flex-1 text-sm"
                                            style={{ fontFamily: 'serif' }}
                                        />
                                        {work.bullets.length > 1 && (
                                            <div className="ml-2 opacity-0 group-hover/bullet:opacity-100 transition-opacity">
                                                <DeleteButton
                                                    onClick={() => onDeleteBullet(work.id, index)}
                                                    size="sm"
                                                />
                                            </div>
                                        )}
                                    </div>
                                </li>
                            ))}
                        </ul>

                        {/* Add Bullet Button */}
                        <div className="mt-2 ml-6">
                            <AddButton
                                onClick={() => onAddBullet(work.id)}
                                label="Add Bullet Point"
                                size="sm"
                            />
                        </div>
                    </div>
                ))}
            </div>

            {/* Add Work Experience Button */}
            <div className="mt-4">
                <AddButton onClick={onAdd} label="Add Work Experience" />
            </div>
        </div>
    );
};

export default WorkExperienceSection;

