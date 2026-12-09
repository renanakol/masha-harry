import { useEffect } from "react";
import { Award, BriefcaseBusiness, GraduationCap, House } from "lucide-react";
import { aboutPage as a, type Seg } from "@/content/site";
import { noOrphan } from "@/lib/typography";
import { useMotion } from "@/hooks/use-motion";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { CookieBanner } from "@/components/site/CookieBanner";
import { Letters } from "@/components/site/Letters";

const bgIcons = { degree: GraduationCap, cert: Award, experience: BriefcaseBusiness, clinic: House } as const;

/** Hebrew text with Latin parts kept in their own direction (B.A., LI-CBT…). */
function Segs({ parts }: { parts: Seg[] }) {
  const last = parts.length - 1;
  // never leave the last word alone: the space before it (even across a Latin part) doesn't break
  const text = (p: string, i: number) => {
    if (i === last) return noOrphan(p).replace(/^ /, "\u00a0");
    if (i === last - 1 && typeof parts[last] !== "string") return p.replace(/ $/, "\u00a0");
    return p;
  };
  return (
    <>
      {parts.map((p, i) =>
        typeof p === "string" ? (
          <span key={i}>{text(p, i)}</span>
        ) : (
          <bdi key={i} dir="ltr" className="whitespace-nowrap">
            {p.l}
          </bdi>
        ),
      )}
    </>
  );
}

/**
 * "בואו נכיר" – clean and calm: an arched portrait beside the hello, the story
 * in one readable column (pull quotes for the key lines), then the professional
 * background as a light grid of cards.
 */
export default function AboutPage() {
  useMotion();
  useEffect(() => {
    document.title = `${a.title} - מאשה הארי`;
  }, []);

  return (
    <div className="flex min-h-[100dvh] flex-col">
      <SiteHeader home={false} />
      <main id="main" className="flex-1">
        {/* hello */}
        <section aria-labelledby="about-title" className="bg-background pb-16 pt-32 md:pb-24 md:pt-40">
          <div className="container grid max-w-6xl items-center gap-12 md:grid-cols-[1.15fr_0.85fr] md:gap-20">
            <div className="max-w-[34rem] space-y-6">
              <h1 id="about-title" className="letters-load font-hand text-[clamp(3rem,6.5vw,5rem)] leading-none text-rose-deep">
                <Letters text={a.title} />
              </h1>
              <div className="reveal space-y-3">
                <p className="text-3xl font-semibold md:text-4xl">{a.hello}</p>
                <p className="text-pretty text-xl leading-relaxed text-foreground/80 md:text-[1.625rem] md:leading-[1.6]">{noOrphan(a.intro)}</p>
              </div>
            </div>
            <div className="reveal relative mx-auto w-full max-w-[20rem] md:max-w-[24rem]">
              <img
                src="/img/about.webp"
                alt="מאשה הארי"
                width={768}
                height={1152}
                className="aspect-[3/4] w-full border-[3px] border-foreground/75 object-cover object-[center_20%]"
              />
            </div>
          </div>
        </section>

        {/* the story */}
        <section aria-label="הסיפור שלי" className="bg-peach/40 py-20 md:py-28">
          <div className="container">
            <div className="mx-auto max-w-[62ch] space-y-6 text-[17px] leading-[1.85] text-foreground/80 md:text-[1.1875rem]">
              {a.story.map((s) =>
                s.t === "big" ? (
                  <p key={s.text} className="reveal !my-12 text-center font-hand text-[clamp(2.25rem,4.5vw,3.25rem)] leading-tight text-rose-deep">
                    {noOrphan(s.text)}
                  </p>
                ) : s.t === "note" ? (
                  <blockquote
                    key={s.text}
                    className="reveal !my-12 rounded-[1.75rem] bg-background px-7 py-8 text-center text-xl font-semibold leading-relaxed text-foreground shadow-[0_18px_40px_-30px_hsl(20_30%_20%/0.45)] md:px-12 md:py-10 md:text-2xl md:leading-relaxed"
                  >
                    {noOrphan(s.text)}
                  </blockquote>
                ) : (
                  <p key={s.text} className="reveal text-pretty">
                    {noOrphan(s.text)}
                  </p>
                ),
              )}
              <div className="reveal !mt-14 space-y-2 border-t border-foreground/10 pt-10 text-center text-xl font-semibold leading-relaxed text-foreground md:text-2xl">
                {a.closing.map((l) => (
                  <p key={l} className="text-balance">{noOrphan(l)}</p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* professional background */}
        <section aria-labelledby="bg-title" className="fit-content bg-background py-20 md:py-24">
          <div className="container">
            <h2 id="bg-title" className="reveal text-center font-hand text-[clamp(2.25rem,4.5vw,3.25rem)] leading-tight">
              {a.backgroundTitle.replace(/:$/, "")}
            </h2>
            <ul className="mx-auto mt-12 grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {a.background.map((b, i) => {
                const Icon = bgIcons[b.icon];
                return (
                  <li
                    key={i}
                    className="reveal flex items-start gap-4 rounded-[1.25rem] border border-foreground/[0.07] bg-background p-5 text-[16px] leading-relaxed md:text-[17px]"
                    style={{ "--d": `${i * 70}ms` } as React.CSSProperties}
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-peach/70 text-rose-deep">
                      <Icon aria-hidden className="h-[18px] w-[18px]" strokeWidth={1.7} />
                    </span>
                    <span className="pt-1.5">
                      <Segs parts={b.text} />
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter />
      <CookieBanner />
    </div>
  );
}
