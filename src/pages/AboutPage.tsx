import { useEffect } from "react";
import { Award, BriefcaseBusiness, GraduationCap, House } from "lucide-react";
import { aboutPage as a, type Seg } from "@/content/site";
import { noOrphan } from "@/lib/typography";
import { useMotion } from "@/hooks/use-motion";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { CookieBanner } from "@/components/site/CookieBanner";
import { Letters } from "@/components/site/Letters";
import { Hello } from "@/components/site/Hello";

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
 * "בואו נכיר" – clean and calm: the hello and the whole story in one readable
 * column beside a straight, dark-framed portrait, then the professional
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
        {/* hello + the story, right beside the photo (the photo stays in view while reading) */}
        <section aria-labelledby="about-title" className="bg-background pb-14 pt-24 md:pb-28 md:pt-40">
          <div className="container grid max-w-6xl items-start gap-12 md:grid-cols-[1.25fr_0.75fr] md:gap-16 lg:gap-20">
            <div className="max-w-[62ch]">
              {/* phones: her photo small, beside the hello */}
              <img
                src="/img/about.webp"
                alt=""
                width={768}
                height={1152}
                className="reveal float-left mb-2 mr-4 aspect-[3/4] w-[8.5rem] border-[3px] border-foreground/75 object-cover object-[center_20%] md:hidden"
              />
              <h1 id="about-title" className="letters-load font-hand text-[clamp(3rem,6.5vw,5rem)] leading-none text-rose-deep">
                <Letters text={a.title} />
              </h1>
              <p className="reveal mt-4 text-pretty text-lg leading-relaxed md:mt-6 text-foreground/80 md:text-[1.5rem] md:leading-[1.6]">
                <Hello />
              </p>

              <div className="clear-both mt-8 space-y-5 border-t border-foreground/10 pt-8 text-[17px] md:mt-10 md:space-y-6 md:pt-10 leading-[1.85] text-foreground/80 md:text-[1.1875rem]">
                {a.story.map((s) =>
                  s.t === "note" ? (
                    <p key={s.text} className="reveal !my-12 text-center font-hand text-[clamp(2rem,3.6vw,2.75rem)] leading-tight text-rose-deep">
                      {noOrphan(s.text)}
                    </p>
                  ) : (
                    <p key={s.text} className="reveal text-pretty">
                      {noOrphan(s.text)}
                    </p>
                  ),
                )}
                <div className="reveal !mt-12 space-y-2 border-t border-foreground/10 pt-10 text-xl font-semibold leading-relaxed text-foreground md:text-2xl">
                  {a.closing.map((l) => (
                    <p key={l} className="text-balance">{noOrphan(l)}</p>
                  ))}
                </div>
              </div>
            </div>

            <div className="reveal mx-auto hidden w-full max-w-[20rem] md:sticky md:block md:top-28 md:max-w-none">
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

        {/* professional background */}
        <section aria-labelledby="bg-title" className="fit-content bg-peach/50 py-12 md:py-24">
          <div className="container">
            <h2 id="bg-title" className="reveal text-center font-hand text-[clamp(2.25rem,4.5vw,3.25rem)] leading-tight">
              {a.backgroundTitle.replace(/:$/, "")}
            </h2>
            <ul className="mx-auto mt-8 grid max-w-5xl grid-cols-2 gap-3 md:mt-12 md:gap-5 lg:grid-cols-3">
              {a.background.map((b, i) => {
                const Icon = bgIcons[b.icon];
                return (
                  <li
                    key={i}
                    className="reveal flex flex-col items-start gap-2 rounded-[1.25rem] border border-foreground/[0.07] bg-background p-3.5 text-[13.5px] leading-relaxed md:flex-row md:gap-4 md:p-5 md:text-[17px]"
                    style={{ "--d": `${i * 70}ms` } as React.CSSProperties}
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center md:h-10 md:w-10 justify-center rounded-full bg-peach/70 text-rose-deep">
                      <Icon aria-hidden className="h-[18px] w-[18px]" strokeWidth={1.7} />
                    </span>
                    <span className="md:pt-1.5">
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
