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
 * Second screen, in one view: what she does (the text that used to sit in the
 * hero), her degrees and a short "בואו נכיר", beside her video.
 */
export function IntroSection() {
  return (
    <section id="intro" aria-labelledby="about-teaser-title" className="bg-background py-12 md:py-16">
      <div className="container grid max-w-5xl items-center gap-12 md:items-stretch md:grid-cols-[1fr_auto] md:gap-16 lg:gap-20">
        <div className="min-w-0">
          <p className="reveal text-pretty text-xl leading-relaxed text-foreground md:text-[1.375rem] md:leading-relaxed">{noOrphan(hero.lead)}</p>
          <p className="reveal mt-4 text-lg leading-relaxed text-foreground/80">
            {hero.steps.map((s) => (
              <span key={s} className="block">
                {noOrphan(s)}
              </span>
            ))}
          </p>
          <p className="reveal mt-4 text-pretty text-lg font-semibold">{noOrphan(hero.note)}</p>

          <ul aria-label="השכלה וניסיון" className="reveal mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-foreground/70 md:text-[15px]">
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

          {/* a short "בואו נכיר", leading to the full page */}
          <div className="mt-8 border-t border-foreground/10 pt-6 md:mt-10 md:pt-8">
            <SectionTitle id="about-teaser-title" className="text-[clamp(2.25rem,4vw,3rem)] text-rose-deep">{aboutPage.title}</SectionTitle>
            <div className="mt-2 flex items-start gap-4">
              <div className="flex flex-1 flex-col gap-5">
                <p className="reveal text-pretty text-[17px] leading-relaxed text-foreground/80 md:text-lg">
                  <Hello />
                </p>
                <Button asChild className="reveal shrink-0 gap-2 self-start rounded-full px-6 md:self-end">
                <Link to={aboutRoute}>
                  {aboutPage.title}
                  <ArrowLeft aria-hidden className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
              {/* phones: the video small, beside the hello */}
              <VideoPlaceholder compact label="סרטון של מאשה" className="reveal w-[7.5rem] shrink-0 md:hidden" />
            </div>
          </div>
        </div>

        {/* Masha's video – pass src="/video/…mp4" when it's ready */}
        <VideoPlaceholder fill label="סרטון של מאשה" className="reveal hidden md:block md:w-[18rem] md:max-w-none" />
      </div>
    </section>
  );
}
