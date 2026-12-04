import type { Customer } from '../types';

export const CUSTOMERS: Customer[] = [
  {
    id: 1,
    name: 'Abeeb Maroof',
    subscription: 'not-subscribed',
    location: 'Camden ME, United States',
    orders: 0,
    amountSpent: 0,
  },
  {
    id: 2,
    name: 'Ajaye Bunmi',
    subscription: 'not-subscribed',
    location: 'Wallace NC, United States',
    orders: 0,
    amountSpent: 0,
  },
  {
    id: 3,
    name: 'ajaye priscilla',
    subscription: 'subscribed',
    location: 'Saint John NB, Canada',
    orders: 2,
    amountSpent: 352.44,
  },
  {
    id: 4,
    name: 'Ayumu Hirano',
    subscription: 'not-subscribed',
    location: '',
    orders: 2,
    amountSpent: 441.96,
  },
  {
    id: 5,
    name: 'Russell Winfield',
    subscription: 'not-subscribed',
    location: 'Toronto, Canada',
    orders: 1,
    amountSpent: 66.5,
  },
  {
    id: 6,
    name: 'Karine Ruby',
    subscription: 'not-subscribed',
    location: 'Ottawa, Canada',
    orders: 1,
    amountSpent: 266,
  },
];
