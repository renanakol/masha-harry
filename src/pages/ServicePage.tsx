import { useEffect } from "react";
import { coachingPage, therapyPage, type DoorKey } from "@/content/site";
import { useMotion } from "@/hooks/use-motion";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { ContactSection } from "@/components/site/ContactSection";
import { CookieBanner } from "@/components/site/CookieBanner";
import { TherapySections } from "@/components/site/service/TherapySections";
import { OtherService } from "@/components/site/service/Shared";
import { CoachingSections } from "@/components/site/service/CoachingSections";

/** The page behind each door: therapy (/טיפול) or mental coaching (/אימון-מנטלי). */
export default function ServicePage({ service }: { service: DoorKey }) {
  useMotion();
  useEffect(() => {
    document.title =
      service === "therapy" ? `${therapyPage.title} ${therapyPage.latin} - מאשה הארי` : `${coachingPage.title} - מאשה הארי`;
  }, [service]);

  return (
    <div className="flex min-h-[100dvh] flex-col">
      <SiteHeader home={false} localIds={["contact"]} />
      <main id="main" className="flex-1">
        {service === "therapy" ? <TherapySections /> : <CoachingSections />}
        <ContactSection />
        <OtherService current={service} />
      </main>
      <SiteFooter />
      <CookieBanner />
    </div>
  );
}
