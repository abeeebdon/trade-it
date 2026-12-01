'use client';

import { useState } from 'react';
import { Check, X } from 'lucide-react';
import Modal from '@/components/ui/Modal';
import PressableBtn from '@/components/buttons/PressableBtn';
import { VerificationResp } from '../../types/verifications';
import {
  useApproveVerification,
  useRejectVerification,
} from '../hooks/useGetAdminVerifications';

export type VerificationAction = 'approve' | 'reject';

interface VerificationActionModalProps {
  verification: VerificationResp;
  action: VerificationAction;
  onClose: () => void;
}

const VerificationActionModal = ({
  verification,
  action,
  onClose,
}: VerificationActionModalProps) => {
  const [note, setNote] = useState('');
  const { mutate: approve, isPending: isApproving } = useApproveVerification();
  const { mutate: reject, isPending: isRejecting } = useRejectVerification();

  const isReject = action === 'reject';
  const isLoading = isApproving || isRejecting;
  const canSubmit = !isReject || note.trim().length > 0;

  const handleConfirm = () => {
    if (!canSubmit || isLoading) return;

    const payload = { id: verification.id, data: { note: note.trim() } };

    if (isReject) {
      reject(payload, { onSuccess: onClose });
    } else {
      approve(payload, { onSuccess: onClose });
    }
  };

  return (
    <Modal
      onClose={onClose}
      title={isReject ? 'Reject verification' : 'Approve verification'}
      maxWidth="max-w-lg"
    >
      <div className="space-y-4">
        <p className="text-sm text-muted">
          {isReject ? 'Reject' : 'Approve'}{' '}
          <span className="font-medium text-text">
            {verification.businessName}
          </span>
          {isReject
            ? '. The applicant will be notified with the note below.'
            : '. You can optionally include a note for the applicant.'}
        </p>

        <div>
          <label htmlFor="verification-note" className="helix-label">
            Note to applicant {isReject ? '' : '(optional)'}
          </label>
          <textarea
            id="verification-note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={4}
            placeholder={
              isReject ? 'Reason for rejection...' : 'Optional note...'
            }
            className="helix-input h-28 w-full resize-none"
          />
          {isReject && (
            <p className="mt-1 text-xs text-muted">
              A reason is required when rejecting a verification.
            </p>
          )}
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          <button
            type="button"
            onClick={onClose}
            disabled={isLoading}
            className="helix-btn-secondary flex-1 disabled:pointer-events-none disabled:opacity-50"
          >
            Cancel
          </button>

          <PressableBtn
            title={isReject ? 'Reject verification' : 'Approve verification'}
            handleClick={handleConfirm}
            loading={isLoading}
            disabled={!canSubmit}
            className={
              isReject
                ? 'helix-btn-secondary flex-1 justify-center border-danger! text-danger! disabled:pointer-events-none disabled:opacity-50'
                : 'helix-btn-primary flex-1 justify-center disabled:pointer-events-none disabled:opacity-50'
            }
          />
        </div>
      </div>
    </Modal>
  );
};

export default VerificationActionModal;
