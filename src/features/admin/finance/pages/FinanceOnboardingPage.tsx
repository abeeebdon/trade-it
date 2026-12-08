'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { RotateCcw } from 'lucide-react';

import BackButton from '@/components/buttons/BackButton';
import DetailField from '@/components/custom/DetailField';
import DetailSection from '@/components/custom/DetailSection';
import { Loading } from '@/components/loading';
import WarningModal from '@/components/modals/WarningModal';
import { StatusPill } from '@/features/shops/components/StatusPill';
import { cn } from '@/lib/cn';
import { formatDateTime } from '@/lib/func';

import { FinanceAccountSetupPill } from '../components/FinanceAccountSetupPill';
import { useFinanceOnboarding } from '../hooks/useFinanceOnboarding';

const formatAddress = (
  line1?: string,
  line2?: string,
  city?: string,
  state?: string,
  postalCode?: string,
  countryCode?: string,
) =>
  [line1, line2, city, state, postalCode, countryCode]
    .filter(Boolean)
    .join(', ');

const FinanceOnboardingPage = () => {
  const searchParams = useSearchParams();
  const id = searchParams.get('id');
  const [confirmOpen, setConfirmOpen] = useState(
    searchParams.get('retrigger') === '1',
  );

  const { details, isRetriggering, retrigger } = useFinanceOnboarding(id);

  if (!id) {
    return (
      <div className="helix-card p-12 text-center text-muted">
        Onboarding details could not be found. Please check the finance record
        ID.
        <div className="mt-4 flex justify-center">
          <BackButton title="Back to finance" path="/admin/finance" />
        </div>
      </div>
    );
  }

  if (!details) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Loading />
      </div>
    );
  }

  const { user, verification, anchorAccounts, steps, activeStep } = details;
  const officers = verification.officers ?? [];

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

  const activeStepIndex = steps.indexOf(activeStep);

  const handleConfirmRetrigger = async () => {
    const updated = await retrigger();
    if (updated) setConfirmOpen(false);
  };

  return (
    <main className="w-full">
      <article className="space-y-6">
        <BackButton title="Back to finance" path="/admin/finance" />

        <section className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="helix-h2">{user.fullName || '—'}</h1>
            <p className="mt-1 text-[12px] text-muted">{user.email || '—'}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <FinanceAccountSetupPill status={anchorAccounts.status} />
              <StatusPill status={verification.status} />
              <span className="helix-status helix-status-neutral">
                User ID: {user.id}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:items-end">
            <button
              type="button"
              onClick={() => setConfirmOpen(true)}
              disabled={isRetriggering}
              className="helix-btn-primary inline-flex items-center gap-2 text-[12px] px-3.5 py-2 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <RotateCcw size={14} /> Re-trigger account creation
            </button>

            <div className="space-y-1 text-[12px] text-muted sm:text-right">
              <p>
                Submitted:{' '}
                <span className="text-text">
                  {verification.submittedAt
                    ? formatDateTime(verification.submittedAt)
                    : '—'}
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

        <DetailSection title="Account provisioning">
          <DetailField
            label="Account status"
            value={<FinanceAccountSetupPill status={anchorAccounts.status} />}
          />
          <DetailField
            label="Anchor account active"
            value={anchorAccounts.isActive ? 'Yes' : 'No'}
          />
          <DetailField
            label="Creation attempts"
            value={anchorAccounts.attempts}
          />
          <DetailField
            label="Last attempt"
            value={
              anchorAccounts.lastAttemptAt
                ? formatDateTime(anchorAccounts.lastAttemptAt)
                : '—'
            }
          />
          <DetailField
            label="NGN virtual account"
            value={anchorAccounts.ngnVirtualAccount}
            mono
          />
          <DetailField
            label="USD virtual account"
            value={anchorAccounts.usdVirtualAccount}
            mono
          />
          <div className="sm:col-span-2 lg:col-span-3">
            <p className="text-[10px] uppercase tracking-widest text-muted">
              Provider message
            </p>
            <p className="mt-1 text-sm text-text wrap-break-word">
              {anchorAccounts.message || '—'}
            </p>
          </div>
        </DetailSection>

        <section className="helix-card p-5">
          <h2 className="mb-4 text-sm font-medium text-text">
            Onboarding progress
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            {steps.map((step, index) => {
              const isDone = activeStepIndex > index;
              const isActive = activeStepIndex === index;

              return (
                <span
                  key={step}
                  className={cn(
                    'helix-status',
                    isDone
                      ? 'helix-status-ok'
                      : isActive
                        ? 'helix-status-warn'
                        : 'helix-status-neutral',
                  )}
                >
                  {index + 1}. {step}
                </span>
              );
            })}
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
            <div className="grid gap-4 sm:grid-cols-2">
              {officers.map((officer) => (
                <div
                  key={officer.id}
                  className="rounded-lg border border-border/60 bg-bg-soft p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-medium text-text">
                        {[
                          officer.title,
                          officer.firstName,
                          officer.middleName,
                          officer.lastName,
                        ]
                          .filter(Boolean)
                          .join(' ')}
                      </p>
                      <p className="mt-0.5 text-[11px] text-muted">
                        {officer.role} · {officer.percentageOwned}% owned
                      </p>
                    </div>
                    <span className="helix-status helix-status-neutral">
                      {officer.nationality}
                    </span>
                  </div>

                  <dl className="mt-3 grid gap-2 text-[12px]">
                    <div className="flex justify-between gap-3">
                      <dt className="text-muted">Email</dt>
                      <dd className="text-text wrap-break-word text-right">
                        {officer.email || '—'}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-muted">Phone</dt>
                      <dd className="text-text text-right">
                        {officer.phoneNumber || '—'}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-muted">Date of birth</dt>
                      <dd className="text-text text-right">
                        {officer.dateOfBirth
                          ? formatDateTime(officer.dateOfBirth)
                          : '—'}
                      </dd>
                    </div>
                  </dl>
                </div>
              ))}
            </div>
          )}
        </section>
      </article>

      <WarningModal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleConfirmRetrigger}
        loading={isRetriggering}
        label="Re-trigger account creation"
        text={`This will provision new virtual accounts for ${
          user.fullName || 'this exporter'
        }. The account status moves back to pending until the banking partner responds.`}
        btnText="Re-trigger"
      />
    </main>
  );
};

export default FinanceOnboardingPage;
