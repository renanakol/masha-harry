/**
 * Letter-by-letter opening for titles. Each letter rises in after the one
 * before it once an ancestor gets `.is-visible` (scroll reveal) or, for the
 * hero, once the preloader is gone (`html[data-loaded]` + `.letters-load`).
 * Words never break in the middle; screen readers get the plain text.
 */
export function Letters({ text }: { text: string }) {
  let i = 0;
  const words = text.split(" ");
  return (
    <>
      <span aria-hidden>
        {words.map((w, wi) => (
          <span key={wi}>
            <span className="inline-block whitespace-nowrap">
              {Array.from(w).map((ch, ci) => (
                <span key={ci} className="ch" style={{ "--i": i++ } as React.CSSProperties}>
                  {ch}
                </span>
              ))}
            </span>
            {wi < words.length - 1 && " "}
          </span>
        ))}
      </span>
      <span className="sr-only">{text}</span>
    </>
  );
}
