export interface RegisterPostData {
  firstName?: string;
  lastName?: string;
  middleName?: string;
  fullName?: string;
  email: string;
  country?: string;
  password: string;
  confirmPassword?: string;
  customerTypeIds: number[];
  countryId?: number;
}
