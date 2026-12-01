'use client';

import BusinessSummaryCard from '../BusinessSummaryCard';
import KycKybForm from '../KycKybForm';
import { UnderReviewCard } from './StatusCards';
import type { OnboardingRespType } from '../../types/exporterOnboardingtypes';

interface BusinessProfileStepProps {
  biz: OnboardingRespType;
  isApproved: boolean;
  isUnderReview: boolean;
  onSubmit: () => void;
}

export default function BusinessProfileStep({
  biz,
  isApproved,
  isUnderReview,
  onSubmit,
}: BusinessProfileStepProps) {
  return (
    <>
      <BusinessSummaryCard biz={biz} />

      {!isApproved &&
        (isUnderReview ? (
          <UnderReviewCard />
        ) : (
          <KycKybForm biz={biz} onSubmit={onSubmit} />
        ))}
    </>
  );
}
