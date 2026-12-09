import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { crossLinks, doors } from "@/content/site";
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
      className={cn(tone === "therapy" ? "bg-blush/20" : "bg-sage/20", "pb-20 pt-32 md:pb-24 md:pt-40")}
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
    <section aria-label={text} className="fit-content bg-sage/25 py-12 md:py-14">
      <div className="container flex justify-center">
        <Button asChild size="lg" className="reveal h-auto gap-3 whitespace-normal rounded-full bg-sage-deep px-9 py-4 text-center text-lg text-white hover:bg-sage-deep/90 md:text-xl">
          {/* the contact form lives on the home page only */}
          <Link to={{ pathname: "/", hash: "#contact" }}>
            {text}
            <ArrowLeft aria-hidden className="h-5 w-5 shrink-0" />
          </Link>
        </Button>
      </div>
    </section>
  );
}

/** End-of-page link to the other service, with the client's bridging sentence. */
export function OtherService({ current }: { current: "therapy" | "coaching" }) {
  const other = doors.items.find((d) => d.key !== current)!;
  const isTherapy = other.key === "therapy";
  const text = isTherapy ? crossLinks.toTherapy.text : crossLinks.toCoaching.text;
  const [l1, l2] = crossLinks.toTherapy.link;
  return (
    <section aria-label={other.title} className={cn("fit-content py-14 md:py-16", isTherapy ? "bg-blush/15" : "bg-sage/15")}>
      <div className="container">
        <div className="reveal mx-auto flex max-w-3xl flex-col items-center gap-6 text-center md:flex-row md:gap-8 md:text-right">
          <span aria-hidden className={cn("h-20 w-14 shrink-0 rounded-t-full border-4 border-background shadow-md ring-1 ring-foreground/10", isTherapy ? "bg-blush" : "bg-sage")} />
          <div>
            <p className="text-pretty text-lg leading-relaxed md:text-xl">{noOrphan(text)}</p>
            <Link
              to={other.href}
              className={cn("group mt-3 inline-flex items-center gap-2 text-lg font-semibold underline-offset-4 hover:underline", isTherapy ? "text-primary" : "text-sage-deep")}
            >
              {isTherapy ? (
                <>
                  {l1} <bdi dir="ltr">{l2}</bdi>
                </>
              ) : (
                crossLinks.toCoaching.link
              )}
              <ArrowLeft aria-hidden className="h-5 w-5 transition-transform duration-300 group-hover:-translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
