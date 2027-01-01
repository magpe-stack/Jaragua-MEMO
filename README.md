# Jaraguá MEMO — v0.1.27

Jogo educativo da memória sobre a história, o patrimônio, a fauna e a flora do distrito do Jaraguá, um dos 96 distritos da cidade de São Paulo. Esta versão contém as seis fases completas: **Lugares históricos**, **Lugares contemporâneos**, **Personagens históricos**, **Viajantes**, **Fauna** e **Flora**. São 72 fichas e ilustrações, 144 cartas ao todo e 24 cartas embaralhadas por fase.

## Publicação pelo GitHub Desktop

1. Extraia o conteúdo do ZIP para a pasta do repositório local, deixando `index.html`, `manifest.webmanifest` e `sw.js` diretamente na raiz do repositório (não dentro de outra pasta).
2. No GitHub Desktop, confira as alterações, faça o commit e envie com **Push origin** (ou publique o novo repositório com **Publish repository**).
3. No GitHub, acesse **Settings > Pages**. Selecione a publicação por branch e configure `main` e `/ (root)`. Salve.
4. Depois que o GitHub Pages publicar, acesse o endereço HTTPS informado na página de configurações.

Nenhuma dependência, servidor local, banco de dados ou etapa de compilação é necessária.

## Instalação PWA e modo offline

O jogo possui um manifesto web, ícones para instalação e um service worker que prepara todos os recursos das seis fases, incluindo os MP3 das trilhas sonoras, para uso offline. Na primeira visita ao endereço HTTPS, deixe a página carregar por completo com internet. O menu **Sistema > Instalar** utiliza o recurso de instalação do navegador, quando disponível; caso contrário, exibe instruções. A instalação e o cache offline dependem do navegador e de HTTPS. Abrir o arquivo localmente permite jogar, mas não instalar o PWA nem registrar seu service worker.

**Sistema > Verificar** informa a versão atual e consulta a versão publicada, sem recorrer ao cache offline. Quando houver uma nova versão, o aplicativo prepara os recursos e oferece o botão Atualizar. A partida em andamento é salva antes da atualização. As pontuações e as fases concluídas permanecem no armazenamento local. Sem conexão, a janela informa que não pôde verificar.

A versão do aplicativo e do cache é definida em `version.js`; incremente `JARAGUA_VERSION` a cada nova publicação. Para migrar de uma versão anterior à 0.1.3, feche todas as janelas e abas do jogo e abra-o novamente depois que o novo service worker tiver sido baixado.

## Regras e interface

- Interface responsiva: tabuleiro quadrado adaptado à largura e altura disponíveis, sem barras de rolagem.
- O jogo abre em **Iniciar**, painel de instruções, progresso e recursos do menu. O joystick e o menu Jogar abrem ou retomam a fase atual. A página **Acervo** é independente e reúne as fichas das fases concluídas.
- Ao encontrar um par, as cartas permanecem reveladas e seu nome é anunciado a leitores de tela (também exibido no desktop). Na primeira descoberta de cada conteúdo, a ficha histórica abre automaticamente após um breve intervalo; o botão **Voltar ao jogo** retorna à partida (ou **Ver resultado** na última descoberta após concluir a fase). O intervalo de revelação automática e o tempo de leitura não contam no cronômetro.
- **Configurações > Fichas históricas** permite trocar o comportamento: Sempre apresentar, Apenas na primeira descoberta (padrão) ou Somente ao clicar. A preferência e as fichas já apresentadas são armazenadas no navegador, separadas por fase. Clique em qualquer par revelado para consultar sua ficha diretamente. Cada toque no ícone de livro (**História**) percorre as fichas dos pares encontrados na partida atual, em ordem de descoberta, e reinicia o ciclo após a última, sem alterar pontuação ou tentativas. A partir do segundo par, os botões **Voltar** e **Próximo** da própria ficha permitem percorrer ciclicamente as descobertas da partida, sem fechar a janela ou retomar o cronômetro. Os comandos da ficha são ícones com rótulos acessíveis e ajuda por interrogação acima à direita. A engrenagem abre as preferências de apresentação das fichas em uma janela auxiliar, mantendo a ficha atual e a pausa da partida.
- Na última descoberta automática da fase, o resultado só aparece depois de fechar a ficha; a conclusão e o recorde são gravados antes disso. As fases já concluídas não podem ser iniciadas novamente.
- Durante a partida, cada par correto vale 100 pontos e cada tentativa incorreta desconta 10 pontos, até o mínimo de zero. O total no painel de dados da partida (também exibido junto ao progresso no catálogo e às estatísticas do resultado) soma as pontuações definitivas das fases concluídas, incluindo recordes de versões anteriores. Cada fase pode ser jogada uma única vez.
- Cronômetro, tentativas, pares e resultado. Os controles História (livro) e Pausar são representados por ícones, cada um acompanhado de um ícone de interrogação discreto e separado que abre uma explicação curta. História fica indisponível até encontrar o primeiro par. Na tela de partida, o rodapé geral foi removido; o aviso sobre IA permanece em Sobre, nas fichas históricas e no acervo. No celular e no desktop, a navegação fica dentro do menu hambúrguer no topo direito; o tabuleiro começa sempre 12 px abaixo do painel de dados, com a sobra de altura distribuída abaixo das cartas e uma margem inferior mínima de 12 px, além da área segura do dispositivo.
- O menu **Jogar** inicia ou retoma a fase atual; **Acervo** apresenta as seis fases completas.
- A primeira fase está disponível desde o início, mas o acervo completo de cada fase só é liberado depois de encontrar seus 12 pares. Ao concluir a fase, a próxima partida é desbloqueada, e o acervo da fase concluída pode ser aberto diretamente no resultado ou pelo menu **Acervo**. Conteúdo ainda não produzido aparece como **Em preparação**, sem acesso a fichas ou partidas inexistentes.
- A partida atual (tabuleiro, cartas descobertas, tentativas e tempo), as pontuações e os desbloqueios são guardados no navegador. Não há sincronização entre dispositivos nem garantia de integridade contra exclusão ou alteração do armazenamento local. O recorde da versão 0.1.0 continua válido.
- Fases completas: Lugares históricos, Lugares contemporâneos, Personagens históricos, Viajantes, Fauna e Flora. Cada fase é desbloqueada depois da conclusão da anterior.
- As 72 imagens fornecidas foram convertidas para WebP de 900 × 900 pixels para reduzir o tamanho do jogo.

## Atualização v0.1.27

- Fase 6 — Flora: 12 espécies registradas no Parque Estadual do Jaraguá, 24 cartas, fichas de até 50 palavras e ilustrações quadradas em fundo claro e desfocado. Tarumã-do-cerrado substitui a jurubeba.
- Verificação de ocorrências no projeto colaborativo do iNaturalist e no plano de manejo; diferenciação entre plantas nativas, exóticas, invasoras e ameaçadas. Consulte [fichas e fontes da fase 6](referencias-fase-6.md).
- Acervo em seis módulos, progresso e pontuação acumulada preservados, áudio e combos compartilhados, cache offline expandido.
- Sobre, manual e bibliografia sincronizados (206 referências únicas).

## Atualização v0.1.26 (histórico)

- Identificada a procedência dos quatro efeitos de combo: SoundDino, conforme informação do editor e catálogo consultado.
- Bibliografia atualizada em ABNT, com 141 registros únicos, endereços das páginas do catálogo, data de consulta e referência às condições de uso. O site declara permissão de uso em jogos, edição e uso comercial sem atribuição obrigatória. Autores individuais e permissão de redistribuição isolada não confirmados.
- Créditos em Sobre > Áudio atualizados. Nenhuma mudança nos arquivos sonoros ou na mecânica do jogo.

## Atualização v0.1.25 (histórico)

- Combos sonoros em todas as cinco fases: primeiro par (youpi), segundo (wind breath), terceiro (small crowd), quarto (exclamation), quinto (joyful group); a partir do sexto acerto consecutivo, os quatro sons novos se alternam ciclicamente.
- Um erro reinicia a sequência, e a contagem persiste ao pausar, consultar fichas ou recarregar. Uma fase nova começa do zero. Não há bônus de pontuação.
- Quatro novos MP3 fornecidos pelo editor, com silêncios reduzidos, níveis equilibrados, fades e atraso breve após o bloop. Uma celebração anterior é interrompida quando começa outra, ou quando há erro.
- Cache offline e controle geral de volume e mudo abrangem os efeitos de combo. Corrigido o acionamento da trilha sonora na fase 5.
- Quatro créditos sonoros adicionais na Bibliografia (140 registros únicos); origem e licença das novas gravações a confirmar naquela versão; fonte identificada na v0.1.26.

## Atualização v0.1.24 (histórico)

- Fase 5 — Fauna: 12 animais observados nas imediações do Parque Estadual do Jaraguá, 24 cartas e fichas educativas de até 50 palavras, com nomes científicos e ilustrações aproximadas geradas por IA, em fundo claro e desfocado.
- Correções editoriais sobre o desaparecimento das populações originais e a introdução posterior de macacos-prego e quatis.
- Progressão automática após a fase 4, preservando os recordes, a partida salva, o áudio e as preferências das versões anteriores.
- Acervo adaptado para cinco fases, sem rolagem; bibliografia contínua com filtro Fauna, 136 referências únicas e [fichas e notas editoriais da fase 5](referencias-fase-5.md).
- Todas as ilustrações e referências são incluídas no cache offline. As observações individuais do iNaturalist foram indicadas pelo editor; os registros não foram verificados individualmente.
 
## Atualização v0.1.23 (histórico)

- Botão Bibliografia na linha de controles da janela Sobre, imediatamente após Sistema.
- Todas as referências são exibidas em lista contínua com rolagem vertical própria; removidos os controles de paginação.
- Busca, filtros, contador e download continuam disponíveis. A rolagem é exclusiva da página Bibliografia.

## Atualização v0.1.22 (histórico)

- Acesso à Bibliografia concentrado em **Sobre > Bibliografia**, por um botão permanente no rodapé da ficha técnica, visível em todas as abas.
- Removido o bloco Pesquisa e referências de Sobre, sem excluir suas fontes da Bibliografia.
- Removido o item Bibliografia do menu hambúrguer.
- Mantidas as 115 referências, os filtros, a busca, a paginação e o download. Os links diretos anteriores continuam válidos.

## Atualização v0.1.21 (histórico)

- Áudio unificado nas quatro fases: Bloop 2 nas viradas válidas, youpi nos acertos e trilha de violino em loop, com volume inferior aos efeitos.
- Remoção dos cinco arquivos sonoros anteriores; preservação dos créditos históricos na Bibliografia.
- Ajustes de equalização, nível, silêncios e transições dos três arquivos fornecidos pelo editor.
- Cache offline renovado e ficha técnica atualizada.

## Atualização v0.1.20 (histórico)

- Página **Bibliografia**, originalmente disponível no menu e em Sobre, sem exigir fases concluídas. A partir da v0.1.22, botão exclusivamente em Sobre.
- 113 registros reunidos desde o início do projeto, incluindo fontes das quatro fases, pesquisa complementar e créditos de imagens, áudio e desenvolvimento. Organização alfabética, busca, filtros e paginação; download da lista completa.
- Referências estruturadas com base na ABNT NBR 6023:2025 e nos metadados recuperados. Registros incompletos estão identificados e não foram inventadas datas de acesso, autoria ou licenças.
- Arquivo [bibliografia.md](bibliografia.md), disponível offline depois da atualização, assim como a página do aplicativo.
- Pesquisa adicional encontrou divergência entre a data indicada para o Posto dos Bombeiros (2002) e a execução da obra (2003) em documento municipal: registrada para revisão editorial, sem modificar a ficha nesta versão.

## Atualização v0.1.19

- Fases 3 e 4 completas: 24 retratos e fichas biográficas revisadas.
- Nomes, datas vitais quando documentadas, textos de até 50 palavras, compartilhamento e acervo de cada fase.
- Desbloqueio sequencial, pontuação acumulada, salvamento automático e funcionamento offline.
- Bibliografia e método de elaboração dos retratos acessíveis pelo menu Sobre; referências detalhadas em [referencias.html](referencias.html).
- Nesta versão, as fases 3 e 4 reutilizam as trilhas e efeitos das fases 1 e 2, respectivamente, sem novos áudios.

## Atualização v0.1.18

- Nova ficha técnica no menu Sobre, com logo, versão automática, desenvolvimento, créditos editoriais, links oficiais, referências, trilhas, licença, tecnologia e privacidade.
- Website Jaraguá Post: https://jaraguapost.substack.com/.
- Editor-chefe: jornalista Marinaldo Gomes Pedrosa.
- Ficha em grade em telas amplas e em abas compactas nas telas menores, sem rolagem.

## Atualização v0.1.17

- Botões independentes de volume e silenciar/reativar, visíveis nas telas de partida e resultado. Preferências armazenadas no navegador.
- Tela cheia movida para o topo; o joystick (controle de jogo) de Iniciar utiliza o mesmo ícone de retorno à partida nas fichas.
- Compartilhamento de fichas durante a fase ou no Acervo: compartilhamento nativo quando disponível, WhatsApp, Facebook, Telegram e cópia do texto com o link oficial.
- Resultado apresentado em um cartão central com logo, fase, tempo, tentativas, pontos, total, botão Compartilhar, CTA e opção de salvar a imagem PNG da conquista.
- O compartilhamento nativo inclui a imagem do resultado quando o dispositivo aceita o envio de arquivos; caso contrário, disponibiliza texto e link. As plataformas externas podem limitar a personalização do texto compartilhado. O volume e a tela cheia dependem dos recursos do navegador, especialmente em dispositivos móveis.

## Atualização v0.1.16

- Nova página Iniciar com instruções, progresso e joystick.
- Página Acervo independente; botão Acervo no resultado abre o catálogo de fases.
- Cada fase pode ser jogada apenas uma vez: remoção de Jogar novamente e Reiniciar.
- Salvamento automático da partida para retorno após fechar o aplicativo ou atualizar.
- Pontuações antigas e fases concluídas permanecem preservadas.

## Atualização v0.1.15

- Novo efeito sonoro original de acerto, Par encontrado, produzido com geração de áudio assistida por IA (OpenAI, 2026).
- Ao revelar a segunda carta de um par correto, o som de acerto substitui o flip, evitando sobreposição dos efeitos. A trilha sonora mantém o comportamento anterior.
- O efeito é comum às duas fases, funciona offline e respeita o controle de som.

## Atualização v0.1.14

- Efeitos de virada diferentes para as fases 1 e 2, adaptados dos arquivos de áudio enviados pelo idealizador.
- Ajustes de altura, equalização, duração e volume para complementar as respectivas trilhas.
- Reprodução do efeito apenas quando uma carta é efetivamente virada pelo jogador.
- O controle de som silencia também os efeitos, e ambos funcionam offline.

## Atualização v0.1.13

- Fase 2 completa: 12 lugares contemporâneos, com imagens e fichas educativas.
- Nova trilha sonora exclusiva, Pulso do Jaraguá.
- Correção do nome Biblioteca Pública Érico Veríssimo e da ficha da antiga pedreira.
- Preservação dos recordes, preferências, desbloqueios e trilha da Fase 1.

## Trilha sonora e efeitos

As seis fases utilizam o mesmo conjunto de gravações fornecidas pelo editor, adaptadas para o Jaraguá MEMO:

- **Suspense Cinematic Violin Underscore** — Farran_ez (Pixabay). Trilha de violino em loop, com equalização suave, redução de volume e fades nas extremidades.
- **Bloop 2** — Floraphonic (Pixabay). Efeito em cada virada válida, inclusive a segunda carta de um par correto; silêncio final removido e nível ajustado.
- **youpi** — breizhizou29 (Freesound, publicado no Pixabay por freesound_community). Efeito do primeiro acerto da sequência, com equalização e pequeno atraso no início para distinguir o bloop da celebração.

A trilha é mais baixa que os efeitos. O volume e o botão silenciar no topo controlam todos os áudios e preservam as preferências. A trilha começa ao jogar, pausa durante as fichas, na pausa da partida ou quando a página fica em segundo plano. A navegação e o cronômetro funcionam mesmo se o navegador bloquear o áudio. Os sete arquivos são armazenados no cache offline, incluindo os quatro efeitos de combo.

As gravações adaptadas não são composições originais da Magpe Stack; seus créditos e fontes constam na [Bibliografia](bibliografia.md). A licença dos áudios é independente da licença proprietária do aplicativo: [Pixabay Content License](https://pixabay.com/service/license-summary/). Os arquivos foram incorporados ao jogo, não oferecidos como biblioteca sonora independente. As antigas trilhas e efeitos não acompanham esta versão, mas permanecem registrados como créditos históricos.

## Transparência das ilustrações

As imagens são **representações artísticas aproximadas geradas por inteligência artificial**, a partir de referências fotográficas, informações históricas, descrições documentais e pesquisas bibliográficas. Não constituem fotografias, retratos históricos autênticos nem reproduções documentais exatas. Podem apresentar diferenças de arquitetura, vegetação, proporções e outros detalhes.

A carta do Alambique dos Irmãos Vivan é uma reconstrução artística hipotética, com disposição de edificações, cultivos e equipamentos não comprovada. O texto do alambique é baseado em memória local; não atribui a Pedro Guilherme Vivan a fundação administrativa do distrito.

Os retratos das fases 3 e 4 foram elaborados com IA a partir de fotografias e retratos disponíveis, descrições biográficas, contexto histórico, vestimentas de época e direção artística em paleta comum. Onde não há referência visual identificada, a fisionomia é hipotética e não deve ser interpretada como autêntica. A autoria da fotografia de origem e a identidade de alguns retratos históricos ainda precisam ser confirmadas.

## Referências

**Manutenção editorial:** sempre que novas fontes forem utilizadas na pesquisa, nas ilustrações, nos áudios ou em qualquer outro aspecto do projeto, registrar os créditos e referências conforme ABNT nos arquivos `bibliografia.js` e `bibliografia.md` na mesma atualização. Preservar os registros históricos e sinalizar metadados não confirmados; manter as duas listas sincronizadas. A página é acessível em Sobre > Bibliografia.


- [Bibliografia completa do projeto](bibliografia.md) — fontes acumuladas, organizadas por fase, pesquisa complementar e créditos.

- [Fichas, fontes bibliográficas e notas editoriais das fases 3 e 4](referencias.html).
- [Fichas e notas editoriais da fase 5 — Fauna](referencias-fase-5.md).
- [Fichas, fontes e verificação da fase 6 — Flora](referencias-fase-6.md).

- [Website Jaraguá Post](https://jaraguapost.substack.com/)
- [Memória local, incluindo comentário sobre o alambique](https://jaraguasp.blogspot.com/2016/10/bairro-jaragua-completa-125-anos.html)
- [Decreto nº 20.967 de 4 de junho de 1985 (denominação da praça)](https://legislacao.prefeitura.sp.gov.br/decreto-20967-de-4-de-junho-de-1985)
- [Tombamento da antiga pedreira](https://noticias.r7.com/sao-paulo/conpresp-aprova-tombamento-de-muro-de-antiga-pedreira-do-jaragua-17052019/)
- [Relatório Anual do Governo do Estado de São Paulo de 2003 (CIC Oeste, dezembro de 1998)](https://portal.fazenda.sp.gov.br/acessoinformacao/Downloads/Relat%C3%B3rio-Anual-do-Governo-do-Estado/Relat%C3%B3rio%20Anual%20do%20Governo%20do%20Estado%20relatorio%20%202003.pdf#page=240)
- [DATASUS — cadastro CECCO Jaraguá em 23/07/2014](https://cnes2.datasus.gov.br/Exibe_Ficha_Estabelecimento.asp?VCo_Unidade=3550307534876)
- [Rede TEIA — unidade Pinheirinho](https://adesampa.com.br/teia/work/pinheirinho/)
- Demais fontes institucionais consultadas durante o desenvolvimento dos resumos: Prefeitura de São Paulo, Condephaat, Funai, Arquidiocese de São Paulo, Movimento Apostólico de Schoenstatt e Plano de Manejo do Parque Estadual do Jaraguá.

## Licença e créditos

**Copyright © 2026 Magpe Stack. Todos os direitos reservados.**

Idealização e desenvolvimento: Magpe Stack. Desenvolvimento assistido por ChatGPT, da OpenAI. Editor-chefe: jornalista Marinaldo Gomes Pedrosa. Consulte [LICENSE.txt](LICENSE.txt) para as condições de uso. O projeto não adota uma licença de código aberto.

## Links oficiais

- [Aplicativo](https://magpe-stack.github.io/Jaragua-MEMO/)
- [Repositório](https://github.com/magpe-stack/Jaragua-MEMO)
- [Documentação](https://github.com/magpe-stack/Jaragua-MEMO/blob/main/README.md)
- [Website Jaraguá Post](https://jaraguapost.substack.com/)

## Estrutura

- `index.html` — interface.
- `style.css` — identidade visual e responsividade.
- `app.js` — dados e lógica do jogo.
- `pwa.js` — instalação no navegador.
- `version.js` — versão do aplicativo e do cache offline.
- `manifest.webmanifest` — metadados do PWA.
- `sw.js` — cache e uso offline.
- `assets/` — ilustrações.
- `icons/` — ícones do aplicativo.
- `LICENSE.txt` — licença proprietária.
- `.nojekyll` — publicação estática pelo GitHub Pages.

## Validação desta versão

Os testes automatizados em `tests/game.test.cjs` e `tests/system.test.cjs` verificam o início direto, o bloqueio do acervo, consultas e preferências de abertura, preservação do tempo e da pontuação, a última descoberta, os desbloqueios, a persistência e o menu Sistema/PWA. Execute `node --test tests/*.test.cjs` em ambiente Node.js, se desejar. Node.js não é necessário para publicar ou jogar.

As ilustrações das fases anteriores foram preservadas. A suíte testa os retratos, as fichas de fauna e flora, a sequência das seis fases, a persistência, os recordes acumulados e o cache offline.

Validação v0.1.19: 46 testes automatizados aprovados; 48 imagens WebP decodificadas e conferidas como 900 × 900. A execução visual em Chromium não foi possível neste ambiente porque o binário do navegador não está instalado; o teste foi tentado.

Validação v0.1.24: 49 testes automatizados aprovados; 60 ilustrações WebP de 900 × 900 e 12 fichas de fauna de até 50 palavras. A validação visual em Chromium não foi possível: o executável do navegador está indisponível neste ambiente.

Validação v0.1.25: 52 testes automatizados aprovados, incluindo sequência de combos, reinício por erro, retomada de partida, controle de volume e cache dos sete MP3. Os quatro novos efeitos foram decodificados sem erros; a reprodução auditiva no navegador não foi verificada neste ambiente.

Validação v0.1.27: 54 testes automatizados aprovados. As 12 novas ilustrações foram decodificadas, com 900 × 900 pixels cada. Fichas, bibliografia, progressão, compatibilidade com partidas anteriores, combos e recursos offline foram conferidos. A validação visual em navegador real não foi possível: o executável do Chromium não está instalado neste ambiente.
