import { FileText } from 'lucide-react';

import { StatusPill } from '@/features/shops/components/StatusPill';
import { formatDateToMM } from '@/lib/func';

import type { ExporterComplianceVault } from '../types/compliance';

export function ComplianceDocumentVault({
  compliance,
}: {
  compliance: ExporterComplianceVault;
}) {
  const documents = compliance.documents;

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
                    <tr key={String(d.id)} data-testid={`doc-${d.id}`}>
                      <td>
                        <div className="flex items-center gap-2">
                          <FileText
                            size={16}
                            className="text-primary shrink-0"
                          />
                          <span>{d.documentType}</span>
                        </div>
                      </td>
                      <td className="text-[12px]">
                        {d.issuingAuthority || '—'}
                      </td>
                      <td className="font-mono text-[12px] text-muted">
                        {d.issuedDate ? formatDateToMM(d.issuedDate) : '—'}
                      </td>
                      <td className="font-mono text-[12px]">
                        {d.expiryDate ? formatDateToMM(d.expiryDate) : '—'}
                      </td>
                      <td>
                        <StatusPill status={d.status} />
                      </td>
                      <td className="text-[12px]">
                        <a
                          href="https://jompstart.us-southeast-1.linodeobjects.com/products/16b216a5-b733-446e-861c-f18e57ef8bc6_img.jpeg"
                          target="_blank"
                          rel="noreferrer"
                          className="text-primary text-xs hover:underline"
                        >
                          View
                        </a>
                      </td>
                    </tr>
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
                    <StatusPill status={d.status} />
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
                          d.status === 'expired'
                            ? 'text-[#E74C3C]'
                            : d.status === 'expiring_soon'
                              ? 'text-primary'
                              : 'text-text'
                        }
                      >
                        {d.expiryDate ? formatDateToMM(d.expiryDate) : '—'}
                      </span>
                    </span>
                    <a
                      href={d.documentPath}
                      target="_blank"
                      rel="noreferrer"
                      className="text-primary text-xs font-sans hover:underline"
                    >
                      View
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
