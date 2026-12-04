export type EmailSubscription = 'subscribed' | 'not-subscribed';

export interface Customer {
  id: number;
  name: string;
  subscription: EmailSubscription;
  location: string;
  orders: number;
  amountSpent: number;
}

export type CustomerSegment =
  | 'all'
  | 'subscribed'
  | 'not-subscribed'
  | 'repeat'
  | 'new';

// ── Shopify customers (GET /v1/AdminShopify/customers) ─────────

export type EmailMarketingConsent =
  | 'SUBSCRIBED'
  | 'NOT_SUBSCRIBED'
  | 'PENDING'
  | 'UNSUBSCRIBED'
  | 'REDACTED'
  | 'INVALID';

export interface ShopifyCustomer {
  id: string;
  firstName: string;
  lastName: string;
  displayName: string;
  email: string;
  phone: string;
  note: string;
  emailMarketingConsent: EmailMarketingConsent;
  city: string;
  province: string;
  country: string;
  ordersCount: number;
  amountSpent: string;
  currencyCode: string;
  createdAt: string;
}

export interface ShopifyCustomersData {
  customers: ShopifyCustomer[];
  hasNextPage: boolean;
  endCursor: string | null;
}

export interface ShopifyCustomersResponse {
  success: boolean;
  message: string;
  data: ShopifyCustomersData;
  statusCode: number;
}

export interface GetShopifyCustomersParams {
  pageSize?: number;
  search?: string;
  cursor?: string;
}

export interface ShopifyCustomerResponse {
  success: boolean;
  message: string;
  data: ShopifyCustomer;
  statusCode: number;
}
