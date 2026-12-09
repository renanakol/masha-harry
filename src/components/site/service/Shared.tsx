import { ArrowLeft } from "lucide-react";
import { noOrphan } from "@/lib/typography";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Door } from "../Door";
import { FlameIcon } from "../SiteIcons";
import { Letters } from "../Letters";

/** Top band of a service page: the title (letter by letter), its copy, and the door – already open. */
export function ServiceHero({
  tone,
  title,
  latin,
  children,
}: {
  tone: "therapy" | "coaching";
  title: string;
  latin?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      aria-labelledby="service-title"
      className={cn(tone === "therapy" ? "bg-blush/30" : "bg-sage/30", "pb-20 pt-32 md:pb-24 md:pt-40")}
    >
      <div className="container grid items-center gap-12 md:grid-cols-[1.2fr_0.8fr] md:gap-16">
        <div className="max-w-[60ch] text-[17px] leading-[1.8] md:text-lg">
          <h1 id="service-title" className="letters-load font-hand text-[clamp(3rem,6.5vw,5.25rem)] leading-none">
            <Letters text={title} />
            {latin && (
              <bdi dir="ltr" className="mr-3 inline-block align-middle font-sans text-[0.32em] font-semibold tracking-[0.08em] text-foreground/70">
                {latin}
              </bdi>
            )}
          </h1>
          <div className="mt-6 space-y-4">{children}</div>
        </div>
        <div className="reveal order-first md:order-none">
          <Door title={title} latin={latin} tone={tone} open className="max-w-[14rem] md:max-w-[17rem]" />
        </div>
      </div>
    </section>
  );
}

/** Bullet list with the brand flame. */
export function FlameList({ items, className, flame = "text-primary" }: { items: readonly string[]; className?: string; flame?: string }) {
  return (
    <ul className={cn("space-y-3.5", className)}>
      {items.map((t) => (
        <li key={t} className="flex items-start gap-3.5">
          <FlameIcon className={cn("mt-1 h-6 w-[1.1rem] shrink-0", flame)} />
          <span className="text-pretty">{noOrphan(t)}</span>
        </li>
      ))}
    </ul>
  );
}

/** Closing button band that leads to the contact form. */
export function CtaBand({ text }: { text: string }) {
  return (
    <section aria-label={text} className="fit-content bg-sage-deep py-12 md:py-14">
      <div className="container flex justify-center">
        <Button asChild size="lg" className="reveal h-auto gap-3 whitespace-normal rounded-full bg-sage px-9 py-4 text-center text-lg text-foreground hover:bg-sage/85 md:text-xl">
          <a href="#contact">
            {text}
            <ArrowLeft aria-hidden className="h-5 w-5 shrink-0" />
          </a>
        </Button>
      </div>
    </section>
  );
}
