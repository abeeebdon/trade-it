import { CheckCircle2, Eye, XCircle } from 'lucide-react';

import DocumentActionsMenu from '@/components/DocumentActionsMenu';
import { StatusPill } from '@/features/shops/components/StatusPill';
import { formatDateToMM } from '@/lib/func';

import type { ComplianceDocument } from '../types/compliance';

type ComplianceTableRowProps = {
  document: ComplianceDocument;
  status: string;
  onView: () => void;
  onApprove: () => void;
  onReject: () => void;
};

const ComplianceTableRow = ({
  document,
  status,
  onView,
  onApprove,
  onReject,
}: ComplianceTableRowProps) => {
  return (
    <tr>
      <td>
        <div className="flex items-center gap-2">
          <span>{document.documentType}</span>
        </div>
      </td>
      <td className="text-[12px]">{document.issuingAuthority || '—'}</td>
      <td className="font-mono text-[12px] text-muted">
        {document.issuedDate ? formatDateToMM(document.issuedDate) : '—'}
      </td>
      <td className="font-mono text-[12px]">
        {document.expiryDate ? formatDateToMM(document.expiryDate) : '—'}
      </td>
      <td>
        <StatusPill status={status} />
      </td>
      <td className="text-[12px]">
        <DocumentActionsMenu
          actions={[
            {
              label: 'View',
              icon: <Eye size={15} />,
              onClick: onView,
            },
            {
              label: 'Approve',
              icon: <CheckCircle2 size={15} className="text-[#1A7A6E]" />,
              onClick: onApprove,
              tone: 'success',
            },
            {
              label: 'Reject',
              icon: <XCircle size={15} className="text-[#E74C3C]" />,
              onClick: onReject,
              tone: 'danger',
            },
          ]}
        />
      </td>
    </tr>
  );
};

export default ComplianceTableRow;
