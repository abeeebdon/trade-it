'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Check, X } from 'lucide-react';
import { formatDateTime } from '@/lib/func';
import { StatusPill } from '@/features/shops/components/StatusPill';
import BackButton from '@/components/buttons/BackButton';
import { Loading } from '@/components/loading';
import DetailSection from '@/components/custom/DetailSection';
import DetailField from '@/components/custom/DetailField';
import { useGetVerificationById } from '../hooks/useGetAdminVerifications';
import VerificationActionModal, {
  type VerificationAction,
} from '../components/VerificationActionModal';

const formatAddress = (
  line1?: string,
  line2?: string,
  city?: string,
  state?: string,
  postalCode?: string,
  countryCode?: string,
) => {
  const parts = [line1, line2, city, state, postalCode, countryCode].filter(
    Boolean,
  );
  return parts.join(', ');
};

const AdminVerificationDetails = () => {
  const searchParams = useSearchParams();
  const id = searchParams.get('id');
  const [action, setAction] = useState<VerificationAction | null>(null);
  const {
    data: verification,
    isPending,
    isError,
    refetch,
  } = useGetVerificationById(id);

  if (!id) {
    return (
      <div className="helix-card p-12 text-center text-muted">
        Verification details could not be found. Please check the verification
        ID.
        <div className="mt-4 flex justify-center">
          <BackButton
            title="Back to verifications"
            path="/admin/verifications"
          />
        </div>
      </div>
    );
  }

  if (isPending) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <Loading />
      </div>
    );
  }

  if (isError || !verification) {
    return (
      <div className="helix-card p-12 text-center text-muted">
        <p className="text-lg font-medium text-text">
          {isError
            ? 'Failed to load verification details'
            : 'Verification not found'}
        </p>
        <p className="mt-1 text-sm">
          {isError
            ? 'Something went wrong. Please try again.'
            : 'Please check the verification ID and try again.'}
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
          <BackButton
            title="Back to verifications"
            path="/admin/verifications"
          />
        </div>
      </div>
    );
  }

  const mainAddress = formatAddress(
    verification.mainAddressLine1,
    verification.mainAddressLine2,
    verification.mainCity,
    verification.mainState,
    verification.mainPostalCode,
    verification.mainCountryCode,
  );

  const registeredAddress = formatAddress(
    verification.registeredAddressLine1,
    verification.registeredAddressLine2,
    verification.registeredCity,
    verification.registeredState,
    verification.registeredPostalCode,
    verification.registeredCountryCode,
  );

  const officers = verification.officers ?? [];

  const isFinalised =
    verification.status === 'approved' || verification.status === 'rejected';

  return (
    <main className="w-full">
      <article className="space-y-6">
        <BackButton title="Back to verifications" path="/admin/verifications" />

        <section className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="helix-h2">{verification.businessName}</h1>
            <p className="mt-1 text-[12px] text-muted">
              {verification.businessType} · {verification.country} ·{' '}
              {verification.sector}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <StatusPill status={verification.status} />
              <StatusPill status={verification.kycStatus} />
              <StatusPill status={verification.kybStatus} />
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:items-end">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setAction('reject')}
                disabled={isFinalised}
                className="helix-btn-secondary inline-flex items-center gap-2 border-danger! text-danger! text-[12px] px-3.5 py-2 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <X size={14} /> Reject
              </button>

              <button
                type="button"
                onClick={() => setAction('approve')}
                disabled={isFinalised}
                className="helix-btn-primary inline-flex items-center gap-2 text-[12px] px-3.5 py-2 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Check size={14} /> Approve
              </button>
            </div>

            <div className="space-y-1 text-[12px] text-muted sm:text-right">
              <p>
                Submitted:{' '}
                <span className="text-text">
                  {formatDateTime(verification.submittedAt)}
                </span>
              </p>
              <p>
                Reviewed:{' '}
                <span className="text-text">
                  {verification.reviewedAt
                    ? formatDateTime(verification.reviewedAt)
                    : '—'}
                </span>
              </p>
              <p>
                Provisioned:{' '}
                <span className="text-text">
                  {verification.provisionedAt
                    ? formatDateTime(verification.provisionedAt)
                    : '—'}
                </span>
              </p>
            </div>
          </div>
        </section>

        <DetailSection title="Business information">
          <DetailField
            label="Business name"
            value={verification.businessName}
            accent
          />
          <DetailField
            label="Business type"
            value={verification.businessType}
          />
          <DetailField label="Sector" value={verification.sector} />
          <DetailField label="Industry" value={verification.industry} />
          <DetailField label="Country" value={verification.country} />
          <DetailField
            label="Registration type"
            value={verification.registrationType}
          />
          <DetailField
            label="Registration date"
            value={
              verification.registrationDate
                ? formatDateTime(verification.registrationDate)
                : '—'
            }
          />
          <DetailField label="Website" value={verification.website} />
          <DetailField
            label="Anchor customer ID"
            value={verification.anchorCustomerId}
            mono
          />
          <div className="sm:col-span-2 lg:col-span-3">
            <DetailField
              label="Business description"
              value={verification.businessDescription}
            />
          </div>
        </DetailSection>

        <DetailSection title="Registration & identifiers">
          <DetailField label="CAC number" value={verification.cacNumber} mono />
          <DetailField label="TIN" value={verification.tin} mono />
          <DetailField label="EIN" value={verification.ein} mono />
          <DetailField label="BVN" value={verification.bvn} mono />
          <DetailField
            label="Director name"
            value={verification.directorName}
          />
        </DetailSection>

        <DetailSection title="Addresses">
          <div className="sm:col-span-2 lg:col-span-3">
            <DetailField label="Main address" value={mainAddress} />
          </div>
          <div className="sm:col-span-2 lg:col-span-3">
            <DetailField label="Registered address" value={registeredAddress} />
          </div>
        </DetailSection>

        <section className="helix-card p-5">
          <h2 className="mb-4 text-sm font-medium text-text">
            Officers ({officers.length})
          </h2>
          {officers.length === 0 ? (
            <p className="text-sm text-muted">No officers recorded.</p>
          ) : (
            <div className="space-y-4">
              {officers.map((officer) => {
                const fullName = [
                  officer.title,
                  officer.firstName,
                  officer.middleName,
                  officer.lastName,
                ]
                  .filter(Boolean)
                  .join(' ');
                const officerAddress = formatAddress(
                  officer.addressLine1,
                  officer.addressLine2,
                  officer.city,
                  officer.state,
                  officer.postalCode,
                  officer.countryCode,
                );

                return (
                  <div
                    key={officer.id}
                    className="rounded-lg border border-border bg-bg-soft p-4"
                  >
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-sm font-medium text-text">
                          {fullName || '—'}
                        </p>
                        <p className="text-[11px] text-muted">{officer.role}</p>
                      </div>
                      <span className="helix-status helix-status-neutral">
                        {officer.percentageOwned}% owned
                      </span>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      <DetailField
                        label="Nationality"
                        value={officer.nationality}
                      />
                      <DetailField
                        label="Date of birth"
                        value={
                          officer.dateOfBirth
                            ? formatDateTime(officer.dateOfBirth)
                            : '—'
                        }
                      />
                      <DetailField label="Email" value={officer.email} />
                      <DetailField
                        label="Phone"
                        value={officer.phoneNumber}
                        mono
                      />
                      <div className="sm:col-span-2 lg:col-span-3">
                        <DetailField label="Address" value={officerAddress} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <DetailSection title="Verification status">
          <DetailField label="KYC status" value={verification.kycStatus} />
          <DetailField label="KYB status" value={verification.kybStatus} />
          <DetailField label="Overall status" value={verification.status} />
          <DetailField
            label="Submitted at"
            value={formatDateTime(verification.submittedAt)}
          />
          <DetailField
            label="Reviewed at"
            value={
              verification.reviewedAt
                ? formatDateTime(verification.reviewedAt)
                : '—'
            }
          />
          <DetailField
            label="Provisioned at"
            value={
              verification.provisionedAt
                ? formatDateTime(verification.provisionedAt)
                : '—'
            }
          />
          <div className="sm:col-span-2 lg:col-span-3">
            <DetailField label="Admin note" value={verification.adminNote} />
          </div>
        </DetailSection>
      </article>

      {action && (
        <VerificationActionModal
          verification={verification}
          action={action}
          onClose={() => setAction(null)}
        />
      )}
    </main>
  );
};

export default AdminVerificationDetails;
