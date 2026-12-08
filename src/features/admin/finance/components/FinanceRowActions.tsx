'use client';

import Link from 'next/link';
import { Eye, MoreHorizontal, Settings2 } from 'lucide-react';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/cn';

type FinanceRowActionsProps = {
  financeId: string | number;
  /** `icon` for table rows, `label` for the mobile card buttons. */
  layout?: 'icon' | 'label';
};

const iconTrigger =
  'inline-flex items-center justify-center rounded p-1 text-muted transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 data-[state=open]:text-primary';

const labelTrigger =
  'flex w-full items-center justify-center gap-2 rounded-md border border-border/60 px-3 py-2 text-[12px] font-medium text-muted transition-colors hover:border-primary hover:text-primary data-[state=open]:border-primary data-[state=open]:text-primary';

/** Row menu: view details and manage the exporter's account creation. */
export function FinanceRowActions({
  financeId,
  layout = 'icon',
}: FinanceRowActionsProps) {
  const viewHref = {
    pathname: '/admin/finance/details',
    query: { id: financeId },
  };

  const manageHref = {
    pathname: '/admin/finance/onboarding',
    query: { id: financeId },
  };

  return (
    <div className={cn(layout === 'icon' && 'flex justify-end')}>
      <DropdownMenu>
        <DropdownMenuTrigger
          aria-label="Open finance actions"
          className={layout === 'label' ? labelTrigger : iconTrigger}
        >
          <MoreHorizontal size={16} />
          {layout === 'label' && 'Actions'}
        </DropdownMenuTrigger>

        <DropdownMenuContent>
          <DropdownMenuItem asChild>
            <Link href={viewHref}>
              <Eye /> View details
            </Link>
          </DropdownMenuItem>

          <DropdownMenuItem asChild>
            <Link href={manageHref}>
              <Settings2 /> Manage account
            </Link>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
