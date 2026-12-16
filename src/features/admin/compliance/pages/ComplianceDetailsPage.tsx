'use client';

import { useSearchParams } from 'next/navigation';

import BackButton from '@/components/buttons/BackButton';
import StatsCard from '@/components/card/StatsCard';
import { PageLoading } from '@/components/loading';
import ComplianceScoreCard from '@/features/exporter/components/ComplianceScoreCard';
import MissingDocsCard from '@/features/exporter/compliance/components/MissingDocsCard';

import { ComplianceDocumentVault } from '../components/ComplianceDocumentVault';
import { ComplianceScorePill } from '../components/ComplianceScorePill';
import { useGetAdminExporterCompliance } from '../hooks/useAdminCompliance';
import { formatComplianceScore } from '../utils';

const ComplianceDetailsPage = () => {
  const searchParams = useSearchParams();
  const id = searchParams.get('id');

  const { data, isPending, isError, refetch } =
    useGetAdminExporterCompliance(id);

  if (!id) {
    return (
      <div className="helix-card p-12 text-center text-muted">
        Compliance details could not be found. Please check the exporter ID.
        <div className="mt-4 flex justify-center">
          <BackButton title="Back to compliance" path="/admin/compliance" />
        </div>
      </div>
    );
  }

  if (isPending) {
    return <PageLoading />;
  }

  if (isError || !data) {
    return (
      <div className="helix-card p-12 text-center text-muted">
        <p className="text-lg font-medium text-text">
          {isError
            ? 'Failed to load compliance details'
            : 'Compliance record not found'}
        </p>
        <p className="mt-1 text-sm">
          {isError
            ? 'Something went wrong. Please try again.'
            : 'Please check the exporter ID and try again.'}
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {isError && (
            <button
              type="button"
              onClick={() => refetch()}
              className="helix-btn-primary"
            >
              Retry
            </button>
          )}
          <BackButton title="Back to compliance" path="/admin/compliance" />
        </div>
      </div>
    );
  }

  const { compliance } = data;
  const exporterName = data.exporter?.businessName || `Exporter #${id}`;
  const exporterEmail = data.exporter?.email;
  const documentCount = compliance.documentCount || compliance.documents.length;

  return (
    <main className="w-full">
      <article className="space-y-6">
        <BackButton title="Back to compliance" />

        <section className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="helix-h2">{exporterName}</h1>
            {exporterEmail && (
              <p className="mt-1 text-[12px] text-muted">{exporterEmail}</p>
            )}
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <ComplianceScorePill
                score={compliance.complianceScore}
                maxScore={compliance.maxScore}
              />
              <span className="helix-status helix-status-neutral">
                {documentCount} document(s)
              </span>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <StatsCard
            label="Documents submitted"
            value={documentCount}
            hint="Uploaded to the vault"
          />
          <StatsCard
            label="Compliance score"
            value={formatComplianceScore(
              compliance.complianceScore,
              compliance.maxScore,
            )}
            hint="Overall score"
            accent
          />
          <StatsCard
            label="Missing documents"
            value={compliance.missingDocuments.length}
            hint="Required but not uploaded"
            accent={compliance.missingDocuments.length > 0}
          />
          <StatsCard
            label="Sectors tracked"
            value={compliance.sectorScores.length}
            hint="Score breakdown"
          />
        </section>

        <ComplianceDocumentVault compliance={compliance} />

        <article className="grid md:grid-cols-2 gap-5">
          <MissingDocsCard score={compliance.missingDocuments} />
        </article>
      </article>
    </main>
  );
};

export default ComplianceDetailsPage;
