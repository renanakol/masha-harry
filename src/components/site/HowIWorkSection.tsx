import { Handshake, Lightbulb, MessageCircleQuestion, Plus, Route, Users } from "lucide-react";
import { howIWork } from "@/content/site";
import { noOrphan } from "@/lib/typography";
import { Lead, SectionTitle } from "./SectionTitle";
import { Note, Pin, Tape } from "./Paper";

/**
 * "איך אני עובדת – שני מומחים בחדר אחד": the two experts as two paper notes
 * (what I bring + what you bring), then the rest of the text as an icon list.
 */
const icons = [
  { Icon: MessageCircleQuestion, bg: "text-primary" },
  { Icon: Users, bg: "text-sage-deep" },
  { Icon: Route, bg: "text-rose" },
  { Icon: Lightbulb, bg: "text-primary" },
  { Icon: Handshake, bg: "text-sage-deep" },
];

export function HowIWorkSection() {
  return (
    <section id="how" aria-labelledby="how-title" className="bg-peach/50 py-20 md:py-28">
      <div className="container">
        <div className="text-center">
          <SectionTitle id="how-title">{howIWork.title}</SectionTitle>
          <p className="reveal mt-2 text-xl font-medium text-sage-deep md:text-2xl">{howIWork.subtitle}</p>
        </div>

        {/* the two experts */}
        <div className="relative mx-auto mt-14 grid max-w-4xl items-center gap-10 md:grid-cols-2 md:gap-16">
          <div className="reveal">
            <Note tilt={-1.5} className="bg-sand px-7 pb-8 pt-11 text-lg font-medium leading-relaxed md:text-xl">
              <Pin className="left-1/2 top-3.5 -translate-x-1/2" />
              {noOrphan(howIWork.me)}
            </Note>
          </div>
          <span
            aria-hidden
            className="mx-auto -my-4 flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md md:absolute md:left-1/2 md:top-1/2 md:z-20 md:m-0 md:-translate-x-1/2 md:-translate-y-1/2"
          >
            <Plus className="h-5 w-5" strokeWidth={2.5} />
          </span>
          <div className="reveal">
            <Note tilt={1.5} className="bg-background px-7 pb-9 pt-11 text-lg font-semibold leading-relaxed md:text-xl">
              <Tape className="-top-4 right-1/2 translate-x-1/2 rotate-[3deg]" />
              {noOrphan(howIWork.you)}
            </Note>
          </div>
        </div>

        <ul className="mx-auto mt-16 max-w-3xl divide-y-2 divide-dashed divide-foreground/10 text-[17px] leading-[1.8] text-foreground/80 md:text-lg">
          {howIWork.paragraphs.map((p, i) => {
            const { Icon, bg } = icons[i % icons.length];
            return (
              <li key={p} className="reveal flex items-start gap-5 py-6 md:gap-7" style={{ "--d": `${i * 80}ms` } as React.CSSProperties}>
                <span aria-hidden className={`mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-background shadow-sm ring-1 ring-foreground/5 md:h-14 md:w-14 ${bg}`}>
                  <Icon className="h-6 w-6 md:h-7 md:w-7" strokeWidth={1.5} />
                </span>
                <p className="text-pretty">
                  <Lead text={p} />
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
