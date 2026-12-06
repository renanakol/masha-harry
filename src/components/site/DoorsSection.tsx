import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { doors } from "@/content/site";
import { noOrphan } from "@/lib/typography";
import { Button } from "@/components/ui/button";
import { SectionTitle } from "./SectionTitle";
import { Door } from "./Door";

/**
 * "שתי דלתות. אותה מטרה" – two doors (therapy / coaching). Each door has a sign
 * with its title; the explanation sits underneath. Hovering opens the door a
 * little; clicking swings it open and then goes to that service's page.
 */
export function DoorsSection() {
  const navigate = useNavigate();
  const [opening, setOpening] = useState<string | null>(null);

  const go = (e: React.MouseEvent, key: string, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return navigate(href);
    setOpening(key);
    window.setTimeout(() => navigate(href), 750);
  };

  return (
    <section id="doors" aria-labelledby="doors-title" className="bg-sand/35 py-20 md:py-28">
      <div className="container">
        <div className="mx-auto max-w-[62ch] text-center">
          <SectionTitle id="doors-title">{doors.title}</SectionTitle>
          <p className="reveal mt-3 text-xl font-medium text-sage-deep md:text-2xl">{doors.subtitle}</p>
          <div className="mt-8 space-y-4 text-[17px] leading-relaxed text-foreground/85 md:text-lg">
            {doors.paragraphs.map((p, i) => (
              <p key={p} className={i === 1 ? "reveal font-semibold text-foreground" : "reveal text-pretty"}>
                {noOrphan(p)}
              </p>
            ))}
          </div>
        </div>

        <ul className="mx-auto mt-16 grid max-w-5xl gap-16 md:grid-cols-2 md:gap-12 lg:gap-20">
          {doors.items.map((d) => (
            <li key={d.key} className="reveal flex flex-col items-center text-center">
              <Link
                to={d.href}
                onClick={(e) => go(e, d.key, d.href)}
                aria-label={`${d.title}${d.latin ? ` ${d.latin}` : ""} – ${d.cta}`}
                className="door-link group block w-full rounded-t-full focus-visible:outline-none"
              >
                <Door title={d.title} latin={d.latin} tone={d.key} open={opening === d.key} titleAs="h3" />
              </Link>

              <div className="mt-10 max-w-[34ch] space-y-3 text-[17px] leading-relaxed">
                <p className="text-xl font-semibold leading-snug md:text-[1.375rem]">{noOrphan(d.tagline)}</p>
                <p className="text-foreground/75">{noOrphan(d.topics)}</p>
                <p>{noOrphan(d.text)}</p>
              </div>
              <Button
                asChild
                className={`mt-6 gap-2 rounded-full px-6 ${d.key === "coaching" ? "bg-sage-deep text-white hover:bg-sage-deep/90" : ""}`}
              >
                <Link to={d.href} onClick={(e) => go(e, d.key, d.href)}>
                  {d.cta}
                  <ArrowLeft aria-hidden className="h-4 w-4" />
                </Link>
              </Button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
