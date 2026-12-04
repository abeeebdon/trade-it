import { useMutation, useQuery } from '@tanstack/react-query';
import {
  approveVerification,
  getVerificationById,
  getVerificationQueue,
  rejectVerification,
} from '../api/adminVerificationsApi';
import { invalidateQueries } from '@/lib/react-query';

export const useGetVerificationQueue = () => {
  return useQuery({
    queryKey: ['admin-verifications-queue'],
    queryFn: getVerificationQueue,
  });
};

export const useGetVerificationById = (id?: string | number | null) => {
  return useQuery({
    queryKey: ['admin-verification', id],
    queryFn: () => getVerificationById({ id: id as string | number }),
    enabled: !!id,
  });
};
export const useApproveVerification = () => {
  return useMutation({
    mutationFn: approveVerification,
    onSuccess: () => {
      invalidateQueries(['admin-verifications-queue']);
      invalidateQueries(['admin-verification']);
    },
  });
};
export const useRejectVerification = () => {
  return useMutation({
    mutationFn: rejectVerification,
    onSuccess: () => {
      invalidateQueries(['admin-verifications-queue']);
      invalidateQueries(['admin-verification']);
    },
  });
};
