import { useDispatch, useSelector } from 'react-redux';
import { type RootState, type AppDispatch } from '@/store/store';
import {
  openModal,
  closeModal,
  updateFormData,
  resetFormData,
  clearError,
  clearSuccess,
  setResumeFile,
  clearResumeFile,
  setSelectedResume,
  uploadResume,
  fetchExistingResumes
} from '@/store/slice/resumeDetailsSlice';

export const useResumeDetails = () => {
  const dispatch = useDispatch<AppDispatch>();
  const resumeDetails = useSelector((state: RootState) => state.resumeDetails);

  return {
    // State
    ...resumeDetails,
    
    // Actions
    openModal: () => dispatch(openModal()),
    closeModal: () => dispatch(closeModal()),
    updateFormData: (data: Partial<typeof resumeDetails.formData>) => dispatch(updateFormData(data)),
    resetFormData: () => dispatch(resetFormData()),
    clearError: () => dispatch(clearError()),
    clearSuccess: () => dispatch(clearSuccess()),
    setResumeFile: (file: File | null) => dispatch(setResumeFile(file)),
    clearResumeFile: () => dispatch(clearResumeFile()),
    setSelectedResume: (resume: string) => dispatch(setSelectedResume(resume)),
    uploadResume: (data: Parameters<typeof uploadResume>[0]) => dispatch(uploadResume(data)),
    fetchExistingResumes: () => dispatch(fetchExistingResumes()),
  };
};
