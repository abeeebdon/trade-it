import { authRoleType } from '@/types';
import { Globe, LucideIcon, ShoppingBag, Store } from 'lucide-react';

export interface RoleType {
  value: authRoleType;
  title: string;
  sub: string;
  blurb: string;
  Icon: LucideIcon;
  pill: string;
}

export const COUNTRY_OPTIONS = [
  'Nigeria',
  'Ghana',
  'Kenya',
  'South Africa',
  'Egypt',
  'Ethiopia',
  'Tanzania',
  'Uganda',
  'Rwanda',
  'Senegal',
  "Côte d'Ivoire",
  'Cameroon',
  'United States',
  'United Kingdom',
  'Canada',
  'United Arab Emirates',
  'China',
  'India',
].map((country) => ({ label: country, value: country }));
export const ROLES: RoleType[] = [
  {
    value: 'consumer',
    title: 'Direct Customer',
    sub: "I'm here to shop",
    blurb:
      'Buy authentic African goods for personal use. Escrow-protected on every order.',
    Icon: ShoppingBag,
    pill: 'Free · most popular',
  },
  {
    value: 'retailer',
    title: 'Retailer / Bulk Buyer',
    sub: 'I am based in United States. I import & resell at scale',
    blurb:
      'Source bulk inventory from verified African suppliers. RFQs, custom quotes, US-bonded warehousing.',
    Icon: Store,
    pill: 'Business · Importer',
  },
  {
    value: 'exporter',
    title: 'African Exporter',
    sub: "I'm a producer / supplier from Africa",
    blurb:
      'List products, sell direct-to-consumer (Riby of record) or wholesale, access JompStart credit.',
    Icon: Globe,
    pill: 'Business · Supplier',
  },
];
