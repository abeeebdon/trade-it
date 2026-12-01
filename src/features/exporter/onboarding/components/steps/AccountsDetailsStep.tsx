'use client';

import VerificationApprovedCard from '../VerificationApprovedCard';
import { AwaitingKycCard, UnderReviewCard } from './StatusCards';
import type { OnboardingRespType } from '../../types/exporterOnboardingtypes';

interface AccountsDetailsStepProps {
  biz: OnboardingRespType;
  isApproved: boolean;
  isUnderReview: boolean;
}

export default function AccountsDetailsStep({
  biz,
  isApproved,
  isUnderReview,
}: AccountsDetailsStepProps) {
  if (isApproved) {
    return <VerificationApprovedCard biz={biz} />;
  }

  if (isUnderReview) {
    return <UnderReviewCard />;
  }

  return <AwaitingKycCard />;
}
