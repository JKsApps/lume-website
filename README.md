# Lume para Windows

Site estático do Lume no [GitHub Pages](https://jksapps.github.io/lume-website/). A [publicação](PUBLICACAO.md) usa a raiz da branch main e mantém os pacotes no GitHub Releases.

## Navegação

Os endereços [inicial](index.html), [apoio](apoio.html) e [privacidade](privacidade.html) continuam válidos. Com JavaScript, eles consultam primeiro a preferência local e depois o idioma do navegador, com inglês como alternativa. Sem JavaScript, abrem em português e oferecem links para os outros idiomas. As páginas com sufixo de idioma sempre respeitam o endereço escolhido.

| Idioma | Início | Apoio | Privacidade |
| --- | --- | --- | --- |
| Português brasileiro | [Início](index-pt-br.html) | [Apoio](apoio-pt-br.html) | [Privacidade](privacidade-pt-br.html) |
| English | [Home](index-en.html) | [Support](apoio-en.html) | [Privacy](privacidade-en.html) |
| Español | [Inicio](index-es.html) | [Apoyo](apoio-es.html) | [Privacidad](privacidade-es.html) |
| 简体中文 | [首页](index-zh-cn.html) | [支持](apoio-zh-cn.html) | [隐私](privacidade-zh-cn.html) |
| Русский | [Главная](index-ru.html) | [Поддержка](apoio-ru.html) | [Конфиденциальность](privacidade-ru.html) |

## Conteúdo e origem

- As páginas trazem downloads, notas e hashes em HTML. [release.json](release.json) registra os três anexos verificados. [update.json](update.json) é o contrato do verificador do aplicativo.
- As quatro capturas mostram o painel real da 1.7.1 em português, incluindo Idioma e Sobre na mesma tela. Os 12 ponteiros e as sete figuras vieram do renderizador da 1.6.0. O vídeo sem áudio ilustra os quatro perfis da 1.4 e não demonstra a atualização da região durante o efeito da 1.7.1.
- A demonstração em Canvas usa desenhos do Lume e matemática própria do navegador. A lupa amplia apenas a composição local. O código interrompe os quadros fora de vista e respeita movimento reduzido.
- As medições referem-se ao ensaio da candidata 1.7.1 e à amostra histórica da 1.6.0, com metodologias diferentes.
- A preferência de idioma é a única informação persistida pelo site. O Pix depende de ação do visitante e da imagem local. O PayPal está inativo.

## Conferência de uma revisão

Abra index-pt-br.html diretamente ou use um servidor de teste limitado a esta pasta, com o prefixo /lume-website/. Teste também a raiz, os links antigos com fragmentos e os cinco idiomas, inclusive com armazenamento indisponível.

1. Confira em desktop e celular, a partir de 320 px, com ampliação, teclado, contraste, leitor de tela e movimento reduzido. Verifique o console e o tráfego de rede.
2. Teste menu, idiomas, cinco destaques, quatro painéis, ampliação e retorno do foco. Confira os 12 ponteiros, sete figuras, clique, gelatina, lupa, vídeo e pausa fora da área visível.
3. Sem JavaScript, confira navegação, painéis, ajuda, histórico e downloads. Pix deve ficar indisponível também se o QR não carregar.
4. Valide o QR, o conteúdo copiado e a seleção manual sem efetuar transações. Confirme que o PayPal segue sem destino.
5. Compare os downloads a release.json, ao manifesto e a Latest. Confira a implantação, o sitemap, os links por idioma e o contrato exato de update.json.

Não inclua neste repositório ferramentas privadas, binários, registros ou fontes do aplicativo.

A página 404.html mantém a navegação do site em endereços inexistentes. As variantes 404 por idioma usam noindex e ficam fora do sitemap. A base dos recursos permanece em /lume-website/, inclusive em subpastas.
