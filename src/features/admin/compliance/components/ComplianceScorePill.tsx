import { cn } from '@/lib/cn';

import { formatComplianceScore, getComplianceScorePercentage } from '../utils';

type ComplianceScorePillProps = {
  score: number;
  maxScore?: number;
};

export function ComplianceScorePill({
  score,
  maxScore = 100,
}: ComplianceScorePillProps) {
  const percentage = getComplianceScorePercentage(score, maxScore);
  const tone =
    percentage >= 80
      ? 'helix-status-ok'
      : percentage >= 50
        ? 'helix-status-warn'
        : 'helix-status-danger';

  return (
    <span className={cn('helix-status', tone)}>
      {formatComplianceScore(score, maxScore)}
    </span>
  );
}
