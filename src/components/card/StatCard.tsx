import Link from 'next/link';
import { ArrowUpRight, type LucideIcon } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string | number;
  path: string;
  Icon: LucideIcon;
}

const StatCard = ({ label, value, path, Icon }: StatCardProps) => {
  return (
    <article className="rounded-2xl border border-text/10 bg-surface p-4 flex justify-between gap-2">
      <div>
        <span className="helix-label">{label}</span>
        <div className="font-mono text-3xl font-bold text-primary mt-2 tracking-tight">
          {value}
        </div>
        <Link
          href={path}
          className="mt-4 inline-flex items-center gap-1 text-[#C9922A] text-[12px] hover:gap-2 transition-all"
        >
          View All <ArrowUpRight size={14} />
        </Link>
      </div>
      <Icon size={22} className="text-[#1A7A6E]" />
    </article>
  );
};

export default StatCard;
