import { BriefcaseBusiness, GraduationCap } from "lucide-react";
import { hero } from "@/content/site";
import { noOrphan } from "@/lib/typography";
import { Photo, SectionTitle } from "./SectionTitle";

const credentialIcons = { degree: GraduationCap, experience: BriefcaseBusiness } as const;

/**
 * Opening message (new copy), right after the testimonials hero.
 * Same look as the former "על התהליך" section: peach background, photo beside the text.
 * On phones the photo comes after the text, so two photos never follow each other.
 */
export function IntroSection() {
  return (
    <section id="intro" aria-labelledby="intro-title" className="bg-peach/60 py-20 md:py-28">
      <div className="container grid items-center gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
        <Photo
          src="/img/process.webp"
          alt="מאשה הארי בז'קט בהיר"
          w={1067}
          h={1600}
          className="order-last mx-auto w-full max-w-sm text-rose md:order-none"
        />

        <div className="max-w-[62ch] space-y-6 text-[17px] leading-relaxed md:text-lg">
          <p className="reveal text-[15px] font-medium tracking-wide text-sage-deep md:text-base">{hero.eyebrow}</p>

          <SectionTitle id="intro-title" className="!mt-3 text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.1]">
            {noOrphan(hero.title)}
          </SectionTitle>

          <p className="reveal text-xl font-semibold leading-snug text-foreground md:text-[1.375rem] lg:text-2xl">{noOrphan(hero.lead)}</p>

          <p className="reveal text-foreground/85">
            {hero.steps.map((s) => (
              <span key={s} className="block">
                {noOrphan(s)}
              </span>
            ))}
          </p>

          <p className="reveal border-r-4 border-primary pr-5 text-lg font-semibold md:text-xl">{noOrphan(hero.note)}</p>

          {/* credentials: present but quiet */}
          <ul
            aria-label="השכלה וניסיון"
            className="reveal flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-foreground/10 !mt-10 pt-6 text-[13px] text-muted-foreground md:text-sm"
          >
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
