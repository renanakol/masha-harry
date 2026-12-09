// Checks that no paragraph ends with a single word alone on its last line (4 screen widths).
const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();
for (const route of ['', 'טיפול', 'אימון מנטלי', 'בואו נכיר', 'איך אני עובדת'])
for (const w of [390,768,1024,1440]) {
  const p=await b.newPage({viewport:{width:w,height:900}});
  await p.goto('file:///home/user/masha-harry/dist-preview/masharry-preview.html');
  if(route){await p.waitForTimeout(300);await p.evaluate((l)=>{[...document.querySelectorAll('a')].find(a=>a.textContent.trim()===l)?.click()},route);await p.waitForTimeout(600);
    // open every accordion so its text is checked too
    await p.evaluate(()=>document.querySelectorAll('main [data-state=closed] > button, main button[data-state=closed]').forEach(b=>b.click()));await p.waitForTimeout(500);}
  await p.evaluate(()=>{document.querySelectorAll('.reveal').forEach(e=>e.classList.add('is-visible'));});
  await p.waitForTimeout(1200);
  const bad = await p.evaluate(()=>{
    const out=[];
    const els=[...document.querySelectorAll('main p, main li, main blockquote, main h1, main h2, main h3, main span.block, [role=dialog] p')].filter(e=>e.offsetParent!==null||e.closest('figure'));
    for(const el of els){
      // only leaf-ish text blocks
      if(el.querySelector('span.block,p,li,blockquote')) continue;
      const words=[];
      // letter-by-letter titles: every word is one nowrap span of letters
      const wordSpans=[...el.querySelectorAll('[aria-hidden] > span > span.whitespace-nowrap')];
      if(wordSpans.length){
        for(const ws of wordSpans){const rc=ws.getClientRects();if(rc.length)words.push({t:ws.textContent,y:rc[rc.length-1].top});}
      } else {
        const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
        let n; while(n=walker.nextNode()){
          if(n.parentElement.closest('.sr-only')) continue;
          const re=/[^\s]+/g; let m; while(m=re.exec(n.data)){const r=document.createRange();r.setStart(n,m.index);r.setEnd(n,m.index+m[0].length);const rc=r.getClientRects();if(rc.length)words.push({t:m[0],y:rc[rc.length-1].top});}
        }
      }
      if(words.length<2) continue;
      // group into lines with a tolerance, so slightly tilted notes still read as straight lines
      const lh=parseFloat(getComputedStyle(el).lineHeight)||parseFloat(getComputedStyle(el).fontSize)*1.4;
      const ys=[...words.map(x=>x.y)].sort((a,b)=>a-b);
      const lineTops=[];for(const y of ys){if(!lineTops.length||y-lineTops[lineTops.length-1]>lh*0.6)lineTops.push(y);}
      const lineOf=y=>{let k=0;for(let j=0;j<lineTops.length;j++)if(y>=lineTops[j]-lh*0.6)k=j;return k;};
      if(lineTops.length<2) continue;
      const last=lineTops.length-1;
      const onLast=words.filter(x=>lineOf(x.y)===last);
      // a word joined by nbsp counts as one token; check token count on last line
      if(onLast.length===1 && !/ /.test(onLast[0].t)) out.push(onLast[0].t+'  <=  '+el.textContent.trim().slice(0,60));
    }
    return out;});
  console.log(route||'בית', w, bad.length? bad : 'OK');
}
await b.close();})();
