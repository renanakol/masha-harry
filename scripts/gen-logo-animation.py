import re, json, sys
sp = sys.argv[1]  # folder with mag/trace-clean.svg (Magnific vector trace) and mag/bbox.json
s = open(f'{sp}/mag/trace-clean.svg').read()
bb = json.load(open(f'{sp}/mag/bbox.json'))
paths = re.findall(r'<path[^>]*?d="([^"]+)"[^>]*/>', s)
assert len(paths) == len(bb), (len(paths), len(bb))
sig, flame, tag = [], [], []
for i, (d, b) in enumerate(zip(paths, bb)):
    if b['y'] >= 880: tag.append((b, d))
    elif b['x'] > 1700 and b['y'] < 200: flame.append((b, d))
    else: sig.append((b, d))
sig.sort(key=lambda t: t[0]['x']); tag.sort(key=lambda t: t[0]['x'])
out = []
# signature: outline is drawn like a pen, then the ink fills in
SIG_START, SIG_DUR = 0.15, 1.9
xmin = min(b['x'] for b, _ in sig); xmax = max(b['x'] + b['w'] for b, _ in sig)
for b, d in sig:
    t = SIG_START + (b['x'] - xmin) / (xmax - xmin) * (SIG_DUR * 0.62)
    dur = max(0.55, min(1.2, b['len'] / 2600))
    out.append(f'<path class="s" pathLength="1" style="--t:{t:.2f}s;--dur:{dur:.2f}s" d="{d}"/>')
sig_g = '\n'.join(out)
fl = '\n'.join(f'<path d="{d}"/>' for _, d in flame)
tg = []
for k, (b, d) in enumerate(tag):
    t = 1.75 + (b['x'] / 2048) * 0.55
    tg.append(f'<path style="--t:{t:.2f}s" d="{d}"/>')
tag_g = '\n'.join(tg)
css = '''
.ml{color:inherit;overflow:visible}
.ml path{fill:currentColor}
.ml .s{fill-opacity:0;stroke:currentColor;stroke-width:3.5;stroke-linecap:round;stroke-linejoin:round;
  stroke-dasharray:1;stroke-dashoffset:1;
  animation:ml-draw var(--dur) var(--t) cubic-bezier(.55,.1,.35,1) forwards,
            ml-ink .7s calc(var(--t) + var(--dur) * .6) ease-out forwards}
.ml .f{transform-box:fill-box;transform-origin:50% 100%;opacity:0;
  animation:ml-flame 1.1s 1.35s cubic-bezier(.3,1.4,.5,1) forwards, ml-flicker 2.4s 2.5s ease-in-out infinite}
.ml .t path{opacity:0;transform:translateY(24px);animation:ml-up .6s var(--t) cubic-bezier(.25,1,.5,1) forwards}
@keyframes ml-draw{to{stroke-dashoffset:0}}
@keyframes ml-ink{to{fill-opacity:1;stroke-width:0}}
@keyframes ml-flame{0%{opacity:0;transform:scale(.2) rotate(-12deg)}60%{opacity:1;transform:scale(1.12) rotate(4deg)}100%{opacity:1;transform:scale(1) rotate(0)}}
@keyframes ml-flicker{0%,100%{transform:scale(1) rotate(0)}30%{transform:scale(1.04,.97) rotate(-2deg)}60%{transform:scale(.98,1.03) rotate(1.5deg)}}
@keyframes ml-up{to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.ml *{animation:none!important;opacity:1!important;fill-opacity:1!important;stroke-width:0!important;transform:none!important}}
'''
svg = (f'<svg class="ml" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2048 1097" role="img" aria-label="Masha Harry">'
       f'<style>{css}</style><g>{sig_g}</g><g class="f">{fl}</g><g class="t">{tag_g}</g></svg>')
open('/home/user/masha-harry/src/assets/logo-animated.svg', 'w').write(svg)
print(len(svg)//1024, 'KB', len(sig), len(flame), len(tag))
