import { noOrphan } from "@/lib/typography";
import { BanIcon, FlameBadge } from "./SiteIcons";
import { Note, Pin, Tape } from "./Paper";
import { Letters } from "./Letters";
import { includes, topics } from "@/content/site";
import { Lines, SectionTitle } from "./SectionTitle";

/**
 * "מה האימון כולל" – no photo: two paper notes from the brand book.
 * The white sheet is taped on, the sand note is pinned beside it.
 */
export function IncludesSection() {
  return (
    <section id="includes" aria-labelledby="includes-title" className="bg-rose/80 py-20 md:py-28">
      <div className="container grid items-start gap-14 md:grid-cols-[1.15fr_0.85fr] md:gap-12 lg:gap-16">
        <div className="reveal">
          <Note tilt={-1} className="bg-background px-6 pb-8 pt-10 md:px-10 md:pb-10 md:pt-12">
            <Tape className="-top-4 right-1/2 translate-x-1/2 -rotate-[3deg]" />
            <h2 id="includes-title" className="font-hand text-[clamp(2.25rem,4.5vw,3.5rem)] leading-tight text-primary">
              <Letters text={includes.title} />
            </h2>
            <ul className="mt-6 space-y-4 text-[17px] leading-relaxed md:text-lg">
              {includes.items.map((it, i) => (
                <li key={i} className="flex gap-3">
                  <FlameBadge className="mt-0.5 h-7 w-7 bg-primary/90" />
                  <span>
                    {it.strong && <strong className="font-semibold">{it.strong}</strong>}
                    {it.strongEnd ? it.rest : noOrphan(it.rest)}
                    {it.strongEnd && <strong className="font-semibold">{it.strongEnd}</strong>}
                  </span>
                </li>
              ))}
            </ul>
          </Note>
        </div>

        <div className="reveal md:mt-20">
          <Note tilt={2} className="bg-sand px-6 pb-8 pt-12 md:px-8 md:pb-9 md:pt-14">
            <Pin className="left-1/2 top-4 -translate-x-1/2" />
            <h3 className="font-hand text-[clamp(1.875rem,3.2vw,2.5rem)] leading-tight text-foreground">{includes.notTitle}</h3>
            <ul className="mt-5 space-y-4 text-[16px] leading-relaxed md:text-[17px]">
              {includes.notItems.map((it, i) => (
                <li key={i} className="flex gap-3">
                  <BanIcon className="mt-1.5 h-4 w-4 shrink-0 text-sage-deep" />
                  <span>
                    <strong className="font-semibold">{it.strong}</strong> {noOrphan(it.rest)}
                  </span>
                </li>
              ))}
            </ul>
          </Note>
        </div>
      </div>
    </section>
  );
}

export function TopicsSection() {
  return (
    <section id="topics" aria-labelledby="topics-title" className="bg-muted/50 py-20 md:py-28">
      <div className="container">
        <div className="mx-auto max-w-[60ch] text-center text-[17px] leading-relaxed md:text-lg">
          <SectionTitle id="topics-title">{topics.title}</SectionTitle>
          <p className="reveal mt-6">
            <span className="block">{noOrphan(topics.intro[0])}</span>
            <strong className="font-semibold">{topics.whisper}</strong>
          </p>
          <Lines lines={topics.signs} className="reveal mt-5 text-foreground/85" />
          <p className="reveal mt-5">{noOrphan(topics.crossroads)}</p>
          <p className="reveal mt-10 flex items-center justify-center gap-2 text-2xl font-semibold md:text-3xl">
            {topics.question}
          </p>
        </div>

        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {topics.cards.map((c) => {
            return (
              <li key={c.key} className="reveal group rounded-[1.75rem] border border-border/70 bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                {/* original animated icons (Lordicon "wired outline" GIFs) */}
                <img src={c.icon} alt="" aria-hidden width={400} height={400} loading="lazy" className="h-20 w-20" />
                <h3 className="mt-5 font-hand text-3xl">{c.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{noOrphan(c.text)}</p>
              </li>
            );
          })}
        </ul>

        <div className="reveal mx-auto mt-14 max-w-3xl rounded-[1.75rem] bg-sage/40 p-8 text-center text-lg leading-relaxed md:p-10 md:text-xl">
          <p className="font-semibold">{noOrphan(topics.quote[0])}</p>
          <Lines lines={topics.quoteRest} className="mt-3" />
        </div>
      </div>
    </section>
  );
}
