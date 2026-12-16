'use client';

import StatsCard from '@/components/card/StatsCard';

type SectorScoreEntry = {
  sector: string;
  score: number;
  maxScore: number;
};

type ComplianceScoreData = {
  complianceScore: number;
  maxScore?: number;
  sectorScores?: SectorScoreEntry[];
};

interface ComplianceScoreCardProps {
  score: ComplianceScoreData | undefined;
}

export default function ComplianceScoreCard({
  score,
}: ComplianceScoreCardProps) {
  const maxScore = score?.maxScore || 100;

  return (
    <div className="space-y-4  grid grid-cols-1 sm:grid-cols-2  md:grid-cols-4 gap-4 md:gap-6 h-fit ">
      {/* Overall score card */}
      <StatsCard
        label="Compliance Score"
        className="p-4 size-full "
        value={
          <>
            {score?.complianceScore ?? '—'}
            <span className="text-muted text-xl">/{maxScore}</span>
          </>
        }
      />

      {score?.sectorScores?.map((sector) => (
        <StatsCard
          key={sector.sector}
          label={sector.sector.replace('-', ' ')}
          labelClassName="uppercase tracking-wider"
          value={`${sector.score}/${sector.maxScore}`}
          className="p-4 size-full "
        />
      ))}
    </div>
  );
}
