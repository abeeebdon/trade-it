'use client';

import { useSearchParams } from 'next/navigation';

import BackButton from '@/components/buttons/BackButton';
import { Loading } from '@/components/loading';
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
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Loading />
      </div>
    );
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

  const stats = [
    {
      label: 'Documents submitted',
      value: documentCount,
      hint: 'Uploaded to the vault',
      accent: false,
    },
    {
      label: 'Compliance score',
      value: formatComplianceScore(
        compliance.complianceScore,
        compliance.maxScore,
      ),
      hint: 'Overall score',
      accent: true,
    },
    {
      label: 'Missing documents',
      value: compliance.missingDocuments.length,
      hint: 'Required but not uploaded',
      accent: compliance.missingDocuments.length > 0,
    },
    {
      label: 'Sectors tracked',
      value: compliance.sectorScores.length,
      hint: 'Score breakdown',
      accent: false,
    },
  ];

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
          {stats.map((stat) => (
            <div key={stat.label} className="helix-card p-4">
              <p className="helix-label">{stat.label}</p>
              <p
                className={`mt-1 font-mono text-[15px] font-semibold ${
                  stat.accent ? 'text-primary' : 'text-text'
                }`}
              >
                {stat.value}
              </p>
              <p className="mt-0.5 text-[10px] text-muted">{stat.hint}</p>
            </div>
          ))}
        </section>

        <article className="flex md:flex-row flex-col gap-6">
          <ComplianceDocumentVault compliance={compliance} />
        </article>

        <article className="grid md:grid-cols-2 gap-5">
          <MissingDocsCard score={compliance.missingDocuments} />
        </article>
      </article>
    </main>
  );
};

export default ComplianceDetailsPage;
