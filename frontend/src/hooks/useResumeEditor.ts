import { useDispatch, useSelector } from 'react-redux';
import { type RootState, type AppDispatch } from '@/store/store';
import {
  loadResumeData,
  saveResumeData,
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
  deleteProjectLine,
  clearError,
  resetEditor
} from '@/store/slice/resumeEditorSlice';

export const useResumeEditor = () => {
  const dispatch = useDispatch<AppDispatch>();
  const resumeEditor = useSelector((state: RootState) => state.resumeEditor);

  return {
    // State
    ...resumeEditor,
    
    // Async Actions
    loadResumeData: (resumeId: string) => dispatch(loadResumeData(resumeId)),
    saveResumeData: (resumeId: string, data: Parameters<typeof saveResumeData>[0]['data']) => 
      dispatch(saveResumeData({ resumeId, data })),
    
    // Header Actions
    updateHeader: (data: Parameters<typeof updateHeader>[0]) => dispatch(updateHeader(data)),
    
    // Education Actions
    addEducation: (data: Parameters<typeof addEducation>[0]) => dispatch(addEducation(data)),
    updateEducation: (id: string, data: Parameters<typeof updateEducation>[0]['data']) => 
      dispatch(updateEducation({ id, data })),
    deleteEducation: (id: string) => dispatch(deleteEducation(id)),
    
    // Work Experience Actions
    addWorkExperience: (data: Parameters<typeof addWorkExperience>[0]) => dispatch(addWorkExperience(data)),
    updateWorkExperience: (id: string, data: Parameters<typeof updateWorkExperience>[0]['data']) => 
      dispatch(updateWorkExperience({ id, data })),
    deleteWorkExperience: (id: string) => dispatch(deleteWorkExperience(id)),
    addBulletPoint: (workId: string, bullet: string) => dispatch(addBulletPoint({ workId, bullet })),
    updateBulletPoint: (workId: string, bulletIndex: number, text: string) => 
      dispatch(updateBulletPoint({ workId, bulletIndex, text })),
    deleteBulletPoint: (workId: string, bulletIndex: number) => 
      dispatch(deleteBulletPoint({ workId, bulletIndex })),
    
    // Project Experience Actions
    addProjectExperience: (data: Parameters<typeof addProjectExperience>[0]) => dispatch(addProjectExperience(data)),
    updateProjectExperience: (id: string, data: Parameters<typeof updateProjectExperience>[0]['data']) => 
      dispatch(updateProjectExperience({ id, data })),
    deleteProjectExperience: (id: string) => dispatch(deleteProjectExperience(id)),
    addProjectLine: (projectId: string, experience: string) => dispatch(addProjectLine({ projectId, experience })),
    updateProjectLine: (projectId: string, lineIndex: number, text: string) => 
      dispatch(updateProjectLine({ projectId, lineIndex, text })),
    deleteProjectLine: (projectId: string, lineIndex: number) => 
      dispatch(deleteProjectLine({ projectId, lineIndex })),
    
    // Utility Actions
    clearError: () => dispatch(clearError()),
    resetEditor: () => dispatch(resetEditor())
  };
};

