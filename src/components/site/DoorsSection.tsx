import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { doors, undecided } from "@/content/site";
import { noOrphan } from "@/lib/typography";
import { Button } from "@/components/ui/button";
import { SectionTitle } from "./SectionTitle";
import { Door } from "./Door";
import { WhatsAppCta } from "./WhatsAppCta";
import { Note, Pin } from "./Paper";
import { walkThrough } from "@/lib/walkThrough";

/**
 * "שתי דלתות. אותה מטרה" – two doors (therapy / coaching). Each door has a sign
 * with its title; the explanation sits underneath. Hovering opens the door a
 * little; clicking swings it open and then goes to that service's page.
 */

export function DoorsSection() {
  const navigate = useNavigate();
  const [opening, setOpening] = useState<string | null>(null);

  const go = (e: React.MouseEvent, key: string, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return navigate(href);
    setOpening(key);
    // the leaf swings open, then we walk through the doorway into the page
    const room = document.querySelector<HTMLElement>(`[data-door="${key}"] .door-room`);
    window.setTimeout(() => (room ? walkThrough(room, () => navigate(href)) : navigate(href)), 550);
  };

  return (
    <>
    <section id="doors" aria-labelledby="doors-title" className="bg-sand/35 pb-14 pt-20 md:pb-16 md:pt-28">
      <div className="container">
        <SectionTitle id="doors-title" className="text-center">
          {doors.title}
        </SectionTitle>

        <p className="reveal mx-auto mt-6 max-w-2xl text-pretty text-center text-lg leading-relaxed text-foreground/85 md:mt-8 md:text-xl md:leading-relaxed">
          {noOrphan(doors.intro)}
        </p>

        <ul className="mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-x-4 gap-y-12 md:mt-16 md:gap-12 lg:gap-20">
          {doors.items.map((d) => (
            <li key={d.key} data-door={d.key} className="reveal flex flex-col items-center text-center">
              <Link
                to={d.href}
                onClick={(e) => go(e, d.key, d.href)}
                aria-label={`${d.title}${d.latin ? ` ${d.latin}` : ""} – ${d.cta}`}
                className="door-link group block w-full rounded-t-full focus-visible:outline-none"
              >
                <Door title={d.title} latin={d.latin} tagline={d.tagline} tone={d.key} open={opening === d.key} titleAs="h3" />
              </Link>

              <div className="mt-6 max-w-[34ch] flex-1 space-y-2 text-[13.5px] leading-relaxed md:mt-10 md:space-y-3 md:text-[17px]">
                <p className="text-foreground/75">{noOrphan(d.topics)}</p>
                <p>{noOrphan(d.text)}</p>
              </div>
              <Button
                asChild
                className={`mt-4 h-auto min-h-9 gap-1.5 whitespace-normal rounded-full px-3 py-2 text-[12.5px] leading-tight md:mt-6 md:h-10 md:gap-2 md:px-6 md:text-sm ${d.key === "coaching" ? "bg-sage text-white hover:bg-sage/85" : ""}`}
              >
                <Link to={d.href} onClick={(e) => go(e, d.key, d.href)}>
                  {d.cta}
                  <ArrowLeft aria-hidden className="h-4 w-4" />
                </Link>
              </Button>
            </li>
          ))}
        </ul>

      </div>
    </section>

    {/* "מתלבטים בין טיפול לאימון?" – its own white band under the doors */}
    <section id="undecided" aria-label={undecided.title} className="bg-background py-12 md:py-16">
      <div className="container">
        <div className="mx-auto max-w-3xl">
          <div className="reveal">
          <Note tilt={-0.8} className="bg-peach/60 px-6 pb-9 pt-12 text-center md:px-12 md:pb-11 md:pt-14 md:text-right">
            <Pin className="left-1/2 top-4 -translate-x-1/2" />
            <h3 className="font-hand text-[clamp(2rem,4vw,3rem)] leading-tight text-rose-deep">{undecided.title}</h3>
            <p className="mt-1 text-xl font-semibold md:text-2xl">{undecided.subtitle}</p>
            <div className="mt-6 space-y-3 text-[17px] leading-relaxed text-foreground/85 md:text-lg">
              {undecided.paragraphs.map((p) => (
                <p key={p} className="text-pretty">
                  {noOrphan(p)}
                </p>
              ))}
            </div>
            <div className="mt-7 flex flex-col items-center gap-6 md:flex-row md:items-center md:justify-between">
              <p className="text-balance text-lg md:border-r-4 md:border-primary md:pr-4 md:text-pretty font-semibold md:text-xl">{noOrphan(undecided.closing)}</p>
              <WhatsAppCta label={undecided.cta} className="px-7" />
            </div>
          </Note>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
