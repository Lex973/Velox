import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '@/app/store';
import {
  initialLeadFormValues,
  submitLeadRequest,
  validateField,
  validateForm,
  type LeadFormErrors,
  type LeadFormValues,
} from '@/lib/form';
import { trackFormSubmit } from '@/lib/analytics';

type FormState = {
  values: LeadFormValues;
  touched: Partial<Record<keyof LeadFormValues, boolean>>;
  errors: LeadFormErrors;
  status: 'idle' | 'submitting' | 'success' | 'error';
  submitError: string;
};

const initialState: FormState = {
  values: initialLeadFormValues,
  touched: {},
  errors: {},
  status: 'idle',
  submitError: '',
};

export const submitLeadForm = createAsyncThunk<
  void,
  void,
  { state: RootState; rejectValue: string }
>('form/submitLeadForm', async (_, { getState, rejectWithValue }) => {
  const { values } = getState().form;
  const errors = validateForm(values);

  if (Object.keys(errors).length > 0) {
    return rejectWithValue('Заполните обязательные поля корректно.');
  }

  try {
    await submitLeadRequest(values);
    trackFormSubmit();
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? error.message : 'Ошибка отправки. Попробуйте позже.',
    );
  }
});

const formSlice = createSlice({
  name: 'form',
  initialState,
  reducers: {
    updateField(
      state,
      action: PayloadAction<{ field: keyof LeadFormValues; value: string | boolean }>,
    ) {
      const { field, value } = action.payload;
      state.values[field] = value as never;

      if (state.touched[field]) {
        const error = validateField(field, value);
        if (error) {
          state.errors[field] = error;
        } else {
          delete state.errors[field];
        }
      }
    },
    touchField(state, action: PayloadAction<keyof LeadFormValues>) {
      const field = action.payload;
      state.touched[field] = true;

      const error = validateField(field, state.values[field]);
      if (error) {
        state.errors[field] = error;
      } else {
        delete state.errors[field];
      }
    },
    touchAllFields(state) {
      (Object.keys(state.values) as Array<keyof LeadFormValues>).forEach((field) => {
        state.touched[field] = true;
      });
      state.errors = validateForm(state.values);
    },
    resetForm(state) {
      state.values = initialLeadFormValues;
      state.touched = {};
      state.errors = {};
      state.status = 'idle';
      state.submitError = '';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitLeadForm.pending, (state) => {
        state.status = 'submitting';
        state.submitError = '';
      })
      .addCase(submitLeadForm.fulfilled, (state) => {
        state.status = 'success';
      })
      .addCase(submitLeadForm.rejected, (state, action) => {
        state.status = 'error';
        state.submitError = action.payload ?? 'Ошибка отправки. Попробуйте позже.';
      });
  },
});

export const { updateField, touchField, touchAllFields, resetForm } = formSlice.actions;
export const formReducer = formSlice.reducer;
