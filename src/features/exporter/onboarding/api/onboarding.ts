import api from '@/configs/api-config';
import { APIENDPOINTSTWO } from '@/configs/api-urls';
import type {
  BusinessProfilePayload,
  OnboardingRespType,
} from '../types/exporterOnboardingtypes';

export const getExporterOnboardingStatus = async () => {
  try {
    const response = await api.get<{ data: OnboardingRespType }>(
      APIENDPOINTSTWO.EXPORTER_ONBOARDING,
    );
    return response.data.data;
  } catch (error) {
    throw error;
  }
};

export const onbaording = async ({
  data,
}: {
  data: Partial<BusinessProfilePayload>;
}) => {
  try {
    const response = await api.post(
      APIENDPOINTSTWO.EXPORTER_ONBOARDING_BUSINESS_PROFILE,
      data,
    );
    return response.data.data;
  } catch (error) {
    throw error;
  }
};
