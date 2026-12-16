'use client';
import { useMemo } from 'react';
import DisputeCardSkeleton from '../../components/DisputeCardSkeleton';
import VerificationCard from '../../components/VerificationCard';
import { useGetVerificationQueue } from '../hooks/useGetAdminVerifications';
import { VerificationResp } from '../../types/verifications';
import VerificationTable from '../components/VerificationTable';

export default function AdminVerifications() {
  const { isPending, data } = useGetVerificationQueue();
  const verificationLists: VerificationResp[] = useMemo(() => {
    return data ? data.items : [];
  }, [data]);

  return (
    <main>
      <header className="mb-5">
        <h2 className="helix-h2">Verification Queue</h2>
      </header>
      <div className="md:hidden">
        {isPending ? (
          <div className="space-y-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <DisputeCardSkeleton key={i} />
            ))}
          </div>
        ) : verificationLists.length === 0 ? (
          <div className="helix-card p-12 text-center text-muted">
            No pending verifications.
          </div>
        ) : (
          <div className="space-y-4">
            {verificationLists.map((b) => (
              <VerificationCard key={b.id} b={b} />
            ))}
          </div>
        )}
      </div>

      {/* Desktop: table view */}
      <div className="hidden md:block">
        <VerificationTable items={verificationLists} isPending={isPending} />
      </div>
    </main>
  );
}
