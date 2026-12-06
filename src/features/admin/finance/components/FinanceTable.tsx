import Link from 'next/link';
import { Eye } from 'lucide-react';
import { cn } from '@/lib/cn';
import { formatDateToMM, formatUSD } from '@/lib/func';
import type { FinanceRecord } from '../types/finance';
import { FinanceAccountStatusPill } from './FinanceAccountStatusPill';

const headCell =
  'border-b border-border bg-bg px-3.5 py-2.5 font-mono text-[10px] font-medium tracking-[0.12em] text-muted uppercase whitespace-nowrap';

const cell =
  'border-b border-border/50 px-3.5 py-2.5 text-[12px] text-text align-middle';

export function FinanceTable({ records }: { records: FinanceRecord[] }) {
  return (
    <div className="hidden md:block overflow-hidden rounded-lg border border-border bg-surface">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <th className={cn(headCell, 'text-left')}>Exporter</th>
              <th className={cn(headCell, 'text-left')}>Roles</th>
              <th className={cn(headCell, 'text-left')}>MFA</th>
              <th className={cn(headCell, 'text-left')}>Status</th>
              <th className={cn(headCell, 'text-left')}>Joined</th>
              <th className={cn(headCell, 'text-right')}>Total revenue</th>
              <th className={cn(headCell, 'text-right')}>Action</th>
            </tr>
          </thead>

          <tbody>
            {records.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-3.5 py-16 text-center">
                  <h3 className="font-medium text-text">
                    No finance records found
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    Try adjusting your search query.
                  </p>
                </td>
              </tr>
            ) : (
              records.map((record) => (
                <tr
                  key={record.id}
                  className="transition-colors hover:bg-primary/5"
                >
                  <td className={cn(cell, 'whitespace-nowrap')}>
                    <Link
                      href={{
                        pathname: '/admin/finance/details',
                        query: { id: record.id },
                      }}
                      className="block font-medium hover:text-primary hover:underline"
                    >
                      {record.fullName || '—'}
                    </Link>
                    {record.email && (
                      <span className="block text-[11px] text-muted">
                        {record.email}
                      </span>
                    )}
                  </td>
                  <td className={cn(cell, 'text-muted')}>
                    {record.roles?.join(', ') || '—'}
                  </td>
                  <td className={cn(cell, 'text-muted')}>
                    {record.isMfaEnabled ? 'Enabled' : 'Disabled'}
                  </td>
                  <td className={cell}>
                    <FinanceAccountStatusPill suspended={record.isSuspended} />
                  </td>
                  <td className={cn(cell, 'text-muted whitespace-nowrap')}>
                    {record.createdAt ? formatDateToMM(record.createdAt) : '—'}
                  </td>
                  <td
                    className={cn(
                      cell,
                      'text-right font-mono whitespace-nowrap',
                    )}
                  >
                    {formatUSD(record.totalRevenue)}
                  </td>
                  <td className={cn(cell, 'text-right')}>
                    <Link
                      href={{
                        pathname: '/admin/finance/details',
                        query: { id: record.id },
                      }}
                      aria-label="View finance details"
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
      </div>
    </div>
  );
}
