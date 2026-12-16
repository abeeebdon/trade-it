'use client';

import { useEffect, useMemo, useState } from 'react';
import { Eye, FileText, Pencil, Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { formatDateToMM } from '@/lib/func';
import { StatusPill } from '@/features/shops/components/StatusPill';
import { useHeader } from '@/context/HeaderContext';
import DocumentActionsMenu from '@/components/DocumentActionsMenu';
import { PageLoading } from '@/components/loading';
import WarningModal from '@/components/modals/WarningModal';
import ComplianceScoreCard from '../../components/ComplianceScoreCard';
import MissingDocsCard from '../components/MissingDocsCard';
import RequirementsCard from '../../components/RequirementsCard';
import AddDocModal from '../components/AddDocModal';
import { useGetCOmplianceStatus } from '../hooks/useGetCompliance';
import { ComplianceDocument, ComplianceVaultData } from '../types/compliance';

export default function Compliance() {
  const { setHeader } = useHeader();
  const { data, isPending } = useGetCOmplianceStatus();
  const [open, setOpen] = useState(false);
  const [updateDoc, setUpdateDoc] = useState<ComplianceDocument | null>(null);
  const [deleteDoc, setDeleteDoc] = useState<ComplianceDocument | null>(null);
  const [deletedIds, setDeletedIds] = useState<Record<string, boolean>>({});
  const complianceData: ComplianceVaultData = useMemo(() => {
    return data ? data : ({} as ComplianceVaultData);
  }, [data]);

  const documents = useMemo(
    () =>
      (complianceData.documents ?? []).filter((d) => !deletedIds[String(d.id)]),
    [complianceData.documents, deletedIds],
  );

  const openAddModal = () => {
    setUpdateDoc(null);
    setOpen(true);
  };

  const closeDocModal = () => {
    setOpen(false);
    setUpdateDoc(null);
  };

  const handleView = (document: ComplianceDocument) => {
    if (!document.documentPath) {
      toast.error('Document file is not available');
      return;
    }
    window.open(document.documentPath, '_blank', 'noopener,noreferrer');
  };

  const getDocumentActions = (document: ComplianceDocument) => [
    {
      label: 'View',
      icon: <Eye size={15} />,
      onClick: () => handleView(document),
    },
    {
      label: 'Update',
      icon: <Pencil size={15} />,
      onClick: () => {
        setUpdateDoc(document);
        setOpen(true);
      },
    },
    {
      label: 'Delete',
      icon: <Trash2 size={15} className="text-[#E74C3C]" />,
      onClick: () => setDeleteDoc(document),
      tone: 'danger' as const,
    },
  ];

  const handleConfirmDelete = () => {
    if (!deleteDoc) return;
    setDeletedIds((prev) => ({ ...prev, [String(deleteDoc.id)]: true }));
    toast.success('Document deleted');
    setDeleteDoc(null);
  };

  // ── Dynamic header with CTA button
  useEffect(() => {
    setHeader({
      title: 'Compliance Vault',
      kicker: 'Documents · Score · Alerts',
      action: (
        <button
          onClick={openAddModal}
          className="helix-btn-primary inline-flex items-center gap-2"
        >
          <Plus size={14} />
          <span className="hidden sm:inline">Add document</span>
          <span className="sm:hidden">Add</span>
        </button>
      ),
    });

    return () => {
      setHeader(null);
    };
  }, [setHeader]);

  // ── Loading skeleton
  if (isPending) {
    return <PageLoading />;
  }

  return (
    <section>
      <header className="mb-5">
        <h2 className="helix-h2">Compliance Vault</h2>
      </header>
      <article className="">
        <ComplianceScoreCard score={complianceData} />

        {/* ── Right col: document vault ── */}
        <div className="w-full mt-5 border-border rounded  border">
          <div className=" overflow-hidden">
            <div className="px-5 py-4 border-b border-[#1A7A6E]/20">
              <div className="helix-label">Document Vault</div>
              <div className="helix-h3 mt-1">
                {documents.length} document(s)
              </div>
            </div>

            {documents.length === 0 ? (
              <div className="p-10 space-y-5 text-center text-muted">
                <p>No documents uploaded yet.</p>
                <button
                  onClick={openAddModal}
                  className="helix-btn-primary inline-flex items-center gap-2"
                >
                  <Plus size={14} />
                  <span className="hidden sm:inline">Add document</span>
                  <span className="sm:hidden">Add</span>
                </button>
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
                        <tr key={d.id} data-testid={`doc-${d.id}`}>
                          <td>
                            <div className="flex items-center gap-2">
                              <FileText
                                size={16}
                                className="text-primary shrink-0"
                              />
                              <span>{d.documentType}</span>
                            </div>
                          </td>
                          <td className="text-[12px]">{d.issuingAuthority}</td>
                          <td className="font-mono text-[12px] text-muted">
                            {formatDateToMM(d.issuedDate)}
                          </td>
                          <td className="font-mono text-[12px]">
                            {formatDateToMM(d.expiryDate)}
                          </td>
                          <td>
                            <StatusPill status={d.status} />
                          </td>
                          <td>
                            <DocumentActionsMenu
                              actions={getDocumentActions(d)}
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile cards */}
                <div className="sm:hidden divide-y divide-[#1A7A6E]/10">
                  {documents.map((d) => (
                    <div key={d.id} className="p-4 space-y-2">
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
                              {d.fileName}
                            </div>
                          </div>
                        </div>
                        <DocumentActionsMenu actions={getDocumentActions(d)} />
                      </div>

                      <div className="flex items-center justify-between pl-6">
                        <div className="text-[12px] text-muted">
                          {d.issuingAuthority}
                        </div>
                        <StatusPill status={d.status} />
                      </div>

                      <div className="flex gap-4 pl-6 text-[11px] font-mono text-muted">
                        <span>
                          Issued:{' '}
                          <span className="text-text">
                            {formatDateToMM(d.issuedDate)}
                          </span>
                        </span>
                        <span>
                          Exp:{' '}
                          <span
                            className={
                              d.status === 'expired'
                                ? 'text-[#E74C3C]'
                                : d.status === 'expiring_soon'
                                  ? 'text-primary'
                                  : 'text-text'
                            }
                          >
                            {formatDateToMM(d.expiryDate)}
                          </span>
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </article>
      <article className="grid md:grid-cols-2 gap-5 mt-6">
        <MissingDocsCard score={complianceData?.missingDocuments ?? []} />
        {complianceData?.importGuides?.map((cat) => (
          <RequirementsCard key={cat.title} cat={cat} />
        ))}
      </article>

      {/* ── Add / update document modal ── */}
      {open && (
        <AddDocModal
          onClose={closeDocModal}
          document={updateDoc ?? undefined}
        />
      )}

      <WarningModal
        open={Boolean(deleteDoc)}
        onClose={() => setDeleteDoc(null)}
        onConfirm={handleConfirmDelete}
        label="Delete document"
        btnText="Delete"
        text={
          deleteDoc
            ? `Are you sure you want to delete "${deleteDoc.documentType}"?`
            : ''
        }
      />
    </section>
  );
}
