import { createRequire } from 'module'; const { chromium } = createRequire(import.meta.url)('playwright');
import fs from 'fs';
const toon = fs.readFileSync('/home/user/work/toon.mjs','utf8');
const spec = JSON.parse(fs.readFileSync(process.argv[2],'utf8')); spec.crest = 'data:image/png;base64,'+fs.readFileSync('/home/user/work/logo/emblem.png').toString('base64');
const out = process.argv[3];
const b = await chromium.launch(); const pg = await b.newPage({viewport:{width:spec.w,height:spec.h},deviceScaleFactor:1});
await pg.setContent(`<html><body style="margin:0"><canvas id=c width=${spec.w} height=${spec.h}></canvas></body></html>`);
await pg.addScriptTag({type:'module', content: toon + `
window.__draw = async (spec) => {
  const crest = new Image(); crest.src = spec.crest; await crest.decode();
  const c = document.getElementById('c'), g = c.getContext('2d');
  g.fillStyle = spec.bg || '#f4efe6'; g.fillRect(0,0,spec.w,spec.h);
  g.fillStyle = '#241726'; g.font = '600 44px sans-serif'; g.fillText(spec.title, 40, 70);
  g.font = '24px sans-serif'; g.fillStyle = '#5a4a55'; g.fillText(spec.sub||'', 40, 108);
  for (const f of spec.figs) {
    const k = f.k || 0.44;
    g.save(); g.fillStyle='rgba(36,23,38,0.10)'; g.beginPath(); g.ellipse(f.x, f.y, 70*k/0.44, 12, 0, 0, Math.PI*2); g.fill(); g.restore();
    g.save(); g.setTransform(k,0,0,k,f.x-300*k,f.y-975*k);
    const o = { ...f.o }; if (o.boots==='INK') o.boots = INK;
    bodyFront(new Pen(g), o, { mode:'stand', expr:f.expr||'neutral', facing:f.facing||0, seed:f.seed||1, look:f.look||0, wave:f.wave });
    const Bd = __BUILD[o.build||'adult'], Hb = headBlob(f.seed||1, Bd.a, f.facing||0), HH = 2*Hb.b, u = 2*Hb.a/100;
    const tb = 975 - Bd.legs*HH, chin = tb - Bd.torso*HH, hc = chin - Hb.b, cx = 300;
    const X = f.extra||{};
    const P = (pts, fill, w) => { g.beginPath(); pts.forEach(([x,y],i)=> i? g.lineTo(x,y): g.moveTo(x,y)); g.closePath(); if (fill){g.fillStyle=fill; g.fill();} if (w){g.lineWidth=w; g.strokeStyle=INK; g.lineJoin='round'; g.stroke();} };
    if (X.shirt) P([[cx-16*u,chin-2*u],[cx+16*u,chin-2*u],[cx,chin+26*u]], X.shirt, 1.6*u);
    if (X.tie) P([[cx-4*u,chin+2*u],[cx+4*u,chin+2*u],[cx+6*u,chin+44*u],[cx,chin+52*u],[cx-6*u,chin+44*u]], X.tie, 1.6*u);
    if (X.collar) { g.lineWidth=5*u; g.strokeStyle=X.collar; g.beginPath(); g.moveTo(cx-20*u,chin+1*u); g.lineTo(cx,chin+18*u); g.lineTo(cx+20*u,chin+1*u); g.stroke(); }
    if (X.num) { g.font='700 '+(36*u)+'px sans-serif'; g.textAlign='center'; g.lineWidth=2.2*u; g.strokeStyle=INK; g.fillStyle=X.numc||'#d9a640'; g.strokeText(X.num,cx,chin+0.62*HH); g.fillText(X.num,cx,chin+0.62*HH); }
    if (X.crest) g.drawImage(crest, cx-0.62*Hb.a, chin+0.06*HH, 0.34*Hb.a, 0.34*Hb.a*1.145);
    if (X.band) { P([[cx-0.62*Hb.a,chin+0.32*HH],[cx-0.42*Hb.a,chin+0.32*HH],[cx-0.42*Hb.a,chin+0.44*HH],[cx-0.62*Hb.a,chin+0.44*HH]], X.band, 1.4*u); }
    if (X.beard) { const pts=[]; for (let i=0;i<=24;i++){ const t=Math.PI*(0.02+0.96*i/24); pts.push([cx+Math.cos(t)*Hb.a*0.97, hc+Math.sin(t)*Hb.b*0.97]); } for (let i=0;i<=12;i++){ const t=i/12; pts.push([cx+Hb.a*0.95*(1-2*t), hc+0.3*Hb.b+0.1*Hb.b*Math.sin(Math.PI*t)]); } g.globalAlpha=0.42; P(pts, X.beard, 0); g.globalAlpha=1; }
    if (X.patch) { P([[cx+0.3*Hb.a,tb-0.5*HH],[cx+0.6*Hb.a,tb-0.48*HH],[cx+0.58*Hb.a,tb-0.28*HH],[cx+0.28*Hb.a,tb-0.3*HH]], X.patch, 1.4*u); }
    if (X.orb) { const ox=cx+0.95*Hb.a+18*u, oy=tb-0.55*HH; g.fillStyle='#d9a640'; g.beginPath(); g.arc(ox,oy,22*u,0,7); g.fill(); g.lineWidth=3*u; g.strokeStyle=INK; g.stroke(); g.fillStyle='#fff3c4'; g.beginPath(); g.arc(ox-7*u,oy-7*u,6*u,0,7); g.fill(); P([[ox-12*u,oy+20*u],[ox+12*u,oy+20*u],[ox+16*u,oy+40*u],[ox-16*u,oy+40*u]],'#3a2e26',2.2*u); }
    g.restore();
    g.fillStyle='#241726'; g.font='600 26px sans-serif'; g.textAlign='center'; g.fillText(f.name, f.x, f.y+48);
    g.font='20px sans-serif'; g.fillStyle='#5a4a55'; (f.note||'').split('|').forEach((l,i)=>g.fillText(l, f.x, f.y+76+i*24)); g.textAlign='left';
  }
  if (spec.swatches) spec.swatches.forEach((s,i)=>{ g.fillStyle=s.c; g.fillRect(40+i*250, spec.h-60, 36, 36); g.fillStyle='#241726'; g.font='22px sans-serif'; g.fillText(s.t, 86+i*250, spec.h-34); });
};`});
await pg.waitForFunction(()=>!!window.__draw);
await pg.evaluate(async s=>await window.__draw(s), spec);
await pg.locator('#c').screenshot({path: out}); await b.close();
