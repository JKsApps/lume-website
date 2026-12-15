# Publicação do site oficial

O GitHub Pages publica a raiz de main em https://jksapps.github.io/lume-website/. Preserve .nojekyll, caminhos relativos, nomes com a capitalização exata e a página permanente apoio.html.

## Lançamentos

O mantenedor usa a automação local de distribuição. Após aprovação, a release estável recebe somente o instalador x64, o ZIP portátil e SHA256SUMS.txt. O repositório do site não recebe o código do aplicativo, seus logs ou ferramentas privadas.

O gerador confere os três downloads de Latest, lê a data de publicação e registra versão, notas, tamanhos em bytes, links e hashes em [release.json](release.json). Os links e o histórico já vêm no HTML estático. O navegador dispensa JavaScript e chamadas à API para baixar os pacotes. As medições mantêm a versão ensaiada.

## Verificação e recuperação

O mesmo gerador prepara [update.json](update.json) com a versão estável e a soma SHA-256 do manifesto. Esse documento pequeno serve ao botão de atualização do aplicativo. A consulta automática só ocorre com autorização do usuário. Não altere manualmente a ordem, os tipos ou o formato dos campos. Confirme a correspondência com release.json e a política de privacidade antes de considerar a implantação concluída.

Confira o commit implantado no Pages, o HTML, o JSON, a página de apoio e os três downloads. No PowerShell, compare o resultado de `Get-FileHash -Algorithm SHA256 -LiteralPath CAMINHO` com o manifesto. Preserve as versões anteriores.

Em caso de falha, retome o lançamento autorizado pelo mantenedor. Para desfazer um problema no site, peça autorização e reverta somente o commit de publicação com git revert. Confirme a nova implantação. Não mova tags, substitua anexos ou modifique os meios de apoio durante um lançamento.

## 7. Apoio voluntário

Mantenha `apoio.html` no endereço permanente, mesmo sem meios de contribuição. Confirme em uma janela privada que o endereço público exato abre a página correta por HTTPS, sem login, erro, redirecionamento inesperado ou recursos quebrados. Confira o teclado e o celular.

Somente após essa confirmação, o responsável poderá configurar o endereço da página de apoio na constante do aplicativo, em uma atualização separada do projeto privado. O site não modifica o programa.

### Atualização da página de apoio

Para atualizar a edição com os dois cartões desabilitados, adicione **pix-qrcode.png** e substitua **apoio.html**, **apoio.js**, **styles.css** e **privacidade.html**. Sincronize os quatro documentos Markdown. Preserve os links de download já configurados. Se partir da edição com botão genérico, atualize também **script.js**, mantendo os valores confirmados de download.

O objeto **contribuicoes** em **apoio.js** contém a configuração pública. O Pix está autorizado com a imagem original e o conteúdo completo extraído dela. A chave vem desse mesmo código. O PayPal permanece com autorização falsa e URL nula.

O QR Code atual tem SHA-256 **650c6c82466aa8454762fa4132bd6039a6c0c35f2038b50daab1b26cf910771e**. Confira o arquivo com `Get-FileHash .\pix-qrcode.png -Algorithm SHA256`. O conteúdo Pix torna públicos a chave, o nome e a cidade do recebedor. Não acrescente credenciais ou dados bancários privados.

Para trocar os dados, desative primeiro o método correspondente. Verifique o material oficial antes de reativá-lo.

- **Pix** — use somente a imagem oficial do QR Code em PNG ou WebP, com nome simples e sem espaços, na raiz do site. Em `pix.imagem`, indique o caminho relativo. Em `pix.copiaECola`, use o código completo fornecido para esse mesmo QR Code. Confira o conteúdo público dos dois, a correspondência e o destinatário antes de autorizar. O site faz uma verificação básica do formato e só exibe o conjunto quando a imagem carrega. Não decodifica a imagem nem confirma a titularidade.
- **PayPal** — em `paypal.url`, use somente um endereço público HTTPS oficial e aprovado. A página aceita formatos restritos de perfil ou contribuição nos domínios paypal.com e paypal.me, incluindo www. Se o endereço oficial não se enquadrar, mantenha o botão inativo até a revisão do formato. Não use links temporários de sessão.
- **Conferência** — altere `autorizado` para `true` apenas no método já confirmado. Teste a cópia e a seleção manual do código, confira o destino externo e valide a navegação com teclado e celular, sem efetuar pagamentos. O visitante nunca precisa contribuir para usar o Lume.
- **Desativação** — retorne o campo correspondente para `false`, restaure os valores `null` e remova do site o arquivo de QR Code que estiver fora de uso. Desabilitar um controle não torna privados os dados publicados.
