import { BriefcaseBusiness, GraduationCap } from "lucide-react";
import { brand, hero } from "@/content/site";
import { noOrphan } from "@/lib/typography";
import { Letters } from "./Letters";

const credentialIcons = { degree: GraduationCap, experience: BriefcaseBusiness } as const;

/**
 * First screen: Masha's garden photo with the opening message on the light side –
 * name, what she does (incl. which therapy), "לא צריך לפתור הכל…" and the credentials.
 * Phones: the photo on top, the text under it.
 */
export function Hero() {
  const [t1, latin, t2] = brand.taglineParts;
  return (
    <section id="top" aria-labelledby="brand-title" className="relative isolate overflow-hidden md:flex md:min-h-[100dvh] md:items-center">
      <div className="relative h-[52svh] min-h-[300px] md:absolute md:inset-0 md:-z-10 md:h-auto">
        <img
          src="/img/hero.webp"
          alt="מאשה הארי"
          width={964}
          height={768}
          fetchPriority="high"
          className="h-full w-full object-cover object-[22%_center] md:object-[left_center]"
        />
        {/* soft fade into the page */}
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent md:hidden" />
        <div aria-hidden className="absolute inset-y-0 right-0 hidden w-[55%] bg-gradient-to-l from-[#fdf3ee] via-[#fdf3ee]/85 to-transparent md:block" />
      </div>

      <div className="container -mt-10 pb-24 md:mt-0 md:pb-32 md:pt-36">
        <div className="max-w-[36rem] md:mr-0 md:w-[50%] lg:w-[46%]">
          <h1 id="brand-title" className="animate-fade-up">
            <span className="animate-fade-up block text-[clamp(2.5rem,4.6vw,3.75rem)] font-medium leading-none tracking-normal text-foreground">{brand.name}</span>
            <span className="mt-3 block text-[clamp(1.0625rem,1.6vw,1.375rem)] font-medium tracking-[0.03em] text-sage-deep">
              {t1} <bdi dir="ltr">{latin}</bdi> {t2}
            </span>
          </h1>

          <div className="mt-6 space-y-4 text-[17px] leading-relaxed md:mt-8 md:text-lg">
            <h2 className="letters-load text-balance font-hand text-[clamp(2.5rem,4.6vw,3.875rem)] font-normal leading-[1.05] text-foreground">
              <Letters text={noOrphan(hero.title)} />
            </h2>
            <p className="animate-fade-up text-pretty text-foreground/85 [animation-delay:250ms]">{noOrphan(hero.lead)}</p>
            <p className="animate-fade-up text-foreground/85 [animation-delay:320ms]">
              {hero.steps.map((s) => (
                <span key={s} className="block">
                  {noOrphan(s)}
                </span>
              ))}
            </p>
            <p className="animate-fade-up border-r-[3px] border-primary/70 pr-4 font-semibold [animation-delay:400ms]">{noOrphan(hero.note)}</p>
          </div>

          {/* credentials: present but quiet */}
          <ul
            aria-label="השכלה וניסיון"
            className="mt-8 flex animate-fade-up flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-foreground/10 pt-5 text-[13px] text-muted-foreground [animation-delay:480ms] md:text-sm"
          >
            {hero.credentials.map(({ icon, latin: l, label }) => {
              const Icon = credentialIcons[icon];
              return (
                <li key={label} className="flex items-center gap-2">
                  <Icon aria-hidden className="h-4 w-4 shrink-0 text-sage-deep/80" strokeWidth={1.6} />
                  <span>
                    {l && (
                      <>
                        <bdi dir="ltr">{l}</bdi>{" "}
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
      {/* a touch of color: soft hills in the brand palette (like the path illustration),
          flowing into the next section's cream */}
      <svg aria-hidden viewBox="0 0 1440 160" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 h-[70px] w-full md:h-[120px]">
        <path d="M0 92 C 180 40 340 38 520 70 C 700 102 860 52 1040 48 C 1200 44 1330 70 1440 60 V160 H0 Z" fill="hsl(var(--sage))" opacity=".55" />
        <path d="M0 112 C 220 70 420 86 600 104 C 800 124 980 76 1180 82 C 1300 86 1380 98 1440 94 V160 H0 Z" fill="hsl(var(--blush))" opacity=".6" />
        <path d="M0 136 C 260 110 520 120 760 132 C 1000 144 1240 116 1440 124 V160 H0 Z" fill="hsl(var(--rose))" opacity=".55" />
        <path d="M0 150 C 360 138 720 146 1080 150 C 1260 152 1360 146 1440 146 V160 H0 Z" fill="#fdf0e8" />
      </svg>
    </section>
  );
}
