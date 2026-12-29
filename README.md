# Jaraguá MEMO — v0.1.0

Jogo educativo da memória sobre a história e o patrimônio do bairro Jaraguá, São Paulo. Esta primeira versão contém a **Fase 1 — Lugares históricos**, com 12 ilustrações, 12 fichas educativas e 24 cartas embaralhadas.

## Publicação pelo GitHub Desktop

1. Extraia o conteúdo do ZIP para a pasta do repositório local, deixando `index.html`, `manifest.webmanifest` e `sw.js` diretamente na raiz do repositório (não dentro de outra pasta).
2. No GitHub Desktop, confira as alterações, faça o commit e envie com **Push origin** (ou publique o novo repositório com **Publish repository**).
3. No GitHub, acesse **Settings > Pages**. Selecione a publicação por branch e configure `main` e `/ (root)`. Salve.
4. Depois que o GitHub Pages publicar, acesse o endereço HTTPS informado na página de configurações.

Nenhuma dependência, servidor local, banco de dados ou etapa de compilação é necessária.

## Instalação PWA e modo offline

O jogo possui um manifesto web, ícones para instalação e um service worker que prepara todos os recursos da primeira fase para uso offline. Na primeira visita ao endereço HTTPS, deixe a página carregar por completo com internet. O botão **Instalar** utiliza o recurso de instalação do navegador, quando disponível; caso contrário, exibe instruções. A instalação e o cache offline dependem do navegador e de HTTPS. Abrir o arquivo localmente permite jogar, mas não instalar o PWA nem registrar seu service worker.

A atualização do cache é gerenciada pela versão em `sw.js`; incremente `APP_VERSION` quando alterar o aplicativo ou as imagens em versões futuras.

## Regras e interface

- Interface responsiva: tabuleiro quadrado adaptado à largura e altura disponíveis, sem barras de rolagem.
- Antes da fase, as 12 cartas são apresentadas em fichas paginadas, com resumos de até 50 palavras.
- Durante a partida, cada par correto vale 100 pontos e cada tentativa incorreta desconta 10 pontos, até o mínimo de zero.
- Cronômetro, tentativas, pares, resultado, pausa, recomeço e revisão da apresentação.
- O acervo é desbloqueado após a primeira vitória. Recorde e desbloqueio são guardados no navegador (não há sincronização entre dispositivos).
- As 12 imagens fornecidas foram convertidas para WebP de 900 × 900 pixels para reduzir o tamanho do jogo.

## Transparência das ilustrações

As imagens são **representações artísticas aproximadas geradas por inteligência artificial**, a partir de referências fotográficas, informações históricas, descrições documentais e pesquisas bibliográficas. Não constituem fotografias, retratos históricos autênticos nem reproduções documentais exatas. Podem apresentar diferenças de arquitetura, vegetação, proporções e outros detalhes.

A carta do Alambique dos Irmãos Vivan é uma reconstrução artística hipotética, com disposição de edificações, cultivos e equipamentos não comprovada. Para a Estrada Turística, a fotografia de referência foi possivelmente registrada no final da década de 1960, sem confirmação conclusiva. O texto do alambique é baseado em memória local; não atribui a Pedro Guilherme Vivan a fundação administrativa do distrito.

## Referências

- [Jaraguá SP Post](https://jaraguasp.blogspot.com/)
- [Memória local, incluindo comentário sobre o alambique](https://jaraguasp.blogspot.com/2016/10/bairro-jaragua-completa-125-anos.html)
- [Decreto nº 20.967 de 4 de junho de 1985 (denominação da praça)](https://legislacao.prefeitura.sp.gov.br/decreto-20967-de-4-de-junho-de-1985)
- [Tombamento da antiga pedreira](https://noticias.r7.com/sao-paulo/conpresp-aprova-tombamento-de-muro-de-antiga-pedreira-do-jaragua-17052019/)
- Demais fontes institucionais consultadas durante o desenvolvimento dos resumos: Prefeitura de São Paulo, Condephaat, Funai, Arquidiocese de São Paulo, Movimento Apostólico de Schoenstatt e Plano de Manejo do Parque Estadual do Jaraguá.

## Estrutura

- `index.html` — interface.
- `style.css` — identidade visual e responsividade.
- `app.js` — dados e lógica do jogo.
- `pwa.js` — instalação no navegador.
- `manifest.webmanifest` — metadados do PWA.
- `sw.js` — cache e uso offline.
- `assets/` — ilustrações.
- `icons/` — ícones do aplicativo.
- `.nojekyll` — publicação estática pelo GitHub Pages.
