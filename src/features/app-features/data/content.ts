import { MapPinned, Route, ShieldCheck, Tag } from 'lucide-react';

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
