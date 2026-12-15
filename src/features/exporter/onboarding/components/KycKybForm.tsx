'use client';

import { ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import z from 'zod';
import { toast } from 'sonner';
import InputField from '@/components/form/InputFIeld';
import CustomSelect from '@/components/form/CustomSelect';
import Loader from '@/components/buttons/Loader';
import { useAppDispatch, useAppSelector } from '@/hooks/store/store';
import {
  resetOnboardingDraft,
  saveBusinessProfileDraft,
  selectBusinessProfileDraft,
  selectOfficerDraft,
} from '@/store/onboarding/onboarding.slice';
import type { KycForm } from '../../types/exporter';
import type {
  BusinessProfilePayload,
  OnboardingRespType,
} from '../types/exporterOnboardingtypes';
import { useSubmitOnboardingDetails } from '../hooks/useGetOnboarding';

interface KycKybFormProps {
  biz: OnboardingRespType;
  onSubmit: () => void;
}

/** Persisted draft wins over what the server has, so nothing typed is lost. */
const buildInitialValues = (
  biz: OnboardingRespType,
  draft: Partial<KycForm> | null,
): KycForm => {
  const profile = biz.businessProfile;

  return {
    directorName: draft?.directorName ?? profile.directorName ?? '',
    businessName: draft?.businessName ?? profile.businessName ?? '',
    businessType: draft?.businessType ?? profile.businessType ?? '',
    businessPhoneNumber:
      draft?.businessPhoneNumber ?? profile.businessPhoneNumber ?? '',
    businessDescription:
      draft?.businessDescription ?? profile.businessDescription ?? '',
    sector: draft?.sector ?? profile.sector ?? '',
    country: draft?.country ?? toCountryName(profile.country),
    registrationType: draft?.registrationType ?? profile.registrationType ?? '',
    // ISO serials need trimming for <input type="date">.
    registrationDate:
      draft?.registrationDate ?? profile.registrationDate?.slice(0, 10) ?? '',
    industry: draft?.industry ?? profile.industry ?? '',
    cacNumber: draft?.cacNumber ?? profile.cacNumber ?? '',
    tin: draft?.tin ?? profile.tin ?? '',
    ein: draft?.ein ?? profile.ein ?? '',
    bvn: draft?.bvn ?? '',
    website: draft?.website ?? profile.website ?? '',
    mainAddressLine1: draft?.mainAddressLine1 ?? profile.mainAddressLine1 ?? '',
    mainAddressLine2: draft?.mainAddressLine2 ?? profile.mainAddressLine2 ?? '',
    mainCity: draft?.mainCity ?? profile.mainCity ?? '',
    mainState: draft?.mainState ?? profile.mainState ?? '',
    mainPostalCode: draft?.mainPostalCode ?? profile.mainPostalCode ?? '',
    mainCountryCode: draft?.mainCountryCode ?? profile.mainCountryCode ?? '',
    registeredAddressLine1:
      draft?.registeredAddressLine1 ?? profile.registeredAddressLine1 ?? '',
    registeredAddressLine2:
      draft?.registeredAddressLine2 ?? profile.registeredAddressLine2 ?? '',
    registeredCity: draft?.registeredCity ?? profile.registeredCity ?? '',
    registeredState: draft?.registeredState ?? profile.registeredState ?? '',
    registeredPostalCode:
      draft?.registeredPostalCode ?? profile.registeredPostalCode ?? '',
    registeredCountryCode:
      draft?.registeredCountryCode ?? profile.registeredCountryCode ?? '',
  };
};

/** Backend expects ISO timestamps for date fields. */
const toIsoDate = (value?: string) => {
  if (!value) return undefined;

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
};
export const africanCountryOptions = [
  { label: 'Algeria', value: 'DZ', phoneCode: '+213' },
  { label: 'Angola', value: 'AO', phoneCode: '+244' },
  { label: 'Benin', value: 'BJ', phoneCode: '+229' },
  { label: 'Botswana', value: 'BW', phoneCode: '+267' },
  { label: 'Burkina Faso', value: 'BF', phoneCode: '+226' },
  { label: 'Burundi', value: 'BI', phoneCode: '+257' },
  { label: 'Cabo Verde', value: 'CV', phoneCode: '+238' },
  { label: 'Cameroon', value: 'CM', phoneCode: '+237' },
  { label: 'Central African Republic', value: 'CF', phoneCode: '+236' },
  { label: 'Chad', value: 'TD', phoneCode: '+235' },
  { label: 'Comoros', value: 'KM', phoneCode: '+269' },
  { label: 'Republic of the Congo', value: 'CG', phoneCode: '+242' },
  { label: 'Democratic Republic of the Congo', value: 'CD', phoneCode: '+243' },
  { label: "Côte d'Ivoire", value: 'CI', phoneCode: '+225' },
  { label: 'Djibouti', value: 'DJ', phoneCode: '+253' },
  { label: 'Egypt', value: 'EG', phoneCode: '+20' },
  { label: 'Equatorial Guinea', value: 'GQ', phoneCode: '+240' },
  { label: 'Eritrea', value: 'ER', phoneCode: '+291' },
  { label: 'Eswatini', value: 'SZ', phoneCode: '+268' },
  { label: 'Ethiopia', value: 'ET', phoneCode: '+251' },
  { label: 'Gabon', value: 'GA', phoneCode: '+241' },
  { label: 'Gambia', value: 'GM', phoneCode: '+220' },
  { label: 'Ghana', value: 'GH', phoneCode: '+233' },
  { label: 'Guinea', value: 'GN', phoneCode: '+224' },
  { label: 'Guinea-Bissau', value: 'GW', phoneCode: '+245' },
  { label: 'Kenya', value: 'KE', phoneCode: '+254' },
  { label: 'Lesotho', value: 'LS', phoneCode: '+266' },
  { label: 'Liberia', value: 'LR', phoneCode: '+231' },
  { label: 'Libya', value: 'LY', phoneCode: '+218' },
  { label: 'Madagascar', value: 'MG', phoneCode: '+261' },
  { label: 'Malawi', value: 'MW', phoneCode: '+265' },
  { label: 'Mali', value: 'ML', phoneCode: '+223' },
  { label: 'Mauritania', value: 'MR', phoneCode: '+222' },
  { label: 'Mauritius', value: 'MU', phoneCode: '+230' },
  { label: 'Morocco', value: 'MA', phoneCode: '+212' },
  { label: 'Mozambique', value: 'MZ', phoneCode: '+258' },
  { label: 'Namibia', value: 'NA', phoneCode: '+264' },
  { label: 'Niger', value: 'NE', phoneCode: '+227' },
  { label: 'Nigeria', value: 'NG', phoneCode: '+234' },
  { label: 'Rwanda', value: 'RW', phoneCode: '+250' },
  { label: 'São Tomé and Príncipe', value: 'ST', phoneCode: '+239' },
  { label: 'Senegal', value: 'SN', phoneCode: '+221' },
  { label: 'Seychelles', value: 'SC', phoneCode: '+248' },
  { label: 'Sierra Leone', value: 'SL', phoneCode: '+232' },
  { label: 'Somalia', value: 'SO', phoneCode: '+252' },
  { label: 'South Africa', value: 'ZA', phoneCode: '+27' },
  { label: 'South Sudan', value: 'SS', phoneCode: '+211' },
  { label: 'Sudan', value: 'SD', phoneCode: '+249' },
  { label: 'Tanzania', value: 'TZ', phoneCode: '+255' },
  { label: 'Togo', value: 'TG', phoneCode: '+228' },
  { label: 'Tunisia', value: 'TN', phoneCode: '+216' },
  { label: 'Uganda', value: 'UG', phoneCode: '+256' },
  { label: 'Zambia', value: 'ZM', phoneCode: '+260' },
  { label: 'Zimbabwe', value: 'ZW', phoneCode: '+263' },
];
export const registrationTypeOptions = [
  { label: 'Private Incorporated', value: 'Private_Incorporated' },
  { label: 'Incorporated Trustees', value: 'Incorporated_Trustees' },
  { label: 'Business Name', value: 'Business_Name' },
  { label: 'Free Zone', value: 'Free_Zone' },
  { label: 'Government', value: 'Gov' },
  {
    label: 'Private Incorporated (Government)',
    value: 'Private_Incorporated_Gov',
  },
  { label: 'Cooperative Society', value: 'Cooperative_Society' },
  { label: 'Public Incorporated', value: 'Public_Incorporated' },
];

/** Dialling codes, shared by the address country-code fields in every step. */
export const countryCodeOptions = africanCountryOptions.map(
  ({ label, phoneCode }) => ({
    label: `${label} (${phoneCode})`,
    value: phoneCode,
  }),
);

const toCountryName = (code?: string) => {
  if (!code) return '';

  const match = africanCountryOptions.find((option) => option.value === code);

  return match?.value ?? 'NG';
};

export default function KycKybForm({ biz, onSubmit }: KycKybFormProps) {
  const dispatch = useAppDispatch();
  const businessProfileDraft = useAppSelector(selectBusinessProfileDraft);
  const officerDraft = useAppSelector(selectOfficerDraft);
  const isBusiness = biz.businessProfile.businessType === 'business';

  const schema = z.object({
    directorName: z.string(),
    businessName: z.string(),
    businessType: z.string(),
    businessDescription: z.string(),
    businessPhoneNumber: z.string(),
    sector: z.string(),
    country: z.string(),
    registrationType: z.string(),
    registrationDate: z.string(),
    industry: z.string(),
    cacNumber: z.string(),
    tin: z.string(),
    ein: z.string(),
    bvn: z.string(),
    website: z.string(),
    mainAddressLine1: z.string(),
    mainAddressLine2: z.string(),
    mainCity: z.string(),
    mainState: z.string(),
    mainPostalCode: z.string(),
    mainCountryCode: z.string(),
    registeredAddressLine1: z.string(),
    registeredAddressLine2: z.string(),
    registeredCity: z.string(),
    registeredState: z.string(),
    registeredPostalCode: z.string(),
    registeredCountryCode: z.string(),
  });

  // Captured once so persisted draft updates don't overwrite active typing.
  const [initialValues] = useState(() =>
    buildInitialValues(biz, businessProfileDraft),
  );

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<KycForm>({
    resolver: zodResolver(schema),
    mode: 'onChange',
    defaultValues: initialValues,
  });

  const watchedValues = useWatch({ control });

  // Keep the draft in Redux while the user fills the form and while it submits.
  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(saveBusinessProfileDraft(watchedValues as Partial<KycForm>));
    }, 300);

    return () => clearTimeout(timer);
  }, [watchedValues, dispatch]);

  const { mutate, isPending } = useSubmitOnboardingDetails({
    successMessage: 'Business profile created successfully',
  });

  const onFormSubmit = (values: KycForm) => {
    // Persist the latest values before the request goes out.
    dispatch(saveBusinessProfileDraft(values));

    // Step 1 lives in Redux; fall back to the stored officer when empty.
    const officer = { ...biz.businessProfile.officers?.[0], ...officerDraft };

    // The profile is invalid without the officer captured in step 1.
    if (!officer.firstName || !officer.lastName) {
      toast.error('Please complete your personal details first');
      return;
    }

    const payload: BusinessProfilePayload = {
      ...values,
      country: toCountryName(values.country),
      registeredCountryCode: toCountryName(values.registeredCountryCode),
      registrationDate: toIsoDate(values.registrationDate),
      mainCountryCode: toCountryName(values.mainCountryCode),
      businessBvn: values.bvn,
      businessPhoneNumber: values.businessPhoneNumber,
      officers: [
        {
          role: officer.role ?? '',
          bvn: officer.bvn ?? '',
          firstName: officer.firstName ?? '',
          middleName: officer.middleName,
          lastName: officer.lastName ?? '',
          nationality: toCountryName(officer.countryCode ?? ''),
          dateOfBirth: toIsoDate(officer.dateOfBirth) ?? '',
          email: officer.email ?? '',
          phoneNumber: officer.phoneNumber ?? '',
          title: officer.title ?? '',
          percentageOwned: officer.percentageOwned ?? 0,
          addressLine1: officer.addressLine1 ?? '',
          addressLine2: officer.addressLine2,
          city: officer.city ?? '',
          state: officer.state ?? '',
          postalCode: officer.postalCode ?? '',
          countryCode: toCountryName(officer.countryCode ?? ''),
        },
      ],
    };

    mutate(
      { data: payload },
      {
        onSuccess: () => {
          // Server is the source of truth now; start the next visit clean.
          dispatch(resetOnboardingDraft());
          onSubmit();
        },
      },
    );
  };

  return (
    <form
      className="helix-card p-6 space-y-5"
      onSubmit={handleSubmit(onFormSubmit)}
    >
      <h2 className="helix-h3">
        {isBusiness ? 'KYB Documents' : 'KYC Documents'}
      </h2>
      <p className="text-[#9CA3AF] text-sm leading-relaxed">
        Upload scans of{' '}
        {isBusiness
          ? 'CAC certificate, TIN, director ID and proof of address'
          : 'government ID, BVN slip, proof of address'}
        . Jompshop will forward to Anchor for verification.
      </p>

      {/* Form fields */}
      <div className="grid md:grid-cols-2 gap-4">
        <InputField
          label="Business name"
          {...register('businessName')}
          error={errors.businessName?.message}
        />

        <InputField
          label="Business Type"
          {...register('businessType')}
          error={errors.businessType?.message}
        />

        <InputField
          label="Sector"
          {...register('sector')}
          error={errors.sector?.message}
        />

        <CustomSelect
          label="Country"
          name="country"
          control={control}
          placeholder="Select country"
          options={africanCountryOptions}
          error={errors.country?.message}
        />

        <InputField
          label="Director name"
          {...register('directorName')}
          error={errors.directorName?.message}
        />

        <InputField
          label="Website"
          {...register('website')}
          error={errors.website?.message}
        />

        <div className="md:col-span-2">
          <InputField
            label="Business description"
            {...register('businessDescription')}
            error={errors.businessDescription?.message}
          />
        </div>

        <p className="md:col-span-2 mt-2 text-[11px] uppercase tracking-widest text-muted">
          Main address
        </p>

        <InputField
          label="Address line 1"
          {...register('mainAddressLine1')}
          error={errors.mainAddressLine1?.message}
        />
        <InputField
          label="Address line 2"
          {...register('mainAddressLine2')}
          error={errors.mainAddressLine2?.message}
        />
        <InputField
          label="City"
          {...register('mainCity')}
          error={errors.mainCity?.message}
        />
        <InputField
          label="State"
          {...register('mainState')}
          error={errors.mainState?.message}
        />
        <InputField
          label="Postal code"
          {...register('mainPostalCode')}
          error={errors.mainPostalCode?.message}
        />
        <InputField
          label="Business phone number"
          {...register('businessPhoneNumber')}
          error={errors.businessPhoneNumber?.message}
        />
        <CustomSelect
          label="Country code"
          name="mainCountryCode"
          control={control}
          placeholder="Select country code"
          options={countryCodeOptions}
          error={errors.mainCountryCode?.message}
        />

        <p className="md:col-span-2 mt-2 text-[11px] uppercase tracking-widest text-muted">
          Registered address
        </p>

        <InputField
          label="Address line 1"
          {...register('registeredAddressLine1')}
          error={errors.registeredAddressLine1?.message}
        />
        <InputField
          label="Address line 2"
          {...register('registeredAddressLine2')}
          error={errors.registeredAddressLine2?.message}
        />
        <InputField
          label="City"
          {...register('registeredCity')}
          error={errors.registeredCity?.message}
        />
        <InputField
          label="State"
          {...register('registeredState')}
          error={errors.registeredState?.message}
        />
        <InputField
          label="Postal code"
          {...register('registeredPostalCode')}
          error={errors.registeredPostalCode?.message}
        />
        <CustomSelect
          label="Country code"
          name="registeredCountryCode"
          control={control}
          placeholder="Select country code"
          options={countryCodeOptions}
          error={errors.registeredCountryCode?.message}
        />
        <p className="md:col-span-2 mt-2 text-[11px] uppercase tracking-widest text-muted">
          Business Verification
        </p>
        <CustomSelect
          label="Registration type"
          name="registrationType"
          control={control}
          placeholder="Select registration type"
          options={registrationTypeOptions}
          error={errors.registrationType?.message}
        />

        <InputField
          label="Registration date"
          type="date"
          {...register('registrationDate')}
          error={errors.registrationDate?.message}
        />

        <InputField
          label="Industry"
          {...register('industry')}
          error={errors.industry?.message}
        />

        <InputField
          label="CAC Number"
          {...register('cacNumber')}
          error={errors.cacNumber?.message}
        />

        <InputField
          label="TIN"
          {...register('tin')}
          error={errors.tin?.message}
        />

        <InputField
          label="EIN"
          {...register('ein')}
          error={errors.ein?.message}
        />

        <InputField
          label="BVN"
          maxLength={11}
          placeholder="11 digits"
          {...register('bvn')}
          error={errors.bvn?.message}
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isPending}
        className="helix-btn-primary inline-flex items-center justify-center gap-2 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isPending ? (
          <Loader />
        ) : (
          <>
            Submit for review <ArrowRight size={14} />
          </>
        )}
      </button>
    </form>
  );
}
