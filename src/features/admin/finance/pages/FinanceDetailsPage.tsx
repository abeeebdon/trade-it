'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Send } from 'lucide-react';

import BackButton from '@/components/buttons/BackButton';
import { Loading } from '@/components/loading';
import DetailSection from '@/components/custom/DetailSection';
import DetailField from '@/components/custom/DetailField';
import { StatusPill } from '@/features/shops/components/StatusPill';
import { cn } from '@/lib/cn';
import { formatDateToMM, formatDateTime, formatUSD } from '@/lib/func';
import { useHeader } from '@/context/HeaderContext';

import { useGetFinanceDetails } from '../hooks/useFinance';
import { FinanceAccountStatusPill } from '../components/FinanceAccountStatusPill';
import InitiateFinancePaymentModal from '../components/InitiateFinancePaymentModal';
import { getDummyFinancePayoutAccount } from '../data/financePayoutAccount';
import { getDummyFinanceSales } from '../data/financeSales';

const formatAddress = (...parts: (string | undefined)[]) =>
  parts.filter(Boolean).join(', ');

const FinanceDetailsPage = () => {
  const searchParams = useSearchParams();
  const id = searchParams.get('id');
  const { setHeader } = useHeader();
  const [paymentOpen, setPaymentOpen] = useState(false);

  const {
    user,
    verification,
    isPending,
    isVerificationPending,
    isError,
    refetch,
  } = useGetFinanceDetails(id);

  useEffect(() => {
    setHeader({
      title: user?.fullName || 'Finance details',
      kicker: 'Admin · Finance',
    });

    return () => setHeader(null);
  }, [setHeader, user?.fullName]);

  if (!id) {
    return (
      <div className="helix-card p-12 text-center text-muted">
        Finance details could not be found. Please check the finance record ID.
        <div className="mt-4 flex justify-center">
          <BackButton title="Back to finance" path="/admin/finance" />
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

  if (isError || !user) {
    return (
      <div className="helix-card p-12 text-center text-muted">
        <p className="text-lg font-medium text-text">
          {isError
            ? 'Failed to load finance details'
            : 'Finance record not found'}
        </p>
        <p className="mt-1 text-sm">
          {isError
            ? 'Something went wrong. Please try again.'
            : 'Please check the finance record ID and try again.'}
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
          <BackButton title="Back to finance" path="/admin/finance" />
        </div>
      </div>
    );
  }

  const mainAddress = verification
    ? formatAddress(
        verification.mainAddressLine1,
        verification.mainAddressLine2,
        verification.mainCity,
        verification.mainState,
        verification.mainPostalCode,
        verification.mainCountryCode,
      )
    : '';

  const registeredAddress = verification
    ? formatAddress(
        verification.registeredAddressLine1,
        verification.registeredAddressLine2,
        verification.registeredCity,
        verification.registeredState,
        verification.registeredPostalCode,
        verification.registeredCountryCode,
      )
    : '';

  const officers = verification?.officers ?? [];

  const { sales, summary: salesSummary } = getDummyFinanceSales(user.id);
  const payoutAccount = getDummyFinancePayoutAccount(user.id);

  const payoutStatusClass =
    payoutAccount.status === 'verified'
      ? 'helix-status-ok'
      : payoutAccount.status === 'pending'
        ? 'helix-status-warn'
        : 'helix-status-danger';

  return (
    <main className="w-full">
      <article className="space-y-6">
        <BackButton title="Back to finance" path="/admin/finance" />

        <section className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="helix-h2">{user.fullName || '—'}</h1>
            <p className="mt-1 text-[12px] text-muted">{user.email || '—'}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <FinanceAccountStatusPill suspended={user.isSuspended} />
              {verification && <StatusPill status={verification.status} />}
            </div>
          </div>

          <div className="space-y-1 text-[12px] text-muted sm:text-right">
            <p>
              User ID: <span className="font-mono text-text">{user.id}</span>
            </p>
            <p>
              Joined:{' '}
              <span className="text-text">
                {formatDateTime(user.createdAt)}
              </span>
            </p>

            <button
              type="button"
              onClick={() => setPaymentOpen(true)}
              disabled={payoutAccount.availableBalance <= 0}
              className="helix-btn-primary mt-3 inline-flex items-center gap-2 text-[12px] px-3.5 py-2 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send size={14} /> Initiate payment
            </button>
          </div>
        </section>

        <DetailSection title="Account information">
          <DetailField label="Full name" value={user.fullName} accent />
          <DetailField label="Email" value={user.email} />
          <DetailField label="Roles" value={user.roles?.join(', ')} />
          <DetailField
            label="MFA"
            value={user.isMfaEnabled ? 'Enabled' : 'Disabled'}
          />
          <DetailField
            label="Account status"
            value={<FinanceAccountStatusPill suspended={user.isSuspended} />}
          />
          <DetailField label="User ID" value={user.id} mono />
          <DetailField label="Joined" value={formatDateTime(user.createdAt)} />
          {user.isSuspended && (
            <div className="sm:col-span-2 lg:col-span-3">
              <DetailField
                label="Suspension reason"
                value={user.suspensionReason}
              />
            </div>
          )}
        </DetailSection>

        <section className="helix-card p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-medium text-text">Payout account</h2>
            <span className="helix-status helix-status-neutral">Demo data</span>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <DetailField
              label="Account name"
              value={payoutAccount.accountName}
            />
            <DetailField label="Bank" value={payoutAccount.bankName} />
            <DetailField
              label="Account number"
              value={payoutAccount.accountNumber}
              mono
            />
            <DetailField
              label="Routing number"
              value={payoutAccount.routingNumber}
              mono
            />
            <DetailField label="Currency" value={payoutAccount.currency} mono />
            <DetailField
              label="Account status"
              value={
                <span className={cn('helix-status', payoutStatusClass)}>
                  {payoutAccount.status}
                </span>
              }
            />
            <DetailField
              label="Available balance"
              value={formatUSD(payoutAccount.availableBalance)}
              mono
              accent
            />
            <DetailField
              label="Pending payout"
              value={formatUSD(payoutAccount.pendingPayout)}
              mono
            />
            <DetailField
              label="Last payout"
              value={formatDateTime(payoutAccount.lastPayoutAt)}
            />
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-medium text-text">Sales details</h2>
            <span className="helix-status helix-status-neutral">Demo data</span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                label: 'Total revenue',
                value: formatUSD(salesSummary.totalRevenue),
                accent: true,
              },
              { label: 'Orders', value: salesSummary.totalOrders },
              { label: 'Units sold', value: salesSummary.unitsSold },
              {
                label: 'Pending payout',
                value: formatUSD(salesSummary.pendingPayout),
              },
            ].map((stat) => (
              <div key={stat.label} className="helix-card p-4">
                <p className="helix-label">{stat.label}</p>
                <p
                  className={`mt-1 font-mono text-[16px] font-semibold ${
                    stat.accent ? 'text-primary' : 'text-text'
                  }`}
                >
                  {stat.value}
                </p>
              </div>
            ))}
          </div>

          <div className="helix-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="helix-table min-w-200">
                <thead>
                  <tr>
                    <th>Order</th>
                    <th>Product</th>
                    <th>Buyer</th>
                    <th>Qty</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {sales.map((sale) => (
                    <tr key={sale.id}>
                      <td className="font-mono text-primary">
                        {sale.orderNumber}
                      </td>
                      <td>{sale.product}</td>
                      <td className="text-muted">{sale.buyer}</td>
                      <td className="font-mono">{sale.quantity}</td>
                      <td className="font-mono text-primary">
                        {formatUSD(sale.amount)}
                      </td>
                      <td>
                        <StatusPill status={sale.status} />
                      </td>
                      <td className="text-muted whitespace-nowrap">
                        {formatDateToMM(sale.date)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {isVerificationPending ? (
          <section className="helix-card p-5 text-sm text-muted">
            Loading business details…
          </section>
        ) : verification ? (
          <>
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
              <DetailField
                label="CAC number"
                value={verification.cacNumber}
                mono
              />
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
                <DetailField
                  label="Registered address"
                  value={registeredAddress}
                />
              </div>
            </DetailSection>

            <DetailSection title="Verification status">
              <DetailField
                label="KYC status"
                value={<StatusPill status={verification.kycStatus} />}
              />
              <DetailField
                label="KYB status"
                value={<StatusPill status={verification.kybStatus} />}
              />
              <DetailField
                label="Overall status"
                value={<StatusPill status={verification.status} />}
              />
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
                            <p className="text-[11px] text-muted">
                              {officer.role}
                            </p>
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
                            <DetailField
                              label="Address"
                              value={officerAddress}
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            <DetailSection title="Admin note">
              <div className="sm:col-span-2 lg:col-span-3">
                <DetailField label="Note" value={verification.adminNote} />
              </div>
            </DetailSection>
          </>
        ) : (
          <section className="helix-card p-5">
            <h2 className="mb-2 text-sm font-medium text-text">
              Business information
            </h2>
            <p className="text-sm text-muted">
              No business details found for this finance record.
            </p>
          </section>
        )}
      </article>

      {paymentOpen && (
        <InitiateFinancePaymentModal
          recipientName={user.fullName}
          account={payoutAccount}
          onClose={() => setPaymentOpen(false)}
        />
      )}
    </main>
  );
};

export default FinanceDetailsPage;
