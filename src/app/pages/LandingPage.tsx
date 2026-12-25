import { AppFeatures } from '@/features/app-features';
import { Hero } from '@/features/hero';
import { PageLayout } from '@/shared/components';

/** Feature sections are added here as each one is approved. */
export function LandingPage() {
  return (
    <PageLayout>
      <Hero />
      <AppFeatures />
    </PageLayout>
  );
}
