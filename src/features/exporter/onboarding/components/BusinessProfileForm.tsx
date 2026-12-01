'use client';

import { ArrowRight } from 'lucide-react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import InputField from '@/components/form/InputFIeld';
import CustomSelect from '@/components/form/CustomSelect';
import { useGetProductCategories } from '../../hooks/useProducts';
import { useMemo } from 'react';
import { useSubmitOnboardingDetails } from '../hooks/useGetOnboarding';
import { BusinessFormValues, businessSchema } from '../types/validation';
import { countries } from './constants';
import { OnboardingRespType } from '../types/exporterOnboardingtypes';
interface BusinessProfileFormProps {
  /** Advances the wizard; navigation state is owned by the page. */
  setCurrentStep: (n: number) => void;
  biz: OnboardingRespType;
}

export default function BusinessProfileForm({
  setCurrentStep,
  biz,
}: BusinessProfileFormProps) {
  const businessProfile = biz.businessProfile;
  const defaultValues: BusinessFormValues = {
    businessName: businessProfile?.businessName ?? '',
    businessType: (businessProfile?.businessType === 'individual'
      ? 'individual'
      : 'business') as 'business' | 'individual',
    country: businessProfile?.country ?? 'Nigeria',
    sector: businessProfile?.sector ?? '',
    cacNumber: businessProfile?.cacNumber ?? '',
    tin: businessProfile?.tin ?? '',
    directorName: businessProfile?.directorName ?? '',
    ein: businessProfile?.ein ?? '',
  };

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<BusinessFormValues>({
    resolver: zodResolver(businessSchema),
    defaultValues,
  });
  const { data } = useGetProductCategories();
  const SECTORS = useMemo(() => {
    return data
      ? data.data.map((d) => ({
          label: d.name,
          value: d.name,
        }))
      : [];
  }, [data]);
  const country = useWatch({ control, name: 'country' });
  const businessType = useWatch({ control, name: 'businessType' });

  const isNigeriaBusiness =
    country === 'Nigeria' && businessType === 'business';

  const isUS = country === 'United States';
  const { mutate, isPending } = useSubmitOnboardingDetails({
    successMessage: 'Business profile created successfully',
  });
  const onSubmit = (data: BusinessFormValues) => {
    mutate(
      {
        data: {
          ...data,
          // Officers come from the stored business profile; ids are server-owned.
          officers: (businessProfile?.officers ?? []).map((officer) => ({
            role: officer.role,
            firstName: officer.firstName,
            middleName: officer.middleName,
            lastName: officer.lastName,
            nationality: officer.nationality,
            dateOfBirth: officer.dateOfBirth,
            email: officer.email,
            phoneNumber: officer.phoneNumber,
            title: officer.title,
            percentageOwned: officer.percentageOwned,
            addressLine1: officer.addressLine1,
            addressLine2: officer.addressLine2,
            city: officer.city,
            state: officer.state,
            postalCode: officer.postalCode,
            countryCode: officer.countryCode,
          })),
        },
      },
      {
        onSuccess: () => setCurrentStep(2),
      },
    );
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="helix-card p-6 space-y-5 fade-up"
    >
      <h2 className="helix-h3">Create your business profile</h2>

      <div className="grid md:grid-cols-2 gap-4">
        <InputField
          label="Business name"
          {...register('businessName')}
          error={errors.businessName?.message}
        />

        <CustomSelect
          label="Registration type"
          name="businessType"
          control={control}
          error={errors.businessType?.message}
          options={[
            { label: 'Business Entity', value: 'business' },
            { label: 'Individual', value: 'individual' },
          ]}
        />

        <CustomSelect
          label="Country"
          name="country"
          control={control}
          error={errors.country?.message}
          options={countries}
        />

        <CustomSelect
          label="Sector"
          name="sector"
          control={control}
          error={errors.sector?.message}
          options={SECTORS}
        />

        {isNigeriaBusiness && (
          <>
            <InputField
              label="CAC Number"
              placeholder="RC-XXXXXXX"
              {...register('cacNumber')}
              error={errors.cacNumber?.message}
            />

            <InputField
              label="TIN"
              {...register('tin')}
              error={errors.tin?.message}
            />

            <InputField
              label="Director Name"
              {...register('directorName')}
              error={errors.directorName?.message}
            />
          </>
        )}

        {isUS && (
          <InputField
            label="EIN (9 digits)"
            placeholder="XX-XXXXXXX"
            {...register('ein')}
            error={errors.ein?.message}
          />
        )}
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="helix-btn-primary inline-flex items-center gap-2 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Continue <ArrowRight size={14} />
      </button>
    </form>
  );
}
