'use strict';

// Preencher somente com os endereços confirmados após a publicação.
// A página apoio.html é independente do destino externo de contribuição.
const links = Object.freeze({
  portable: null,
  installer: null,
  history: null,
  hashes: null,
  support: null
});

const files = {
  portable: 'Lume-1.6.0-Portatil-Windows-x64.zip',
  installer: 'Lume-1.6.0-Instalador-Windows-x64.exe',
  hashes: 'SHA256SUMS.txt'
};

function approved(key) {
  if (!links[key]) return null;
  try {
    const url = new URL(links[key]);
    if (url.protocol !== 'https:' || url.username || url.password || url.port) return null;
    if (key === 'support') return url.href;
    const root = '/JKsApps/lume-website/releases';
    const path = key === 'history' ? root : root + '/download/v1.6.0/' + files[key];
    if (url.origin === 'https://github.com' && url.pathname === path && !url.search && !url.hash) return url.href;
  } catch { /* Um endereço inválido mantém o controle indisponível. */ }
  return null;
}

function enableLinks() {
  const buttons = [...document.querySelectorAll('[data-link]')];
  const ready = approved('hashes');
  for (const button of buttons) {
    const key = button.dataset.link;
    const url = approved(key);
    if (!url || (files[key] && !ready)) continue;
    button.href = url;
    button.removeAttribute('aria-disabled');
  }
  const notice = document.querySelector('.notice');
  if (notice && buttons.every(button => button.hasAttribute('href'))) notice.hidden = true;
}

const find = selector => document.querySelector(selector);
const menu = find('#menu');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
}
menu.hidden = false;
menu.onclick = () => toggleMenu(menu.getAttribute('aria-expanded') !== 'true');
find('#nav').onclick = () => toggleMenu(false);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    toggleMenu(false);
    menu.focus();
  }
});
enableLinks();

function gallery() {
  const dock = find('.dock');
  dock.hidden = false;
  for (const button of dock.children) {
    button.onclick = () => {
      dock.querySelector('[aria-pressed=true]').setAttribute('aria-pressed', 'false');
      button.setAttribute('aria-pressed', 'true');
      const pointer = find('#featured');
      pointer.src = 'assets/h' + button.dataset.id + '.webp';
      pointer.alt = 'Ponteiro ' + button.getAttribute('aria-label');
    };
  }
  const screen = find('#screen');
  const preview = screen.querySelector('img');
  const dialog = find('dialog');
  for (const link of document.querySelectorAll('.panels a')) {
    link.onclick = event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      find('.panels [aria-current]').removeAttribute('aria-current');
      link.setAttribute('aria-current', 'true');
      preview.src = screen.href = link.href;
      preview.alt = 'Painel ' + link.firstChild.textContent.trim() + ' do Lume';
    };
  }
  if (dialog.showModal) screen.onclick = event => {
    event.preventDefault();
    const image = dialog.querySelector('img');
    image.src = preview.src;
    image.alt = preview.alt;
    dialog.showModal();
  };
}

function demo() {
  const box = find('#sandbox');
  const stage = find('#stage');
  const canvas = stage.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  box.hidden = false;
  const pointer = find('#pointer');
  const trail = find('#trail');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const arrow = new Image();
  const stamp = new Image();
  let width, height, start, wave, frame, active = false;
  let x = 0, y = 0;
  const dots = [];

  function request() {
    if (!frame && active) frame = requestAnimationFrame(paint);
  }

  function moveTo(a, b, time) {
    if (!reduced.matches && (Math.abs(x - a) + Math.abs(y - b) > 10)) {
      if (dots.length >= 32) dots.shift();
      dots.push({x, y, time});
    }
    x = a;
    y = b;
  }

  function path(t) {
    return [width * (.12 + t * .66), height * (.48 + Math.sin(t * 5.6) * .19)];
  }

  function staticView() {
    start = wave = null;
    dots.length = 0;
    for (let i = 0; i < 9; i++) {
      const [a, b] = path(i / 9);
      dots.push({x:a, y:b, opacity:(i + 1) / 10});
    }
    [x, y] = path(1);
    request();
  }

  function paint(now) {
    frame = 0;
    if (!active || !arrow.naturalWidth || !stamp.naturalWidth) return;
    if (start != null) {
      const t = Math.max(0, Math.min(1, (now - start) / 1000));
      moveTo(...path(t), now);
      if (t >= 1) {
        start = null;
        wave = {x, y, time:now};
      }
    }
    ctx.clearRect(0, 0, width, height);
    while (dots.length && now - dots[0].time > 600) dots.shift();
    for (const dot of dots) {
      const alpha = dot.opacity ?? 1 - (now - dot.time) / 600;
      const size = 10 + 24 * alpha;
      ctx.globalAlpha = Math.min(alpha, 1);
      ctx.drawImage(stamp, dot.x - size / 2, dot.y - size / 2, size, size);
    }
    if (wave) {
      const t = Math.max(0, (now - wave.time) / 640);
      if (t >= 1) wave = null;
      else {
        ctx.strokeStyle = '#86f8ed';
        ctx.lineWidth = 2;
        ctx.globalAlpha = 1 - t;
        for (const radius of [40, 80, 120]) {
          ctx.beginPath();
          ctx.arc(wave.x, wave.y, radius * (1 - (1 - t) ** 3), 0, Math.PI * 2);
          ctx.stroke();
        }
      }
    }
    ctx.globalAlpha = 1;
    ctx.drawImage(arrow, x - 4, y - 4, 54, 54);
    if (start != null || wave || dots[0]?.time != null) request();
  }

  function select() {
    arrow.src = 'assets/p' + pointer.value + '.webp';
    stamp.src = 'assets/r' + trail.value + '.webp';
    staticView();
  }
  arrow.onload = stamp.onload = request;
  pointer.onchange = trail.onchange = select;
  function motionPreference() {
    stage.setAttribute('aria-label', (reduced.matches ? 'Redefinir' : 'Reproduzir') + ' a prévia do ponteiro e do rastro');
    staticView();
  }
  reduced.onchange = motionPreference;
  motionPreference();
  new ResizeObserver(() => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = stage.clientWidth;
    height = stage.clientHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    staticView();
  }).observe(stage);
  new IntersectionObserver(([entry]) => {
    active = entry.isIntersecting;
    if (active) select();
    else staticView();
  }).observe(stage);
  stage.onpointermove = event => {
    if (start != null) return;
    if (!reduced.matches && dots[0]?.opacity) dots.length = 0;
    const bounds = stage.getBoundingClientRect();
    moveTo(event.clientX - bounds.left, event.clientY - bounds.top, performance.now());
    request();
  };
  stage.onclick = event => {
    dots.length = 0;
    const bounds = stage.getBoundingClientRect();
    if (reduced.matches) return staticView();
    if (!event.detail || event.clientY - bounds.top > height - 48) {
      start = performance.now();
      [x, y] = path(0);
      wave = null;
    } else {
      start = null;
      x = event.clientX - bounds.left;
      y = event.clientY - bounds.top;
      wave = {x, y, time:performance.now()};
    }
    request();
  };
}

if (find('#featured')) {
  gallery();
  demo();
}
