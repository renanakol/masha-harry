import { closing } from "@/content/site";
import { noOrphan } from "@/lib/typography";
import { Button } from "@/components/ui/button";
import { SectionTitle } from "./SectionTitle";
import { FlameIcon } from "./SiteIcons";

/** Closing invitation before the contact form – a compact call-to-action band; the title spans the whole width. */
export function ClosingSection() {
  return (
    <section id="closing" aria-labelledby="closing-title" className="fit-content bg-rose py-14 text-foreground md:py-16">
      <div className="container max-w-6xl">
        <div className="flex items-center justify-center gap-4">
          <FlameIcon className="h-10 w-8 shrink-0 text-white md:h-14 md:w-10" />
          <SectionTitle id="closing-title" className="text-balance text-[clamp(2.125rem,6.2vw,5.5rem)]">{closing.title}</SectionTitle>
        </div>
        <div className="mt-8 grid items-center gap-8 md:grid-cols-[1fr_auto] md:gap-14">
          <div className="reveal space-y-1 text-[17px] leading-relaxed text-foreground/85 md:text-xl">
            {closing.paragraphs.map((p) => (
              <p key={p} className="text-pretty">{noOrphan(p)}</p>
            ))}
          </div>
          <div className="reveal flex flex-col items-center gap-4 text-center md:max-w-[22rem]">
            <p className="font-hand text-[1.75rem] leading-snug text-foreground md:text-[2.125rem]">{noOrphan(closing.invite)}</p>
            <Button asChild size="lg" className="w-full bg-cream px-10 text-lg text-foreground hover:bg-white">
              <a href="#contact">{closing.cta}</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
