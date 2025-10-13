import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '@/store/store';
import { 
  fetchUserResumes, 
  deleteUserResume, 
  updateResumeStatus,
  clearError
} from '@/store/slice/userResumesSlice';

export const useUserResumes = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { resumes, isLoading, error, lastFetched } = useSelector(
    (state: RootState) => state.userResumes
  );

  // Fetch resumes only on first mount if never fetched before
  useEffect(() => {
    if (!lastFetched) {
      dispatch(fetchUserResumes());
    }
  }, [dispatch, lastFetched]);

  const handleDeleteResume = async (id: string) => {
    await dispatch(deleteUserResume(id));
    dispatch(fetchUserResumes()); // Refetch to sync with server
  };

  const handleStatusChange = async (id: string, status: 'applied' | 'in-progress' | 'rejected') => {
    await dispatch(updateResumeStatus({ id, status }));
    dispatch(fetchUserResumes()); // Refetch to sync with server
  };

  const refreshResumes = () => {
    dispatch(fetchUserResumes());
  };

  const clearErrorState = () => {
    dispatch(clearError());
  };

  return {
    resumes,
    isLoading,
    error,
    lastFetched,
    handleDeleteResume,
    handleStatusChange,
    refreshResumes,
    clearErrorState
  };
};

