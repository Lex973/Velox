import { configureStore } from '@reduxjs/toolkit';
import { formReducer } from '@/features/form/formSlice';
import { uiReducer } from '@/features/ui/uiSlice';

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    form: formReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
