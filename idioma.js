// Entradas sem idioma explícito respeitam a preferência do visitante.
(() => {
  const routes = ['pt-br','en','es','zh-cn','ru'];
  let chosen;
  try { chosen = localStorage.getItem('lume.lang'); } catch {}
  if (!routes.includes(chosen)) {
    const browser = navigator.language.toLowerCase().split('-')[0];
    chosen = routes.find(l => l.split('-')[0] === browser) || 'en';
  }
  if (chosen === 'pt-br') return;
  const name = document.querySelector('base') ? '404.html' : location.pathname.split('/').pop() || 'index.html';
  if (/^(index|apoio|privacidade|404)\.html$/.test(name))
    location.replace(new URL(name.replace('.html', '-' + chosen + '.html'), document.baseURI).href + location.search + location.hash);
})();
