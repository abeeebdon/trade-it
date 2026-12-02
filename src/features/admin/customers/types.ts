export type EmailSubscription = 'subscribed' | 'not-subscribed';

export interface Customer {
  id: number;
  name: string;
  subscription: EmailSubscription;
  location: string;
  orders: number;
  amountSpent: number;
}

export type CustomerSegment =
  | 'all'
  | 'subscribed'
  | 'not-subscribed'
  | 'repeat'
  | 'new';
