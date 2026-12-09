import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { doors } from "@/content/site";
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
          <h1 id="service-title" className="letters-load flex flex-wrap items-baseline gap-x-4 font-hand text-[clamp(3rem,6.5vw,5.25rem)] leading-none">
            <Letters text={title} />
            {latin && (
              <bdi dir="ltr" className="font-sans text-[0.32em] font-semibold tracking-[0.08em] text-foreground/70">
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
    <section aria-label={text} className="fit-content bg-sage/45 py-12 md:py-14">
      <div className="container flex justify-center">
        <Button asChild size="lg" className="reveal h-auto gap-3 whitespace-normal rounded-full bg-sage-deep px-9 py-4 text-center text-lg text-white hover:bg-sage-deep/90 md:text-xl">
          <a href="#contact">
            {text}
            <ArrowLeft aria-hidden className="h-5 w-5 shrink-0" />
          </a>
        </Button>
      </div>
    </section>
  );
}

/** End-of-page link to the other service (uses the door's own button text). */
export function OtherService({ current }: { current: "therapy" | "coaching" }) {
  const other = doors.items.find((d) => d.key !== current)!;
  const isTherapy = other.key === "therapy";
  return (
    <section aria-label={other.cta} className={cn("fit-content py-12 md:py-14", isTherapy ? "bg-blush/25" : "bg-sage/25")}>
      <div className="container flex justify-center">
        <Link
          to={other.href}
          className="reveal group flex items-center gap-5 rounded-[1.75rem] bg-background px-6 py-5 shadow-[0_18px_40px_-24px_hsl(20_30%_20%/0.35)] transition-transform duration-300 hover:-translate-y-1 md:gap-7 md:px-9"
        >
          <span aria-hidden className={cn("h-16 w-11 shrink-0 rounded-t-full border-4 border-background shadow-md ring-1 ring-foreground/10", isTherapy ? "bg-blush" : "bg-sage")} />
          <span>
            <span className="block font-hand text-[2.25rem] leading-none">
              {other.title}
              {other.latin && (
                <bdi dir="ltr" className="mr-2 align-middle font-sans text-sm font-semibold tracking-[0.08em] text-foreground/70">
                  {other.latin}
                </bdi>
              )}
            </span>
            <span className={cn("mt-2 flex items-center gap-2 text-lg font-semibold", isTherapy ? "text-primary" : "text-sage-deep")}>
              {other.cta}
              <ArrowLeft aria-hidden className="h-5 w-5 transition-transform duration-300 group-hover:-translate-x-1" />
            </span>
          </span>
        </Link>
      </div>
    </section>
  );
}
