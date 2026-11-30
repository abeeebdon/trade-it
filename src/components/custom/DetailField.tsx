import type { ReactNode } from 'react';

interface DetailFieldProps {
  label: string;
  value?: ReactNode;
  mono?: boolean;
  accent?: boolean;
}

export default function DetailField({
  label,
  value,
  mono = false,
  accent = false,
}: DetailFieldProps) {
  const isEmpty = value === null || value === undefined || value === '';

  return (
    <div>
      <p className="text-[10px] uppercase tracking-widest text-muted">
        {label}
      </p>
      <p
        className={`mt-1 text-sm wrap-break-word ${
          mono ? 'font-mono' : ''
        } ${accent ? 'text-primary' : 'text-text'}`}
      >
        {isEmpty ? '—' : value}
      </p>
    </div>
  );
}
