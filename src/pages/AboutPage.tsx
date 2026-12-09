import { useEffect } from "react";
import { Award, BriefcaseBusiness, GraduationCap, House } from "lucide-react";
import { aboutPage as a, type Seg } from "@/content/site";
import { noOrphan } from "@/lib/typography";
import { useMotion } from "@/hooks/use-motion";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { ContactSection } from "@/components/site/ContactSection";
import { CookieBanner } from "@/components/site/CookieBanner";
import { Letters } from "@/components/site/Letters";
import { Note, Pin, Tape } from "@/components/site/Paper";

const bgIcons = { degree: GraduationCap, cert: Award, experience: BriefcaseBusiness, clinic: House } as const;

/** Hebrew text with Latin parts kept in their own direction (B.A., LI-CBT…). */
function Segs({ parts }: { parts: Seg[] }) {
  const last = parts.length - 1;
  return (
    <>
      {parts.map((p, i) =>
        typeof p === "string" ? (
          <span key={i}>{i === last ? noOrphan(p) : p}</span>
        ) : (
          <bdi key={i} dir="ltr">
            {p.l}
          </bdi>
        ),
      )}
    </>
  );
}

/** "בואו נכיר" – Masha's story, with her professional background. */
export default function AboutPage() {
  useMotion();
  useEffect(() => {
    document.title = `${a.title} - מאשה הארי`;
  }, []);

  return (
    <div className="flex min-h-[100dvh] flex-col">
      <SiteHeader home={false} localIds={["contact"]} />
      <main id="main" className="flex-1">
        {/* hello */}
        <section aria-labelledby="about-title" className="bg-sage/35 pb-20 pt-32 md:pb-28 md:pt-40">
          <div className="container grid items-center gap-14 md:grid-cols-[1.2fr_0.8fr] md:gap-16">
            <div className="max-w-[56ch] space-y-5">
              <h1 id="about-title" className="letters-load font-hand text-[clamp(3rem,6.5vw,5rem)] leading-none">
                <Letters text={a.title} />
              </h1>
              <p className="reveal pt-2 text-3xl font-semibold md:text-4xl">{a.hello}</p>
              <p className="reveal text-xl font-medium leading-relaxed md:text-2xl md:leading-relaxed">{noOrphan(a.intro)}</p>
            </div>
            <div className="reveal relative mx-auto w-full max-w-[19rem] md:max-w-sm">
              <Note tilt={-2} className="bg-background p-3 pb-12">
                <img src="/img/about.webp" alt="מאשה הארי" width={768} height={1152} className="aspect-[3/4] w-full object-cover" />
              </Note>
              <Tape className="-top-3 right-8 -rotate-[6deg]" />
            </div>
          </div>
        </section>

        {/* the story */}
        <section aria-label="הסיפור שלי" className="bg-background py-20 md:py-28">
          <div className="container">
            <div className="mx-auto max-w-[64ch] space-y-6 text-[17px] leading-[1.85] text-foreground/85 md:text-[1.1875rem]">
              {a.story.map((s) =>
                s.t === "clinic" ? (
                  // a short clip of the clinic in Yokneam, as a taped print
                  <div key="clinic" className="reveal relative mx-auto !my-12 w-full max-w-[17rem] md:max-w-[19rem]">
                    <Note tilt={2} className="bg-background p-3 pb-10">
                      <video
                        src="/video/clinic.mp4"
                        poster="/img/clinic-poster.webp"
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        aria-label="הקליניקה ביקנעם"
                        className="aspect-[9/16] w-full object-cover"
                      />
                    </Note>
                    <Tape className="-top-3 left-1/2 -translate-x-1/2 rotate-[3deg]" />
                  </div>
                ) : s.t === "big" ? (
                  <p key={s.text} className="reveal !my-10 font-hand text-[clamp(2.25rem,4.5vw,3.25rem)] leading-tight text-primary">
                    {noOrphan(s.text)}
                  </p>
                ) : s.t === "note" ? (
                  <div key={s.text} className="reveal !my-12 md:px-8">
                    <Note tilt={-1.2} className="bg-sand px-7 pb-8 pt-11 text-xl font-semibold leading-relaxed text-foreground md:px-10 md:text-2xl md:leading-relaxed">
                      <Pin className="left-1/2 top-3.5 -translate-x-1/2" />
                      {noOrphan(s.text)}
                    </Note>
                  </div>
                ) : (
                  <p key={s.text} className="reveal text-pretty">
                    {noOrphan(s.text)}
                  </p>
                ),
              )}
              <div className="reveal !mt-10 space-y-2 border-r-4 border-primary pr-5 text-xl font-semibold leading-relaxed text-foreground md:text-2xl">
                {a.closing.map((l) => (
                  <p key={l}>{noOrphan(l)}</p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* professional background – side by side, quiet, like the opening section's credentials */}
        <section aria-labelledby="bg-title" className="fit-content bg-peach/50 py-16 md:py-20">
          <div className="container">
            <h2 id="bg-title" className="reveal text-center font-hand text-[clamp(2.25rem,4.5vw,3.25rem)] leading-tight">
              {a.backgroundTitle.replace(/:$/, "")}
            </h2>
            <ul className="mx-auto mt-10 grid max-w-5xl gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
              {a.background.map((b, i) => {
                const Icon = bgIcons[b.icon];
                return (
                  <li key={i} className="reveal flex items-start gap-3 text-[16px] leading-relaxed md:text-[17px]">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-background text-primary shadow-sm">
                      <Icon aria-hidden className="h-[18px] w-[18px]" strokeWidth={1.7} />
                    </span>
                    <span className="pt-1.5">
                      <Segs parts={b.text} />
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <ContactSection />
      </main>
      <SiteFooter />
      <CookieBanner />
    </div>
  );
}
