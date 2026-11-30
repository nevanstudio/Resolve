import { SiteHeader } from '@/components/layout/site-header';
import { SiteFooter } from '@/components/layout/site-footer';
import { HeroSection } from '@/components/home/hero-section';
import { SolverWorkspace } from '@/components/home/solver-workspace';
import { HowItWorks } from '@/components/home/how-it-works';
import { SolutionPreview } from '@/components/home/solution-preview';
import { ResponsibleUse } from '@/components/home/responsible-use';
import { FinalCta } from '@/components/home/final-cta';

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <SolverWorkspace />
        <HowItWorks />
        <SolutionPreview />
        <ResponsibleUse />
        <FinalCta />
      </main>
      <SiteFooter />
    </div>
  );
}
