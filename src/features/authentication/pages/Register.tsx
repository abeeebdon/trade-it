'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { RegisterFormValues, registerSchema } from '../components/validation';
import InputField from '@/components/form/InputFIeld';
import CustomSelect from '@/components/form/CustomSelect';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { COUNTRY_OPTIONS, ROLES } from '../components/data';
import Loader from '@/components/buttons/Loader';
import { motion } from 'motion/react';
import { registerApi } from '../api/auth';
import { useAppSelector } from '@/hooks/store/store';
import { toast } from 'sonner';
import JompFullLogo from '../components/JompFullLogo';

export default function Register() {
  const [loading, setLoading] = useState(false);
  const userRole = useAppSelector((state) => state.auth.userRole);
  const router = useRouter();
  const searchParams = useSearchParams();

  const roleFromQuery = searchParams.get('role');

  const role =
    ROLES.find((r) => r.value.toLowerCase() === roleFromQuery?.toLowerCase()) ??
    ROLES[2]; // Default to the third role if not found

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      role: role?.value,
      country: 'Nigeria',
    },
  });

  const onSubmit = async (data: RegisterFormValues) => {
    const fullName = [data.firstName, data.middleName, data.lastName]
      .filter(Boolean)
      .join(' ');

    const postData = {
      firstName: data.firstName,
      lastName: data.lastName,
      middleName: data.middleName ?? '',
      fullName,
      email: data.email,
      country: data.country,
      password: data.password,
      confirmPassword: data.confirmPassword,
      customerTypeIds: [userRole?.id ?? 1],
    };
    setLoading(true);
    try {
      const result = await registerApi(postData);
      if (result.success) {
        toast.success(result.message);
        router.push('/login');
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const message = (error as any)?.response?.data?.message;
      toast.error(
        message ?? 'An error occurred during registration. Please try again.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md helix-card p-8 fade-up">
      <Link href="/" className="md:hidden flex justify-center mb-7">
        <JompFullLogo />
      </Link>

      <h2 className="helix-kicker mb-2">Sign up · {role?.title}</h2>
      <h1 className="helix-h2 capitalize">
        {role?.value === 'consumer'
          ? 'Start shopping in seconds'
          : 'Create your business profile'}
      </h1>
      <p className="text-[#9CA3AF] text-sm mt-2">{role?.blurb}</p>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mt-7 space-y-4"
        data-testid="register-form"
      >
        {/* NAMES */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <InputField
            label="First name"
            placeholder="John"
            {...register('firstName')}
            error={errors.firstName?.message}
            name="firstName"
          />

          <InputField
            label="Last name"
            placeholder="Doe"
            {...register('lastName')}
            error={errors.lastName?.message}
            name="lastName"
          />
        </div>

        <InputField
          label="Middle name"
          placeholder="Optional"
          {...register('middleName')}
          error={errors.middleName?.message}
          name="middleName"
        />

        {/* EMAIL */}
        <InputField
          label="Email"
          type="email"
          placeholder="you@company.com"
          {...register('email')}
          error={errors.email?.message}
          name="email"
        />

        {/* COUNTRY */}
        <CustomSelect
          label="Country"
          name="country"
          control={control}
          placeholder="Select country"
          options={COUNTRY_OPTIONS}
          error={errors.country?.message}
        />

        {/* PASSWORD */}
        <InputField
          label="Password"
          type="password"
          placeholder="••••••••"
          {...register('password')}
          error={errors.password?.message}
          name="password"
        />

        <InputField
          label="Confirm password"
          type="password"
          placeholder="••••••••"
          {...register('confirmPassword')}
          error={errors.confirmPassword?.message}
          name="confirmPassword"
        />

        {/* ROLE */}

        {/* SUBMIT */}

        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.9 }}
          disabled={loading}
          className="helix-btn-primary capitalize w-full"
        >
          {loading ? <Loader /> : `Create my ${role?.value} account`}
        </motion.button>
      </form>
      <div className="mt-8 text-center text-[13px] text-[#9CA3AF]">
        Already have an account?{' '}
        <Link href="/login" className="text-[#C9922A] font-semibold">
          Sign in
        </Link>
      </div>
    </div>
  );
}
