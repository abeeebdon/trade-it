'use client';

import type { OnboardingStep } from '../../types/exporter';
import { useGetExporterOnboardingDetails } from '../hooks/useGetOnboarding';
import { LogoLoader } from '@/components/loading';
import OnboardingStepper from '../components/OnboardingStepper';
import PersonalDetailsStep from '../components/steps/PersonalDetailsStep';
import BusinessProfileStep from '../components/steps/BusinessProfileStep';
import AccountsDetailsStep from '../components/steps/AccountsDetailsStep';
import { useAppDispatch, useAppSelector } from '@/hooks/store/store';
import {
  selectOnboardingStep,
  setOnboardingStep,
} from '@/store/onboarding/onboarding.slice';

export default function Onboarding() {
  const { data, isPending } = useGetExporterOnboardingDetails();
  const dispatch = useAppDispatch();
  const currentStep = useAppSelector(selectOnboardingStep);

  // One status drives every branch below.
  const status = data?.verification?.overallStatus;
  const isUnderReview = status === 'under_review';
  const isApproved = status === 'approved';

  // 1 → no business profile, 2 → awaiting KYC/KYB, 3 → submitted, 4 → approved.
  const officers = data?.businessProfile?.officers ?? [];
  const businessProfile = data?.businessProfile;
  const hasOfficers = officers.length > 0;
  const hasBusinessProfile = Boolean(businessProfile?.businessName);

  const handleStepClick = (n: number) => {
    dispatch(setOnboardingStep(n));
  };

  const steps: OnboardingStep[] = [
    {
      label: 'Personal Details',
      done: hasOfficers,
    },
    {
      label: 'Business Profile',
      done: hasBusinessProfile,
    },

    {
      label: 'Accounts Details',
      done: isApproved,
    },
  ];

  return (
    <>
      <div className="max-w-4xl h-full flex flex-col min-[800px]:flex-row min-[800px]:flex-nowrap gap-5">
        <OnboardingStepper
          steps={steps}
          currentStep={currentStep}
          maxStep={5}
          setCurrentStep={handleStepClick}
        />

        <section className="w-full min-w-0 flex-1 md:mt-16 space-y-6">
          {isPending || !data ? (
            <article className="helix-card p-5 min-h-60 flex items-center justify-center">
              <LogoLoader />
            </article>
          ) : (
            <>
              {currentStep === 1 && (
                <PersonalDetailsStep
                  officers={officers}
                  onNext={() => handleStepClick(2)}
                />
              )}

              {currentStep === 2 && (
                <BusinessProfileStep
                  biz={data}
                  isApproved={isApproved}
                  isUnderReview={isUnderReview}
                  onSubmit={() => handleStepClick(3)}
                />
              )}

              {currentStep === 3 && (
                <AccountsDetailsStep
                  biz={data}
                  isApproved={isApproved}
                  isUnderReview={isUnderReview}
                />
              )}
            </>
          )}
        </section>
      </div>
    </>
  );
}
