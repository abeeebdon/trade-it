import { z } from 'zod';

export const passwordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters long')
  .max(64, 'Password must not exceed 64 characters')
  .regex(/[a-z]/, 'Must include at least one lowercase letter')
  .regex(/[A-Z]/, 'Must include at least one uppercase letter')
  .regex(/[0-9]/, 'Must include at least one number')
  .regex(/[^a-zA-Z0-9]/, 'Must include at least one special character');
export const loginSchema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z
    .string()
    .min(8, 'Password is required')
    .max(64, 'Password must not exceed 64 characters'),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
export const forgotPasswordSchema = z.object({
  email: z.string().email('Enter a valid email address'),
});
export type forgotPasswordValues = z.infer<typeof forgotPasswordSchema>;
export const resetPasswordSchema = z
  .object({
    password: passwordSchema,
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export type ResetPasswordValues = z.infer<typeof resetPasswordSchema>;
export const registerSchema = z
  .object({
    firstName: z.string().min(1, 'First name is required'),
    lastName: z.string().min(1, 'Last name is required'),
    middleName: z.string().optional(),
    email: z.string().email('Enter a valid email'),
    country: z.string().min(1, 'Please select your country'),
    password: passwordSchema,
    confirmPassword: z.string().min(1, 'Please confirm your password'),
    role: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export type RegisterFormValues = z.infer<typeof registerSchema>;

// Shipping / packaging schema

export const shippingSchema = z.object({
  isPhysical: z.boolean(),
  packageId: z.string(),
  length: z.number().nonnegative(),
  width: z.number().nonnegative(),
  height: z.number().nonnegative(),
  dimensionUnit: z.string(),
  weight: z.number().nonnegative(),
  weightUnit: z.string(),
  countryOfOrigin: z.string(),
  hsCode: z.string(),
});

export type ShippingFormValues = z.infer<typeof shippingSchema>;

export const shippingDefaults: ShippingFormValues = {
  isPhysical: true,
  packageId: 'store-default-sample-box',
  length: 0,
  width: 0,
  height: 0,
  dimensionUnit: 'in',
  weight: 0,
  weightUnit: 'lb',
  countryOfOrigin: '',
  hsCode: '',
};

// Product validation schema

export const productSchema = z.object({
  name: z.string().min(2, 'Product name is required'),
  category: z.string().min(1, 'Please select a category'),

  quantity: z.number({ error: 'Please select quantity' }),

  price_usd: z
    .number({ error: 'Price is required' })
    .positive('Price must be greater than 0'),

  moq: z
    .number({ error: 'MOQ is required' })
    .int()
    .positive('MOQ must be at least 1'),

  description: z.string().min(10, 'Description must be at least 10 characters'),

  currencyId: z.number(),
  statusId: z.number(),
  thumbnail: z.instanceof(File).nullable().optional(),
  images: z
    .array(z.instanceof(File))
    .min(1, 'At least one product image is required'),
  thumbnailPreview: z.string().nullable().optional(),
  imagePreviews: z.array(z.string()).optional(),

  // Captured in form state only — not sent to the API yet.
  shipping: shippingSchema.optional(),
});

export type ProductFormValues = z.infer<typeof productSchema>;

// Editing may keep already-uploaded images instead of requiring new files.
export const productEditSchema = productSchema
  .extend({
    images: z.array(z.instanceof(File)),
  })
  .refine(
    (values) =>
      values.images.length > 0 || (values.imagePreviews?.length ?? 0) > 0,
    {
      message: 'At least one product image is required',
      path: ['images'],
    },
  );

export type ProductEditFormValues = z.infer<typeof productEditSchema>;
