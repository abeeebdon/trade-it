import { keepPreviousData, useQuery } from '@tanstack/react-query';
import {
  getShopifyCustomerById,
  getShopifyCustomers,
} from '../api/shopifyCustomers';
import type { GetShopifyCustomersParams } from '../types';

export const useGetShopifyCustomers = ({
  pageSize = 10,
  search,
  cursor,
}: GetShopifyCustomersParams = {}) => {
  return useQuery({
    queryKey: ['admin-shopify-customers', pageSize, search ?? '', cursor ?? ''],
    queryFn: () => getShopifyCustomers({ pageSize, search, cursor }),
    placeholderData: keepPreviousData,
    staleTime: 60 * 1000,
  });
};

export const useGetShopifyCustomerById = (id?: string | null) => {
  return useQuery({
    queryKey: ['admin-shopify-customer', id ?? ''],
    queryFn: () => getShopifyCustomerById(id as string),
    enabled: Boolean(id),
    staleTime: 60 * 1000,
  });
};
