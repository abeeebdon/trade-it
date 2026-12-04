export interface RegisterPostData {
  firstName?: string;
  lastName?: string;
  middleName?: string;
  email: string;
  password: string;
  customerTypeIds: number[];
  countryId?: number | string;
}
