import { noOrphan } from "@/lib/typography";
import { cn } from "@/lib/utils";
import { Letters } from "./Letters";

export function SectionTitle({ children, className, id, as: Tag = "h2" }: { children: React.ReactNode; className?: string; id?: string; as?: "h1" | "h2" }) {
  return (
    <Tag id={id} className={cn("reveal letters font-hand text-[clamp(2.5rem,5.5vw,4rem)] leading-tight", className)}>
      {typeof children === "string" ? <Letters text={children} /> : children}
    </Tag>
  );
}

export function Lines({ lines, className }: { lines: string[]; className?: string }) {
  return (
    <p className={className}>
      {lines.map((l, i) => (
        <span key={i} className="block text-pretty">
          {noOrphan(l)}
        </span>
      ))}
    </p>
  );
}

export function Photo({ src, alt, className, w, h }: { src: string; alt: string; className?: string; w: number; h: number }) {
  return (
    <div className={cn("reveal relative", className)}>
      <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 rounded-[2rem] border-2 border-current opacity-40" />
      <div className="relative overflow-hidden rounded-[2rem] shadow-lg">
        <img src={src} alt={alt} width={w} height={h} loading="lazy" className="aspect-[3/4] w-full object-cover" />
      </div>
    </div>
  );
}

/** First sentence of a paragraph in bold (styling only – the text stays as written). */
export function Lead({ text }: { text: string }) {
  const cut = text.indexOf(". ");
  if (cut < 0) return <>{noOrphan(text)}</>;
  return (
    <>
      <strong className="font-semibold text-foreground">{text.slice(0, cut + 1)}</strong> {noOrphan(text.slice(cut + 2))}
    </>
  );
}

