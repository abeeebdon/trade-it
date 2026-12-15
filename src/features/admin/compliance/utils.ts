export const getComplianceScorePercentage = (score: number, maxScore = 100) => {
  if (!maxScore) return 0;
  return Math.max(0, Math.min(100, Math.round((score / maxScore) * 100)));
};

export const formatComplianceScore = (score: number, maxScore = 100) =>
  `${score}/${maxScore}`;
