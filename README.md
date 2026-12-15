# Lume para Windows

Site oficial do Lume, em português do Brasil. Projeto estático preparado para a conta **JKsApps**, o repositório **lume-website** e a branch **main**. Não requer instalação de pacotes, compilação, servidor de aplicação ou banco de dados.

**[Guia de publicação no Pages e distribuição pelo Releases](PUBLICACAO.md)**

## Estado desta entrega

- As páginas previstas são [Início](https://jksapps.github.io/lume-website/), [Apoio](https://jksapps.github.io/lume-website/apoio.html) e [Privacidade](https://jksapps.github.io/lume-website/privacidade.html). Esses endereços são metadados de publicação. A entrega local não confirma que o site está no ar.
- O botão principal leva a Downloads. Os quatro links externos de distribuição, o Pix e o PayPal estão inativos. A navegação interna, o histórico resumido e as instruções de integridade continuam disponíveis.
- O site é independente do código-fonte privado do aplicativo. Os binários públicos ficam nos anexos de uma versão do GitHub Releases.

## Prévia local

Extraia o arquivo do site e abra `index.html` no navegador. Para reproduzir a estrutura de hospedagem, mantenha a pasta chamada `lume-website` e execute, se tiver Python, este comando **dentro dela** para uma prévia temporária na raiz local.

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Abra [a prévia local](http://127.0.0.1:8000/). Encerre com Ctrl+C. Para testar também o prefixo, copie somente esta pasta para um diretório de teste vazio, execute o mesmo comando nesse diretório e acesse [a prévia com o caminho do Pages](http://127.0.0.1:8000/lume-website/). Evite servir diretórios com arquivos privados. Python é opcional e não integra o site.

## Estrutura

| Arquivo | Uso |
|---|---|
| `index.html` | Apresentação, recursos, prévia, painéis, medições, downloads, instalação, histórico, dúvidas e apoio |
| `apoio.html` | Página permanente para o botão futuro do aplicativo |
| `apoio.js` | Configuração pública única e controles de Pix e PayPal, carregados somente na página de apoio |
| `privacidade.html` | Tratamento de dados do site e do aplicativo |
| `styles.css` | Layout responsivo, contraste, foco e movimento reduzido |
| `script.js` | Destinos verificados, menu móvel, seletores, ampliação e prévia em Canvas |
| `assets/` | Ícone, desenhos do Lume, arte de fundo e cartão social |
| `.nojekyll` | Publicação direta dos arquivos estáticos |
| `PUBLICACAO.md` | Instruções de publicação, atualização e reversão |
| `AGENTS.md` e `CHANGELOG.md` | Regras de manutenção e histórico do site |

## Origem dos recursos e das medições

O ícone, os 12 ponteiros, as sete figuras e os três painéis foram gerados localmente com o renderizador do Lume 1.6.0 e configurações de demonstração. Os painéis usam WebP sem perdas. A arte luminosa e o cartão de compartilhamento pertencem à apresentação do site. A simulação em Canvas usa os desenhos reais com trajetórias ilustrativas. Ela não acessa a área de trabalho e não reproduz a física nativa da gelatina ou a captura da lupa.

As médias da seção Desempenho vêm do relatório local do Lume 1.6.0 de 15/12/2026. Cenário, duração, hardware, comparação com a 1.5.0 e limitações estão junto aos resultados. O tamanho do executável foi conferido no ZIP portátil. Para atualizar os números, repita o ensaio no aplicativo e revise também a versão, os tamanhos e o texto de Downloads.

## Validação local de 15/12/2026

Testes em Chrome Headless Shell 151, Edge 159, Brave 159 e Firefox 153, com o prefixo do projeto em loopback. Larguras de 320, 360, 390, 600, 768, 900, 912, 1024, 1280 e 1440 pixels CSS. A verificação incluiu navegação, controles pendentes, prévia, movimento reduzido, ampliação, ausência de rolagem horizontal, cookies e requisições externas da página. O axe-core 4.10.3 não apontou violações nas três páginas nos critérios automatizados WCAG 2.0/2.1 A e AA e boas práticas, em Chrome. A verificação automatizada cobre parte da acessibilidade. Permanecem a validação com leitores de tela e aparelhos físicos e a verificação pública após o envio autorizado.

## Testes para cada revisão

1. Verifique as três páginas em Chrome, Edge, Brave e Firefox, de 320 a 1440 px. Procure rolagem horizontal, cortes, contraste baixo e mudanças de posição durante o carregamento. Experimente zoom de 200%.
2. Use Tab e Shift+Tab. Verifique o salto ao conteúdo, menu móvel, Enter, Espaço, Escape, foco após fechar a imagem e perguntas expansíveis.
3. Troque os cinco destaques, os 12 ponteiros e os sete rastros. Teste mouse, toque e teclado. Confira a pausa após a reprodução e o modo de movimento reduzido.
4. Verifique os três painéis ampliados e os textos alternativos. Desligue o JavaScript e confira a leitura do conteúdo, a navegação e as imagens pelos links.
5. Confira a aba Rede e o console. Nenhum recurso deve depender de terceiros. A prévia não deve solicitar permissões, criar cookies ou enviar dados.
6. Verifique a ausência de endereço nos controles pendentes. Com a configuração inicial, confira que o Pix não solicita imagem nem acessa a área de transferência e que o PayPal não tem destino. Desative o JavaScript e confirme que os dois seguem inativos. Após uma publicação autorizada, repita a conferência descrita no guia.

Não publique automaticamente. Não inclua o histórico Git, o código Rust, arquivos de configuração pessoal ou ferramentas de teste do aplicativo neste repositório.
