import { configureStore } from "@reduxjs/toolkit"
import authSlice from '@/store/slice/authSlice';
import resumeDetailsSlice from '@/store/slice/resumeDetailsSlice';

export const store = configureStore({
    reducer: {
        auth: authSlice,
        resumeDetails: resumeDetailsSlice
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