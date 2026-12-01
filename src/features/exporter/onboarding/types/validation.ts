import z from 'zod';

export const businessSchema = z.object({
  businessName: z.string().min(3, 'Business name is required'),
  businessType: z.enum(['business', 'individual'], 'Select a business type'),
  country: z.string().min(1, 'Please select your country'),
  sector: z.string().min(1, 'Please select a sector'),

  cacNumber: z.string().optional(),
  tin: z.string().optional(),
  directorName: z.string().optional(),
  ein: z.string().optional(),
});

export type BusinessFormValues = z.infer<typeof businessSchema>;

export const officerSchema = z.object({
  role: z.string().min(1, 'Role is required'),
  firstName: z.string().min(1, 'First name is required'),
  middleName: z.string().optional(),
  lastName: z.string().min(1, 'Last name is required'),
  dateOfBirth: z.string().min(1, 'Date of birth is required'),
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
  phoneNumber: z.string().min(1, 'Phone number is required'),
  bvn: z
    .string()
    .optional()
    .refine(
      (value) => !value || /^\d{11}$/.test(value),
      'BVN must be 11 digits',
    ),
  title: z.string().min(1, 'Title is required'),
  percentageOwned: z
    .number({ error: 'Enter a valid percentage' })
    .min(0, 'Cannot be negative')
    .max(100, 'Cannot exceed 100%'),
  addressLine1: z.string().min(1, 'Address line 1 is required'),
  addressLine2: z.string().optional(),
  city: z.string().min(1, 'City is required'),
  state: z.string().min(1, 'State is required'),
  postalCode: z.string().min(1, 'Postal code is required'),
  countryCode: z.string().min(1, 'Country code is required'),
});

export const officersSchema = z.object({
  officers: z.array(officerSchema).min(1, 'Add at least one officer'),
});

export type Officer = z.infer<typeof officerSchema>;
export type OfficersFormValues = z.infer<typeof officersSchema>;
