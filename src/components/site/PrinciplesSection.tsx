import { Compass, Fingerprint, HeartHandshake, Sprout } from "lucide-react";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { howIWork, howRoute, principles } from "@/content/site";
import { Button } from "@/components/ui/button";
import { noOrphan } from "@/lib/typography";
import { SectionTitle } from "./SectionTitle";
import { Note, Tape } from "./Paper";

const icons = { heart: HeartHandshake, compass: Compass, sprout: Sprout, fingerprint: Fingerprint } as const;
// brand-book colors, one per principle
const tones = ["bg-blush", "bg-sage", "bg-rose", "bg-sage"];
const tilts = [-1.2, 1, -0.8, 1.3];

/** "ארבעה עקרונות" – four paper cards, each with its own icon. */
export function PrinciplesSection({ link = true }: { link?: boolean }) {
  return (
    <section id="principles" aria-labelledby="principles-title" className="fit-content bg-cream py-16 md:py-20">
      <div className="container">
        <SectionTitle id="principles-title" className="mx-auto max-w-3xl text-center">
          {principles.title}
        </SectionTitle>
        <ul className="mt-10 grid grid-cols-2 gap-x-3 gap-y-7 md:mt-14 md:gap-10 lg:grid-cols-4 lg:gap-7">
          {principles.items.map((it, i) => {
            const Icon = icons[it.icon];
            return (
              <li key={it.title} className="reveal">
                <Note tilt={tilts[i]} className="h-full bg-background px-3.5 pb-5 pt-7 md:px-6 md:pb-8 md:pt-10">
                  <Tape className="-top-3 right-1/2 h-5 w-14 translate-x-1/2 rotate-[-4deg] md:h-7 md:w-24" />
                  <span className={`flex h-10 w-10 items-center justify-center rounded-full text-white md:h-14 md:w-14 ${tones[i]}`}>
                    <Icon aria-hidden className="h-5 w-5 md:h-7 md:w-7" strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-3 text-[15px] font-semibold leading-snug md:mt-5 md:text-xl">{noOrphan(it.title)}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-foreground/80 md:mt-3 md:text-base">{noOrphan(it.text)}</p>
                </Note>
              </li>
            );
          })}
        </ul>
        {/* on to the full "איך אני עובדת" page (not on that page itself) */}
        {link && <div className="reveal mt-10 flex justify-center md:mt-12">
          <Button asChild size="lg" className="gap-2 rounded-full px-8 text-lg">
            <Link to={howRoute}>
              {howIWork.title}
              <ArrowLeft aria-hidden className="h-4 w-4" />
            </Link>
          </Button>
        </div>}
      </div>
    </section>
  );
}
