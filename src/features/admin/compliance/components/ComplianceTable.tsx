import Link from 'next/link';
import { Eye } from 'lucide-react';

import { cn } from '@/lib/cn';

import type { ComplianceExporter } from '../types/compliance';
import { ComplianceScorePill } from './ComplianceScorePill';

const headCell =
  'border-b border-border bg-bg px-3.5 py-2.5 font-mono text-[10px] font-medium tracking-[0.12em] text-muted uppercase whitespace-nowrap';

const cell =
  'border-b border-border/50 px-3.5 py-2.5 text-[12px] text-text align-middle';

export function ComplianceTable({
  exporters,
}: {
  exporters: ComplianceExporter[];
}) {
  return (
    <article className="hidden md:block overflow-hidden rounded-lg border border-border bg-surface">
      <section className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <th className={cn(headCell, 'text-left')}>Exporter</th>
              <th className={cn(headCell, 'text-left')}>Email</th>
              <th className={cn(headCell, 'text-left')}>Documents submitted</th>
              <th className={cn(headCell, 'text-left')}>Compliance score</th>
              <th className={cn(headCell, 'text-left')}>Action</th>
            </tr>
          </thead>

          <tbody>
            {exporters.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-3.5 py-16 text-center">
                  <h3 className="font-medium text-text">No exporters found</h3>
                  <p className="mt-1 text-sm text-muted">
                    Try adjusting your search query.
                  </p>
                </td>
              </tr>
            ) : (
              exporters.map((exporter) => (
                <tr
                  key={String(exporter.id)}
                  className="transition-colors hover:bg-primary/5"
                >
                  <td className={cn(cell, 'whitespace-nowrap')}>
                    <Link
                      href={{
                        pathname: '/admin/compliance/details',
                        query: { id: exporter.id },
                      }}
                      className="block font-medium hover:text-primary hover:underline"
                    >
                      {exporter.businessName || '—'}
                    </Link>
                  </td>
                  <td className={cn(cell, 'whitespace-nowrap')}>
                    {exporter.email && (
                      <span className="block text-[11px] text-muted">
                        {exporter.email}
                      </span>
                    )}
                  </td>
                  <td className={cn(cell, 'text-left font-mono')}>
                    {exporter.documentsSubmitted}
                  </td>
                  <td className={cn(cell, 'text-left')}>
                    <ComplianceScorePill
                      score={exporter.complianceScore}
                      maxScore={exporter.maxScore}
                    />
                  </td>
                  <td className={cn(cell, 'text-left')}>
                    <Link
                      href={{
                        pathname: '/admin/compliance/details',
                        query: { id: exporter.id },
                      }}
                      aria-label="View compliance details"
                      title="View details"
                      className="inline-flex items-center justify-center rounded p-1 text-muted transition-colors hover:text-primary"
                    >
                      <Eye size={16} />
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </section>
    </article>
  );
}
