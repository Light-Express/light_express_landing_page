export interface Store {
  id: 'ios' | 'android';
  name: 'App Store' | 'Google Play';
  /** Listing address. `null` shows "Coming soon" and the tile cannot be clicked. */
  url: string | null;
}

/** The launch switch: put each listing's address here when the app is live. */
export const stores: Store[] = [
  { id: 'ios', name: 'App Store', url: null },
  { id: 'android', name: 'Google Play', url: null },
];
