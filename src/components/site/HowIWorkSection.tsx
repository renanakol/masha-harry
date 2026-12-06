import { Plus } from "lucide-react";
import { howIWork } from "@/content/site";
import { noOrphan } from "@/lib/typography";
import { Lead, SectionTitle } from "./SectionTitle";
import { Note, Pin, Tape } from "./Paper";

/**
 * "איך אני עובדת – שני מומחים בחדר אחד": the two experts as two paper notes
 * (what I bring + what you bring), then the rest of the text in two columns.
 */
export function HowIWorkSection() {
  const half = Math.ceil(howIWork.paragraphs.length / 2);
  const cols = [howIWork.paragraphs.slice(0, half), howIWork.paragraphs.slice(half)];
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

        <div className="mx-auto mt-16 grid max-w-5xl gap-6 text-[17px] leading-[1.8] text-foreground/80 md:grid-cols-2 md:gap-14 md:text-lg">
          {cols.map((col, i) => (
            <div key={i} className="space-y-6">
              {col.map((p) => (
                <p key={p} className="reveal text-pretty">
                  <Lead text={p} />
                </p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
