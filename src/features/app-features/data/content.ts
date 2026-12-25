import {
  MapPinned,
  Pill,
  Repeat,
  Route,
  ShieldCheck,
  ShoppingBag,
  ShoppingBasket,
  Tag,
  Utensils,
} from 'lucide-react';

export const appFeaturesContent = {
  eyebrow: 'Features',
  title: 'Deliveries made simple',
  text: 'Everything you need to send a package across Uyo, in one app.',
  items: [
    {
      Icon: Route,
      title: 'Several drop-offs',
      text: 'Send to more than one address from a single pickup, all in one order.',
    },
    {
      Icon: Tag,
      title: 'Upfront prices',
      text: 'See the price of every drop before you pay. No haggling, no surprises.',
    },
    {
      Icon: MapPinned,
      title: 'Live tracking',
      text: 'Watch your rider on the map and share a tracking link with your recipients.',
    },
    {
      Icon: ShieldCheck,
      title: 'Secure payment',
      text: 'Pay safely in the app with Paystack.',
    },
  ],
};

/** Not available yet. Wording follows the app's own "coming soon" screens. */
export const plannedContent = {
  title: 'More on the way',
  text: 'Deliveries come first. Here is what we plan to add, with more to follow.',
  badge: 'Coming soon',
  items: [
    { Icon: ShoppingBag, title: 'Shopping', text: 'Everyday items and goods from local stores.' },
    { Icon: Utensils, title: 'Food orders', text: 'Meals and drinks from restaurants near you.' },
    { Icon: ShoppingBasket, title: 'Groceries', text: 'Fresh groceries from partner stores.' },
    { Icon: Pill, title: 'Drugs', text: 'Medicines from licensed pharmacies.' },
    { Icon: Repeat, title: 'Subscriptions', text: 'Plans with lower delivery rates for regular senders.' },
  ],
};
