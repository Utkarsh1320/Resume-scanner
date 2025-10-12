import React from 'react';
import { FolderGit2 } from 'lucide-react';
import { SectionTitle } from './SectionTitle';
import { EditableField } from './EditableField';
import { AddButton } from './AddButton';
import { DeleteButton } from './DeleteButton';
import type { ProjectExperience } from '@/types/resumeEditorTypes';

interface ProjectExperienceSectionProps {
    projectExperience: ProjectExperience[];
    onAdd: () => void;
    onUpdate: (id: string, data: Partial<ProjectExperience>) => void;
    onDelete: (id: string) => void;
    onAddLine: (projectId: string) => void;
    onUpdateLine: (projectId: string, lineIndex: number, text: string) => void;
    onDeleteLine: (projectId: string, lineIndex: number) => void;
}

export const ProjectExperienceSection: React.FC<ProjectExperienceSectionProps> = ({
    projectExperience,
    onAdd,
    onUpdate,
    onDelete,
    onAddLine,
    onUpdateLine,
    onDeleteLine
}) => {
    return (
        <div className="mb-6">
            <SectionTitle icon={<FolderGit2 className="h-4 w-4" />}>
                Project Experience
            </SectionTitle>

            <div className="space-y-5">
                {projectExperience.map((project) => (
                    <div key={project.id} className="relative group">
                        {/* Delete Button */}
                        {projectExperience.length > 1 && (
                            <div className="absolute -right-2 -top-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                                <DeleteButton onClick={() => onDelete(project.id)} />
                            </div>
                        )}

                        <div className="flex justify-between items-start mb-1">
                            {/* Left side - Organization and Title */}
                            <div className="flex-1">
                                <EditableField
                                    value={project.organization}
                                    onChange={(value) => onUpdate(project.id, { organization: value })}
                                    placeholder="Organization Name"
                                    className="font-semibold text-gray-900 italic"
                                    style={{ fontFamily: 'serif' }}
                                />
                                <EditableField
                                    value={project.title}
                                    onChange={(value) => onUpdate(project.id, { title: value })}
                                    placeholder="Project Title"
                                    className="text-gray-700 italic text-sm"
                                    style={{ fontFamily: 'serif' }}
                                />
                            </div>

                            {/* Right side - Location and Dates */}
                            <div className="text-right ml-4">
                                <EditableField
                                    value={project.location}
                                    onChange={(value) => onUpdate(project.id, { location: value })}
                                    placeholder="City, State"
                                    className="text-gray-700 italic text-sm text-right"
                                    style={{ fontFamily: 'serif' }}
                                />
                                <EditableField
                                    value={`${project.startDate} - ${project.endDate}`}
                                    onChange={(value) => {
                                        const [start, end] = value.split(' - ');
                                        onUpdate(project.id, {
                                            startDate: start?.trim() || project.startDate,
                                            endDate: end?.trim() || project.endDate
                                        });
                                    }}
                                    placeholder="Start Date - End Date"
                                    className="text-gray-700 italic text-sm text-right"
                                    style={{ fontFamily: 'serif' }}
                                />
                            </div>
                        </div>

                        {/* Experience Lines */}
                        <ul className="list-disc list-inside space-y-1 ml-2">
                            {project.experiences.map((experience, index) => (
                                <li key={index} className="text-gray-700 text-sm flex items-start group/line">
                                    <span className="mr-1">•</span>
                                    <div className="flex-1 flex items-center">
                                        <EditableField
                                            value={experience}
                                            onChange={(value) => onUpdateLine(project.id, index, value)}
                                            placeholder="Experience description"
                                            className="flex-1 text-sm"
                                            style={{ fontFamily: 'serif' }}
                                        />
                                        {project.experiences.length > 1 && (
                                            <div className="ml-2 opacity-0 group-hover/line:opacity-100 transition-opacity">
                                                <DeleteButton
                                                    onClick={() => onDeleteLine(project.id, index)}
                                                    size="sm"
                                                />
                                            </div>
                                        )}
                                    </div>
                                </li>
                            ))}
                        </ul>

                        {/* Add Experience Line Button */}
                        <div className="mt-2 ml-6">
                            <AddButton
                                onClick={() => onAddLine(project.id)}
                                label="Add Experience"
                                size="sm"
                            />
                        </div>
                    </div>
                ))}
            </div>

            {/* Add Project Button */}
            <div className="mt-4">
                <AddButton onClick={onAdd} label="Add Project" />
            </div>
        </div>
    );
};

export default ProjectExperienceSection;

