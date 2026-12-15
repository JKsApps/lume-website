# Publicar o Lume gratuitamente

Procedimento manual para o responsável pelo projeto. Execute somente quando decidir publicar. O site é estático e usa o domínio fornecido pelo GitHub. O [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) está disponível para repositórios públicos no GitHub Free.

## Correção para a versão publicada com imagens na raiz

Envie juntos index.html, apoio.html, privacidade.html, script.js, apoio.js e styles.css para a raiz. Preserve os 31 arquivos gráficos na mesma pasta. Teste pelas URLs públicas após a implantação.

## 1. Separar site e programa

1. Extraia o ZIP completo do site em uma pasta vazia. Confirme que `index.html`, `styles.css`, `script.js`, `apoio.html`, `apoio.js`, `privacidade.html`, `.nojekyll`, os quatro documentos Markdown e as imagens estão na raiz.
2. Guarde em outra pasta o instalador, o ZIP portátil e o manifesto exclusivo dos dois arquivos. A pasta local preparada para isso chama-se `lume-release-publico-1.6.0`.
3. Nunca envie a pasta de trabalho inteira, o repositório privado do Lume, arquivos .rs, o ZIP de código-fonte do programa ou o manifesto privado. O GitHub disponibiliza [arquivos de código-fonte da tag](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases). A tag pública deve conter apenas o site.
4. Revise o conteúdo antes de publicar. Todos os arquivos da raiz pública poderão ser lidos por terceiros.

## 2. Colocar o site no repositório

Acesse a conta **JKsApps**. Em **New repository**, escolha **lume-website** e **Public**. Para o primeiro envio, deixe desmarcada a criação de README, licença e .gitignore. Se o repositório já existir, examine o conteúdo e preserve o histórico. Nunca force o envio nem transforme o repositório privado do aplicativo em público.

### Pelo navegador

Abra **uploading an existing file** ou **Add file → Upload files**. Arraste o conteúdo extraído, com os arquivos gráficos diretamente na raiz. Verifique que não surgiu uma pasta duplicada e que `index.html` aparece na raiz. Confirme o commit na branch **main**. Se o arquivo oculto não tiver sido enviado, use **Add file → Create new file**, digite `.nojekyll` e salve-o com uma linha vazia.

### Alternativa com Git

Para um repositório remoto **novo e vazio**, abra o PowerShell na raiz extraída, fora de qualquer repositório privado. Revise o resultado de cada etapa.

```powershell
Get-ChildItem -Force
git init -b main
git add -- index.html apoio.html apoio.js privacidade.html styles.css script.js *.webp *.png *.svg *.jpg .nojekyll AGENTS.md CHANGELOG.md README.md PUBLICACAO.md
git status --short
git diff --cached --stat
```

Somente após confirmar que a lista contém exclusivamente o site, execute os comandos de envio.

```powershell
git commit -m "Prepara o site oficial do Lume"
git remote add origin https://github.com/JKsApps/lume-website.git
git remote -v
git push -u origin main
```

Para um repositório existente, clone a versão pública em uma pasta limpa, revise as diferenças e selecione os arquivos do site antes de criar um novo commit. Não substitua o histórico remoto.

## 3. Ativar o GitHub Pages

1. No repositório, abra **Settings → Pages**.
2. Em **Build and deployment → Source**, selecione **Deploy from a branch**.
3. Em **Branch**, selecione **main** e **/ (root)**. Clique em **Save**. Não é necessário configurar um domínio personalizado.
4. Aguarde a conclusão da implantação em **Actions**. Consulte as [instruções do GitHub sobre a origem de publicação](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
5. Em uma janela privada, abra os três endereços previstos. Verifique HTTPS, imagens e estilos, atualize cada página diretamente e teste o menu móvel.

- [Página inicial](https://jksapps.github.io/lume-website/)
- [Página de apoio](https://jksapps.github.io/lume-website/apoio.html)
- [Privacidade](https://jksapps.github.io/lume-website/privacidade.html)

Se aparecer 404, confira o estado da implantação, a branch, a pasta e as maiúsculas dos nomes. O caminho do projeto é `/lume-website/`. Não coloque o ZIP fechado na raiz.

## 4. Verificar os anexos da 1.6.0

Abra o PowerShell na pasta separada dos três arquivos públicos e execute a conferência abaixo. Interrompa a publicação se algum resultado divergir. Os executáveis 1.6.0 não têm assinatura digital. A comparação só é útil se a referência for confiável.

```powershell
$esperados = @{
  'Lume-1.6.0-Portatil-Windows-x64.zip' = '83fdc48695f0e0abd3c47e42750506f8a426dcfc4cbf14f2ba2319fc7fe1260a'
  'Lume-1.6.0-Instalador-Windows-x64.exe' = '0baf80a8cc35d507a9aceabe80d50f4289a396c685ff6d94a6ae6e0bb8aabab8'
}
$linhas = @(Get-Content -LiteralPath .\SHA256SUMS.txt -ErrorAction Stop)
if ($linhas.Count -ne 2) { throw 'Manifesto incorreto' }
foreach ($nome in $esperados.Keys) {
  $hash = (Get-FileHash -LiteralPath $nome -Algorithm SHA256 -ErrorAction Stop).Hash
  if ($hash -ne $esperados[$nome] -or "$hash  $nome" -notin $linhas) {
    throw "Falha de integridade em $nome"
  }
  Write-Output "Conferido $nome"
}
```

## 5. Disponibilizar pelo GitHub Releases

1. No repositório público **JKsApps/lume-website**, abra **Releases → Draft a new release** ou **Create a new release**. Consulte o [guia de versões do GitHub](https://docs.github.com/en/repositories/releasing-projects-on-github/managing-releases-in-a-repository).
2. Crie a tag pública **v1.6.0** com destino **main** do site. Se a tag já existir, confira a versão existente e evite mover a tag. O título sugerido é **Lume 1.6.0 para Windows 11 x64**.
3. Descreva as novidades, explique a diferença entre instalador e portátil e avise sobre a ausência de assinatura e a conferência SHA-256. Esclareça que os arquivos automáticos de código-fonte são do site.
4. Anexe individualmente os dois arquivos verificados e **SHA256SUMS.txt**. Preserve os nomes exatos. Não envie a pasta inteira nem um ZIP adicional contendo os três arquivos.
5. Revise em **Save draft**. Quando autorizar a disponibilização pública, escolha **Publish release**. Em uma janela privada, baixe outra vez os três anexos em uma pasta vazia e repita a etapa 4.
6. Copie o endereço original de cada link na lista de anexos do GitHub. Evite copiar endereços temporários de redirecionamento. Copie também a URL da lista de todas as versões.

## 6. Liberar os controles do site

Em `script.js`, substitua os quatro valores `null` correspondentes pelas URLs confirmadas, entre aspas. Não presuma URLs antecipadamente.

| Chave | Destino |
|---|---|
| `portable` | Anexo ZIP portátil |
| `installer` | Anexo EXE instalador |
| `hashes` | Manifesto SHA256SUMS.txt |
| `history` | Página geral de Releases do repositório público |

O validador exige HTTPS, o repositório com a grafia indicada, a tag e os nomes da versão. Os binários dependem do link do manifesto. Teste a cópia editada localmente, envie a alteração de `script.js` para **main** e confira a implantação. Verifique os quatro botões no site e repita a conferência dos arquivos baixados pelos links. Os links não são consultados automaticamente.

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

## 8. Atualizar ou reverter

Para cada nova versão, atualize nomes, tag, tamanhos, manifesto, textos, capturas e dados medidos. Deixe os destinos ainda não validados em `null`. Preserve a página de apoio, mantenha as versões anteriores acessíveis e registre a mudança em CHANGELOG.md. Execute a lista de testes do README.

Se um link falhar, desative a chave afetada e envie a correção para **main**. Se a integridade de um binário for questionada, suspenda os downloads, revise a versão no GitHub Releases e aguarde nova verificação. Para desfazer uma publicação do site, reverta o commit problemático com um novo commit, sem apagar o histórico.
