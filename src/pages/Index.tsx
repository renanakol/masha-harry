import { SiteHeader } from "@/components/site/SiteHeader";
import { Hero } from "@/components/site/Hero";
import { IntroSection } from "@/components/site/IntroSection";
import { CredoSection } from "@/components/site/CredoSection";
import { DoorsSection } from "@/components/site/DoorsSection";
import { HowIWorkSection } from "@/components/site/HowIWorkSection";
import { PrinciplesSection } from "@/components/site/PrinciplesSection";
import { IncludesSection, TopicsSection } from "@/components/site/Sections";
import { ContactSection } from "@/components/site/ContactSection";
import { SiteFooter } from "@/components/site/SiteFooter";
import { CookieBanner } from "@/components/site/CookieBanner";
import { useMotion } from "@/hooks/use-motion";

export default function Index() {
  useMotion();
  return (
    <div className="min-h-[100dvh] overflow-x-clip">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-[70] focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:shadow">
        דילוג לתוכן
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <IntroSection />
        <CredoSection />
        <DoorsSection />
        <HowIWorkSection />
        <PrinciplesSection />
        <IncludesSection />
        <TopicsSection />
        <ContactSection />
      </main>
      <SiteFooter />
      <CookieBanner />
    </div>
  );
}
