import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { getExporterOnboardingStatus, onbaording } from '../api/onboarding';
import { toast } from 'sonner';
import type { OnboardingRespType } from '../types/exporterOnboardingtypes';

export const useGetExporterOnboardingDetails = () => {
  const query = useQuery<OnboardingRespType>({
    queryKey: ['onboarding-details'],
    queryFn: getExporterOnboardingStatus,
  });

  return {
    data: query.data,
    isPending: query.isPending,
  };
};

export const useSubmitOnboardingDetails = (options?: {
  successMessage?: string;
}) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: onbaording,

    onSuccess: () => {
      toast.success(options?.successMessage ?? 'Saved successfully');

      queryClient.invalidateQueries({
        queryKey: ['onboarding-details'],
      });
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message || 'Failed to submit onboarding details',
      );
    },
  });
};
