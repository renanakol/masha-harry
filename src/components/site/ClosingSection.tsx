import { closing } from "@/content/site";
import { noOrphan } from "@/lib/typography";
import { Button } from "@/components/ui/button";
import { SectionTitle } from "./SectionTitle";
import { FlameIcon } from "./SiteIcons";

/** Closing invitation before the contact form – a compact call-to-action band. */
export function ClosingSection() {
  return (
    <section id="closing" aria-labelledby="closing-title" className="fit-content bg-sage-deep py-14 text-white md:py-16">
      <div className="container grid max-w-6xl items-center gap-8 md:grid-cols-[1fr_auto] md:gap-14">
        <div>
          <div className="flex items-center gap-3">
            <FlameIcon className="h-9 w-7 shrink-0 text-sage md:h-11 md:w-8" />
            <SectionTitle id="closing-title" className="text-balance text-[clamp(2rem,3.8vw,3.25rem)]">{closing.title}</SectionTitle>
          </div>
          <div className="reveal mt-4 space-y-1 text-[17px] leading-relaxed text-white/85 md:text-lg">
            {closing.paragraphs.map((p) => (
              <p key={p} className="text-pretty">{noOrphan(p)}</p>
            ))}
          </div>
        </div>
        <div className="reveal flex flex-col items-center gap-4 text-center md:max-w-[22rem]">
          <p className="font-hand text-[1.75rem] leading-snug text-peach md:text-[2.125rem]">{noOrphan(closing.invite)}</p>
          <Button asChild size="lg" className="w-full bg-sage px-10 text-lg text-foreground hover:bg-sage/85">
            <a href="#contact">{closing.cta}</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
