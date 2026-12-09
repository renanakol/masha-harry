/**
 * "Walking through the door": after the leaf swings open, the room behind it
 * (the service illustration) grows from the doorway until it fills the screen,
 * the next page loads underneath, and the room then fades away to reveal it.
 * Lives on document.body so it survives the route change.
 */
export function walkThrough(room: HTMLElement, navigate: () => void) {
  const r = room.getBoundingClientRect();
  const img = room.querySelector("img")?.getAttribute("src");
  const layer = document.createElement("div");
  layer.setAttribute("aria-hidden", "true");
  Object.assign(layer.style, {
    position: "fixed", zIndex: "100", pointerEvents: "none", overflow: "hidden",
    top: `${r.top}px`, left: `${r.left}px`, width: `${r.width}px`, height: `${r.height}px`,
    borderRadius: `${r.width / 2}px ${r.width / 2}px 0 0`,
    background: `hsl(40 100% 97%) url("${img}") center / cover no-repeat`,
    transition: "top .85s cubic-bezier(.6,0,.2,1), left .85s cubic-bezier(.6,0,.2,1), width .85s cubic-bezier(.6,0,.2,1), height .85s cubic-bezier(.6,0,.2,1), border-radius .85s ease, opacity .6s ease",
  } as Partial<CSSStyleDeclaration>);
  // warm light coming through the doorway
  const glow = document.createElement("div");
  Object.assign(glow.style, {
    position: "absolute", inset: "0", opacity: "0", transition: "opacity .85s ease",
    background: "radial-gradient(circle at 50% 60%, hsl(40 100% 98% / .95), hsl(40 100% 97% / .35) 70%)",
  } as Partial<CSSStyleDeclaration>);
  layer.appendChild(glow);
  document.body.appendChild(layer);

  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      // grow a bit past the screen so the arch's curve leaves the view
      const w = Math.max(window.innerWidth, window.innerHeight) * 1.6;
      Object.assign(layer.style, {
        top: `${-w * 0.25}px`, left: `${(window.innerWidth - w) / 2}px`, width: `${w}px`, height: `${window.innerHeight + w * 0.3}px`,
        borderRadius: `${w / 2}px ${w / 2}px 0 0`,
      });
      glow.style.opacity = "1";
    }),
  );

  window.setTimeout(() => {
    navigate();
    // let the new page paint (already at its first section) before the room fades
    window.setTimeout(() => {
      layer.style.opacity = "0";
      window.setTimeout(() => layer.remove(), 650);
    }, 250);
  }, 900);
}
