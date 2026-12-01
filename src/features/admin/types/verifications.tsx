export interface VerificationOfficer {
  id: number;
  role: string;
  firstName: string;
  middleName?: string;
  lastName: string;
  nationality: string;
  dateOfBirth: string;
  email: string;
  phoneNumber: string;
  title: string;
  percentageOwned: number;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  countryCode: string;
}

export interface VerificationResp {
  id: number | string;
  userId: number;
  businessName: string;
  businessType: string;
  country: string;
  sector: string;
  anchorCustomerId: string;
  cacNumber: string;
  bvn: string;
  tin: string;
  ein: string;
  directorName: string;
  kycStatus: 'pending' | 'approved' | 'rejected';
  kybStatus: 'pending' | 'approved' | 'rejected';
  status: 'pending' | 'approved' | 'rejected';
  adminNote: string;
  submittedAt: string;
  reviewedAt: string | null;
  provisionedAt: string | null;
}

export interface VerificationDetailsResp extends VerificationResp {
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
  officers?: VerificationOfficer[];
}

export type ApproveVerificationPayload = {
  id: string | number;
  data: { note: string };
};
export interface VerificationCardPRops {
  b: VerificationResp;
}
