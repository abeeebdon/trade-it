import { cn } from '@/lib/cn';

export function FinanceAccountStatusPill({
  suspended,
}: {
  suspended: boolean;
}) {
  return (
    <span
      className={cn(
        'helix-status',
        suspended ? 'helix-status-danger' : 'helix-status-ok',
      )}
    >
      {suspended ? 'Suspended' : 'Active'}
    </span>
  );
}
