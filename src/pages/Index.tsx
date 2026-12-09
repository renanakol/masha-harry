import { SiteHeader } from "@/components/site/SiteHeader";
import { Hero } from "@/components/site/Hero";
import { VoicesSection } from "@/components/site/VoicesSection";
import { CredoSection } from "@/components/site/CredoSection";
import { DoorsSection } from "@/components/site/DoorsSection";
import { MoreAboutSection } from "@/components/site/MoreAboutSection";
import { PrinciplesSection } from "@/components/site/PrinciplesSection";
import { ClosingSection } from "@/components/site/ClosingSection";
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
        <VoicesSection />
        <CredoSection />
        <DoorsSection />
        <MoreAboutSection />
        <PrinciplesSection />
        <ClosingSection />
        <ContactSection />
      </main>
      <SiteFooter />
      <CookieBanner />
    </div>
  );
}
