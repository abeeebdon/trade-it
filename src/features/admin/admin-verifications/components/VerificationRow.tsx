'use client';

import Link from 'next/link';
import { Check, Eye, X } from 'lucide-react';
import PressableBtn from '@/components/buttons/PressableBtn';
import { StatusPill } from '@/features/shops/components/StatusPill';
import { VerificationResp } from '../../types/verifications';
import { formatDateToMM } from '@/lib/func';
import type { VerificationAction } from './VerificationActionModal';

interface VerificationRowProps {
  b: VerificationResp;
  onAction: (action: VerificationAction) => void;
}

const VerificationRow = ({ b, onAction }: VerificationRowProps) => {
  return (
    <tr>
      <td>
        <Link
          href={{
            pathname: '/admin/verifications/details',
            query: { id: b.id },
          }}
          title="View details"
          className="font-medium text-text transition-colors hover:text-primary block hover:underline"
        >
          {b.businessName}
        </Link>
      </td>

      <td>
        <p className="text-text">{b.businessType}</p>
      </td>
      <td>{b.country}</td>

      <td className="text-sm text-text">{b.directorName || '—'}</td>

      <td>
        <StatusPill status={b.kycStatus} />
      </td>

      <td>
        <StatusPill status={b.kybStatus} />
      </td>

      <td className="whitespace-nowrap text-[12px] text-muted">
        {formatDateToMM(b.submittedAt)}
      </td>

      <td>
        <div className="flex items-center justify-end gap-1">
          <PressableBtn
            title=""
            ariaLabel={`Accept ${b.businessName}`}
            handleClick={() => onAction('approve')}
            leftComponent={<Check size={15} />}
            className="rounded p-1.5 text-muted transition-colors hover:bg-success/10 hover:text-success"
          />
          <Link
            href={{
              pathname: '/admin/verifications/details',
              query: { id: b.id },
            }}
            title="View details"
            className="rounded p-1.5 text-muted transition-colors hover:bg-primary hover:text-text"
          >
            <Eye size={18} />
          </Link>
          <PressableBtn
            title=""
            ariaLabel={`Reject ${b.businessName}`}
            handleClick={() => onAction('reject')}
            leftComponent={<X size={15} />}
            className="rounded p-1.5 text-muted transition-colors hover:bg-danger/10 hover:text-danger"
          />
        </div>
      </td>
    </tr>
  );
};

export default VerificationRow;
