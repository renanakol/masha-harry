import { closing } from "@/content/site";
import { noOrphan } from "@/lib/typography";
import { Button } from "@/components/ui/button";
import { SectionTitle } from "./SectionTitle";
import { FlameBadge } from "./SiteIcons";

/** Closing invitation before the contact form – its own colored band. */
export function ClosingSection() {
  return (
    <section id="closing" aria-labelledby="closing-title" className="bg-sage-deep py-20 text-white md:py-28">
      <div className="container max-w-3xl text-center">
        <FlameBadge className="reveal mx-auto mb-6 h-14 w-14 bg-sage" />
        <SectionTitle id="closing-title" className="text-balance">{closing.title}</SectionTitle>
        <div className="reveal mt-8 space-y-3 text-lg leading-[1.8] text-white/85 md:text-xl">
          {closing.paragraphs.map((p) => (
            <p key={p} className="text-pretty">{noOrphan(p)}</p>
          ))}
        </div>
        <p className="reveal mx-auto mt-10 max-w-xl font-hand text-3xl leading-snug text-peach md:text-4xl">{noOrphan(closing.invite)}</p>
        <div className="reveal mt-10">
          <Button asChild size="lg" className="bg-sage px-10 text-lg text-foreground hover:bg-sage/85">
            <a href="#contact">{closing.cta}</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
