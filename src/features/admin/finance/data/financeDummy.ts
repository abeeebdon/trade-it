import type { AdminUserResponseType } from '../../types/adminuserTypes';
import type {
  VerificationDetailsResp,
  VerificationOfficer,
} from '../../types/verifications';
import type { FinanceUser } from '../types/finance';

export type { FinanceUser };

export const DUMMY_FINANCE_USERS: FinanceUser[] = [
  {
    id: 1024,
    fullName: 'Adeola Farms Export Ltd',
    email: 'finance@adeolafarms.com',
    isMfaEnabled: true,
    isSuspended: false,
    suspensionReason: '',
    roles: ['finance'],
    accountStatus: 'created',
    createdAt: '2026-02-14T09:15:00Z',
  },
  {
    id: 1025,
    fullName: 'Sahel Agro Traders',
    email: 'payments@sahelagro.com',
    isMfaEnabled: true,
    isSuspended: false,
    suspensionReason: '',
    roles: ['finance'],
    accountStatus: 'pending',
    createdAt: '2026-03-02T11:40:00Z',
  },
  {
    id: 1026,
    fullName: 'Kigali Coffee Collective',
    email: 'accounts@kigalicoffee.rw',
    isMfaEnabled: false,
    isSuspended: false,
    suspensionReason: '',
    roles: ['finance'],
    accountStatus: 'created',
    createdAt: '2026-03-21T08:05:00Z',
  },
  {
    id: 1027,
    fullName: 'Delta Shea Works',
    email: 'finance@deltashea.com',
    isMfaEnabled: true,
    isSuspended: false,
    suspensionReason: '',
    roles: ['finance'],
    accountStatus: 'failed',
    createdAt: '2026-04-08T14:20:00Z',
  },
  {
    id: 1028,
    fullName: 'Accra Spice House',
    email: 'billing@accraspice.gh',
    isMfaEnabled: false,
    isSuspended: true,
    suspensionReason: 'Compliance documents expired on 2026-11-01.',
    roles: ['finance'],
    accountStatus: 'pending',
    createdAt: '2026-04-27T10:10:00Z',
  },
  {
    id: 1029,
    fullName: 'Lagos Cocoa Partners',
    email: 'payouts@lagoscocoa.ng',
    isMfaEnabled: true,
    isSuspended: false,
    suspensionReason: '',
    roles: ['finance'],
    accountStatus: 'created',
    createdAt: '2026-05-19T16:45:00Z',
  },
];

export const getDummyFinanceUser = (userId?: string | number | null) =>
  DUMMY_FINANCE_USERS.find((user) => String(user.id) === String(userId));

const buildOfficers = (user: AdminUserResponseType): VerificationOfficer[] => {
  const directors = [
    { first: 'Adeola', last: 'Okafor', email: 'adeola.okafor@example.com' },
    { first: 'Ibrahim', last: 'Sule', email: 'ibrahim.sule@example.com' },
    { first: 'Chiamaka', last: 'Eze', email: 'chiamaka.eze@example.com' },
    { first: 'Kofi', last: 'Mensah', email: 'kofi.mensah@example.com' },
  ];

  const primary = directors[user.id % directors.length];
  const secondary = directors[(user.id + 1) % directors.length];

  return [
    {
      id: user.id * 10 + 1,
      role: 'Director',
      firstName: primary.first,
      middleName: '',
      lastName: primary.last,
      nationality: 'Nigerian',
      dateOfBirth: '1985-06-14',
      email: primary.email,
      phoneNumber: '+234 801 234 5678',
      title: 'Mr',
      percentageOwned: 60,
      addressLine1: '12 Marina Road',
      addressLine2: 'Victoria Island',
      city: 'Lagos',
      state: 'Lagos',
      postalCode: '101241',
      countryCode: 'NG',
    },
    {
      id: user.id * 10 + 2,
      role: 'Shareholder',
      firstName: secondary.first,
      middleName: '',
      lastName: secondary.last,
      nationality: 'Nigerian',
      dateOfBirth: '1990-11-02',
      email: secondary.email,
      phoneNumber: '+234 802 345 6789',
      title: 'Ms',
      percentageOwned: 40,
      addressLine1: '4 Broad Street',
      addressLine2: '',
      city: 'Lagos',
      state: 'Lagos',
      postalCode: '101241',
      countryCode: 'NG',
    },
  ];
};

/** Builds a deterministic verification/business record for a dummy finance record. */
export const getDummyVerification = (
  user: AdminUserResponseType,
): VerificationDetailsResp => {
  const approved = !user.isSuspended;
  const verificationStatus: VerificationDetailsResp['status'] = approved
    ? 'approved'
    : 'pending';
  const officers = buildOfficers(user);
  const director = officers[0];

  return {
    id: user.id + 5000,
    userId: user.id,
    businessName: user.fullName,
    businessType: 'business',
    country: 'Nigeria',
    sector: 'Agriculture',
    anchorCustomerId: `AC-${user.id}`,
    cacNumber: `RC-${100000 + user.id}`,
    bvn: '22*******90',
    tin: `TIN-${user.id}`,
    ein: `EIN-${user.id}`,
    directorName: `${director.firstName} ${director.lastName}`,
    kycStatus: verificationStatus,
    kybStatus: verificationStatus,
    status: verificationStatus,
    adminNote: approved
      ? 'Verified for weekly payouts.'
      : 'Account suspended pending compliance review.',
    submittedAt: user.createdAt,
    reviewedAt: '2026-03-02T10:00:00Z',
    provisionedAt: approved ? '2026-03-04T11:30:00Z' : null,
    registrationType: 'RC',
    registrationDate: '2021-05-12',
    industry: 'Agro-processing & export',
    businessDescription: `${user.fullName} sources, processes and exports agricultural commodities to North American buyers.`,
    website: `https://${user.email.split('@')[1]}`,
    mainAddressLine1: '12 Marina Road',
    mainAddressLine2: 'Victoria Island',
    mainCity: 'Lagos',
    mainState: 'Lagos',
    mainPostalCode: '101241',
    mainCountryCode: 'NG',
    registeredAddressLine1: '4 Broad Street',
    registeredAddressLine2: '',
    registeredCity: 'Lagos',
    registeredState: 'Lagos',
    registeredPostalCode: '101241',
    registeredCountryCode: 'NG',
    officers,
  };
};
