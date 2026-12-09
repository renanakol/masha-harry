import { useEffect } from "react";
import { howIWork } from "@/content/site";
import { useMotion } from "@/hooks/use-motion";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { HowIWorkSection } from "@/components/site/HowIWorkSection";
import { PrinciplesSection } from "@/components/site/PrinciplesSection";
import { ContactSection } from "@/components/site/ContactSection";
import { CookieBanner } from "@/components/site/CookieBanner";

/** "איך אני עובדת" – its own page (moved off the home page). */
export default function HowIWorkPage() {
  useMotion();
  useEffect(() => {
    document.title = `${howIWork.title} - מאשה הארי`;
  }, []);

  return (
    <div className="flex min-h-[100dvh] flex-col">
      <SiteHeader home={false} localIds={["contact"]} />
      <main id="main" className="flex-1">
        <HowIWorkSection page />
        <PrinciplesSection />
        <ContactSection />
      </main>
      <SiteFooter />
      <CookieBanner />
    </div>
  );
}
