import { BriefcaseBusiness, GraduationCap } from "lucide-react";
import { hero } from "@/content/site";
import { noOrphan } from "@/lib/typography";

const credentialIcons = { degree: GraduationCap, experience: BriefcaseBusiness } as const;

/**
 * Opening message (new copy), right after the testimonials hero.
 * No photo; deep olive background so it stands apart from the other sections.
 */
export function IntroSection() {
  return (
    <section id="intro" aria-labelledby="intro-title" className="relative overflow-hidden bg-sage-deep py-20 text-white md:py-28">
      {/* soft light shapes for depth */}
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-sage/25 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-blush/15 blur-3xl" />

      <div className="container relative">
        <div className="mx-auto max-w-3xl text-center">
          <p className="reveal text-[15px] font-medium tracking-wide text-peach/90 md:text-base">{hero.eyebrow}</p>

          <h2 id="intro-title" className="reveal mt-5 font-hand text-[clamp(2.6rem,6vw,4.75rem)] leading-[1.08]">
            {noOrphan(hero.title)}
          </h2>

          <p className="reveal mx-auto mt-7 max-w-[46ch] text-lg leading-relaxed text-white/85 md:text-xl">{noOrphan(hero.lead)}</p>

          <p className="reveal mt-7 text-xl font-semibold leading-relaxed text-peach md:text-2xl">
            {hero.steps.map((s) => (
              <span key={s} className="block">
                {noOrphan(s)}
              </span>
            ))}
          </p>

          <p className="reveal mx-auto mt-7 max-w-[46ch] leading-relaxed text-white/75 md:text-lg">{noOrphan(hero.note)}</p>

          {/* credentials: present but quiet */}
          <ul
            aria-label="השכלה וניסיון"
            className="reveal mx-auto mt-10 flex max-w-2xl flex-wrap items-center justify-center gap-x-6 gap-y-3 border-t border-white/15 pt-6 text-[13px] text-white/70 md:text-sm"
          >
            {hero.credentials.map(({ icon, latin, label }) => {
              const Icon = credentialIcons[icon];
              return (
                <li key={label} className="flex items-center gap-2">
                  <Icon aria-hidden className="h-4 w-4 shrink-0 text-peach/80" strokeWidth={1.6} />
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
