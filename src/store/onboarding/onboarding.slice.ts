import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Officer } from '@/features/exporter/onboarding/types/validation';
import type { KycForm } from '@/features/exporter/types/exporter';

/**
 * Draft state for the exporter onboarding wizard.
 *
 * Every step writes its form values here, so moving between steps, refreshing
 * the page, or losing the network mid-submit never drops what the user typed.
 * The final payload is assembled from these drafts by the last step.
 */
export interface OnboardingState {
  step: number;
  officer: Partial<Officer> | null;
  businessProfile: Partial<KycForm> | null;
}

const initialState: OnboardingState = {
  step: 1,
  officer: null,
  businessProfile: null,
};

const onboardingSlice = createSlice({
  name: 'onboarding',
  initialState,
  reducers: {
    setOnboardingStep(state, action: PayloadAction<number>) {
      state.step = action.payload;
    },
    /** Step 1 — personal details draft. */
    saveOfficerDraft(state, action: PayloadAction<Partial<Officer>>) {
      state.officer = { ...state.officer, ...action.payload };
    },
    /** Step 2 — business profile draft, kept while the submit is in flight. */
    saveBusinessProfileDraft(state, action: PayloadAction<Partial<KycForm>>) {
      state.businessProfile = { ...state.businessProfile, ...action.payload };
    },
    /** Clears the wizard once the backend has accepted the submission. */
    resetOnboardingDraft(state) {
      state.step = 1;
      state.officer = null;
      state.businessProfile = null;
    },
  },
});

export const {
  setOnboardingStep,
  saveOfficerDraft,
  saveBusinessProfileDraft,
  resetOnboardingDraft,
} = onboardingSlice.actions;

export const onboardingReducer = onboardingSlice.reducer;

// ---- Selectors -----------------------------------------------------------

export const selectOnboardingStep = (state: { onboarding: OnboardingState }) =>
  state.onboarding.step;

export const selectOfficerDraft = (state: { onboarding: OnboardingState }) =>
  state.onboarding.officer;

export const selectBusinessProfileDraft = (state: {
  onboarding: OnboardingState;
}) => state.onboarding.businessProfile;
