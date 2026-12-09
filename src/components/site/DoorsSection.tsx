import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { doors, undecided } from "@/content/site";
import { noOrphan } from "@/lib/typography";
import { Button } from "@/components/ui/button";
import { SectionTitle } from "./SectionTitle";
import { Door } from "./Door";
import { Note, Pin } from "./Paper";
import { VideoPlaceholder } from "./VideoPlaceholder";

/**
 * "שתי דלתות. אותה מטרה" – two doors (therapy / coaching). Each door has a sign
 * with its title; the explanation sits underneath. Hovering opens the door a
 * little; clicking swings it open and then goes to that service's page.
 */
// the first paragraph names two entry points ("לפעמים… לפעמים…"): one per door
const entryPoints = doors.paragraphs[0].split(/(?<=\.) (?=לפעמים)/);

export function DoorsSection() {
  const navigate = useNavigate();
  const [opening, setOpening] = useState<string | null>(null);

  const go = (e: React.MouseEvent, key: string, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return navigate(href);
    setOpening(key);
    window.setTimeout(() => navigate(href), 750);
  };

  return (
    <>
    <section id="doors" aria-labelledby="doors-title" className="bg-sand/35 py-20 md:py-28">
      <div className="container">
        <SectionTitle id="doors-title" className="text-center">
          {doors.title}
        </SectionTitle>

        {/* intro: the two entry points (each with its door's color) beside the shared direction */}
        <div className="mx-auto mt-10 grid max-w-5xl gap-8 text-[17px] leading-relaxed md:mt-14 md:grid-cols-2 md:gap-14 md:text-lg lg:gap-20">
          <ul className="space-y-5">
            {entryPoints.map((t, i) => (
              <li key={t} className="reveal flex gap-4">
                <span aria-hidden className={`mt-2.5 h-3 w-3 shrink-0 rounded-full ${i === 0 ? "bg-blush" : "bg-sage"}`} />
                <span className="text-pretty text-foreground/85">{noOrphan(t)}</span>
              </li>
            ))}
          </ul>
          <div className="space-y-5 md:border-r-2 md:border-foreground/10 md:pr-10 lg:pr-14">
            <p className="reveal text-xl font-semibold leading-snug text-foreground md:text-[1.375rem]">{noOrphan(doors.paragraphs[1])}</p>
            <p className="reveal text-pretty text-foreground/80">{noOrphan(doors.paragraphs[2])}</p>
          </div>
        </div>

        <ul className="mx-auto mt-16 grid max-w-5xl gap-16 md:grid-cols-2 md:gap-12 lg:gap-20">
          {doors.items.map((d) => (
            <li key={d.key} className="reveal flex flex-col items-center text-center">
              <Link
                to={d.href}
                onClick={(e) => go(e, d.key, d.href)}
                aria-label={`${d.title}${d.latin ? ` ${d.latin}` : ""} – ${d.cta}`}
                className="door-link group block w-full rounded-t-full focus-visible:outline-none"
              >
                <Door title={d.title} latin={d.latin} tagline={d.tagline} tone={d.key} open={opening === d.key} titleAs="h3" />
              </Link>

              <div className="mt-10 max-w-[34ch] space-y-3 text-[17px] leading-relaxed">
                <p className="text-foreground/75">{noOrphan(d.topics)}</p>
                <p>{noOrphan(d.text)}</p>
              </div>
              <Button
                asChild
                className={`mt-6 gap-2 rounded-full px-6 ${d.key === "coaching" ? "bg-sage-deep text-white hover:bg-sage-deep/90" : ""}`}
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
    <section id="undecided" aria-label={undecided.title} className="bg-background py-20 md:py-28">
      <div className="container">
        <div className="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-[1.35fr_0.65fr] md:gap-12 lg:gap-16">
          <div className="reveal">
          <Note tilt={-0.8} className="bg-peach/60 px-6 pb-9 pt-12 md:px-12 md:pb-11 md:pt-14">
            <Pin className="left-1/2 top-4 -translate-x-1/2" />
            <h3 className="font-hand text-[clamp(2rem,4vw,3rem)] leading-tight text-primary">{undecided.title}</h3>
            <p className="mt-1 text-xl font-semibold md:text-2xl">{undecided.subtitle}</p>
            <div className="mt-6 space-y-3 text-[17px] leading-relaxed text-foreground/85 md:text-lg">
              {undecided.paragraphs.map((p) => (
                <p key={p} className="text-pretty">
                  {noOrphan(p)}
                </p>
              ))}
            </div>
            <div className="mt-7 flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
              <p className="border-r-4 border-primary pr-4 text-lg font-semibold md:text-xl">{noOrphan(undecided.closing)}</p>
              <Button asChild className="shrink-0 rounded-full px-7">
                <a href="#contact">{undecided.cta}</a>
              </Button>
            </div>
          </Note>
          </div>
          {/* video Masha will film – a photo + play button until then */}
          <VideoPlaceholder label="סרטון: מתלבטים בין טיפול לאימון?" className="reveal" />
        </div>
      </div>
    </section>
    </>
  );
}
