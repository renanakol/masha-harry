import { Link } from "react-router-dom";
import { ArrowLeft, BriefcaseBusiness, GraduationCap } from "lucide-react";
import { aboutPage, aboutRoute, hero } from "@/content/site";
import { Button } from "@/components/ui/button";
import { SectionTitle } from "./SectionTitle";
import { Hello } from "./Hello";
import { noOrphan } from "@/lib/typography";
import { VideoPlaceholder } from "./VideoPlaceholder";

const credentialIcons = { degree: GraduationCap, experience: BriefcaseBusiness } as const;

/**
 * Second screen: what she does (the text that used to sit in the hero) with
 * her degrees, and under it a short "בואו נכיר" beside her video.
 */
export function IntroSection() {
  return (
    <section id="intro" aria-labelledby="about-teaser-title" className="bg-background py-20 md:py-28">
      <div className="container max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="reveal text-pretty text-xl leading-relaxed text-foreground md:text-2xl md:leading-relaxed">{noOrphan(hero.lead)}</p>
          <p className="reveal mt-6 text-lg leading-relaxed text-foreground/80 md:text-xl">
            {hero.steps.map((s) => (
              <span key={s} className="block">
                {noOrphan(s)}
              </span>
            ))}
          </p>
          <p className="reveal mt-6 text-pretty text-lg font-semibold md:text-xl">{noOrphan(hero.note)}</p>

          <ul
            aria-label="השכלה וניסיון"
            className="reveal mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 border-t border-foreground/10 pt-7 text-sm text-foreground/70 md:text-[15px]"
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

        {/* "בואו נכיר" beside Masha's video – pass src="/video/…mp4" when it's ready */}
        <div className="mt-20 grid items-center gap-12 md:mt-24 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
          <VideoPlaceholder label="סרטון של מאשה" className="reveal mx-auto max-w-[17rem] md:max-w-[19rem]" />
          <div className="min-w-0 space-y-3">
            <SectionTitle id="about-teaser-title" className="text-rose-deep">{aboutPage.title}</SectionTitle>
            <p className="reveal text-pretty text-lg leading-relaxed text-foreground/80 md:text-xl md:leading-relaxed">
              <Hello />
            </p>
            <div className="reveal !mt-6 flex justify-end">
              <Button asChild className="gap-2 rounded-full px-6">
                <Link to={aboutRoute}>
                  {aboutPage.title}
                  <ArrowLeft aria-hidden className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
