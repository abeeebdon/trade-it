import api from '@/configs/api-config';
import { APIENDPOINTSTWO } from '@/configs/api-urls';
import type {
  GetShopifyCustomersParams,
  ShopifyCustomer,
  ShopifyCustomerResponse,
  ShopifyCustomersResponse,
} from '../types';

/**
 * Shopify ids look like `gid://shopify/Customer/123`. A gid cannot be used as
 * a single URL path segment, so the numeric tail is used when present.
 */
const toCustomerPathId = (id: string) => {
  const lastSegment = id.split('/').filter(Boolean).pop() ?? id;
  return encodeURIComponent(lastSegment);
};

/**
 * Fetches a page of Shopify customers.
 *
 * `GET /v1/AdminShopify/customers?pageSize=10&search=&cursor=`
 */
export const getShopifyCustomers = async ({
  pageSize = 10,
  search,
  cursor,
}: GetShopifyCustomersParams = {}): Promise<ShopifyCustomersResponse> => {
  const response = await api.get(APIENDPOINTSTWO.ADMIN_SHOPIFY_CUSTOMERS, {
    params: {
      pageSize,
      search: search?.trim() || undefined,
      cursor: cursor || undefined,
    },
  });

  return response.data;
};

/**
 * Fetches a single Shopify customer.
 *
 * `GET /v1/AdminShopify/customers/{id}`
 */
export const getShopifyCustomerById = async (
  id: string,
): Promise<ShopifyCustomer> => {
  const response = await api.get<ShopifyCustomerResponse>(
    APIENDPOINTSTWO.ADMIN_SHOPIFY_CUSTOMER_BY_ID(toCustomerPathId(id)),
  );

  return response.data.data;
};
