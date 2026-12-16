import type { ComplianceDocumentStatus } from './types/compliance';

export const getComplianceScorePercentage = (score: number, maxScore = 100) => {
  if (!maxScore) return 0;
  return Math.max(0, Math.min(100, Math.round((score / maxScore) * 100)));
};

/** Returns true when the given expiry date is before today. */
export const isDocumentExpired = (expiryDate?: string | null) => {
  if (!expiryDate) return false;

  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(
    2,
    '0',
  )}-${String(now.getDate()).padStart(2, '0')}`;

  return expiryDate.slice(0, 10) < today;
};

/**
 * Resolves a document status:
 * - `expired` when today is past the expiry date
 * - the review override (`approved` / `rejected`) when reviewed
 * - `pending` otherwise
 */
export const resolveComplianceDocumentStatus = (
  expiryDate?: string | null,
  override?: ComplianceDocumentStatus,
): ComplianceDocumentStatus => {
  if (isDocumentExpired(expiryDate)) return 'expired';
  return override ?? 'pending';
};

export const formatComplianceScore = (score: number, maxScore = 100) =>
  `${score}/${maxScore}`;
