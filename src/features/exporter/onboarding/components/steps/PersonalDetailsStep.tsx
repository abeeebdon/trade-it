'use client';

import { useEffect, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight } from 'lucide-react';
import InputField from '@/components/form/InputFIeld';
import CustomSelect from '@/components/form/CustomSelect';
import { officerSchema, type Officer } from '../../types/validation';
import { BusinessOfficer } from '../../types/exporterOnboardingtypes';
import { countryCodeOptions } from '../KycKybForm';
import { useAppDispatch, useAppSelector } from '@/hooks/store/store';
import {
  saveOfficerDraft,
  selectOfficerDraft,
} from '@/store/onboarding/onboarding.slice';

interface PersonalDetailsStepProps {
  officers: BusinessOfficer[];
  /** Advances the wizard; step 1 is stored locally, not submitted yet. */
  onNext: () => void;
}

export default function PersonalDetailsStep({
  officers,
  onNext,
}: PersonalDetailsStepProps) {
  const dispatch = useAppDispatch();
  const officerDraft = useAppSelector(selectOfficerDraft);
  const titleArr = [
    'CEO',
    'COO',
    'CFO',
    'President',
    'CIO',
    'VP',
    'Treasurer',
    'Controller',
    'Manager',
    'Partner',
    'Member',
  ].map((title) => ({ label: title, value: title }));

  /**
   * Prefilled from the persisted draft (preferred) or the saved officer.
   * Captured once so later draft updates don't reset what the user is typing.
   */
  const [defaultValues] = useState<Officer>(() => {
    const officer = { ...officers[0], ...officerDraft };

    return {
      role: officer.role ?? '',
      firstName: officer.firstName ?? '',
      middleName: officer.middleName ?? '',
      lastName: officer.lastName ?? '',
      nationality: officer.countryCode || '+234',

      // Serial dates come back as ISO strings; <input type="date"> needs YYYY-MM-DD.
      dateOfBirth: officer.dateOfBirth?.slice(0, 10) ?? '',
      email: officer.email ?? '',
      phoneNumber: officer.phoneNumber ?? '',
      title: officer.title ?? '',
      percentageOwned: officer.percentageOwned ?? 0,
      addressLine1: officer.addressLine1 ?? '',
      addressLine2: officer.addressLine2 ?? '',
      city: officer.city ?? '',
      state: officer.state ?? '',
      postalCode: officer.postalCode ?? '',
      countryCode: officer.countryCode || '+234',
    };
  });

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<Officer>({
    resolver: zodResolver(officerSchema),
    mode: 'onChange',
    defaultValues,
  });

  const watchedValues = useWatch({ control });

  // Mirror every edit into the persisted draft (debounced to spare localStorage).
  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(saveOfficerDraft(watchedValues as Partial<Officer>));
    }, 300);

    return () => clearTimeout(timer);
  }, [watchedValues, dispatch]);

  const onSubmitForm = (values: Officer) => {
    dispatch(saveOfficerDraft(values));
    onNext();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmitForm)}
      className="helix-card p-6 space-y-5 fade-up"
    >
      <article className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="helix-h3">Personal details</h2>
          <p className="mt-1 text-[12px] text-muted">
            Complete your personal details to create your business profile. This
            information will be used for verification purposes and to ensure
            compliance with regulatory requirements.
          </p>
        </div>
      </article>

      <div className="space-y-5">
        <section className="space-y-4 rounded-lg ">
          <div className="grid gap-4 md:grid-cols-2">
            <InputField
              label="First name"
              {...register('firstName')}
              error={errors.firstName?.message}
            />

            <InputField
              label="Middle name"
              {...register('middleName')}
              error={errors.middleName?.message}
            />

            <InputField
              label="Last name"
              {...register('lastName')}
              error={errors.lastName?.message}
            />
            <CustomSelect
              label="Title"
              name="title"
              control={control}
              placeholder="Select title"
              options={titleArr}
              error={errors.title?.message}
            />

            <CustomSelect
              label="Role"
              name="role"
              control={control}
              placeholder="Select role"
              options={[
                { label: 'Director', value: 'Director' },
                { label: 'Owner', value: 'Owner' },
              ]}
              error={errors.role?.message}
            />
            <InputField
              type="date"
              label="Date of birth"
              {...register('dateOfBirth')}
              error={errors.dateOfBirth?.message}
            />

            <InputField
              label="Email"
              type="email"
              {...register('email')}
              error={errors.email?.message}
            />

            <InputField
              label="Phone number"
              {...register('phoneNumber')}
              error={errors.phoneNumber?.message}
            />

            <InputField
              label="BVN"
              maxLength={11}
              placeholder="11 digits"
              {...register('bvn')}
              error={errors.bvn?.message}
            />

            <InputField
              label="Ownership (%)"
              type="number"
              min={0}
              max={100}
              {...register('percentageOwned', {
                valueAsNumber: true,
              })}
              error={errors.percentageOwned?.message}
            />

            <InputField
              label="Address line 1"
              {...register('addressLine1')}
              error={errors.addressLine1?.message}
            />

            <InputField
              label="Address line 2"
              {...register('addressLine2')}
              error={errors.addressLine2?.message}
            />

            <InputField
              label="City"
              {...register('city')}
              error={errors.city?.message}
            />

            <InputField
              label="State"
              {...register('state')}
              error={errors.state?.message}
            />

            <InputField
              label="Postal code"
              {...register('postalCode')}
              error={errors.postalCode?.message}
            />

            <CustomSelect
              label="Country code"
              name="countryCode"
              control={control}
              placeholder="Select country code"
              options={countryCodeOptions}
              error={errors.countryCode?.message}
            />
          </div>
        </section>
      </div>

      <button
        type="submit"
        className="helix-btn-primary inline-flex items-center justify-center gap-2"
      >
        Continue <ArrowRight size={14} />
      </button>
    </form>
  );
}
