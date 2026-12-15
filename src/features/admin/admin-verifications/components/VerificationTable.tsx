'use client';

import { useState } from 'react';
import { VerificationResp } from '../../types/verifications';
import VerificationRow from './VerificationRow';
import VerificationActionModal, {
  type VerificationAction,
} from './VerificationActionModal';

interface VerificationTableProps {
  items: VerificationResp[];
  isPending: boolean;
}

interface PendingAction {
  verification: VerificationResp;
  action: VerificationAction;
}

const VerificationTable = ({ items, isPending }: VerificationTableProps) => {
  const [pendingAction, setPendingAction] = useState<PendingAction | null>(
    null,
  );

  return (
    <>
      <div className="overflow-hidden">
        <div className="overflow-x-auto hide-scrollbar">
          <table className="helix-table min-w-225">
            <thead>
              <tr>
                <th>Business</th>
                <th>Type</th>
                <th>Country</th>
                <th>Director</th>
                <th>KYC</th>
                <th>KYB</th>
                <th>Submitted</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {isPending ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i} className="animate-pulse">
                    {Array.from({ length: 8 }).map((__, j) => (
                      <td key={j}>
                        <div className="h-3 w-full rounded bg-border-soft" />
                      </td>
                    ))}
                  </tr>
                ))
              ) : items.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-muted">
                    No pending verifications.
                  </td>
                </tr>
              ) : (
                items.map((b) => (
                  <VerificationRow
                    key={b.id}
                    b={b}
                    onAction={(action) =>
                      setPendingAction({ verification: b, action })
                    }
                  />
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {pendingAction && (
        <VerificationActionModal
          verification={pendingAction.verification}
          action={pendingAction.action}
          onClose={() => setPendingAction(null)}
        />
      )}
    </>
  );
};

export default VerificationTable;
