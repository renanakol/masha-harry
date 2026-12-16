"""Wraps dist-preview/masharry-preview.html in a phone frame (390x844) for viewing the mobile layout on a computer.
Usage: python3 scripts/mobile-viewer.py OUTPUT_PATH"""
import base64, sys
site = open('dist-preview/masharry-preview.html', 'rb').read()
b64 = base64.b64encode(site).decode()
page = '''<title>תצוגת מובייל</title>
<style>
:root{--bg:#f6efe9;--ink:#3b3330;--frame:#2b2523}
@media (prefers-color-scheme: dark){:root:not([data-theme="light"]){--bg:#1f1b1a;--ink:#efe6e0;--frame:#0d0b0b}}
:root[data-theme="dark"]{--bg:#1f1b1a;--ink:#efe6e0;--frame:#0d0b0b}
html,body{margin:0;height:100%;background:var(--bg);color:var(--ink);font-family:system-ui,sans-serif;direction:rtl}
.wrap{min-height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:16px;box-sizing:border-box}
.phone{width:390px;height:844px;border:12px solid var(--frame);border-radius:46px;overflow:hidden;background:#fff;box-shadow:0 30px 60px -25px rgba(0,0,0,.45);transform-origin:top center}
iframe{width:390px;height:844px;border:0;display:block}
p{margin:0;font-size:14px;opacity:.75;text-align:center}
</style>
<div class="wrap">
  <p>כך נראה האתר בטלפון (רוחב אייפון). גוללים בתוך המסך.</p>
  <div class="phone" id="phone"><iframe id="f" title="האתר בתצוגת מובייל"></iframe></div>
</div>
<script id="site" type="text/plain">''' + b64 + '''</script>
<script>
(function(){
  var b=atob(document.getElementById('site').textContent.trim());
  var u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);
  document.getElementById('f').srcdoc=new TextDecoder('utf-8').decode(u);
  // fit the phone into short screens
  function fit(){var ph=document.getElementById('phone');var s=Math.min(1,(window.innerHeight-70)/868,(window.innerWidth-32)/414);ph.style.transform='scale('+s+')';ph.style.marginBottom=(868*(s-1))+'px';}
  fit();window.addEventListener('resize',fit);
})();
</script>
'''
open(sys.argv[1], 'w', encoding='utf8').write(page)
