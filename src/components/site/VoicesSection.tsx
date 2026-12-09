import { testimonials as general, therapyPage } from "@/content/site";

const testimonials = [
  ...general,
  ...therapyPage.testimonials.map((t) => ({ name: t.name, quote: Array.isArray(t.quote) ? t.quote.join(" ") : t.quote })),
];
import { noOrphan } from "@/lib/typography";
import { VideoPlaceholder } from "./VideoPlaceholder";

function Card({ quote, name }: { quote: string; name: string }) {
  return (
    <figure className="rounded-[1.5rem] bg-background px-6 py-6 shadow-[0_14px_34px_-24px_hsl(20_30%_20%/0.35)] md:px-7">
      <blockquote className="text-pretty text-[16.5px] leading-relaxed text-foreground/85 md:text-[17px]">"{noOrphan(quote)}"</blockquote>
      <figcaption className="mt-3 text-[15px] font-semibold text-sage-deep">{name}</figcaption>
    </figure>
  );
}

/**
 * Second screen: Masha's video (a mock-up until she films it) with the
 * testimonials running beside it (slowly scrolling, paused on hover).
 */
export function VoicesSection() {
  return (
    <section id="voices" aria-label="סרטון והמלצות" className="bg-sage/15 py-20 md:py-24">
      <div className="container grid max-w-6xl items-center gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
        {/* Masha's video – pass src="/video/…mp4" when it's ready */}
        <VideoPlaceholder label="סרטון של מאשה" className="reveal max-w-[17rem] md:max-w-[19rem]" />

        <div className="reveal voices relative h-[30rem] overflow-hidden md:h-[36rem]">
          <ul className="voices-track space-y-5">
            {testimonials.map((t) => (
              <li key={t.name}>
                <Card {...t} />
              </li>
            ))}
          </ul>
          {/* the same cards again, so the loop is seamless */}
          <ul aria-hidden className="voices-track mt-5 space-y-5">
            {testimonials.map((t) => (
              <li key={t.name}>
                <Card {...t} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
