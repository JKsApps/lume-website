'use strict';

// Somente dados públicos, conferidos e autorizados pelo responsável.
// A imagem do Pix deve ser um arquivo local em assets/. Nunca inclua segredos.
const contribuicoes = Object.freeze({
  pix: Object.freeze({
    autorizado: true,
    imagem: 'assets/pix-qrcode.png',
    copiaECola: "00020126580014BR.GOV.BCB.PIX0136b00c2eca-02e6-4665-8b6f-0de60800132e5204000053039865802BR5924Jeiel Serugue dos Santos6009SAO PAULO621405103EvqO0GDQ263045C8F"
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
  // A chave aleatória vem do campo 01 do mesmo QR estático validado.
  const chave = /0014br\.gov\.bcb\.pix0136([a-f\d]{8}-(?:[a-f\d]{4}-){3}[a-f\d]{12})/i.exec(copiaECola);
  if (!chave) return;
  const campoChave = document.getElementById('pix-key');
  const retorno = document.getElementById('pix-feedback');

  // Só exibe o conjunto depois que a imagem local é carregada.
  qr.onload = () => {
    codigo.value = copiaECola;
    campoChave.value = chave[1];
    document.getElementById('pix-details').hidden = false;
    document.getElementById('pix-state').hidden = true;
    document.getElementById('pix-info').textContent =
      'Escaneie o QR Code ou copie o código para o aplicativo do seu banco. Confira o destinatário antes de confirmar.';
    ativarCopia('pix-key-copy', campoChave, 'Chave Pix copiada.');
    ativarCopia('pix-copy', codigo, 'Código Pix copiado.');
  };
  qr.src = imagem;

  function ativarCopia(id, campo, mensagem) {
    const botao = document.getElementById(id);
    botao.disabled = false;
    botao.onclick = async () => {
      retorno.textContent = '';
      try {
        await navigator.clipboard.writeText(campo.value);
        retorno.textContent = mensagem;
      } catch {
        if (campo === codigo) document.getElementById('pix-manual').open = true;
        campo.focus();
        campo.select();
        retorno.textContent = 'Cópia automática indisponível. Use a opção Copiar do dispositivo ou pressione Ctrl+C.';
      }
    };
  }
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
