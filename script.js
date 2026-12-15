'use strict';
const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const menu = $('#menu'), nav = $('#nav'), languages = $('.languages');
const compact = matchMedia('(max-width:970px)');
function setMenu(open = false) {
  menu.hidden = !compact.matches;
  nav.classList.toggle('collapsed', compact.matches && !open);
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
setMenu();
compact.addEventListener('change', () => setMenu());
menu.onclick = () => {
  setMenu(!nav.classList.contains('open'));
  if (nav.classList.contains('open')) nav.querySelector('a').focus();
};
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu();
  if (!languages.contains(event.target)) languages.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (languages.open) { languages.open = false; $('.languages summary').focus(); }
  if (nav.classList.contains('open')) { setMenu(); menu.focus(); }
});
for (const link of all('.languages a')) {
  link.hash = location.hash;
  link.onclick = () => {
    link.hash = location.hash;
    try { localStorage.setItem('lume.lang', link.hreflang.toLowerCase()); } catch {}
  };
}
if ($('#stage')) {
  const art = $('#featured');
  $('.switch').hidden = false;
  const caption = document.createElement('output');
  $('.switch').prepend(caption);
  const choices = all('.switch button');
  function label(button) {
    const count = document.createElement('small');
    count.textContent = '0' + (choices.indexOf(button)+1) + ' / 0' + choices.length;
    caption.replaceChildren(count,button.title);
  }
  label(choices[0]);
  for (const button of choices) button.onclick = () => {
    label(button);
    for (const item of all('.switch button')) item.setAttribute('aria-pressed', item === button);
    art.alt = button.title;
    art.src = 'h' + button.dataset.id + '.webp';
    art.classList.add('change');
    art.onanimationend = () => art.classList.remove('change');
    $('#pointer').value = button.dataset.id;
    $('#pointer').dispatchEvent(new Event('change'));
  };

  const screen = $('#screen'), panel = $('#screen img'), dialog = $('dialog');
  function selectPanel(next) {
    for (const link of all('.chapters a')) {
      if (link === next) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
      link.closest('div').querySelector('p').hidden = link !== next;
    }
    screen.href = panel.src = next.href;
    $('.product figcaption').textContent = next.dataset.caption;
    panel.alt = next.textContent.trim().replace(/^\d+/, '') + ' · ' + next.dataset.caption;
  }
  for (const link of all('.chapters a')) link.onclick = event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    selectPanel(link);
  };
  selectPanel($('.chapters a'));
  if (dialog.showModal) screen.onclick = event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    $('dialog img').src = panel.src;
    $('dialog img').alt = panel.alt;
    dialog.showModal();
  };
  dialog.querySelector("button").onclick = () => dialog.close();
  dialog.onclick = event => { if (event.target === dialog) dialog.close(); };
  const video = $('video');
  $('.movie').ontoggle = () => { if (!$('.movie').open) video.pause(); else if (!video.poster) video.poster = video.dataset.poster; };
  if (window.IntersectionObserver) new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) video.pause();
  }).observe(video);
  demo();
}

function demo() {
  const stage = $('#stage'), canvas = $('canvas'), ctx = canvas.getContext('2d');
  if (!ctx) return;
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  const backdrop = document.createElement('canvas'), bg = backdrop.getContext('2d');
  const pointer = new Image(), trail = new Image();
  let mode = 'trail', w, h, x, y, visible = false, frame = 0;
  let particles = [], impact = null, lastPoint = null, client = null;
  let initial = true, inside = false, stillTimer;
  const lifetime = 650;
  const tau = Math.PI * 2;
  const arc = (c, a, b, radius) => { c.beginPath(); c.arc(a,b,radius,0,tau); };
  stage.hidden = $('.modes').hidden = $('.options').hidden = false;
  function paintBackground() {
    bg.setTransform(backdrop.width/w,0,0,backdrop.height/h,0,0);
    const light = bg.createRadialGradient(w*.5,h*.45,0,w*.5,h*.45,w*.64);
    light.addColorStop(0,'#1b2c45');
    light.addColorStop(1,'#090e1a');
    bg.fillStyle = light;
    bg.fillRect(0,0,w,h);
    bg.fillStyle = '#485b7a';
    for (let i=10;i<w;i+=22) for (let j=10;j<h;j+=22) bg.fillRect(i,j,1,1);
    if (mode !== 'lens') return;
    bg.textAlign = 'center';
    bg.fillStyle = '#fafafa';
    bg.font = '600 ' + Math.round(w*.125) + 'px Segoe UI, sans-serif';
    bg.fillText('Lume',w*.5,h*.52);
    bg.fillStyle = '#83f0de';
    for (let i=-30;i<=30;i++) bg.fillRect(w*.5+i*8,h*.6,1,i%5 ? 5 : 13);
  }
  function position(px,py) {
    const rect=canvas.getBoundingClientRect();
    if (!rect.width || !rect.height || px<rect.left || py<rect.top ||
        px>=rect.right || py>=rect.bottom) return false;
    x=(px-rect.left)*w/rect.width;
    y=(py-rect.top)*h/rect.height;
    return true;
  }
  function reset() {
    stop();
    if (!visible || document.hidden) return;
    w = canvas.clientWidth; h = canvas.clientHeight;
    if (!w || !h) return;
    const dpr = Math.min(devicePixelRatio || 1,2);
    canvas.width = backdrop.width = Math.round(w*dpr);
    canvas.height = backdrop.height = Math.round(h*dpr);
    ctx.setTransform(canvas.width/w,0,0,canvas.height/h,0,0);
    inside = !!client && position(client.x,client.y);
    if (!inside) { client=null; x=w*.55; y=h*.45; }
    paintBackground(); request();
  }
  function stop() {
    cancelAnimationFrame(frame);
    clearTimeout(stillTimer);
    frame=0; impact=null; particles=[]; lastPoint=null;
  }
  function request() {
    if (!frame && visible && !document.hidden && w) frame = requestAnimationFrame(draw);
  }
  const ready = img => img.complete && img.naturalWidth;
  function draw(now) {
    frame = 0;
    ctx.drawImage(backdrop,0,0,w,h);
    if (impact && now-impact.born>=900) impact=null;
    const t=impact ? (reduced.matches ? .22 : Math.max(0,(now-impact.born)/900)) : 1;
    const cx=impact?.x ?? x, cy=impact?.y ?? y;
    if (mode === 'trail') {
      particles=particles.filter(p=>now-p.born<lifetime);
      if (ready(trail)) {
        for (const p of particles) {
          const age=Math.max(0,now-p.born)/lifetime;
          ctx.globalAlpha=1-age;
          ctx.drawImage(trail,p.x-14,p.y-14-(reduced.matches ? 0 : age*18),28,28);
        }
      }
      ctx.globalAlpha=1;
    }
    if (mode === 'click' && t<1) {
      ctx.globalAlpha=1-t;
      ctx.lineWidth=2.4; ctx.strokeStyle='#68efd7';
      arc(ctx,cx,cy,12+96*Math.sqrt(t)); ctx.stroke();
      for (let i=0;i<16;i++) {
        const a=i*tau/16, r=32+Math.sqrt(t)*(i%2 ? 75 : 135);
        ctx.strokeStyle=i%2 ? '#70eed8' : '#c2a6ff';
        ctx.beginPath(); ctx.moveTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r);
        ctx.lineTo(cx+Math.cos(a)*(r+12),cy+Math.sin(a)*(r+12)); ctx.stroke();
      }
      ctx.globalAlpha=1;
    }
    if (mode === 'jelly') {
      const gradient=ctx.createLinearGradient(0,0,w,0);
      gradient.addColorStop(0,'#528afa');gradient.addColorStop(.5,'#6cffe0');gradient.addColorStop(1,'#ae8bfa');
      ctx.strokeStyle=gradient; ctx.lineWidth=1.4;
      for (let j=h*.18;j<h*.76;j+=9) {
        ctx.beginPath();
        for (let i=0;i<=w+3;i+=4) {
          const line=j+Math.sin(i*.014+j*.016)*16;
          const dx=i-cx,dy=line-cy,dist=Math.sqrt(dx*dx+dy*dy);
          const warp=dist<145 && t<1 ? Math.cos(t*16-dist*.043)*(1-t)**2*(1-dist/145)**2 : 0;
          ctx.lineTo(i+dx*warp,line+dy*warp+warp*36);
        }
        ctx.stroke();
      }
    }
    if (mode === 'lens' && (inside || initial)) {
      ctx.save();
      arc(ctx,x,y,Math.min(w*.21,84)); ctx.clip();
      ctx.drawImage(backdrop,-x,-y,w*2,h*2);
      ctx.strokeStyle='#93fae4';ctx.lineWidth=4;ctx.stroke();ctx.restore();
    }
    if ((inside || initial) && ready(pointer)) {
      // Ponta visível na arte original de 112 px, antes da escala para 52 px.
      const id=Number($('#pointer').value);
      const tipX=id===11 ? 6 : [3,6,9].includes(id) ? 7 : 8;
      ctx.drawImage(pointer,x-tipX*52/112,y-6*52/112,52,52);
    }
    if (particles.length || (impact && !reduced.matches)) request();
  }
  function activate() {
    particles=[];
    if (mode==='click' || mode==='jelly') {
      impact={x,y,born:performance.now()};
      clearTimeout(stillTimer);
      if (reduced.matches) stillTimer=setTimeout(()=>{impact=null;request();},900);
    }
    request();
  }
  function leave() {
    client=lastPoint=null;
    if (inside) { inside=false; request(); }
  }
  function track(e) {
    if (!visible || !w || e.isPrimary===false) return;
    if (!position(e.clientX,e.clientY)) { leave(); return; }
    initial=false; inside=true;
    client={x:e.clientX,y:e.clientY};
    const move=e.type==='pointermove';
    if (!move || lastPoint?.id!==e.pointerId) {
      lastPoint={x,y,id:e.pointerId};
    } else if (mode==='trail' && Math.hypot(x-lastPoint.x,y-lastPoint.y)>=5) {
      // Mede a partir da última emissão, inclusive em movimentos lentos.
      particles.push({x,y,born:performance.now()});
      if (particles.length>40) particles.shift();
      lastPoint={x,y,id:e.pointerId};
    }
    if (e.type==='pointerdown' && e.button===0) {
      if (e.isTrusted) stage.setPointerCapture(e.pointerId);
      activate();
    } else request();
  }
  stage.onpointerenter=stage.onpointermove=stage.onpointerdown=stage.onpointerup=track;
  stage.onpointerleave=e=>{
    if (!e.isPrimary) return;
    if (e.pointerType==='touch') { lastPoint=client=null; return; }
    leave();
  };
  stage.onpointercancel=e=>{ if (e.isPrimary) leave(); };
  stage.onclick=e=>{
    if (e.detail || !visible) return;
    if (!inside) { x=w*.5; y=h*.45; }
    initial=false; inside=true; lastPoint=null;
    activate();
  };
  for(const select of all('.options select')) select.onchange=()=>{
    const image=select.id==='pointer' ? pointer : trail;
    image.onload = request;
    image.src=(select.id==='pointer'?'p':'r')+select.value+'.webp';
    reset();
  };
  for(const select of all('.options select')) select.onchange();
  all('.modes button').forEach((button,i) => {
    button.onclick=()=>{
      mode=button.dataset.mode;
      all('.modes button').forEach(el=>el.setAttribute('aria-pressed',el===button));
      all('.explain p').forEach((el,j)=>el.hidden=i!==j);
      $('#trail').parentElement.hidden=mode!=='trail';
      reset();
    };
  });
  $('.modes button').click();
  reduced.addEventListener('change',reset);
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){leave();stop();$('video').pause();} else reset();
  });
  if(window.ResizeObserver) new ResizeObserver(reset).observe(stage);
  else window.addEventListener('resize',reset);
  if(window.IntersectionObserver) new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;
    if(visible) reset(); else {leave();stop();}
  }).observe(stage);
  else {visible=true;reset();}
}
