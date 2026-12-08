// Usage (server running: node server.mjs): node evidence/photo-contrast-script.cjs index.html summer.html … → writes /tmp/pc.json
// Contrast of text placed on photos: hide the text, screenshot what is behind it, use the brightest 2 % of pixels.
const {chromium}=require('@playwright/test');
const files=process.argv.slice(2);
const lum=(r,g,b)=>{const f=v=>{v/=255;return v<=0.03928?v/12.92:((v+0.055)/1.055)**2.4};return .2126*f(r)+.7152*f(g)+.0722*f(b)};
(async()=>{const b=await chromium.launch();const rows=[];
for(const w of [360,800,1280]){const p=await b.newPage({viewport:{width:w,height:900}});
 for(const f of files){await p.goto('http://localhost:8080/'+f);
  await p.evaluate(async()=>{document.querySelectorAll('img').forEach(i=>i.loading='eager');await Promise.all([...document.images].map(i=>i.complete?0:new Promise(r=>{i.onload=i.onerror=r})));});
  const els=await p.evaluate(()=>{const sel='.photo-hero .hero-inner p, .photo-hero h1, .photo-hero .btn-ghost, .photo-hero .segmented button[aria-pressed=false], .tile-label, .travel-text h2, .travel-text li span';
   return [...document.querySelectorAll(sel)].filter(e=>e.getClientRects().length&&getComputedStyle(e).display!=='none').map((e,i)=>{e.setAttribute('data-ck',i);const r=e.getBoundingClientRect();const cs=getComputedStyle(e);
    const size=parseFloat(cs.fontSize),bold=parseInt(cs.fontWeight)>=700;return {i,txt:e.textContent.trim().slice(0,30),x:r.x+scrollX,y:r.y+scrollY,w:r.width,h:r.height,large:size>=24||(bold&&size>=18.66),color:cs.color}})});
  await p.addStyleTag({content:'.photo-hero *, .tile-label, .travel-text *{color:transparent!important;text-shadow:none!important}'});
  for(const e of els){if(e.w<2||e.h<2)continue;
   const ins=4;const buf=await p.screenshot({clip:{x:e.x+ins,y:e.y+ins,width:Math.max(2,Math.min(e.w,w-e.x)-2*ins),height:Math.max(2,e.h-2*ins)},fullPage:true});
   rows.push({f,w,e,png:buf.toString('base64')});}
 }await p.close();}
require('fs').writeFileSync('/tmp/pc.json',JSON.stringify(rows));await b.close();console.log('samples',rows.length)})()
