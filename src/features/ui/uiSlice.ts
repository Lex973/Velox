import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { SectionId } from '@/lib/content';

type UiState = {
  activeSection: SectionId;
  isMobileMenuOpen: boolean;
  isScrolled: boolean;
  showBackToTop: boolean;
};

const initialState: UiState = {
  activeSection: 'hero',
  isMobileMenuOpen: false,
  isScrolled: false,
  showBackToTop: false,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setActiveSection(state, action: PayloadAction<SectionId>) {
      state.activeSection = action.payload;
    },
    setMobileMenuOpen(state, action: PayloadAction<boolean>) {
      state.isMobileMenuOpen = action.payload;
    },
    setScrollState(
      state,
      action: PayloadAction<{ isScrolled: boolean; showBackToTop: boolean }>,
    ) {
      state.isScrolled = action.payload.isScrolled;
      state.showBackToTop = action.payload.showBackToTop;
    },
  },
});

export const { setActiveSection, setMobileMenuOpen, setScrollState } = uiSlice.actions;
export const uiReducer = uiSlice.reducer;
