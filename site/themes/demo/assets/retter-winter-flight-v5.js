(() => {
  'use strict';
  const nav = document.querySelector('header.retter-fixed-nav');
  const logo = nav?.querySelector('a.logo');
  if (!nav || !logo || nav.querySelector('.retter-winter-fx-v2')) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const style = document.createElement('style');
  style.textContent = `
    header.retter-fixed-nav > .retter-winter-fx-v2 {
      position:absolute; inset:0; overflow:hidden; z-index:20;
      contain:strict; pointer-events:none; user-select:none;
    }
    .retter-winter-fx-v2 > canvas {
      display:block; position:absolute; inset:0; width:100%; height:100%; pointer-events:none;
    }
    .retter-winter-fx-v2 > svg {
      display:block; position:absolute; left:0; top:50%;
      width:clamp(142px,20vw,218px); height:auto; overflow:visible; pointer-events:none;
      transform-origin:50% 50%;
      filter:drop-shadow(0 1px 2px #0e1520);
    }
    .retter-winter-fx-v2 > svg[hidden] {display:none!important;}
    @media(prefers-reduced-motion:reduce) {.retter-winter-fx-v2 {display:none!important;}}
  `;
  document.head.append(style);
  const decorative = document.createElement('div');
  decorative.className = 'retter-winter-fx-v2';
  decorative.setAttribute('aria-hidden', 'true');
  decorative.innerHTML = `<canvas></canvas><svg hidden="hidden" focusable="false" aria-hidden="true" viewBox="0 0 214 47" xmlns="http://www.w3.org/2000/svg">
<defs>
 <linearGradient id="rtr-cartoon-coat" x2="0%" y2="100%" gradientUnits="objectBoundingBox"><stop stop-color="#ff6262"/><stop offset="1" stop-color="#d8203d"/></linearGradient>
 <g id="rtr-cartoon-deer" stroke-linecap="round" stroke-linejoin="round">
  <path d="M-21 25q-8 1-8-6 7-1 10 5" fill="#da9c5d" stroke="#542f2a" stroke-width="1.7"/>
  <path d="M-17 30l-5 5-6 0m18-4-1 7-6 4m28-12 8 4 7-2m-13-3 5 7 8 3" fill="none" stroke="#70402f" stroke-width="4.3"/>
  <path d="M-17 30l-5 5-6 0m18-4-1 7-6 4m28-12 8 4 7-2m-13-3 5 7 8 3" fill="none" stroke="#efa76e" stroke-width="2.15"/>
  <path d="M-28 35h-2m13 7-2 1m45-11 2-.8m-2 7.8 2 1" stroke="#614946" stroke-width="2.7"/>
  <path d="M16 17q-2-2-1-8m0 4-5-3-1-3m10 8q5-4 5-11m-2 6 6-2 2-4" stroke="#f8d695" stroke-width="2.1" fill="none"/>
  <path d="M13 18q-8 0-8-5 5-3 10 1m4 2q6-7 11-2-3 4-9 5" stroke="#542f2a" stroke-width="1.6" fill="#eea87e"/>
  <path d="M-21 25q2-9 16-8l13 3q1-8 10-7 9 .5 11 8 7 .3 7 4 0 4-7 5l-11-2q-4 9-17 9-19 0-22-9z" fill="#cb8249" stroke="#542f2a" stroke-width="1.7"/>
  <path d="M-17 23q5-5 14-4l8 3q-2 7-9 8-8 1-13-3" fill="#eaa566"/>
  <path d="M8 28q4-3 9-2 1 4-4 8L7 36zM22 24q5-3 12-.5 3 2 0 5-6 3-10-1z" fill="#ffe5ae"/>
  <ellipse cx="22" cy="21" rx="2.4" ry="3" fill="#fffdf3"/><circle cx="23" cy="21.5" r="1.3" fill="#342226"/><circle cx="23.4" cy="20.7" r=".48" fill="#fff"/>
  <ellipse cx="33.7" cy="24" rx="2.75" ry="2.35" fill="#ae453e"/><path d="M31.8 28q-2 1-4-1" fill="none" stroke="#99584d" stroke-width="1"/>
  <path d="M12 24q3 4 7 5" stroke="#fa4f57" stroke-width="2.4" fill="none"/><circle cx="15.3" cy="29.5" r="1.4" fill="#ffc756"/>
 </g>
</defs>
<g stroke-linecap="round" stroke-linejoin="round">
 <path d="M68 28q30 10 67 0l38-5" fill="none" stroke="#f8ca77" stroke-width="1.45"/>
 <path d="M13 31Q3 25 6 17q4-8 17-6 10 2 11 17Z" fill="#bc7e4f" stroke="#613b2b" stroke-width="2"/>
 <path d="M13 14q2 5 14 4M20 17l-3 5m5-4 2 4" fill="none" stroke="#ffd785" stroke-width="1.8"/>
 <rect x="22" y="23" width="13" height="13" rx="2" fill="#3ba883" stroke="#174c42" stroke-width="1.4"/><path d="M28 23v12m-5-8h11" stroke="#ffe29d" stroke-width="1.5"/>
 <path d="M32 36q0-12 10-15 12-3 21 5l8-5 3 5-10 8-10-4-3 8z" fill="url(#rtr-cartoon-coat)" stroke="#7e2433" stroke-width="1.8"/>
 <path d="M36 32q8-2 15 1" stroke="#fff5e3" stroke-width="3"/><path d="m68 24 3 4" stroke="#fff5e3" stroke-width="2.8"/><ellipse cx="75" cy="22.7" rx="3.1" ry="2.5" fill="#ffe4c1"/>
 <g class="rtr-santa-caricature">
  <path d="M35 14q.3-7 12.5-8 12.7-1 14.5 9 2.8 2.9 1.4 7.3-2.6 8.6-14.4 8.6-12.5 0-14.2-10.4-3.5-.3-3.5-3.5 0-3.2 3.7-3z" fill="#ffdbb0" stroke="#98554d" stroke-width="1.25"/>
  <path d="M34 19q3 4 9.5 2.8 5-2.9 8.7.2 6.7 1.2 10.1-3.3 2.2 8.7-4.9 12.2-2.1 3.2-6 2.1-3.3 2.7-7.3-.1-5.8-.2-7.8-4.9-2.8-2.9-2.3-9z" fill="#fffaf1" stroke="#d7ccc8" stroke-width="1.05"/>
  <path class="rtr-santa-grin" d="M43.3 23.8q6.3 2.4 12.4-1.6-1.3 6.5-6 6.6-4.2.1-6.4-5z" fill="#752d38" stroke="#913946" stroke-width=".55"/>
  <path d="M44.7 24.3q5.4 1.4 9.7-1.3-.8 2.5-4.6 3.1-3.2.4-5.1-1.8z" fill="#fffaf1"/><path d="M47.7 27.8q1.9-1.2 4.2-.5-2 2-4.2.5" fill="#f47e87"/>
  <path d="M40.6 16.4q2-2.8 4.2-.4m7.1-.7q1.9-2.7 4.1-.1" fill="none" stroke="#57353c" stroke-width="1.4"/>
  <ellipse cx="39.1" cy="19.3" rx="2.55" ry="1.65" fill="#f59d8f"/><ellipse cx="57.2" cy="18.2" rx="2.4" ry="1.55" fill="#f59d8f"/>
  <ellipse cx="49.5" cy="18.7" rx="2.8" ry="1.95" fill="#f6a17f" stroke="#dc826f" stroke-width=".65"/>
  <path d="M34 13q.3-8.8 9.7-11.2Q53.3-.4 63 8.3l-5.7 3.3q-11.3-3.9-23.3 1.4z" fill="url(#rtr-cartoon-coat)" stroke="#912338" stroke-width="1.35"/>
  <path d="M34.7 12q11.4-5.3 23.2-.6" fill="none" stroke="#fff7e7" stroke-width="4.25"/><circle cx="64" cy="8.1" r="3.15" fill="#fff7e7"/>
 </g>
 <path d="M12 29c7-2 10 4 19 5h31c10 0 13-9 17-11 4-3 8-3 12 0-7 3-7 10-11 14-3 3-8 5-15 5H31C19 42 13 36 12 29z" fill="url(#rtr-cartoon-coat)" stroke="#902439" stroke-width="1.7"/>
 <path d="M14 30q5 5 17 6h32q14 0 16-9 3-5 8-4M22 45h51q13-1 15-8m-53 4-2 4m34-4-3 4" fill="none" stroke="#ffce76" stroke-width="2.35"/>
 <circle cx="45" cy="39" r="1" fill="#fff5c3"/><circle cx="52" cy="39" r="1" fill="#fff5c3"/><circle cx="59" cy="39" r="1" fill="#fff5c3"/>
 <use href="#rtr-cartoon-deer" transform="translate(122 2) scale(.86)"/>
 <use href="#rtr-cartoon-deer" transform="translate(177 -1) scale(.95)"/>
 <ellipse cx="209" cy="21.8" rx="2.6" ry="2.3" fill="#ff606e" opacity=".92"/>
</g></svg>`;
  nav.append(decorative);
  const canvas = decorative.querySelector('canvas'), santa = decorative.querySelector('svg');
  const ctx = canvas.getContext('2d');
  if (!ctx) { decorative.remove(); style.remove(); return; }

  const sprites = Array.from({length:38}, (_,i) => ({
    seed:((i*137.508)%360)*Math.PI/180,
    size:i%8===0?2.45:i%3===0?1.55:.96
  }));
  let w=0,h=0,frame=0,lastDraw=-Infinity;
  let flightStart=null, direction=1, nextDirection=1, resumeDelay=2000, timer=0, viewable=true;

  function resize() {
    const box=decorative.getBoundingClientRect();
    w=box.width;h=box.height;
    const dpr=Math.min(window.devicePixelRatio||1,2);
    canvas.width=Math.round(w*dpr); canvas.height=Math.round(h*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  resize();
  if (typeof ResizeObserver==='function') {
    const observer=new ResizeObserver(resize); observer.observe(nav);
  }
  addEventListener('resize',resize,{passive:true});
  const clear=()=>ctx.clearRect(0,0,w,h);
  function spark(x,y,r,alpha,star) {
    ctx.globalAlpha=alpha;
    ctx.fillStyle=star?'#f7fdff':'#d9f3ff';
    if(star) {
      ctx.fillRect(x-.45,y-r*1.35,.9,r*2.7);
      ctx.fillRect(x-r*1.35,y-.45,r*2.7,.9);
    } else {
      ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.fill();
    }
  }
  const enabled=()=>viewable && !motion.matches && !document.hidden;
  function schedule() {
    if(timer||flightStart!==null||!enabled()) return;
    timer=setTimeout(()=>{
      timer=0;
      if(!enabled()) return;
      resize();
      if(!w||!h) {schedule();return;}
      direction=nextDirection;
      nextDirection=-nextDirection;
      flightStart=performance.now();
      resumeDelay=11500;
      wake();
    },resumeDelay);
  }
  function stop() {
    clearTimeout(timer); timer=0;
    if(frame) cancelAnimationFrame(frame);
    frame=0; flightStart=null; lastDraw=-Infinity;
    santa.setAttribute('hidden',''); clear();
  }
  function tick(now) {
    frame=0;
    if(!enabled()||!w||!h) {stop();return;}
    const duration=w<720?3800:4900;
    const age=flightStart===null?0:now-flightStart;
    if(flightStart!==null && age>=duration) {
      flightStart=null;
      santa.setAttribute('hidden','');
      schedule();
    }
    if(now-lastDraw>=18) {
      lastDraw=now;clear();
      if(flightStart!==null) {
        const sw=Math.max(142,Math.min(innerWidth*.2,218));
        const p=Math.max(0,age/duration), x=-sw-14+(w+sw+28)*(direction===1?p:1-p);
        const y=Math.sin(p*Math.PI*4.2)*2.5;
        santa.style.transform=`translate3d(${x.toFixed(1)}px,calc(-50% + ${y.toFixed(1)}px),0) scaleX(${direction})`;
        santa.removeAttribute('hidden');
        const tail=Math.min(172,Math.max(80,w*.29));
        for(let i=0;i<sprites.length;i++) {
          const s=sprites[i],t=(i+1)/sprites.length,a=t*13-age*.009+s.seed*.23;
          spark(x+(direction===1?0:sw)-direction*t*tail,h*.58+y+Math.sin(a)*t*(h*.35)+Math.cos(s.seed)*4,s.size,(1-t)*.87,i%8===0);
        }
      }
      ctx.globalAlpha=1;
    }
    if(flightStart!==null) wake();
    else {clear();lastDraw=-Infinity;}
  }
  const wake=()=>{if(!frame) frame=requestAnimationFrame(tick);};
  function refresh() { if(enabled()) schedule(); else stop(); }
  motion.addEventListener?.('change',refresh);
  document.addEventListener('visibilitychange',refresh);
  if (typeof IntersectionObserver==='function') {
    const observer=new IntersectionObserver(([entry])=>{
      viewable=entry.isIntersecting;refresh();
    });
    observer.observe(nav);
  }
  schedule();
})();
