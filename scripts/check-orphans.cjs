// Checks that no paragraph ends with a single word alone on its last line (4 screen widths).
const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();
for (const w of [390,768,1024,1440]) {
  const p=await b.newPage({viewport:{width:w,height:900}});
  await p.goto('file:///home/user/masha-harry/dist-preview/masharry-preview.html');
  await p.evaluate(()=>{document.querySelectorAll('.reveal').forEach(e=>e.classList.add('is-visible'));});
  await p.waitForTimeout(1200);
  const bad = await p.evaluate(()=>{
    const out=[];
    const els=[...document.querySelectorAll('main p, main li, main blockquote, main h1, main h2, main h3, main span.block, [role=dialog] p')].filter(e=>e.offsetParent!==null||e.closest('figure'));
    for(const el of els){
      // only leaf-ish text blocks
      if([...el.children].some(c=>c.matches('span.block,p,li'))) continue;
      const words=[];
      const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
      let n; while(n=walker.nextNode()){
        const re=/[^\s]+/g; let m; while(m=re.exec(n.data)){const r=document.createRange();r.setStart(n,m.index);r.setEnd(n,m.index+m[0].length);const rc=r.getClientRects();if(rc.length)words.push({t:m[0],y:Math.round(rc[rc.length-1].top)});}
      }
      if(words.length<2) continue;
      const lines=[...new Set(words.map(x=>x.y))];
      if(lines.length<2) continue;
      const last=lines[lines.length-1];
      const onLast=words.filter(x=>x.y===last);
      // a word joined by nbsp counts as one token; check token count on last line
      if(onLast.length===1 && !/ /.test(onLast[0].t)) out.push(onLast[0].t+'  <=  '+el.textContent.trim().slice(0,60));
    }
    return out;});
  console.log(w, bad.length? bad : 'OK');
}
await b.close();})();
