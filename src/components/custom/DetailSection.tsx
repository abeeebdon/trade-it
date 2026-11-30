import type { ReactNode } from 'react';

interface DetailSectionProps {
  title: string;
  children: ReactNode;
}

export default function DetailSection({ title, children }: DetailSectionProps) {
  return (
    <section className="helix-card p-5">
      <h2 className="text-sm font-medium text-text mb-4">{title}</h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{children}</div>
    </section>
  );
}
