import type { FinanceRecord } from '../types/finance';

type FinanceStatsProps = {
  records: FinanceRecord[];
};

type Stat = {
  label: string;
  value: number;
  accent?: boolean;
};

export function FinanceStats({ records }: FinanceStatsProps) {
  const stats: Stat[] = [
    {
      label: 'Total exporters',
      value: records.length,
    },
    {
      label: 'Account created',
      value: records.filter((record) => record.accountStatus === 'created')
        .length,
      accent: true,
    },
    {
      label: 'Account pending',
      value: records.filter((record) => record.accountStatus === 'pending')
        .length,
    },
    {
      label: 'Account failed',
      value: records.filter((record) => record.accountStatus === 'failed')
        .length,
    },
    {
      label: 'Suspended',
      value: records.filter((record) => record.isSuspended).length,
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
      {stats.map((stat) => (
        <div key={stat.label} className="helix-card p-4">
          <p className="helix-label mb-0">{stat.label}</p>
          <p
            className={`mt-2 font-mono text-2xl font-bold ${
              stat.accent ? 'text-primary' : 'text-text'
            }`}
          >
            {stat.value.toLocaleString()}
          </p>
        </div>
      ))}
    </div>
  );
}
