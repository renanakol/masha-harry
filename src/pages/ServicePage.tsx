import { useEffect } from "react";
import { doors, type DoorKey } from "@/content/site";
import { noOrphan } from "@/lib/typography";
import { useMotion } from "@/hooks/use-motion";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Door } from "@/components/site/Door";
import { IncludesSection, TopicsSection } from "@/components/site/Sections";
import { ContactSection } from "@/components/site/ContactSection";
import { CookieBanner } from "@/components/site/CookieBanner";

/**
 * Service page behind each door. For now it holds the door's own copy; the
 * coaching page also shows the coaching tracks and "what coaching includes".
 * More copy for each page will come from the client.
 */
export default function ServicePage({ service }: { service: DoorKey }) {
  const d = doors.items.find((x) => x.key === service)!;
  useMotion();
  useEffect(() => {
    document.title = `${d.title}${d.latin ? ` ${d.latin}` : ""} - מאשה הארי`;
  }, [d]);

  return (
    <div className="flex min-h-[100dvh] flex-col">
      <SiteHeader home={false} localIds={["contact"]} />
      <main id="main" className="flex-1">
        <section
          aria-labelledby="service-title"
          className={`${service === "therapy" ? "bg-blush/35" : "bg-sage/35"} pb-20 pt-32 md:pb-28 md:pt-40`}
        >
          <div className="container grid items-center gap-14 md:grid-cols-[1.15fr_0.85fr] md:gap-16">
            <div className="max-w-[56ch] space-y-5 text-[17px] leading-relaxed md:text-lg">
              <h1 id="service-title" className="animate-fade-up font-hand text-[clamp(3rem,6.5vw,5rem)] leading-none">
                {d.title}
                {d.latin && (
                  <bdi dir="ltr" className="mr-3 inline-block align-middle font-sans text-[0.35em] font-semibold tracking-[0.08em] text-foreground/70">
                    {d.latin}
                  </bdi>
                )}
              </h1>
              <p className="reveal text-2xl font-semibold leading-snug md:text-[1.75rem]">{noOrphan(d.tagline)}</p>
              <p className="reveal text-foreground/80">{noOrphan(d.topics)}</p>
              <p className="reveal border-r-4 border-primary pr-5 font-semibold">{noOrphan(d.text)}</p>
            </div>
            {/* the door, already open */}
            <div className="reveal order-first md:order-none">
              <Door title={d.title} latin={d.latin} tone={d.key} open className="max-w-[15rem] md:max-w-[17rem]" />
            </div>
          </div>
        </section>

        {service === "coaching" && (
          <>
            <TopicsSection />
            <IncludesSection />
          </>
        )}
        <ContactSection />
      </main>
      <SiteFooter />
      <CookieBanner />
    </div>
  );
}
