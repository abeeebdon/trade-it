type AnchorAccounts = {
  isActive: boolean;
  message: string;
  ngnVirtualAccount: string | null;
  usdVirtualAccount: string | null;
};

type Verification = {
  kycStatus: string;
  kybStatus: string;
  overallStatus: string;
  message: string;
  reviewedAt: string | null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any;
};
export interface BusinessProfile {
  verificationId: number;
  businessName: string;
  businessType: string;
  businessPhoneNumber: string;
  sector: string;
  country: string;
  anchorCustomerId: string;
  cacNumber: string;
  tin: string;
  ein: string;
  directorName: string;
  registrationType: string;
  registrationDate: string;
  industry: string;
  businessDescription: string;
  website: string;
  mainAddressLine1: string;
  mainAddressLine2: string;
  mainCity: string;
  mainState: string;
  mainPostalCode: string;
  mainCountryCode: string;
  registeredAddressLine1: string;
  registeredAddressLine2: string;
  registeredCity: string;
  registeredState: string;
  registeredPostalCode: string;
  registeredCountryCode: string;
  officers: BusinessOfficer[];
  submittedAt: string;
}

export interface BusinessOfficer {
  id: number;
  role: string;
  firstName: string;
  middleName: string;
  lastName: string;
  nationality: string;
  dateOfBirth: string;
  email: string;
  phoneNumber: string;
  title: string;
  percentageOwned: number;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  postalCode: string;
  countryCode: string;
}

export interface OnboardingRespType {
  activeStep: string;
  anchorAccounts: AnchorAccounts;
  badges: string[];
  businessProfile: BusinessProfile;
  steps: string[];
  subtitle: string;
  title: string;
  verification: Verification;
}
export interface BusinessProfilePayload {
  businessName: string;
  businessType: string;
  businessPhoneNumber: string;
  sector: string;
  country: string;
  anchorCustomerId?: string;
  cacNumber?: string;
  tin?: string;
  ein?: string;
  bvn?: string;
  businessBvn?: string;

  directorName?: string;
  registrationType?: string;
  registrationDate?: string;
  industry?: string;
  businessDescription?: string;
  website?: string;
  mainAddressLine1?: string;
  mainAddressLine2?: string;
  mainCity?: string;
  mainState?: string;
  mainPostalCode?: string;
  mainCountryCode?: string;
  registeredAddressLine1?: string;
  registeredAddressLine2?: string;
  registeredCity?: string;
  registeredState?: string;
  registeredPostalCode?: string;
  registeredCountryCode?: string;
  officers: BusinessOfficerPayload[];
}

export type BusinessOfficerPayload = Omit<
  BusinessOfficer,
  'id' | 'middleName' | 'addressLine2'
> & {
  middleName?: string;
  addressLine2?: string;
  bvn?: string;
};
