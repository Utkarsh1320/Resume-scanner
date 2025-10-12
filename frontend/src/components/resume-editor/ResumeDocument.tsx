import React from 'react';
import { ResumeHeader } from './ResumeHeader';
import { EducationSection } from './EducationSection';
import { WorkExperienceSection } from './WorkExperienceSection';
import { ProjectExperienceSection } from './ProjectExperienceSection';
import { useResumeEditor } from '@/hooks/useResumeEditor';

export const ResumeDocument: React.FC = () => {
    const {
        resumeData,
        updateHeader,
        addEducation,
        updateEducation,
        deleteEducation,
        addWorkExperience,
        updateWorkExperience,
        deleteWorkExperience,
        addBulletPoint,
        updateBulletPoint,
        deleteBulletPoint,
        addProjectExperience,
        updateProjectExperience,
        deleteProjectExperience,
        addProjectLine,
        updateProjectLine,
        deleteProjectLine
    } = useResumeEditor();

    if (!resumeData) {
        return null;
    }

    const handleAddEducation = () => {
        const newEducation = {
            id: `edu-${Date.now()}`,
            university: 'University',
            degree: 'Degree',
            location: 'City, State',
            graduationDate: 'Graduation Date: Date'
        };
        addEducation(newEducation);
    };

    const handleAddWorkExperience = () => {
        const newWork = {
            id: `work-${Date.now()}`,
            company: 'Company',
            jobTitle: 'Job title',
            location: 'City, State',
            startDate: 'Start Date',
            endDate: 'Finish Date',
            bullets: ['Bullet point 1']
        };
        addWorkExperience(newWork);
    };

    const handleAddProject = () => {
        const newProject = {
            id: `proj-${Date.now()}`,
            organization: 'Organization',
            title: 'Title',
            location: 'City, State',
            startDate: 'Start Date',
            endDate: 'Finish Date',
            experiences: ['Experience 1']
        };
        addProjectExperience(newProject);
    };

    const handleAddBullet = (workId: string) => {
        addBulletPoint(workId, 'Bullet point');
    };

    const handleAddProjectLine = (projectId: string) => {
        addProjectLine(projectId, 'Experience');
    };

    return (
        <div className="bg-white shadow-2xl rounded-lg p-12 min-h-[1056px] max-w-[816px] mx-auto" style={{ fontFamily: 'serif' }}>
            {/* Resume Header */}
            <ResumeHeader
                header={resumeData.header}
                onUpdate={updateHeader}
            />

            {/* Education Section */}
            <EducationSection
                education={resumeData.education}
                onAdd={handleAddEducation}
                onUpdate={updateEducation}
                onDelete={deleteEducation}
            />

            {/* Work Experience Section */}
            <WorkExperienceSection
                workExperience={resumeData.workExperience}
                onAdd={handleAddWorkExperience}
                onUpdate={updateWorkExperience}
                onDelete={deleteWorkExperience}
                onAddBullet={handleAddBullet}
                onUpdateBullet={updateBulletPoint}
                onDeleteBullet={deleteBulletPoint}
            />

            {/* Project Experience Section */}
            <ProjectExperienceSection
                projectExperience={resumeData.projectExperience}
                onAdd={handleAddProject}
                onUpdate={updateProjectExperience}
                onDelete={deleteProjectExperience}
                onAddLine={handleAddProjectLine}
                onUpdateLine={updateProjectLine}
                onDeleteLine={deleteProjectLine}
            />
        </div>
    );
};

export default ResumeDocument;

