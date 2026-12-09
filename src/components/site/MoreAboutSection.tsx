import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { aboutPage, aboutRoute, howIWork, howRoute } from "@/content/site";
import { noOrphan } from "@/lib/typography";

/**
 * Leads from the home page to "בואו נכיר" and "איך אני עובדת", so they aren't
 * missed now that both live on their own pages.
 */
export function MoreAboutSection() {
  const cards = [
    { to: aboutRoute, img: "/img/about.webp", title: aboutPage.title, text: `${aboutPage.hello} ${aboutPage.intro}`, pos: "object-[center_20%]" },
    { to: howRoute, img: "/img/illus-path.webp", title: howIWork.title, text: howIWork.subtitle, pos: "object-center" },
  ];
  return (
    <section aria-label="עוד עליי" className="fit-content bg-sage/15 py-20 md:py-24">
      <div className="container">
        <ul className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
          {cards.map((c, i) => (
            <li key={c.to} className="reveal" style={{ "--d": `${i * 120}ms` } as React.CSSProperties}>
              <Link
                to={c.to}
                className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-background shadow-[0_18px_40px_-26px_hsl(20_30%_20%/0.4)] transition-transform duration-300 hover:-translate-y-1"
              >
                <img src={c.img} alt="" loading="lazy" width={800} height={600} className={`aspect-[16/10] w-full object-cover ${c.pos}`} />
                <div className="flex flex-1 flex-col p-7 md:p-8">
                  <h2 className="flex items-center justify-between gap-4 font-hand text-[clamp(2.25rem,3.6vw,2.875rem)] leading-tight">
                    {c.title}
                    <ArrowLeft aria-hidden className="h-6 w-6 shrink-0 text-rose-deep transition-transform duration-300 group-hover:-translate-x-1" />
                  </h2>
                  <p className="mt-2 text-pretty text-[17px] leading-relaxed text-foreground/80">{noOrphan(c.text)}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
