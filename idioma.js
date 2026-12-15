// Só os três endereços originais negociam o idioma. Links explícitos são permanentes.
(() => {
  const routes = ['pt-br','en','es','zh-cn','ru'];
  let chosen;
  try { chosen = localStorage.getItem('lume.lang'); } catch {}
  if (!routes.includes(chosen)) {
    const browser = navigator.language.toLowerCase().split('-')[0];
    chosen = routes.find(l => l.split('-')[0] === browser) || 'en';
  }
  if (chosen === 'pt-br') return;
  const name = location.pathname.split('/').pop() || 'index.html';
  if (/^(index|apoio|privacidade)\.html$/.test(name))
    location.replace(name.replace('.html', '-' + chosen + '.html') + location.search + location.hash);
})();
