'use client';

import VerificationApprovedCard from '../VerificationApprovedCard';
import { AwaitingKycCard, UnderReviewCard } from './StatusCards';
import type { OnboardingRespType } from '../../types/exporterOnboardingtypes';

interface DocumentsStepProps {
  biz: OnboardingRespType;
  isApproved: boolean;
  isUnderReview: boolean;
}

export default function DocumentsStep({
  biz,
  isApproved,
  isUnderReview,
}: DocumentsStepProps) {
  if (isApproved) {
    return <VerificationApprovedCard biz={biz} />;
  }

  if (isUnderReview) {
    return <UnderReviewCard />;
  }

  return <AwaitingKycCard />;
}
