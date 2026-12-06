import { BriefcaseBusiness, GraduationCap } from "lucide-react";
import { hero } from "@/content/site";
import { noOrphan } from "@/lib/typography";

const credentialIcons = { degree: GraduationCap, experience: BriefcaseBusiness } as const;

/**
 * Hero – the original garden photo with the new opening copy.
 * Desktop: photo fills the screen, text on the right over a soft light veil.
 * Mobile: photo on top, text below it, so the copy never covers Masha.
 */
export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-peach/40 md:flex md:min-h-[100dvh] md:items-center">
      <div className="relative aspect-[4/3] w-full md:absolute md:inset-0 md:-z-10 md:aspect-auto">
        <img
          src="/img/hero.webp"
          alt="מאשה הארי"
          width={964}
          height={768}
          fetchPriority="high"
          className="h-full w-full object-cover object-[15%_30%] md:object-center"
        />
        {/* soft veil on the text side (right in RTL) */}
        <div aria-hidden className="absolute inset-0 hidden bg-gradient-to-l from-background/95 via-background/70 to-transparent md:block" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent md:hidden" />
      </div>

      <div className="container relative -mt-10 pb-14 md:mt-0 md:pb-0 md:pt-20">
        <div className="max-w-[34rem] animate-fade-up lg:max-w-[38rem]">
          <p className="text-[15px] font-medium tracking-wide text-sage-deep md:text-base">{hero.eyebrow}</p>

          <h1 id="hero-title" className="mt-4 font-hand text-[clamp(2.6rem,5.6vw,4.6rem)] leading-[1.08] text-foreground">
            {noOrphan(hero.title)}
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-foreground/85 md:text-xl">{noOrphan(hero.lead)}</p>

          <p className="mt-5 text-lg font-semibold leading-relaxed text-foreground md:text-xl">
            {hero.steps.map((s) => (
              <span key={s} className="block">
                {noOrphan(s)}
              </span>
            ))}
          </p>

          <p className="mt-5 leading-relaxed text-muted-foreground md:text-lg">{noOrphan(hero.note)}</p>

          {/* credentials: present but quiet */}
          <ul aria-label="השכלה וניסיון" className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-foreground/10 pt-5 text-[13px] text-muted-foreground md:text-sm">
            {hero.credentials.map(({ icon, latin, label }) => {
              const Icon = credentialIcons[icon];
              return (
                <li key={label} className="flex items-center gap-2">
                  <Icon aria-hidden className="h-4 w-4 shrink-0 text-primary/80" strokeWidth={1.6} />
                  <span>
                    {/* Latin degree names keep their dots in place inside RTL text */}
                    {latin && (
                      <>
                        <bdi dir="ltr">{latin}</bdi>{" "}
                      </>
                    )}
                    {noOrphan(label)}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
