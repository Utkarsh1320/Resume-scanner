import { configureStore } from "@reduxjs/toolkit"
import authSlice from '@/store/slice/authSlice';
import resumeDetailsSlice from '@/store/slice/resumeDetailsSlice';
import resumeEditorSlice from '@/store/slice/resumeEditorSlice';
import userResumesSlice from '@/store/slice/userResumesSlice';

export const store = configureStore({
    reducer: {
        auth: authSlice,
        resumeDetails: resumeDetailsSlice,
        resumeEditor: resumeEditorSlice,
        userResumes: userResumesSlice
    },
    middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch