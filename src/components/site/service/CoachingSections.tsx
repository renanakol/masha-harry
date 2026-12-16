import { CalendarDays, MapPin, Target, UserRound } from "lucide-react";
import { coachingPage as c } from "@/content/site";
import { noOrphan } from "@/lib/typography";
import { Lead, SectionTitle } from "../SectionTitle";
import { Note, Pin } from "../Paper";
import { CtaBand, OtherService, ServiceHero } from "./Shared";

const frameIcons = { person: UserRound, calendar: CalendarDays, target: Target, place: MapPin };

export function CoachingSections() {
  return (
    <>
      <ServiceHero tone="coaching" title={c.title}>
        {c.intro.map((p, i) => (
          <p key={p} className={`reveal text-pretty ${i === c.intro.length - 1 ? "text-xl font-semibold leading-snug md:text-2xl" : "text-foreground/80"}`}>
            {noOrphan(p)}
          </p>
        ))}
        <p className="reveal border-r-4 border-sage-deep pr-5 font-semibold">{noOrphan(c.about)}</p>
        <p className="reveal font-hand text-[1.625rem] leading-snug text-sage-deep md:text-[1.875rem]">{noOrphan(c.aboutEnd)}</p>
      </ServiceHero>

      {/* three tracks */}
      <section aria-labelledby="tracks-title" className="bg-background py-14 md:py-28">
        <div className="container">
          <SectionTitle id="tracks-title" className="text-center">{c.tracksTitle}</SectionTitle>
          <ul className="-mx-5 mt-10 flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto px-5 pb-4 pt-1 [scrollbar-width:none] md:mx-0 md:mt-14 md:grid md:snap-none md:grid-cols-3 md:gap-7 md:overflow-visible md:px-0 md:pb-0 lg:gap-9">
            {c.tracks.map((tr, i) => (
              <li
                key={tr.key}
                className="reveal flex w-[82%] shrink-0 snap-center flex-col rounded-[1.75rem] border border-border/70 bg-card p-6 shadow-sm md:w-auto md:p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl md:p-8"
                style={{ "--d": `${i * 120}ms` } as React.CSSProperties}
              >
                {/* original animated icons (Lordicon "wired outline") */}
                <img src={tr.icon} alt="" aria-hidden width={400} height={400} loading="lazy" className="h-16 w-16 md:h-20 md:w-20" />
                <h3 className="mt-4 font-hand text-[2.25rem] leading-tight">{tr.title}</h3>
                <p className="mt-2 text-lg font-semibold leading-snug text-sage-deep">{noOrphan(tr.motto)}</p>
                <div className="mt-5 flex-1 space-y-3 text-[16.5px] leading-relaxed text-foreground/80">
                  <p className="text-pretty">{noOrphan(tr.who)}</p>
                  <p className="text-pretty">{noOrphan(tr.work)}</p>
                </div>
                <p className="mt-5 border-t border-dashed border-foreground/15 pt-4 text-pretty text-[15.5px] leading-relaxed text-foreground/70">
                  {noOrphan(tr.extra)}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* what coaching includes */}
      <section aria-labelledby="c-includes-title" className="bg-peach/60 py-14 md:py-28">
        <div className="container">
          <div className="text-center">
            <SectionTitle id="c-includes-title">{c.includes.title}</SectionTitle>
            <p className="reveal mt-2 text-xl font-medium text-sage-deep md:text-2xl">{c.includes.subtitle}</p>
          </div>
          <div className="mx-auto mt-10 grid max-w-6xl items-center gap-10 md:mt-14 md:grid-cols-2 md:gap-14 lg:gap-20">
            <div className="reveal">
              <Note tilt={-1.5} className="bg-background px-7 pb-9 pt-12 md:px-10">
                <Pin className="left-1/2 top-4 -translate-x-1/2" />
                <div className="space-y-3 font-hand text-[1.6rem] leading-snug md:text-[1.75rem]">
                  {c.includes.voice.map((v) => (
                    <p key={v} className="text-pretty">{noOrphan(v)}</p>
                  ))}
                </div>
              </Note>
            </div>
            <div className="space-y-6 text-[17px] leading-[1.8] text-foreground/80 md:text-lg">
              {c.includes.paragraphs.map((p, i) => (
                <p key={p} className={`reveal text-pretty ${i === 0 ? "text-lg font-semibold text-foreground md:text-xl" : ""}`}>
                  {i === 2 ? <Lead text={p} /> : noOrphan(p)}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* the frame */}
      <section aria-labelledby="frame-title" className="fit-content bg-background py-14 md:py-24">
        <div className="container">
          <SectionTitle id="frame-title" className="text-center">{c.frame.title}</SectionTitle>
          {/* the clinic in Yokneam – straight, in a clean dark frame */}
          <div className="reveal mx-auto mt-8 max-w-2xl md:mt-12">
            <img src="/img/clinic.webp" alt="הקליניקה ביקנעם" width={1400} height={1050} loading="lazy" className="aspect-[4/3] w-full border-[3px] border-foreground/75 object-cover" />
          </div>
          <ul className="mx-auto mt-8 grid max-w-6xl grid-cols-2 gap-3 md:mt-14 md:gap-6 lg:grid-cols-4">
            {c.frame.items.map(({ icon, text }, i) => {
              const Icon = frameIcons[icon];
              return (
                <li
                  key={text}
                  className="reveal flex flex-col items-center gap-3 rounded-[1.5rem] bg-peach/60 px-3 py-5 text-center md:gap-4 md:px-6 md:py-8"
                  style={{ "--d": `${i * 90}ms` } as React.CSSProperties}
                >
                  <span aria-hidden className="flex h-10 w-10 items-center justify-center rounded-full bg-background text-sage-deep shadow-sm md:h-14 md:w-14">
                    <Icon className="h-5 w-5 md:h-7 md:w-7" strokeWidth={1.5} />
                  </span>
                  <p className="text-pretty text-[14.5px] font-semibold leading-snug md:text-lg">
                    {text.includes("1:1") ? (
                      <>
                        {text.replace(" 1:1", "")} <bdi dir="ltr">1:1</bdi>
                      </>
                    ) : (
                      noOrphan(text)
                    )}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <OtherService current="coaching" />
      <CtaBand text={c.cta} />
    </>
  );
}
