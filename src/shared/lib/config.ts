export interface NavLink {
  label: string;
  /** Id of a section on the landing page, without the "#". */
  sectionId: string;
}

export const config = {
  appName: 'Light Express',
  companyName: 'Limelight Couriers',
  city: 'Uyo, Nigeria',
  /** Each section adds its link here when it is built, so the navbar never points at nothing. */
  navLinks: [
    { label: 'Features', sectionId: 'features' },
    { label: 'How it works', sectionId: 'how-it-works' },
  ] as NavLink[],
};
