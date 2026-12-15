'use strict';

// Somente dados públicos, conferidos e autorizados pelo responsável.
// A imagem do Pix deve ser um arquivo local em assets/. Nunca inclua segredos.
const contribuicoes = Object.freeze({
  pix: Object.freeze({
    autorizado: false,
    imagem: null,
    copiaECola: null
  }),
  paypal: Object.freeze({
    autorizado: false,
    url: null
  })
});

function prepararPix({ autorizado, imagem, copiaECola }) {
  if (autorizado !== true ||
      typeof imagem !== 'string' || !/^assets\/[\w-]+\.(png|webp)$/i.test(imagem) ||
      typeof copiaECola !== 'string' || !/^000201[^\r\n]+6304[\da-f]{4}$/i.test(copiaECola) ||
      !copiaECola.toLowerCase().includes('br.gov.bcb.pix')) return;

  const qr = document.getElementById('pix-qr');
  const codigo = document.getElementById('pix-code');
  const botao = document.getElementById('pix-copy');
  const retorno = document.getElementById('pix-feedback');

  // Só exibe o conjunto depois que a imagem local é carregada.
  qr.onload = () => {
    codigo.value = copiaECola;
    document.getElementById('pix-details').hidden = false;
    document.getElementById('pix-state').hidden = true;
    document.getElementById('pix-info').textContent =
      'Escaneie o QR Code ou copie o código para o aplicativo do seu banco. Confira o destinatário antes de confirmar.';
    botao.disabled = false;
    botao.removeAttribute('aria-disabled');
    botao.onclick = async () => {
      retorno.textContent = '';
      try {
        await navigator.clipboard.writeText(copiaECola);
        retorno.textContent = 'Código Pix copiado.';
      } catch {
        codigo.focus();
        codigo.select();
        retorno.textContent = 'Cópia automática indisponível. Use a opção Copiar do dispositivo ou pressione Ctrl+C.';
      }
    };
  };
  qr.src = imagem;
}

function prepararPayPal({ autorizado, url }) {
  if (autorizado !== true || typeof url !== 'string') return;
  let destino;
  try {
    destino = new URL(url);
  } catch {
    return;
  }
  if (destino.protocol !== 'https:' || destino.username || destino.password ||
      destino.port || destino.hash) return;

  const { hostname, pathname, search } = destino;
  const perfil = ['paypal.me', 'www.paypal.me'].includes(hostname) &&
    /^\/[a-z0-9_-]+\/?$/i.test(pathname) && !search;
  const doacao = ['paypal.com', 'www.paypal.com'].includes(hostname) &&
    ((/^\/donate\/?$/i.test(pathname) && /^\?hosted_button_id=[a-z0-9_-]+$/i.test(search)) ||
     (/^\/(?:donate\/|ncp\/payment\/|paypalme\/)[a-z0-9_-]+\/?$/i.test(pathname) && !search));
  if (!perfil && !doacao) return;

  const link = document.getElementById('paypal-link');
  link.href = destino.href;
  link.removeAttribute('aria-disabled');
  document.getElementById('paypal-state').hidden = true;
  document.getElementById('paypal-info').textContent =
    'O botão abre a página do PayPal. Confira o destinatário e o valor antes de confirmar a contribuição.';
}

prepararPix(contribuicoes.pix);
prepararPayPal(contribuicoes.paypal);
