'use client';

import { useState } from 'react';
import { CheckCircle2, Eye, FileText, XCircle } from 'lucide-react';

import DocumentActionsMenu from '@/components/DocumentActionsMenu';
import WarningModal from '@/components/modals/WarningModal';
import { StatusPill } from '@/features/shops/components/StatusPill';
import { formatDateToMM } from '@/lib/func';

import type {
  ComplianceDocument,
  ComplianceDocumentStatus,
  ExporterComplianceVault,
} from '../types/compliance';
import { resolveComplianceDocumentStatus } from '../utils';
import ComplianceTableRow from './ComplianceTableRow';
import RejectionModal from './RejectionModal';

const DEFAULT_DOCUMENT_URL =
  'https://jompstart.us-southeast-1.linodeobjects.com/products/16b216a5-b733-446e-861c-f18e57ef8bc6_img.jpeg';

type DocumentAction = {
  document: ComplianceDocument;
  action: 'approve' | 'reject';
};

export function ComplianceDocumentVault({
  compliance,
}: {
  compliance: ExporterComplianceVault;
}) {
  const documents = compliance.documents;
  const [statusOverrides, setStatusOverrides] = useState<
    Record<string, ComplianceDocumentStatus>
  >({});
  const [pendingAction, setPendingAction] = useState<DocumentAction | null>(
    null,
  );
  const [showError, setShowError] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');

  const isReject = pendingAction?.action === 'reject';
  const reasonRequired = isReject && !rejectionReason.trim();

  const getStatus = (document: ComplianceDocument) =>
    resolveComplianceDocumentStatus(
      document.expiryDate,
      statusOverrides[String(document.id)],
    );

  const openActionModal = (
    document: ComplianceDocument,
    action: DocumentAction['action'],
  ) => {
    setRejectionReason('');
    setPendingAction({ document, action });
  };

  const closeActionModal = () => {
    setPendingAction(null);
    setRejectionReason('');
  };

  const handleView = (document: ComplianceDocument) => {
    window.open(
      document.documentPath || DEFAULT_DOCUMENT_URL,
      '_blank',
      'noopener,noreferrer',
    );
  };

  const handleConfirmAction = () => {
    if (!pendingAction) return;
    const { document, action } = pendingAction;

    if (action === 'reject' && !rejectionReason.trim()) {
      setShowError(true);
      return;
    }

    setStatusOverrides((prev) => ({
      ...prev,
      [String(document.id)]: action === 'approve' ? 'approved' : 'rejected',
    }));
    closeActionModal();
  };

  return (
    <div className="w-full border-border rounded border">
      <div className="overflow-hidden">
        <div className="px-5 py-4 border-b border-[#1A7A6E]/20">
          <div className="helix-label">Document Vault</div>
          <div className="helix-h3 mt-1">
            {compliance.documentCount} document(s)
          </div>
        </div>

        {documents.length === 0 ? (
          <div className="p-10 text-center text-muted">
            <p>No compliance documents submitted yet.</p>
          </div>
        ) : (
          <>
            {/* Desktop table */}
            <div className="hidden sm:block overflow-x-auto">
              <table className="helix-table">
                <thead>
                  <tr>
                    <th>Type</th>
                    <th>Authority</th>
                    <th>Issued</th>
                    <th>Expiry</th>
                    <th>Status</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {documents.map((d) => (
                    <ComplianceTableRow
                      key={String(d.id)}
                      document={d}
                      status={getStatus(d)}
                      onView={() => handleView(d)}
                      onApprove={() => openActionModal(d, 'approve')}
                      onReject={() => openActionModal(d, 'reject')}
                    />
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <div className="sm:hidden divide-y divide-[#1A7A6E]/10">
              {documents.map((d) => (
                <div key={String(d.id)} className="p-4 space-y-2">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2 min-w-0">
                      <FileText
                        size={16}
                        className="text-primary shrink-0 mt-0.5"
                      />
                      <div className="min-w-0">
                        <div className="font-medium text-[13px] truncate">
                          {d.documentType}
                        </div>
                        <div className="text-[11px] text-muted truncate">
                          {d.issuingAuthority || '—'}
                        </div>
                      </div>
                    </div>
                    <StatusPill status={getStatus(d)} />
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pl-6 text-[11px] font-mono text-muted">
                    <span>
                      Issued{' '}
                      <span className="text-text">
                        {d.issuedDate ? formatDateToMM(d.issuedDate) : '—'}
                      </span>
                    </span>
                    <span>
                      Expiry{' '}
                      <span
                        className={
                          getStatus(d) === 'expired'
                            ? 'text-[#E74C3C]'
                            : getStatus(d) === 'expiring_soon'
                              ? 'text-primary'
                              : 'text-text'
                        }
                      >
                        {d.expiryDate ? formatDateToMM(d.expiryDate) : '—'}
                      </span>
                    </span>
                    <div className="ml-auto">
                      <DocumentActionsMenu
                        actions={[
                          {
                            label: 'View',
                            icon: <Eye size={15} />,
                            onClick: () => handleView(d),
                          },
                          {
                            label: 'Approve',
                            icon: (
                              <CheckCircle2
                                size={15}
                                className="text-[#1A7A6E]"
                              />
                            ),
                            onClick: () => openActionModal(d, 'approve'),
                            tone: 'success',
                          },
                          {
                            label: 'Reject',
                            icon: (
                              <XCircle size={15} className="text-[#E74C3C]" />
                            ),
                            onClick: () => openActionModal(d, 'reject'),
                            tone: 'danger',
                          },
                        ]}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      <WarningModal
        open={Boolean(pendingAction)}
        onClose={closeActionModal}
        onConfirm={handleConfirmAction}
        // confirmDisabled={reasonRequired}
        label={
          pendingAction?.action === 'reject'
            ? 'Reject document'
            : 'Approve document'
        }
        btnText={pendingAction?.action === 'reject' ? 'Reject' : 'Approve'}
        text={
          pendingAction
            ? `Are you sure you want to ${pendingAction.action} "${pendingAction.document.documentType}"?`
            : ''
        }
      >
        {isReject && (
          <RejectionModal
            setShowError={setShowError}
            showError={showError}
            value={rejectionReason}
            onChange={setRejectionReason}
          />
        )}
      </WarningModal>
    </div>
  );
}
