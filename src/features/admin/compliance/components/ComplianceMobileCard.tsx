import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import type { ComplianceExporter } from '../types/compliance';
import { ComplianceScorePill } from './ComplianceScorePill';

export function ComplianceMobileCard({
  exporter,
}: {
  exporter: ComplianceExporter;
}) {
  return (
    <article className="helix-card p-4 space-y-3">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-[13px] font-semibold text-text truncate">
            <Link
              href={{
                pathname: '/admin/compliance/details',
                query: { id: exporter.id },
              }}
              className="hover:text-primary hover:underline"
            >
              {exporter.businessName || '—'}
            </Link>
          </h3>
          {exporter.email && (
            <p className="text-[11px] text-muted mt-0.5 truncate">
              {exporter.email}
            </p>
          )}
        </div>

        <ComplianceScorePill
          score={exporter.complianceScore}
          maxScore={exporter.maxScore}
        />
      </div>

      <div className="flex items-center justify-between border-t border-border/60 pt-3">
        <div>
          <p className="helix-label">Documents submitted</p>
          <p className="font-mono text-[13px] text-text">
            {exporter.documentsSubmitted}
          </p>
        </div>

        <Link
          href={{
            pathname: '/admin/compliance/details',
            query: { id: exporter.id },
          }}
          className="flex items-center gap-1 text-[12px] font-medium text-primary"
        >
          View details <ArrowRight size={14} />
        </Link>
      </div>
    </article>
  );
}
