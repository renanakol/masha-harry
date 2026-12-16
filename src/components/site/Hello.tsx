import { aboutPage } from "@/content/site";
import { noOrphan } from "@/lib/typography";

/** "הי, אני מאשה, …" – the hello at the same size as the rest, with her name in bold. */
export function Hello() {
  const intro = noOrphan(aboutPage.intro);
  const at = intro.indexOf("מאשה");
  return (
    <>
      {aboutPage.hello} {intro.slice(0, at)}
      <strong className="font-semibold text-foreground">מאשה</strong>
      {/* keep "LI-CBT" in one piece (no break at the hyphen) */}
      {intro
        .slice(at + 4)
        .split(/(LI-CBT)/)
        .map((part, i) => (part === "LI-CBT" ? <span key={i} className="whitespace-nowrap">{part}</span> : part))}
    </>
  );
}
