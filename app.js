'use strict';
const historicalPlaces=[
['Pico do Jaraguá','Com 1.135 metros de altitude, o Pico do Jaraguá é o ponto mais elevado do município de São Paulo. Referência geográfica desde o período colonial, testemunhou a exploração de ouro e tornou-se um dos principais símbolos naturais, turísticos e históricos da capital paulista.'],
['Casarão Afonso Sardinha','Associado ao bandeirante Afonso Sardinha e à exploração colonial de ouro, o casarão é tradicionalmente datado de 1580. Construído com a técnica de taipa de pilão, passou por alterações ao longo do tempo. É um patrimônio histórico protegido pelo Condephaat.'],
['Igreja Nossa Senhora da Conceição','Importante referência religiosa do Jaraguá, a igreja teve sua trajetória marcada pelos frades franciscanos, que iniciaram a construção de sua residência em 1947. Em 13 de junho de 1966, os Padres de Schoenstatt assumiram a paróquia, dando continuidade às atividades comunitárias.'],
['Estação Ferroviária do Jaraguá','Inaugurada em 1º de outubro de 1891 pela São Paulo Railway, com o nome de Taipas, a estação desempenhou papel fundamental no desenvolvimento do distrito. Ao seu redor formou-se um núcleo urbano que contribuiu para a transformação da antiga região rural do Jaraguá.'],
["Terra Indígena Jaraguá", "Com raízes históricas no aldeamento de Barueri do século XVII, teve sua ocupação contemporânea consolidada por famílias Guarani nas décadas de 1950 e 1960. Apesar da fragmentação territorial provocada pela expansão urbana e rodoviária, suas aldeias preservam tradições, espiritualidade, conhecimentos ancestrais e a identidade cultural Guarani."],
['Parque Estadual do Jaraguá','Criado em 1961, o Parque Estadual do Jaraguá protege aproximadamente 492 hectares de vegetação, incluindo remanescentes da Mata Atlântica. Abriga trilhas, nascentes, espécies nativas e vestígios históricos da mineração colonial, conciliando conservação ambiental, educação e lazer.'],
["Galeria Narciza", "Fundada em 1963 pelo pintor, cenógrafo e restaurador Henrique Manzo, recebeu seu nome em homenagem à esposa do artista. Localizada aos pés do Pico do Jaraguá, abriga um acervo de aproximadamente 150 pinturas e destaca-se pelo mural Coral da Paz, composto por figuras indígenas."],
["Estrada Turística do Jaraguá", "Sua implantação começou na década de 1950, com obras de pavimentação iniciadas nos anos 1960. Em 1964, já permitia o acesso de automóveis às proximidades do cume. Com aproximadamente oito quilômetros de extensão, conecta a Rodovia Anhanguera ao Pico do Jaraguá, favorecendo o turismo e o lazer."],
['Antiga Pedreira do Jaraguá','Datada do início do século XX, fornecia quartzito para a construção civil durante a expansão urbana e industrial de São Paulo. Seus remanescentes, incluindo um muro de pedra, um paiol e uma cava de mineração, foram tombados pelo Conpresp em 2019, devido à sua relevância histórica e arqueológica.'],
['Escola Isabel Vieira','Referência da memória educacional do Jaraguá, a escola recebeu o nome de Isabel Vieira por meio do Decreto nº 26.118, de 16 de julho de 1956. A homenageada foi professora e poetisa. A instituição integra as lembranças de diversas gerações de moradores do distrito.'],
['Santuário de Schoenstatt','Inaugurado em 31 de maio de 1969, o Santuário Sião da Unidade dos Corações no Pai foi o primeiro santuário de Schoenstatt construído na Região Sudeste do Brasil. Tornou-se um importante centro de peregrinação, espiritualidade e formação religiosa.'],
['Alambique dos Irmãos Vivan','Segundo registros de memória local, o estabelecimento produtor de aguardente ficava na área do atual Jardim Vivan, em meio a uma fazenda com plantações. A família é lembrada também na Praça Pedro Guilherme Vivan, denominada oficialmente em 1985. A arquitetura ilustrada é hipotética.']
].map(([name,description],id)=>({id,name,description,img:'assets/'+String(id+1).padStart(2,'0')+'.webp',kind:id===11?'Reconstrução hipotética por IA':'Ilustração aproximada por IA'}));
const $=id=>document.getElementById(id);
const safeStore={get(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
// Lugares contemporâneos: fichas e ilustrações da fase 2.
const contemporaryPlaces=[
["Estação Vila Aurora", "Inaugurada em 2013, integra a Linha 7–Rubi do sistema ferroviário metropolitano. Sua implantação ampliou as opções de transporte público no Jaraguá, facilitando o deslocamento dos moradores e a conexão do distrito com outras regiões de São Paulo."],
["Viaduto do Jaraguá", "Reivindicado pela população durante mais de 40 anos, foi inaugurado em 2010. Denominado Complexo Viário Jaraguá pela SPTrans, aparece nos mapas como Rua Camocim de São Félix. Sua construção representou uma importante conquista dos moradores, facilitando a transposição da ferrovia e a mobilidade urbana do distrito."],
["Ecoponto Voith", "Inaugurado em 2012, no Parque Nações Unidas, recebe gratuitamente resíduos eletroeletrônicos, madeira, MDF, móveis inservíveis, restos de poda, papel, papelão e plástico. Contribui para a destinação adequada de resíduos, a preservação ambiental e o combate ao descarte irregular de materiais."],
["Ecoponto Alexios Jafet", "Inaugurado em 2012, na Vila Chica Luísa, recebe gratuitamente eletroeletrônicos, madeira, MDF, móveis inservíveis, resíduos vegetais, papel, papelão e plástico. Integra a rede municipal de ecopontos, incentivando a responsabilidade ambiental, a reciclagem e a conservação dos espaços públicos do Jaraguá."],
["Sacolão Municipal City Jaraguá", "Inaugurado em 2024, abriga o Armazém Solidário, que comercializa alimentos e produtos de higiene e limpeza a preços até 50% inferiores aos do comércio tradicional. O benefício é destinado exclusivamente às pessoas inscritas no Cadastro Único (CadÚnico), contribuindo para a segurança alimentar e a economia familiar."],
["Biblioteca Pública Érico Veríssimo", "Inaugurada em novembro de 1985, iniciou suas atividades em setembro de 1986, como resultado da mobilização comunitária da Cohab Parada de Taipas. Transferida para um prédio maior em 1997, tornou-se referência cultural na região, promovendo leitura, oficinas, contação de histórias e iniciativas de valorização da memória local."],
["TEIA Taipas", "Inaugurado em maio de 2019, foi a primeira unidade da rede municipal de coworkings públicos TEIA. Instalado na Biblioteca Pública Érico Veríssimo, oferece infraestrutura gratuita de trabalho compartilhado, capacitação e apoio ao empreendedorismo, incentivando o desenvolvimento econômico local."],
["TEIA Pinheirinho", "Inaugurado em 16 de outubro de 2024, no CEU Pinheirinho D’Água, tornou-se a 21ª unidade da rede de coworkings públicos da Ade Sampa. Oferece gratuitamente estações de trabalho, internet, salas de reunião, estúdio de podcast e atividades de capacitação, incentivando o empreendedorismo e a geração de renda."],
["74º Distrito Policial", "Também conhecido como 74º DP de Parada de Taipas, atende aproximadamente 223 mil habitantes dos distritos de Jaraguá, Brasilândia e Pirituba. Integra a Polícia Civil, atuando no registro de ocorrências e na investigação criminal. Suas estatísticas criminais podem ser consultadas no portal Crimes São Paulo desde 2002."],
["Posto de Bombeiros do Jaraguá", "Inaugurado em 2002, na Rua Friedrich Von Voith, integra o Corpo de Bombeiros do Estado de São Paulo. Atua no combate a incêndios, em operações de resgate, salvamento e atendimento a emergências, contribuindo para a segurança da população e a proteção do patrimônio."],
["CIC Oeste", "Inaugurado em dezembro de 1998, o Centro de Integração da Cidadania Oeste — José Soares da Silva reúne serviços públicos, orientação jurídica, emissão de documentos, qualificação profissional e ações sociais. Em 2018, recebeu o primeiro Centro Intersetorial de Assistência à Mulher do estado de São Paulo."],
["CECCO Jaraguá", "Cadastrado no Ministério da Saúde em julho de 2014, o Centro de Convivência e Cooperativa Jaraguá está instalado no Parque Pinheirinho D’Água. Integra a rede municipal de saúde mental, promovendo inclusão social, autonomia e convivência comunitária por meio de oficinas culturais, artísticas, esportivas e terapêuticas."]
].map(([name,description],id)=>({id,name,description,img:'assets/fase2/'+String(id+1).padStart(2,'0')+'.webp',kind:'Ilustração aproximada por IA'}));
// Fase 3: retratos e fichas consolidados.
const historicalPeople=[
 {
  "id": 0,
  "name": "Oscar Blois",
  "years": "1919–1992",
  "description": "Artista plástico e miniaturista, viveu mais de 40 anos no Jaraguá. Sua habilidade artesanal foi registrada no documentário O Incrível Senhor Blois (1984), premiado no Festival de Brasília. Uma escola estadual do distrito leva seu nome.",
  "img": "assets/fase3/01.webp",
  "kind": "Retrato aproximado por IA"
 },
 {
  "id": 1,
  "name": "Dona Gertrudes Galvão de Oliveira e Lacerda",
  "years": "",
  "description": "Proprietária da Fazenda Jaraguá em 1830, administrou o patrimônio familiar após enviuvar em 1827. Em 1839, recebeu o missionário Daniel Parish Kidder, que descreveu sua hospitalidade. Sua família marcou a história da ocupação rural do atual distrito.",
  "img": "assets/fase3/02.webp",
  "kind": "Retrato aproximado por IA"
 },
 {
  "id": 2,
  "name": "Afonso Sardinha",
  "years": "séculos XVI–XVII",
  "description": "Colonizador português ligado à exploração aurífera do Jaraguá a partir do final do século XVI. Seu nome identifica o casarão histórico do Parque Estadual. A mineração colonial, também associada a seu filho homônimo, ocorreu mediante exploração e escravização de indígenas.",
  "img": "assets/fase3/03.webp",
  "kind": "Retrato hipotético por IA"
 },
 {
  "id": 3,
  "name": "Henrique Manzo",
  "years": "1896–1982",
  "description": "Pintor, desenhista, restaurador, professor e cenógrafo, retratava as paisagens do Jaraguá desde meados do século XX. Fundou a Galeria Narciza em 1963, onde manteve sua residência e ateliê. Suas obras constituem importantes registros artísticos das transformações históricas e paisagísticas do distrito.",
  "img": "assets/fase3/04.webp",
  "kind": "Retrato aproximado por IA"
 },
 {
  "id": 4,
  "name": "Cacica Jandira",
  "years": "1934–2012",
  "description": "Jandira Augusta Venício, Kerexu, participou da retomada guarani Mbya no Jaraguá entre o final dos anos 1950 e a década de 1960. Cofundadora da aldeia Tekoa Ytu, tornou-se liderança indígena e lutou pela demarcação territorial, educação, saúde e preservação cultural.",
  "img": "assets/fase3/05.webp",
  "kind": "Retrato aproximado por IA"
 },
 {
  "id": 5,
  "name": "Pedro Guilherme Vivan",
  "years": "1904–1977",
  "description": "Industriário e pioneiro do Jaraguá, ligado à propriedade rural da família Vivan, onde funcionava o Alambique Irmãos Vivan, produtor de aguardente de cana-de-açúcar. Sua trajetória está associada à formação do Jardim Vivan. Em 1985, foi homenageado com uma praça que leva seu nome.",
  "img": "assets/fase3/06.webp",
  "kind": "Retrato hipotético por IA"
 },
 {
  "id": 6,
  "name": "Ana Eufrosina de Araújo Ribeiro",
  "years": "",
  "description": "Herdeira de Dona Gertrudes, integrou a sucessão dos proprietários da Fazenda Jaraguá durante o século XIX. Casada com Rafael de Araújo Ribeiro, teve 14 filhos, entre eles Lucrécia. O patrimônio familiar ajudou a definir a ocupação territorial da região.",
  "img": "assets/fase3/07.webp",
  "kind": "Retrato hipotético por IA"
 },
 {
  "id": 7,
  "name": "Lucrécia Leme de Araújo",
  "years": "",
  "description": "Neta de Dona Gertrudes, participou com o marido, Teófilo de Azambuja, da aquisição de parte da Fazenda Jaraguá em 1889. Em 1933, ela e seus filhos formalizaram a doação do terreno destinado à construção da Igreja Nossa Senhora da Conceição.",
  "img": "assets/fase3/08.webp",
  "kind": "Retrato hipotético por IA"
 },
 {
  "id": 8,
  "name": "José Fernandes Soares — Karai Poty",
  "years": "c. 1940–2021",
  "description": "Cacique, líder espiritual e curador do povo Guarani Mbya, estabeleceu-se no Jaraguá na década de 1990. Contribuiu para a formação da aldeia Tekoa Pyau e destacou-se na luta pela demarcação das terras indígenas, pela educação indígena e pela preservação das tradições culturais e religiosas de seu povo.",
  "img": "assets/fase3/09.webp",
  "kind": "Retrato aproximado por IA"
 },
 {
  "id": 9,
  "name": "Narciza Ferreira da Silva Manzo",
  "years": "",
  "description": "Companheira de Henrique Manzo desde 1922, integrou sua trajetória artística no Jaraguá a partir da década de 1960. Deu nome à Galeria Narciza. Em 1984, escreveu um livreto sobre o marido e propôs a doação da galeria à Pinacoteca do Estado.",
  "img": "assets/fase3/10.webp",
  "kind": "Retrato aproximado por IA"
 },
 {
  "id": 10,
  "name": "Padre Roberto Ostheimer",
  "years": "1930–2019",
  "description": "Sacerdote alemão dos Padres de Schoenstatt, instalou-se no Jaraguá em junho de 1966. Atuou na Paróquia Nossa Senhora da Conceição e ajudou a construir o Santuário Sião, inaugurado em 1969. Exerceu atividades pastorais e sociais, mantendo vínculos com o distrito até seus últimos anos.",
  "img": "assets/fase3/11.webp",
  "kind": "Retrato aproximado por IA"
 },
 {
  "id": 11,
  "name": "Germano Mathias",
  "years": "1934–2023",
  "description": "Cantor, compositor e percussionista conhecido como Catedrático do Samba, mudou-se para Taipas por volta de 1993. Morava na região do Jaraguá em 2008 e 2021. Sua interpretação sincopada e o uso da frigideira como instrumento marcaram a história do samba paulista.",
  "img": "assets/fase3/12.webp",
  "kind": "Retrato aproximado por IA"
 }
];
// Fase 4: retratos e fichas consolidados.
const travelers=[
 {
  "id": 0,
  "name": "John Mawe",
  "years": "1764–1829",
  "description": "Mineralogista britânico que visitou as antigas minas do Jaraguá no início de 1808. Hospedou-se na fazenda do governador Franca e Horta e descreveu os métodos de extração aurífera, as condições do terreno e a mão de obra empregada, incluindo pessoas escravizadas.",
  "img": "assets/fase4/01.webp",
  "kind": "Retrato aproximado por IA"
 },
 {
  "id": 1,
  "name": "Johann Baptist von Spix",
  "years": "1781–1826",
  "description": "Zoólogo alemão que passou pelas proximidades do Jaraguá em janeiro de 1818, em expedição com Martius. O relato conjunto Viagem pelo Brasil registra a formação geológica do morro e informações sobre a antiga exploração de ouro, sem comprovar uma subida ao cume.",
  "img": "assets/fase4/02.webp",
  "kind": "Retrato aproximado por IA"
 },
 {
  "id": 2,
  "name": "Carl Friedrich Philipp von Martius",
  "years": "1794–1868",
  "description": "Botânico alemão que percorreu a região do Jaraguá em janeiro de 1818, acompanhado de Johann Baptist von Spix. Seu itinerário científico registra o morro, e suas pesquisas sobre a flora brasileira contribuíram para a monumental Flora Brasiliensis. Não há comprovação de que tenha alcançado o cume.",
  "img": "assets/fase4/03.webp",
  "kind": "Retrato aproximado por IA"
 },
 {
  "id": 3,
  "name": "Auguste de Saint-Hilaire",
  "years": "1779–1853",
  "description": "Naturalista francês que passou pelo Jaraguá em 1819, durante suas viagens pelo Brasil. Registrou o caminho em direção à capital paulista, a paisagem e características da região. Seus relatos e pesquisas botânicas constituem importantes fontes sobre a natureza e a sociedade do século XIX.",
  "img": "assets/fase4/04.webp",
  "kind": "Retrato aproximado por IA"
 },
 {
  "id": 4,
  "name": "José Bonifácio de Andrada e Silva",
  "years": "1763–1838",
  "description": "Mineralogista e futuro articulador da Independência do Brasil, visitou o Jaraguá no final de março de 1820 com seu irmão Martim Francisco. Investigou terrenos e antigas lavras auríferas durante uma expedição científica, contribuindo para o conhecimento geológico da região.",
  "img": "assets/fase4/05.webp",
  "kind": "Retrato aproximado por IA"
 },
 {
  "id": 5,
  "name": "Martim Francisco Ribeiro de Andrada",
  "years": "1775–1844",
  "description": "Naturalista, mineralogista e político brasileiro, esteve no Jaraguá no final de março de 1820, ao lado do irmão José Bonifácio. Investigou antigas minas e formações geológicas, participando da elaboração de uma memória científica sobre a viagem mineralógica pela província paulista.",
  "img": "assets/fase4/06.webp",
  "kind": "Retrato aproximado por IA"
 },
 {
  "id": 6,
  "name": "Friedrich Sellow",
  "years": "1789–1831",
  "description": "Naturalista alemão que realizou excursões científicas pelo Jaraguá em 1830. Seu itinerário registra o Pico do Jaraguá em 10 de maio daquele ano. Dedicou-se ao levantamento da biodiversidade brasileira, reunindo exemplares botânicos que enriqueceram coleções científicas de diferentes países.",
  "img": "assets/fase4/07.webp",
  "kind": "Retrato aproximado por IA"
 },
 {
  "id": 7,
  "name": "Jean-Baptiste Antoine Guillemin",
  "years": "1796–1842",
  "description": "Botânico francês que coletou plantas no Jaraguá em fevereiro de 1839. Um exemplar da samambaia Niphidium crassifolium, identificado pelo número de coleta 304, permanece preservado no herbário do Museu Nacional de História Natural de Paris, comprovando sua atividade científica na região.",
  "img": "assets/fase4/08.webp",
  "kind": "Retrato aproximado por IA"
 },
 {
  "id": 8,
  "name": "Daniel Parish Kidder",
  "years": "1815–1891",
  "description": "Missionário metodista estadunidense que visitou o Jaraguá em 1839. Hospedado na fazenda de Dona Gertrudes, realizou uma excursão ao pico e registrou informações sobre a paisagem, a hospitalidade local e as antigas minas de ouro em seu relato de viagens pelo Brasil.",
  "img": "assets/fase4/09.webp",
  "kind": "Retrato aproximado por IA"
 },
 {
  "id": 9,
  "name": "Auguste François Marie Glaziou",
  "years": "1828–1906",
  "description": "Botânico e paisagista francês que visitou o Jaraguá na segunda metade do século XIX, conforme registros científicos. Realizou pesquisas e coletas botânicas, contribuindo para o conhecimento da flora brasileira. Destacou-se também pela criação e remodelação de importantes jardins e parques públicos no Brasil imperial.",
  "img": "assets/fase4/10.webp",
  "kind": "Retrato aproximado por IA"
 },
 {
  "id": 10,
  "name": "Alfred Usteri",
  "years": "1869–1948",
  "description": "Botânico suíço e estudioso da flora paulistana, realizou coletas no Jaraguá comprovadas em 1907. Em 1911, publicou uma descrição pioneira da vegetação campestre do cume, acompanhada de uma lista de espécies, que se tornou referência para pesquisas posteriores.",
  "img": "assets/fase4/11.webp",
  "kind": "Retrato aproximado por IA"
 },
 {
  "id": 11,
  "name": "Alexander Curt Brade",
  "years": "1881–1971",
  "description": "Botânico alemão radicado no Brasil, realizou coletas científicas no Jaraguá em 1912 e 1913. Seus exemplares, incluindo orquídeas, foram incorporados a herbários e utilizados em estudos taxonômicos, contribuindo para documentar a diversidade vegetal da região antes de sua intensa urbanização.",
  "img": "assets/fase4/12.webp",
  "kind": "Retrato aproximado por IA"
 }
];
// Fase 5: fauna observada nas imediações do Parque Estadual do Jaraguá.
const fauna=[
 {
  "id": 0,
  "name": "Pica-pau-de-cabeça-amarela",
  "scientific": "Celeus flavescens",
  "description": "Registrado nas áreas florestadas do Parque Estadual do Jaraguá, também é conhecido como pica-pau-velho. Destaca-se pela cabeça amarela e alimenta-se principalmente de formigas, cupins e larvas. Escava troncos para construir ninhos e procurar alimentos, contribuindo para o equilíbrio ecológico da floresta.",
  "img": "assets/fase5/01.webp",
  "kind": "Ilustração aproximada por IA"
 },
 {
  "id": 1,
  "name": "Martim-pescador-grande",
  "scientific": "Megaceryle torquata",
  "description": "Registrado nos açudes e brejos do Parque Estadual do Jaraguá, é o maior representante de sua família no Brasil. Possui bico comprido e plumagem azul-acinzentada. Costuma permanecer próximo à água, de onde observa e captura peixes por meio de mergulhos rápidos.",
  "img": "assets/fase5/02.webp",
  "kind": "Ilustração aproximada por IA"
 },
 {
  "id": 2,
  "name": "Macaco-prego-preto",
  "scientific": "Sapajus nigritus",
  "description": "Originalmente presente no Parque Estadual do Jaraguá, sua população local desapareceu por razões desconhecidas. Posteriormente, macacos-prego provenientes de outros locais foram introduzidos no parque. Estudos apontam possíveis cruzamentos entre diferentes espécies. Atualmente, os macacos-prego estão entre os primatas mais facilmente observados pelos visitantes.",
  "img": "assets/fase5/03.webp",
  "kind": "Ilustração aproximada por IA"
 },
 {
  "id": 3,
  "name": "Sagui-de-tufos-brancos",
  "scientific": "Callithrix jacchus",
  "description": "Originário do Nordeste brasileiro, foi introduzido no Parque Estadual do Jaraguá, onde é frequentemente observado. Alimenta-se de frutos, insetos e exsudatos vegetais. Apesar de sua popularidade entre visitantes, constitui uma espécie exótica na região, podendo competir com primatas nativos e provocar desequilíbrios ambientais.",
  "img": "assets/fase5/04.webp",
  "kind": "Ilustração aproximada por IA"
 },
 {
  "id": 4,
  "name": "Quati-de-cauda-anelada",
  "scientific": "Nasua nasua",
  "description": "Originalmente presente no Parque Estadual do Jaraguá, sua população local desapareceu por razões desconhecidas. Posteriormente, exemplares provenientes de outros locais foram introduzidos no parque. Caracteriza-se pelo focinho alongado e pela cauda anelada. Alimenta-se de frutos, insetos e pequenos animais, deslocando-se pelo solo e pelas árvores.",
  "img": "assets/fase5/05.webp",
  "kind": "Ilustração aproximada por IA"
 },
 {
  "id": 5,
  "name": "Tucano-de-bico-verde",
  "scientific": "Ramphastos dicolorus",
  "description": "Ave característica da Mata Atlântica, registrada nas áreas florestadas do Parque Estadual do Jaraguá. Possui bico esverdeado, peito amarelo-alaranjado e plumagem predominantemente escura. Alimenta-se de frutos e desempenha importante papel na dispersão de sementes, contribuindo para a regeneração das matas.",
  "img": "assets/fase5/06.webp",
  "kind": "Ilustração aproximada por IA"
 },
 {
  "id": 6,
  "name": "Preguiça-comum-sudestina",
  "scientific": "Bradypus variegatus brasiliensis",
  "description": "Representante das preguiças encontradas nas áreas florestadas do Parque Estadual do Jaraguá. Possui hábitos arborícolas, movimentos lentos e alimentação baseada principalmente em folhas e brotos. Passa grande parte da vida nas copas das árvores, dependendo da conservação da vegetação para sua sobrevivência.",
  "img": "assets/fase5/07.webp",
  "kind": "Ilustração aproximada por IA"
 },
 {
  "id": 7,
  "name": "Carcará",
  "scientific": "Caracara plancus",
  "description": "Ave de rapina registrada no Parque Estadual do Jaraguá, especialmente associada a ambientes abertos. Possui grande capacidade de adaptação e alimentação diversificada, incluindo insetos, pequenos vertebrados e carcaças. Contribui para o equilíbrio ambiental e para a remoção de matéria orgânica em decomposição.",
  "img": "assets/fase5/08.webp",
  "kind": "Ilustração aproximada por IA"
 },
 {
  "id": 8,
  "name": "Jacuguaçu",
  "scientific": "Penelope obscura",
  "description": "Ave de grande porte registrada nas matas do Parque Estadual do Jaraguá. Caracteriza-se pela plumagem escura e pela região avermelhada da garganta. Alimenta-se de frutos, sementes, folhas e pequenos invertebrados. É um importante representante da avifauna florestal e contribui para a dispersão de sementes.",
  "img": "assets/fase5/09.webp",
  "kind": "Ilustração aproximada por IA"
 },
 {
  "id": 9,
  "name": "Caxinguelê",
  "scientific": "Sciurus brasiliensis",
  "description": "Também conhecido como serelepe, é um pequeno esquilo registrado no Parque Estadual do Jaraguá e no Parque Pinheirinho d’Água, no distrito. Ágil entre os galhos, possui cauda volumosa e alimenta-se principalmente de frutos e sementes. Integra a biodiversidade dos remanescentes florestais da região.",
  "img": "assets/fase5/10.webp",
  "kind": "Ilustração aproximada por IA"
 },
 {
  "id": 10,
  "name": "Cascavel-sul-americana",
  "scientific": "Crotalus durissus",
  "description": "Serpente peçonhenta mencionada em publicações sobre a fauna do Parque Estadual do Jaraguá. Reconhecida pelo chocalho na extremidade da cauda, prefere ambientes abertos e alimenta-se principalmente de pequenos roedores, contribuindo para o controle natural de suas populações.",
  "img": "assets/fase5/11.webp",
  "kind": "Ilustração aproximada por IA"
 },
 {
  "id": 11,
  "name": "Tatu-galinha",
  "scientific": "Dasypus novemcinctus",
  "description": "Mamífero cuja presença nas áreas florestadas do Parque Estadual do Jaraguá foi identificada durante levantamentos do plano de manejo. Possui carapaça protetora e hábito de escavar tocas. Alimenta-se de pequenos invertebrados, frutos e outros organismos, contribuindo para a movimentação e aeração do solo.",
  "img": "assets/fase5/12.webp",
  "kind": "Ilustração aproximada por IA"
 }
];
// Fase 6: flora registrada no Parque Estadual do Jaraguá.
const flora=[
 {
  "id": 0,
  "name": "Estefânia — Sino-de-catedral",
  "scientific": "Cobaea scandens",
  "description": "Trepadeira mexicana, registrada no projeto Fauna e Flora do Parque Estadual do Jaraguá, do iNaturalist, plataforma colaborativa de documentação da biodiversidade. Suas flores lembram sinos e mudam do verde para o roxo. É considerada invasora na Nova Zelândia, mas esse comportamento ainda não foi confirmado no Jaraguá.",
  "img": "assets/fase6/01.webp",
  "kind": "Ilustração aproximada por IA"
 },
 {
  "id": 1,
  "name": "Beijo-turco",
  "scientific": "Impatiens walleriana",
  "description": "Originário da África, o beijo-turco é uma espécie exótica invasora no Parque Estadual do Jaraguá. O plano de manejo registra sua presença nas bordas da mata e recomenda seu controle. Seus frutos maduros se abrem explosivamente, lançando sementes e favorecendo sua disseminação.",
  "img": "assets/fase6/02.webp",
  "kind": "Ilustração aproximada por IA"
 },
 {
  "id": 2,
  "name": "Araucária",
  "scientific": "Araucaria angustifolia",
  "description": "A araucária, nativa do Brasil e provavelmente introduzida no Jaraguá, é considerada não invasora pelo plano de manejo. Está criticamente em perigo no mundo e em perigo no Brasil. Sua semente, o pinhão, alimenta diversos animais e integra a cultura alimentar brasileira.",
  "img": "assets/fase6/03.webp",
  "kind": "Ilustração aproximada por IA"
 },
 {
  "id": 3,
  "name": "Jacobínia",
  "scientific": "Justicia carnea",
  "description": "Registrada no Parque Estadual do Jaraguá, a jacobínia é nativa do Sul e Sudeste brasileiros. Cresce em ambientes úmidos e apresenta inflorescências rosadas com flores tubulares. Também é cultivada como ornamental, por isso registros no parque não demonstram, isoladamente, que tenha surgido espontaneamente.",
  "img": "assets/fase6/04.webp",
  "kind": "Ilustração aproximada por IA"
 },
 {
  "id": 4,
  "name": "Cravo-do-mato",
  "scientific": "Tillandsia tricholepis",
  "description": "Esta pequena bromélia nativa foi registrada no Parque Estadual do Jaraguá. Cresce sobre troncos e galhos, utilizando as árvores como suporte sem parasitá-las. Suas sementes são dispersas pelo vento e, diferentemente de muitas bromélias, suas folhas não formam reservatórios de água.",
  "img": "assets/fase6/05.webp",
  "kind": "Ilustração aproximada por IA"
 },
 {
  "id": 5,
  "name": "Flor-camarão",
  "scientific": "Justicia brandegeeana",
  "description": "Originária do México e da América Central, a flor-camarão é ornamental exótica registrada no Parque Estadual do Jaraguá. Suas estruturas rosadas, semelhantes a camarões, são folhas modificadas chamadas brácteas. As verdadeiras flores são brancas e oferecem néctar a beija-flores e borboletas.",
  "img": "assets/fase6/06.webp",
  "kind": "Ilustração aproximada por IA"
 },
 {
  "id": 6,
  "name": "Hibisco-colibri",
  "scientific": "Malvaviscus penduliflorus",
  "description": "Arbusto ornamental originário das Américas fora do Brasil, registrado no Parque Estadual do Jaraguá pelo iNaturalist, plataforma colaborativa de documentação da biodiversidade. Suas flores vermelhas pendentes não se abrem completamente e atraem beija-flores. O plano de manejo registra uma espécie semelhante, o malvavisco (Malvaviscus arboreus).",
  "img": "assets/fase6/07.webp",
  "kind": "Ilustração aproximada por IA"
 },
 {
  "id": 7,
  "name": "Bromélia-graúda",
  "scientific": "Vriesea gigantea",
  "description": "Exclusiva da Mata Atlântica brasileira, possui ocorrência registrada no Parque Estadual do Jaraguá pelo iNaturalist, plataforma colaborativa de documentação da biodiversidade. Cresce sobre árvores sem parasitá-las. Suas grandes folhas acumulam água da chuva, formando pequenos ecossistemas que abrigam insetos e outros organismos.",
  "img": "assets/fase6/08.webp",
  "kind": "Ilustração aproximada por IA"
 },
 {
  "id": 8,
  "name": "Oficial-de-sala",
  "scientific": "Asclepias curassavica",
  "description": "Nativa do Brasil e registrada no Parque Estadual do Jaraguá, a oficial-de-sala possui flores vermelhas e amarelas e látex tóxico. É planta hospedeira das lagartas da borboleta-monarca, que toleram suas substâncias defensivas. Ocorre frequentemente em áreas abertas e alteradas.",
  "img": "assets/fase6/09.webp",
  "kind": "Ilustração aproximada por IA"
 },
 {
  "id": 9,
  "name": "Embaúba-vermelha",
  "scientific": "Cecropia glaziovii",
  "description": "Endêmica do Brasil, a embaúba-vermelha é indicada no plano de manejo para interpretação ambiental na Trilha do Pai Zé. Cresce rapidamente, ajuda na regeneração florestal e alimenta bichos-preguiça. Seu nome científico homenageia o botânico francês Auguste Glaziou, personagem da fase 4.",
  "img": "assets/fase6/10.webp",
  "kind": "Ilustração aproximada por IA"
 },
 {
  "id": 10,
  "name": "Pau-jacaré",
  "scientific": "Piptadenia gonoacantha",
  "description": "Registrado no plano de manejo e no inventário de 2012 do Parque Estadual do Jaraguá, o pau-jacaré pode atingir 30 metros de altura. A casca lembra o couro de um jacaré. Suas flores atraem abelhas, e a árvore auxilia na recuperação de florestas.",
  "img": "assets/fase6/11.webp",
  "kind": "Ilustração aproximada por IA"
 },
 {
  "id": 11,
  "name": "Tarumã-do-cerrado",
  "scientific": "Vitex polygama",
  "description": "Presente no plano de manejo do Parque Estadual do Jaraguá, o tarumã-do-cerrado é uma árvore nativa tanto do Cerrado quanto da Mata Atlântica. Suas flores possuem uma pétala lilás maior, que serve de plataforma de pouso para abelhas. Seus frutos alimentam diversas espécies de aves.",
  "img": "assets/fase6/12.webp",
  "kind": "Ilustração aproximada por IA"
 }
];
const phases=[
 {id:1,title:'Lugares históricos',cards:historicalPlaces},
 {id:2,title:'Lugares contemporâneos',cards:contemporaryPlaces},
 {id:3,title:'Personagens históricos',cards:historicalPeople},
 {id:4,title:'Viajantes',cards:travelers},
 {id:5,title:'Fauna',cards:fauna},
 {id:6,title:'Flora',cards:flora}
];
const phaseKey=id=>'jaragua-memo-fase'+id+'-record-v1';
const progressKey='jaragua-memo-progress-v1';
const activeGameKey='jaragua-memo-active-v1';
const discoveryModeKey='jaragua-memo-discovery-mode-v1';
const discoverySeenKey='jaragua-memo-discovery-seen-v1';
const validDiscoveryModes=['always','first','manual'];
const savedDiscoveryMode=safeStore.get(discoveryModeKey);
let discoveryMode=validDiscoveryModes.includes(savedDiscoveryMode)?savedDiscoveryMode:'first';
const savedDiscoveries=safeStore.get(discoverySeenKey);
const seenDiscoveries=new Set(Array.isArray(savedDiscoveries)?savedDiscoveries.filter(key=>typeof key==='string'):[]);
function discoveryKey(phaseId,cardId){return phaseId+':'+cardId}
function rememberDiscovery(phaseId,id){
 const key=discoveryKey(phaseId,id);
 if(!seenDiscoveries.has(key)){seenDiscoveries.add(key);safeStore.set(discoverySeenKey,[...seenDiscoveries])}
}
function shouldPresentDiscovery(phaseId,id){
 return discoveryMode==='always'||(discoveryMode==='first'&&!seenDiscoveries.has(discoveryKey(phaseId,id)));
}

const savedProgress=safeStore.get(progressKey);
const completedPhases=new Set(Array.isArray(savedProgress)?savedProgress.filter(id=>phases.some(p=>p.id===id)):[]);
// Compatibilidade com os recordes de versões anteriores.
for(const phase of phases)if(safeStore.get(phaseKey(phase.id)))completedPhases.add(phase.id);
// O total é a soma das pontuações permanentes das fases concluídas.
function totalPoints(){
 return phases.reduce((sum,phase)=>{
  const points=safeStore.get(phaseKey(phase.id))?.points;
  return sum+(Number.isFinite(points)&&points>=0?Math.floor(points):0);
 },0);
}
function updateTotalPoints(){
 const total=totalPoints().toLocaleString('pt-BR');
 for(const id of ['total-score','catalog-total-score','result-total-score','start-total-score'])$(id).textContent=total;
}
function unlocked(phase){const position=phases.indexOf(phase);return position>=0&&phases.slice(0,position).every(p=>completedPhases.has(p.id))}
function ready(phase){return Array.isArray(phase.cards)&&phase.cards.length===12&&phase.cards.every((p,i)=>p.id===i&&p.name&&p.description&&p.img)}
let currentPhase=phases[0],places=currentPhase.cards,view='start',archivePhase=null,archiveReturn='catalog',studyIndex=0,perPage=0,game=null,modalPause=false,catalogMode='archive',catalogReturn=null;
const dialog=$('modal');
let finalDiscoveryGame=null, modalInUse=false;
// Áudio compartilhado pelas seis fases. A preferência sobrevive a atualizações e reinícios.
const musicKey='jaragua-memo-music-v1';
let musicEnabled=safeStore.get(musicKey)!==false;
const phaseMusic=$('phase-music');
const flipSound=$('flip-sound');
const matchSound=$('match-sound');
const comboSounds=[2,3,4,5].map(n=>$('combo-sound-'+n));
const celebrationSounds=[matchSound,...comboSounds];
function stopFlipSounds(){
 flipSound.pause();try{flipSound.currentTime=0}catch{}
}
function stopMatchSound(){
 for(const sound of celebrationSounds){sound.pause();try{sound.currentTime=0}catch{}}
}
function playMatchSound(streak){
 stopMatchSound();
 if(!musicEnabled||gameVolume===0||document.hidden)return;
 const sound=streak<=1?matchSound:comboSounds[(streak-2)%comboSounds.length];
 try{sound.currentTime=0;const pending=sound.play();if(pending&&typeof pending.catch==='function')pending.catch(()=>{});}catch{}
}
function playFlipSound(){
 const sound=flipSound;
 if(!musicEnabled||!sound||document.hidden)return;
 try{sound.currentTime=0;const pending=sound.play();if(pending&&typeof pending.catch==='function')pending.catch(()=>{});}catch{}
}
const volumeKey='jaragua-memo-volume-v1';
const savedVolume=safeStore.get(volumeKey);
let gameVolume=typeof savedVolume==='number'&&Number.isFinite(savedVolume)?Math.max(0,Math.min(100,savedVolume)):80;
function applyVolume(){
 const value=gameVolume/100;
 for(const sound of [phaseMusic,flipSound,...celebrationSounds]){try{sound.volume=value;sound.muted=!musicEnabled||gameVolume===0;}catch{}}
 $('volume-level').value=String(gameVolume);$('volume-value').textContent=gameVolume+'%';
}
function closeVolume(){ $('volume-panel').hidden=true;$('volume-toggle').setAttribute('aria-expanded','false'); }
$('volume-toggle').onclick=()=>{const open=$('volume-panel').hidden;$('volume-panel').hidden=!open;$('volume-toggle').setAttribute('aria-expanded',String(open));if(open)$('volume-level').focus();};
$('volume-level').addEventListener('input',()=>{gameVolume=Math.max(0,Math.min(100,Number($('volume-level').value)||0));safeStore.set(volumeKey,gameVolume);applyVolume();});
document.addEventListener('click',event=>{if(!$('volume-panel').hidden&&!event.target.closest('#audio-controls'))closeVolume()});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!$('volume-panel').hidden){closeVolume();$('volume-toggle').focus();event.preventDefault()}});
applyVolume();
const sharedTrack={src:'assets/audio/violino.mp3',title:'Suspense Cinematic Violin Underscore'};
const phaseTracks=Object.fromEntries(phases.map(phase=>[phase.id,sharedTrack]));
let loadedMusicPhase=0;
function selectPhaseMusic(id){
 if(loadedMusicPhase===id)return;
 phaseMusic.pause();
 loadedMusicPhase=id;
 if(phaseTracks[id]&&!String(phaseMusic.src||'').endsWith(phaseTracks[id].src))phaseMusic.src=phaseTracks[id].src;
 updateMusicControl();
}
const speakerPath='<path d="M3 9v6h4l5 4V5L7 9z"/>';
function updateMusicControl(){
 const button=$('music-toggle');
 const state=musicEnabled?'Silenciar sons':'Ativar sons';
 button.setAttribute('aria-label',state);
 button.setAttribute('aria-pressed',String(musicEnabled));
 button.title=state+(phaseTracks[loadedMusicPhase]?' — '+phaseTracks[loadedMusicPhase].title:'');
 button.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+speakerPath+(musicEnabled?'<path d="M15 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12"/>':'<path d="m16 9 6 6m0-6-6 6"/>')+'</svg>';
}
function syncMusic(){
 if(!musicEnabled||view!=='play'||document.hidden||dialog.open)stopFlipSounds();
 if(!musicEnabled||document.hidden||view==='catalog'||view==='study'||view==='start'||view==='bibliografia')stopMatchSound();
 const shouldPlay=musicEnabled&&view==='play'&&phaseTracks[game?.phaseId]&&!game.finished&&game.started!==null&&!document.hidden&&!dialog.open;
 if(!shouldPlay){if(!phaseMusic.paused)phaseMusic.pause();return;}
 selectPhaseMusic(game.phaseId);
 if(phaseMusic.paused){
  // A reprodução começa após o clique em jogar; navegadores que bloqueiam áudio não impedem a partida.
  try{const pending=phaseMusic.play();if(pending&&typeof pending.catch==='function')pending.catch(()=>{});}catch{}
 }
}
$('music-toggle').onclick=()=>{
 musicEnabled=!musicEnabled;safeStore.set(musicKey,musicEnabled);applyVolume();updateMusicControl();syncMusic();
};
updateMusicControl();

function selectNav(){
 $('start-menu').classList.toggle('active',view==='start');
 $('play-menu').classList.toggle('active',view==='play'||view==='result');
 $('collection').classList.toggle('active',view==='study'||view==='catalog');
 $('about').classList.toggle('active',view==='bibliografia');
}
let mainMenuOpen=false;
function closeMainMenu(focus=false){
 if(!mainMenuOpen)return;
 mainMenuOpen=false;
 $('navigation').classList.toggle('menu-open',false);
 $('menu-toggle').setAttribute('aria-expanded','false');
 $('menu-toggle').setAttribute('aria-label','Abrir menu');
 $('system-options').hidden=true;
 $('system').setAttribute('aria-expanded','false');
 if(focus)$('menu-toggle').focus();
}
$('menu-toggle').onclick=()=>{
 if(mainMenuOpen){closeMainMenu();return;}
 closeControlHelp();
 mainMenuOpen=true;
 $('navigation').classList.toggle('menu-open',true);
 $('menu-toggle').setAttribute('aria-expanded','true');
 $('menu-toggle').setAttribute('aria-label','Fechar menu');
};
document.addEventListener('click',event=>{
 if(!mainMenuOpen)return;
 if(!event.target.closest('#navigation, #menu-toggle'))closeMainMenu();
 else if(event.target.closest('#navigation button:not(#system)'))closeMainMenu();
});
document.addEventListener('keydown',event=>{
 if(event.key==='Escape'&&mainMenuOpen&&$('system-options').hidden){
  closeMainMenu(true);event.preventDefault();
 }
});
window.addEventListener('storage',event=>{if(event.key===null||phases.some(phase=>event.key===phaseKey(phase.id)))updateTotalPoints();if(event.key===null||event.key===volumeKey){const v=safeStore.get(volumeKey);gameVolume=typeof v==='number'&&Number.isFinite(v)?Math.max(0,Math.min(100,v)):80;applyVolume()}if(event.key===null||event.key===musicKey){musicEnabled=safeStore.get(musicKey)!==false;applyVolume();updateMusicControl();syncMusic()}});
function show(id){closeControlHelp();closeMainMenu();closeVolume();view=id;$('audio-controls').hidden=id!=='play'&&id!=='result';['start','catalog','study','play','result','bibliografia'].forEach(s=>$(s).hidden=s!==id);selectNav();syncMusic();requestAnimationFrame(()=>{if(id==='study')renderStudy();if(id==='play')fitBoard();if(id==='catalog')renderCatalog();if(id==='start')renderStart();if(id==='bibliografia')renderBibliography()});}
function archiveUnlocked(phase){return unlocked(phase)&&ready(phase)&&completedPhases.has(phase.id)}
function refreshCompleted(){
 const persisted=safeStore.get(progressKey);
 for(const phase of phases)if((Array.isArray(persisted)&&persisted.includes(phase.id))||safeStore.get(phaseKey(phase.id)))completedPhases.add(phase.id);
}
function nextPhase(){refreshCompleted();return phases.find(p=>unlocked(p)&&!completedPhases.has(p.id))||null}
function renderStart(){
 const phase=nextPhase(),active=game&&!game.finished;
 $('start-count').textContent=completedPhases.size+'/'+phases.length;
 const enabled=active||!!(phase&&ready(phase));
 const label=active?'Continuar':enabled?'Jogar':'Indisponível';
 const button=$('start-play');button.disabled=!enabled;const accessibleLabel=label+(phase?' — Fase '+phase.id:'');button.setAttribute('aria-label',accessibleLabel);button.title=accessibleLabel;
 $('start-play-label').textContent=label;
 $('start-status').textContent=active?'Fase '+game.phaseId+' em andamento · '+game.pairs+'/12 pares':!phase?'Você concluiu todas as fases. Consulte o Acervo.':ready(phase)?'Fase '+phase.id+' — '+phase.title:'Fase '+phase.id+' — '+phase.title+' · Em preparação';
 updateTotalPoints();
}
function pendingBeforeNavigation(){
 if(view==='play'&&game&&game.autoDiscovery!==null&&!dialog.open){game.autoReady=true;presentPendingDiscovery();return true}
 return false;
}
function showStart(){
 if(pendingBeforeNavigation())return;
 if(game&&!game.finished)stopClock();
 show('start');
}
function playNext(){
 if(pendingBeforeNavigation())return;
 refreshCompleted();
 if(game&&!game.finished&&completedPhases.has(game.phaseId)){if(game.pending)clearTimeout(game.pending);game=null;}
 if(!game)restoreActiveGame();
 if(game&&!game.finished){resumeGame();return}
 const phase=nextPhase();
 if(!phase||!ready(phase)){showStart();return}
 openPhase(phase,'play');
}
function renderCatalog(){
 if(view!=='catalog')return;
 refreshCompleted();
 $('catalog-title').textContent='Acervo';
 $('catalog-description').textContent='Conclua uma fase para liberar suas fichas.';
 $('catalog-count').textContent=completedPhases.size+' de '+phases.length+' concluídas';
 $('catalog-progress').style.width=(completedPhases.size/phases.length*100)+'%';
 const grid=$('phase-grid');
 grid.replaceChildren(...phases.map(phase=>{
  const available=unlocked(phase),hasCards=ready(phase),done=completedPhases.has(phase.id),canOpen=archiveUnlocked(phase);
  const button=document.createElement('button');button.type='button';button.className='phase-option';
  button.disabled=!canOpen;button.classList.add(canOpen?'available':'unavailable');
  const picture=document.createElement('div');picture.className='phase-picture';
  if(canOpen){const img=document.createElement('img');img.src=phase.cards[0].img;img.alt='';picture.append(img)}
  else {const icon=document.createElement('span');icon.className='phase-symbol';icon.textContent=available&&!hasCards?'…':'🔒';icon.setAttribute('aria-hidden','true');picture.append(icon)}
  const details=document.createElement('div');details.className='phase-details';
  const label=document.createElement('span');label.className='phase-label';label.textContent='Fase '+phase.id;
  const title=document.createElement('strong');title.className='phase-title';title.textContent=phase.title;
  const badge=document.createElement('span');badge.className='phase-status';
  badge.textContent=done?'Liberado':!available?'Bloqueado':!hasCards?'Em preparação':'Conclua a fase';
  if(done)badge.classList.add('done');
  details.append(label,title,badge);button.append(picture,details);
  button.setAttribute('aria-label','Fase '+phase.id+' — '+phase.title+' — '+badge.textContent);
  button.onclick=()=>enterArchive(phase);
  return button;
 }));
 $('catalog-note').textContent='Consulte as cartas e histórias das fases concluídas.';
 $('catalog-back').hidden=false;
 updateTotalPoints();
}
function showCatalog(){
 if(pendingBeforeNavigation())return;
 if(game&&!game.finished)stopClock();
 show('catalog');
}
function openPhase(phase,mode){
 if(mode==='archive'){enterArchive(phase);return}
 if(!unlocked(phase)||!ready(phase)||completedPhases.has(phase.id)||phase!==nextPhase())return;
 if(game&&!game.finished){if(game.phaseId===phase.id)resumeGame();return}
 currentPhase=phase;places=phase.cards;places.forEach(p=>{const img=new Image();img.src=p.img});
 startGame();
}
// Bibliografia: referências independentes do desbloqueio das cartas.
const bibGroups={'1':'Fase 1','2':'Fase 2','3':'Fase 3','4':'Fase 4','5':'Fase 5','6':'Fase 6',research:'Pesquisa complementar',credits:'Créditos e metodologia'};
let bibFilter='all',bibQuery='';
const normalizeBib=text=>String(text).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('pt-BR');
function filteredBibliography(){
 const words=normalizeBib(bibQuery).trim().split(/\s+/).filter(Boolean);
 return bibliographyEntries.filter(ref=>(bibFilter==='all'||ref.groups.includes(bibFilter))&&words.every(word=>normalizeBib([ref.citation,...ref.subjects,...ref.notes].join(' ')).includes(word)));
}
function makeBibEntry(ref){
 const item=document.createElement('article');item.className='bib-entry';
 const meta=document.createElement('div');meta.className='bib-meta';meta.textContent=ref.groups.map(g=>bibGroups[g]).join(' · ')+(ref.pending?' · Dados a confirmar':'');
 const citation=document.createElement('p');citation.className='bib-reference';
 const pre=document.createElement('span');pre.textContent=ref.lead;
 const title=document.createElement('strong');title.textContent=ref.title;
 const post=document.createElement('span');post.textContent=ref.tail;
 citation.append(pre,title,post);
 if(ref.url){
  const available=document.createElement('span');available.textContent=' Disponível em: ';
  const link=document.createElement('a');link.href=ref.url;link.target='_blank';link.rel='noopener noreferrer';link.textContent=ref.url;link.className='bib-url';link.title=ref.url;citation.append(available,link);
 }
 if(ref.access){const accessed=document.createElement('span');accessed.textContent=' Acesso em: '+ref.access+'.';citation.append(accessed)}
 else if(ref.url){const missing=document.createElement('span');missing.textContent=' Data de acesso não registrada.';citation.append(missing)}
 item.append(meta,citation);
 if(ref.notes.length){const note=document.createElement('p');note.className='bib-entry-note';note.textContent=ref.notes.join('; ');note.title=note.textContent;item.append(note)}
 return item;
}
function renderBibliography(){
 if(view!=='bibliografia')return;
 const rows=filteredBibliography(),list=$('bib-list');
 if(!rows.length){const empty=document.createElement('p');empty.className='bib-empty';empty.textContent='Nenhuma referência corresponde à busca.';list.replaceChildren(empty)}
 else list.replaceChildren(...rows.map(makeBibEntry));
 list.scrollTop=0;
 $('bib-count').textContent=rows.length+' de '+bibliographyEntries.length+' registros';
}
function showBibliography(){
 if(pendingBeforeNavigation())return;
 if(game&&!game.finished)stopClock();
 show('bibliografia');
}
$('bib-filter').addEventListener('change',()=>{bibFilter=$('bib-filter').value;renderBibliography()});
$('bib-search').addEventListener('input',()=>{bibQuery=$('bib-search').value;renderBibliography()});

function selectStartHelp(menu){
 $('start-instructions').classList.toggle('show-resources',menu);
 $('start-help-how').setAttribute('aria-pressed',String(!menu));
 $('start-help-menu').setAttribute('aria-pressed',String(menu));
}
$('start-help-how').onclick=()=>selectStartHelp(false);
$('start-help-menu').onclick=()=>selectStartHelp(true);
$('start-menu').onclick=showStart;
$('home').onclick=showStart;
$('start-play').onclick=playNext;
$('play-menu').onclick=playNext;
$('collection').onclick=showCatalog;
$('catalog-back').onclick=showStart;
function studyPageSize(){
 const w=innerWidth,h=innerHeight;
 if(w>=1040&&h>=620)return 3;
 if(w>=720&&h>=580)return 2;
 return 1;
}
const GAME_URL='https://magpe-stack.github.io/Jaragua-MEMO/';
const SHARE_ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.5 6.8-4m-6.8 7 6.8 4"/></svg>';
let sharedData=null;
function cardShareData(place){
 const label=place.name+((place.scientific||place.years)?' ('+(place.scientific||place.years)+')':'');
 return {title:label+' — Jaraguá MEMO',text:label+'\n'+place.description+'\nConheça o distrito jogando Jaraguá MEMO!',url:GAME_URL};
}
function resultShareData(){
 return {title:'Fase '+game.phaseId+' concluída — Jaraguá MEMO',text:'Concluí a fase '+game.phaseId+' — '+currentPhase.title+' no Jaraguá MEMO!\n12/12 pares · Tempo: '+$('result-time').textContent+' · Tentativas: '+$('result-moves').textContent+' · Pontos: '+$('result-score').textContent+' · Total: '+$('result-total-score').textContent+'\nVenha jogar e descobrir o Jaraguá!',url:GAME_URL,result:true,phase:game.phaseId,phaseTitle:currentPhase.title,time:$('result-time').textContent,moves:$('result-moves').textContent,points:$('result-score').textContent,total:$('result-total-score').textContent};
}
function makeShareButton(place){
 const button=document.createElement('button');button.type='button';button.className='share-card-button icon-button';button.innerHTML=SHARE_ICON;button.title='Compartilhar '+place.name;button.setAttribute('aria-label',button.title);button.onclick=()=>openShare(cardShareData(place));return button;
}
function openShare(data){
 sharedData=data;
 const message=data.text+'\n'+data.url,encoded=encodeURIComponent(message);
 $('share-preview').textContent=data.text.split('\n')[0];
 $('share-whatsapp').href='https://wa.me/?text='+encoded;
 $('share-facebook').href='https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(data.url);
 $('share-telegram').href='https://t.me/share/url?url='+encodeURIComponent(data.url)+'&text='+encodeURIComponent(data.text);
 $('share-copy-text').value=message;$('share-copy-text').hidden=true;$('share-status').textContent='';
 $('native-share').hidden=typeof navigator==='undefined'||typeof navigator.share!=='function';
 $('download-result').hidden=!data.result;
 if(!$('share-modal').open)$('share-modal').showModal();
}
$('close-share').onclick=()=>$('share-modal').close();
$('native-share').onclick=async()=>{
 if(!sharedData||typeof navigator.share!=='function')return;
 const {title,text,url}=sharedData;
 try{
  let payload={title,text,url};
  if(sharedData.result&&typeof navigator.canShare==='function'&&typeof File!=='undefined'){
   try{const raw=atob(resultImage(sharedData).toDataURL('image/png').split(',')[1]);const file=new File([Uint8Array.from(raw,c=>c.charCodeAt(0))],'Jaragua-MEMO-fase-'+sharedData.phase+'.png',{type:'image/png'});const withImage={...payload,files:[file]};if(navigator.canShare(withImage))payload=withImage;}catch{}
  }
  await navigator.share(payload);$('share-modal').close()
 }catch(e){if(e?.name!=='AbortError')$('share-status').textContent='Escolha uma rede ou copie o texto e o link.';}
};
$('copy-share').onclick=async()=>{
 if(!sharedData)return;
 const value=sharedData.text+'\n'+sharedData.url;
 try{await navigator.clipboard.writeText(value);$('share-status').textContent='Texto e link copiados.'}
 catch{$('share-copy-text').hidden=false;$('share-copy-text').focus();$('share-copy-text').select();$('share-status').textContent='Selecione e copie o texto.'}
};
function resultImage(data){
 const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1080;
 const ctx=canvas.getContext('2d');if(!ctx)throw Error('Canvas indisponível');
 ctx.fillStyle='#17382d';ctx.fillRect(0,0,1080,1080);ctx.fillStyle='#f5f3ed';ctx.fillRect(48,48,984,984);
 const logo=$('result-logo');if(logo.complete&&logo.naturalWidth)ctx.drawImage(logo,464,92,152,152);
 ctx.textAlign='center';ctx.fillStyle='#17382d';ctx.font='bold 48px system-ui';ctx.fillText('Jaraguá MEMO',540,305);
 ctx.font='bold 35px system-ui';ctx.fillText('FASE '+data.phase+' CONCLUÍDA',540,373);ctx.font='34px Georgia';ctx.fillText(data.phaseTitle,540,425);
 ctx.font='25px system-ui';ctx.fillText('12 de 12 pares encontrados',540,481);
 const stats=[['Tempo',data.time],['Tentativas',data.moves],['Pontos',data.points],['Total',data.total]];
 stats.forEach(([label,value],i)=>{const x=90+(i%2)*455,y=525+Math.floor(i/2)*145;ctx.fillStyle='#e1eadc';ctx.fillRect(x,y,445,132);ctx.fillStyle='#52705a';ctx.font='26px system-ui';ctx.fillText(label,x+222,y+38);ctx.fillStyle='#17382d';ctx.font='bold 48px system-ui';ctx.fillText(value,x+222,y+95)});
 ctx.fillStyle='#285445';ctx.fillRect(90,840,900,128);ctx.fillStyle='#fff';ctx.font='bold 32px system-ui';ctx.fillText('Venha descobrir o Jaraguá!',540,888);ctx.font='26px system-ui';ctx.fillText('magpe-stack.github.io/Jaragua-MEMO/',540,938);return canvas;
}
$('download-result').onclick=()=>{
 if(!sharedData?.result)return;
 try{const a=document.createElement('a');a.download='Jaragua-MEMO-fase-'+sharedData.phase+'.png';a.href=resultImage(sharedData).toDataURL('image/png');a.click();$('share-status').textContent='Imagem preparada para salvar.'}catch{$('share-status').textContent='Não foi possível gerar a imagem. Compartilhe o texto e link.'}
};
function renderStudy(){
 if(view!=='study'||!archivePhase||!archiveUnlocked(archivePhase))return;
 const cards=archivePhase.cards;
 perPage=studyPageSize();studyIndex=Math.min(Math.floor(studyIndex/perPage)*perPage,12-perPage);
 const last=studyIndex+perPage>=cards.length;
 $('study-cards').style.setProperty('--study-cols',perPage);
 $('study-phase').textContent='FASE '+archivePhase.id+' · '+archivePhase.title.toUpperCase();
 $('study-title').textContent='Acervo: '+archivePhase.title;
 $('study-subtitle').textContent=archivePhase.id===6?'Flora registrada no Parque Estadual do Jaraguá.':archivePhase.id===5?'Fauna observada nas imediações do Parque Estadual do Jaraguá.':'Revisite as histórias das doze cartas conquistadas.';
 $('study-count').textContent=(studyIndex+1)+(perPage>1?'–'+Math.min(studyIndex+perPage,12):'')+' de 12';
 $('study-progress').style.width=((studyIndex+perPage)/12*100)+'%';
 $('study-cards').replaceChildren(...cards.slice(studyIndex,studyIndex+perPage).map(p=>{
 const article=document.createElement('article');article.className='study-card';
 const photo=document.createElement('div');photo.className='study-photo';const img=document.createElement('img');img.src=p.img;img.alt=p.name;photo.append(img);
 const copy=document.createElement('div');copy.className='study-copy';
 const h=document.createElement('h2');h.textContent=p.name;const heading=document.createElement('div');heading.className='study-heading';heading.append(h,makeShareButton(p));
 if(p.years||p.scientific){const dates=document.createElement('p');dates.className=p.scientific?'person-years scientific-name':'person-years';dates.textContent=p.scientific||p.years;copy.append(heading,dates)}
 const desc=document.createElement('p');desc.textContent=p.description;
 const kind=document.createElement('p');kind.className='kind';kind.textContent=p.kind;if(!p.years&&!p.scientific)copy.append(heading);copy.append(desc,kind);article.append(photo,copy);return article;
 }));
 $('prev').textContent=studyIndex===0?'Voltar':'Anterior';$('prev').disabled=false;
 $('next').textContent=last?'Voltar':'Próximo';
 const dots=$('dots');dots.replaceChildren();
 for(let i=0;i<12;i+=perPage){const b=document.createElement('button');b.className='dot'+(i===studyIndex?' active':'');b.setAttribute('aria-label','Cartas '+(i+1)+' a '+Math.min(i+perPage,12));b.setAttribute('aria-current',i===studyIndex?'page':'false');b.onclick=()=>{studyIndex=i;renderStudy()};dots.append(b)}
}
function leaveArchive(){showCatalog()}
$('prev').onclick=()=>{if(studyIndex===0){leaveArchive();return}studyIndex=Math.max(0,studyIndex-perPage);renderStudy()};
$('next').onclick=()=>{if(studyIndex+perPage<12){studyIndex+=perPage;renderStudy()}else leaveArchive()};
function enterArchive(phase,returnTo='catalog'){
 if(!archiveUnlocked(phase))return;
 if(game&&!game.finished)stopClock();archivePhase=phase;archiveReturn=returnTo;studyIndex=0;show('study');
}
$('view-acervo').onclick=showCatalog;
$('continue-game').onclick=playNext;
function shuffled(){const list=places.flatMap(p=>[p.id,p.id]);for(let i=list.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[list[i],list[j]]=[list[j],list[i]]}return list;}
function fmt(ms){const s=Math.floor(ms/1000);return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}
function elapsed(){return game?game.elapsed+(game.started===null?0:performance.now()-game.started):0}
function stopClock(){if(game&&game.started!==null){game.elapsed=elapsed();game.started=null;updateStats()}saveActiveGame();syncMusic()}
function startClock(){if(game&&!game.finished&&game.autoDiscovery===null&&game.started===null&&!document.hidden&&!dialog.open)game.started=performance.now();syncMusic()}
function updateStats(){if(!game)return;$('pairs').textContent=game.pairs+'/12';$('time').textContent=fmt(elapsed());$('moves').textContent=game.moves;$('score').textContent=Math.max(0,game.pairs*100-(game.moves-game.pairs)*10)}
setInterval(()=>{if(game&&game.started!==null)updateStats()},250);
setInterval(()=>{if(game&&game.started!==null)saveActiveGame()},1000);
function saveActiveGame(){
 refreshCompleted();
 if(!game||game.finished||completedPhases.has(game.phaseId))return;
 safeStore.set(activeGameKey,{phaseId:game.phaseId,deck:game.deck,open:game.open.length===1?game.open:[],discoveries:game.discoveries,streak:game.streak,moves:game.moves,elapsed:Math.round(elapsed()),historyCursor:game.historyCursor,autoDiscovery:game.autoDiscovery});
}
function restoreActiveGame(){
 const saved=safeStore.get(activeGameKey),phase=nextPhase();
 if(!saved||!phase||!ready(phase)||saved.phaseId!==phase.id)return false;
 if(!Array.isArray(saved.deck)||saved.deck.length!==24||phase.cards.some(p=>saved.deck.filter(id=>id===p.id).length!==2))return false;
 const discoveries=Array.isArray(saved.discoveries)?[...new Set(saved.discoveries.filter(id=>Number.isInteger(id)&&id>=0&&id<12))]:[];
 if(discoveries.length>=12)return false;
 const matched=new Set(saved.deck.flatMap((id,i)=>discoveries.includes(id)?[i]:[]));
 const open=Array.isArray(saved.open)&&saved.open.length===1&&Number.isInteger(saved.open[0])&&saved.open[0]>=0&&saved.open[0]<24&&!matched.has(saved.open[0])?saved.open:[];
 const autoDiscovery=discoveries.includes(saved.autoDiscovery)&&shouldPresentDiscovery(phase.id,saved.autoDiscovery)?saved.autoDiscovery:null;
 currentPhase=phase;places=phase.cards;
 const streak=Number.isInteger(saved.streak)&&saved.streak>=0&&saved.streak<=discoveries.length?saved.streak:(saved.moves===discoveries.length?discoveries.length:0);
 game={phaseId:phase.id,deck:saved.deck,streak,open,matched,pairs:discoveries.length,moves:Math.max(discoveries.length,Number.isFinite(saved.moves)?Math.floor(saved.moves):0),elapsed:Math.max(0,Number.isFinite(saved.elapsed)?saved.elapsed:0),started:null,pending:null,locked:autoDiscovery!==null,finished:false,discoveries,historyCursor:Number.isInteger(saved.historyCursor)&&saved.historyCursor>=0?saved.historyCursor:0,autoDiscovery,autoReady:autoDiscovery!==null};
 renderGameBoard();return true;
}
function startGame(){
 if(!ready(currentPhase)||!unlocked(currentPhase)||completedPhases.has(currentPhase.id)||currentPhase!==nextPhase())return;
 if(game&&!game.finished){resumeGame();return}
 if(game?.pending)clearTimeout(game.pending);
 stopFlipSounds();stopMatchSound();phaseMusic.pause();selectPhaseMusic(currentPhase.id);try{phaseMusic.currentTime=0}catch{}
 game={phaseId:currentPhase.id,deck:shuffled(),streak:0,open:[],matched:new Set(),pairs:0,moves:0,elapsed:0,started:null,pending:null,locked:false,finished:false,discoveries:[],historyCursor:0,autoDiscovery:null,autoReady:false};
 saveActiveGame();renderGameBoard();show('play');startClock();requestAnimationFrame(fitBoard);
}
function renderGameBoard(){
 $('game-phase').textContent='FASE '+currentPhase.id+(currentPhase.id===5?' · PARQUE ESTADUAL DO JARAGUÁ':'');$('game-title').textContent=currentPhase.title;
 const board=$('board');board.replaceChildren();
 game.deck.forEach((id,i)=>{
 const b=document.createElement('button');b.type='button';b.className='tile';b.setAttribute('aria-label','Carta '+(i+1)+' virada para baixo');
 const flip=document.createElement('span');flip.className='flip';const back=document.createElement('span');back.className='side back';back.innerHTML='<span class="brand-mark" aria-hidden="true"><i></i></span>';const front=document.createElement('span');front.className='side front';const img=document.createElement('img');img.src=places[id].img;img.alt='';img.draggable=false;front.append(img);flip.append(back,front);b.append(flip);b.addEventListener('click',()=>choose(i));board.append(b);
 });
 for(const i of game.matched)setTile(i,'matched');for(const i of game.open)setTile(i,'open');
 $('game-message').textContent=game.open.length?'Encontre outra carta igual.':'Vire duas cartas para encontrar um par.';$('discover').disabled=!game.discoveries.length;$('discover').setAttribute('aria-label',game.discoveries.length?'Consultar próxima história descoberta':'História (disponível após encontrar um par)');updateStats();
}
function resumeGame(){if(!game||game.finished||completedPhases.has(game.phaseId))return;show('play');if(!presentPendingDiscovery())startClock();}
function setTile(i,state){
 const tile=$('board').children[i],place=places[game.deck[i]];
 tile.classList.toggle('open',state==='open');tile.classList.toggle('matched',state==='matched');
 tile.setAttribute('aria-label','Carta '+(i+1)+': '+(state==='down'?'virada para baixo':place.name+(state==='matched'?', par encontrado. Consultar história':'')));
 tile.title=state==='matched'?'Conhecer a história: '+place.name:'';
}
function choose(i){
 refreshCompleted();
 if(game&&!game.finished&&completedPhases.has(game.phaseId)){if(game.pending)clearTimeout(game.pending);game=null;showStart();return;}
 if(view!=='play'||modalInUse||dialog.open||!game||game.finished||completedPhases.has(game.phaseId)||game.locked)return;
 if(game.matched.has(i)){openDiscovery(game.deck[i]);return}
 if(game.open.includes(i))return;
 game.open.push(i);setTile(i,'open');playFlipSound();
 if(game.open.length===1){$('game-message').textContent='Encontre outra carta igual.';saveActiveGame();return}
 game.moves++;const [a,b]=game.open;
 if(game.deck[a]===game.deck[b]){
 game.streak++;playMatchSound(game.streak);
 game.matched.add(a);game.matched.add(b);game.pairs++;setTile(a,'matched');setTile(b,'matched');game.open=[];
 const place=places[game.deck[a]];game.discoveries.push(place.id);$('game-message').textContent=(game.streak>1?'Combo ×'+game.streak+' · ':'')+'Par encontrado: '+place.name+'.';
 $('discover').disabled=false;$('discover').setAttribute('aria-label','Consultar próxima história descoberta');
 updateStats();
 const completed=game.pairs===12;
 if(completed){game.locked=true;stopClock();game.finished=true;prepareResult()}
 if(shouldPresentDiscovery(game.phaseId,place.id)){
  // The reveal and educational interlude never count against the player's time.
  game.locked=true;game.autoDiscovery=place.id;game.autoReady=false;stopClock();
  const matchedGame=game;
  setTimeout(()=>{
   if(game!==matchedGame||matchedGame.autoDiscovery!==place.id)return;
   matchedGame.autoReady=true;presentPendingDiscovery();
  },520);
 }else if(completed){
  const finished=game;
  setTimeout(()=>{if(game===finished&&view==='play')show('result')},420);
 }
 }else{
 game.streak=0;stopMatchSound();game.locked=true;$('game-message').textContent='Não foi dessa vez. Tente outro par.';updateStats();
 const g=game;game.pending=setTimeout(()=>{if(game!==g)return;setTile(a,'down');setTile(b,'down');g.open=[];g.locked=false;g.pending=null;saveActiveGame()},850);
 }
 saveActiveGame();
}
function presentPendingDiscovery(){
 if(view!=='play'||modalInUse||dialog.open||!game||game.autoDiscovery===null||!game.autoReady)return false;
 const id=game.autoDiscovery;game.autoDiscovery=null;game.autoReady=false;game.locked=game.finished;
 openDiscovery(id,true);saveActiveGame();
 return true;
}
function renderDiscoveryCard(place){
 $('modal-title').textContent=place.name;
 $('share-card').hidden=false;$('share-card').onclick=()=>openShare(cardShareData(place));
 rememberDiscovery(game.phaseId,place.id);
 const card=document.createElement('div');card.className='discovery-card';
 const img=document.createElement('img');img.className='discovery-image';img.src=place.img;img.alt=place.name+' — '+place.kind;
 const copy=document.createElement('div');copy.className='discovery-copy';
 if(place.years||place.scientific){const dates=document.createElement('p');dates.className=place.scientific?'person-years scientific-name':'person-years';dates.textContent=place.scientific||place.years;copy.append(dates)}
 const desc=document.createElement('p');desc.textContent=place.description;
 const kind=document.createElement('p');kind.className='kind';kind.textContent=place.kind;
 copy.append(desc,kind);card.append(img,copy);$('modal-content').replaceChildren(card);
}
const discoveryIcons={
 previous:'<path d="m15 18-6-6 6-6"/>',
 next:'<path d="m9 18 6-6-6-6"/>',
 settings:'<circle cx="12" cy="12" r="3"/><path d="M10.15 4.42L10.51 2.11L13.49 2.11L13.85 4.42L16.05 5.33L17.93 3.95L20.05 6.07L18.67 7.95L19.58 10.15L21.89 10.51L21.89 13.49L19.58 13.85L18.67 16.05L20.05 17.93L17.93 20.05L16.05 18.67L13.85 19.58L13.49 21.89L10.51 21.89L10.15 19.58L7.95 18.67L6.07 20.05L3.95 17.93L5.33 16.05L4.42 13.85L2.11 13.49L2.11 10.51L4.42 10.15L5.33 7.95L3.95 6.07L6.07 3.95L7.95 5.33Z"/>',
 exit:'<path d="M8 7h8a4 4 0 0 1 4 3.2l1.6 6.1a2.4 2.4 0 0 1-4 2.3L14.7 16H9.3l-2.9 2.6a2.4 2.4 0 0 1-4-2.3L4 10.2A4 4 0 0 1 8 7ZM8 10v4m-2-2h4m5 1h.01m3-3h.01"/>',
 result:'<path d="M8 21h8M12 17v4M7 4h10v7a5 5 0 0 1-10 0zM7 6H3v2a4 4 0 0 0 4 4m10-6h4v2a4 4 0 0 1-4 4"/>'
};
const questionIcon='<circle cx="12" cy="12" r="9"/><path d="M9.4 9a2.7 2.7 0 1 1 4.4 2.1c-1.1.9-1.8 1.3-1.8 2.9M12 17h.01"/>';
const iconMarkup=path=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+path+'</svg>';
let activeDiscoveryHelp=null;
function closeDiscoveryHelp(){
 if(activeDiscoveryHelp)activeDiscoveryHelp.setAttribute('aria-expanded','false');
 activeDiscoveryHelp=null;$('discovery-tip').hidden=true;
}
function discoveryControl(key,label,description,action,primary=false){
 const group=document.createElement('div');group.className='discovery-control';
 const button=document.createElement('button');button.type='button';
 button.className='discovery-icon button '+(primary?'primary':'secondary');
 button.innerHTML=iconMarkup(discoveryIcons[key]);
 button.setAttribute('aria-label',label);button.title=label;
 button.onclick=()=>{closeDiscoveryHelp();action()};
 const help=document.createElement('button');help.type='button';help.className='discovery-help control-help';
 help.innerHTML=iconMarkup(questionIcon);help.title=description;
 help.setAttribute('aria-label','Ajuda: '+label);help.setAttribute('aria-expanded','false');help.setAttribute('aria-controls','discovery-tip');
 help.onclick=()=>{
  const same=activeDiscoveryHelp===help;closeDiscoveryHelp();if(same)return;
  activeDiscoveryHelp=help;help.setAttribute('aria-expanded','true');
  $('discovery-tip').textContent=description;$('discovery-tip').hidden=false;
 };
 group.append(button,help);return group;
}
document.addEventListener('click',event=>{
 if(activeDiscoveryHelp&&!event.target.closest('.discovery-help, #discovery-tip'))closeDiscoveryHelp();
});
dialog.addEventListener('cancel',event=>{
 if(activeDiscoveryHelp){event.preventDefault();const trigger=activeDiscoveryHelp;closeDiscoveryHelp();trigger.focus();}
});
const cardSettingsDialog=$('card-settings-modal');
function openCardSettings(){
 if(!dialog.open||cardSettingsDialog.open)return;
 closeDiscoveryHelp();
 $('card-settings-body').replaceChildren(buildDiscoverySettings());
 cardSettingsDialog.showModal();
}
$('close-card-settings').onclick=$('back-card-settings').onclick=()=>cardSettingsDialog.close();
function openDiscovery(id,automatic=false){
 if(view!=='play'||modalInUse||dialog.open||!game||(!automatic&&(game.finished||game.locked))||!Array.from(game.matched).some(i=>game.deck[i]===id))return;
 const place=places.find(p=>p.id===id);if(!place)return;
 const currentGame=game;
 const discovered=currentGame.discoveries.slice();
 let index=discovered.indexOf(id);
 if(index<0)return;
 openModal(place.name);
 if(automatic){modalPause=!game.finished;finalDiscoveryGame=game.finished?game:null;}
 renderDiscoveryCard(place);
 if(discovered.length>1){
  const change=direction=>{
   if(game!==currentGame||!dialog.open)return;
   index=(index+direction+discovered.length)%discovered.length;
   const nextPlace=places.find(p=>p.id===discovered[index]);
   if(!nextPlace)return;
   // Renderiza na mesma janela: não reinicia o cronômetro nem altera o resultado.
   renderDiscoveryCard(nextPlace);
   currentGame.historyCursor=index+1;saveActiveGame();
  };
  $('modal-actions').append(
   discoveryControl('previous','Voltar à ficha anterior','Reveja a ficha anterior na ordem das descobertas.',()=>change(-1)),
   discoveryControl('next','Próxima ficha','Avance para a próxima ficha descoberta.',()=>change(1))
  );
 }
 $('modal-actions').append(
  discoveryControl('settings','Configurações das fichas','Escolha quando as fichas históricas aparecem automaticamente.',openCardSettings),
  discoveryControl(game.finished?'result':'exit',game.finished?'Ver resultado':'Voltar ao jogo',game.finished?'Feche a ficha e veja o resultado da fase.':'Feche a ficha e retome a partida.',()=>dialog.close(),true)
 );
 return true;
}
$('discover').onclick=()=>{
 if(!game?.discoveries.length)return;
 const index=game.historyCursor%game.discoveries.length;
 if(openDiscovery(game.discoveries[index])){game.historyCursor=index+1;saveActiveGame();}
};
// Ajuda contextual por toque ou teclado, sem acionar ou redimensionar a partida.
const controlHelp = {
 discover: 'História: percorra as fichas dos pares encontrados, na ordem da descoberta. Use Voltar e Próximo na ficha.',
 pause: 'Pausar: interrompa temporariamente a partida e o cronômetro.'
};
let activeControlHelp=null;
function closeControlHelp(){
 if(!activeControlHelp)return;
 $('help-'+activeControlHelp).setAttribute('aria-expanded','false');
 $('control-tip').hidden=true;activeControlHelp=null;
}
for(const [id,description] of Object.entries(controlHelp)){
 $('help-'+id).onclick=()=>{
  const same=activeControlHelp===id;
  closeControlHelp();if(same)return;
  activeControlHelp=id;$('control-tip').textContent=description;
  $('control-tip').hidden=false;$('help-'+id).setAttribute('aria-expanded','true');
 };
}
document.addEventListener('click',event=>{
 if(activeControlHelp&&!event.target.closest('.game-controls .control-help, .control-tip'))closeControlHelp();
});
document.addEventListener('keydown',event=>{
 if(event.key==='Escape'&&activeControlHelp){
  const trigger=$('help-'+activeControlHelp);closeControlHelp();trigger.focus();event.preventDefault();
 }
});
function fitBoard(){
 if(view!=='play')return;
 const zone=$('board-zone'),w=zone.clientWidth,h=zone.clientHeight;
 if(w<1||h<1)return;
 const gap=w<=600||h<=480?4:Math.max(4,Math.min(12,Math.floor(Math.min(w,h)*.018)));
 let best={size:0,cols:4};
 let candidates=w<h?[4,3,6,2,8,12]:[6,8,4,12,3,24];
 for(const cols of candidates){const rows=24/cols,size=Math.floor(Math.min((w-gap*(cols-1))/cols,(h-gap*(rows-1))/rows));if(size>best.size)best={size,cols}}
 const board=$('board');board.style.setProperty('--cols',best.cols);board.style.setProperty('--gap',gap+'px');board.style.setProperty('--card',Math.max(1,best.size)+'px');
}
new ResizeObserver(()=>{if(view==='play')fitBoard()}).observe($('board-zone'));
let resizeID;window.addEventListener('resize',()=>{clearTimeout(resizeID);resizeID=setTimeout(()=>{if(view==='study')renderStudy();if(view==='play')fitBoard()},80)});
function prepareResult(){
 if(!game?.finished)return;
 const key=phaseKey(game.phaseId),points=Math.max(0,1200-(game.moves-12)*10),best=safeStore.get(key),time=Math.round(game.elapsed);
 if(!best)safeStore.set(key,{points,time,moves:game.moves});
 updateTotalPoints();
 completedPhases.add(game.phaseId);safeStore.set(progressKey,[...completedPhases]);safeStore.set(activeGameKey,null);
 $('result-phase').textContent='FASE '+game.phaseId+' CONCLUÍDA';
 $('result-description').textContent='Você encontrou os 12 pares da fase '+currentPhase.title+'.';
 $('share-result').onclick=()=>openShare(resultShareData());
 $('result-time').textContent=fmt(time);$('result-moves').textContent=game.moves;$('result-score').textContent=points;
 const following=phases[phases.indexOf(currentPhase)+1];
 $('continue-game').hidden=!following||!ready(following);
 $('record').textContent='Acervo desta fase liberado. '+(following?'Fase '+following.id+' desbloqueada.'+(ready(following)?'':' Conteúdo em preparação.'):'Todas as fases foram concluídas!');
}
function modalButton(label,fn,primary=true){const b=document.createElement('button');b.className='button '+(primary?'primary':'secondary');b.textContent=label;b.onclick=fn;return b}
function openModal(title){
 closeControlHelp();closeDiscoveryHelp();closeMainMenu();closeVolume();$('share-card').hidden=true;
 modalPause=view==='play'&&game&&!game.finished&&game.started!==null;
 if(modalPause)stopClock();
 $('modal-title').textContent=title;$('modal-content').replaceChildren();$('modal-actions').replaceChildren();modalInUse=true;stopFlipSounds();if(!dialog.open)dialog.showModal();
}
function openMessage(title,message){openModal(title);const p=document.createElement('p');p.textContent=message;$('modal-content').append(p);$('modal-actions').append(modalButton('Entendi',()=>dialog.close()))}
$('close-modal').onclick=()=>dialog.close();
dialog.addEventListener('close',()=>{
 $('share-card').hidden=true;closeDiscoveryHelp();if(cardSettingsDialog.open)cardSettingsDialog.close();
 const resume=modalPause, finished=finalDiscoveryGame;
 modalPause=false;finalDiscoveryGame=null;modalInUse=false;
 if(finished&&game===finished&&view==='play'){show('result');return}
 if(presentPendingDiscovery())return;
 if(resume&&view==='play')startClock();
});
$('pause').onclick=()=>{openModal('Partida pausada');const p=document.createElement('p');p.textContent='Seu tempo está pausado. Retome quando estiver pronto.';$('modal-content').append(p);$('modal-actions').append(modalButton('Retomar',()=>dialog.close()))};
function buildDiscoverySettings(){
 const group=document.createElement('fieldset');group.className='discovery-settings';
 const legend=document.createElement('legend');legend.textContent='Fichas históricas';group.append(legend);
 const choices=[
  ['always','Sempre apresentar','Ao encontrar qualquer par.'],
  ['first','Apenas na primeira descoberta','Uma vez por ficha; depois, consulte ao clicar.'],
  ['manual','Somente ao clicar','Clique no par encontrado ou em História para rever as fichas em sequência.']
 ];
 for(const [value,title,detail] of choices){
  const label=document.createElement('label');label.className='discovery-choice';
  const input=document.createElement('input');input.type='radio';input.name='discovery-mode';input.value=value;input.checked=discoveryMode===value;
  input.addEventListener('change',()=>{if(input.checked){discoveryMode=value;safeStore.set(discoveryModeKey,value)}});
  const copy=document.createElement('span');const strong=document.createElement('strong');strong.textContent=title;
  const caption=document.createElement('small');caption.textContent=detail;copy.append(strong,caption);
  label.append(input,copy);group.append(label);
 }
 return group;
}
$('settings').onclick=()=>{
 openModal('Configurações');
 $('modal-content').append(buildDiscoverySettings());
 $('modal-actions').append(modalButton('Fechar',()=>dialog.close()));
};
// Ficha técnica: uma única composição em telas amplas e abas em telas compactas.
const ABOUT_WEBSITE='https://jaraguapost.substack.com/';
const technicalReady=phases.filter(ready),technicalPlaces=technicalReady.reduce((total,phase)=>total+phase.cards.length,0);
const technicalSections=[
 {tab:'Projeto',blocks:[
  {title:'Desenvolvimento',lines:[['Idealização e desenvolvimento','Magpe Stack'],['Desenvolvimento assistido','ChatGPT, da OpenAI']]},
  {title:'Créditos editoriais',lines:[['Editor-chefe','jornalista Marinaldo Gomes Pedrosa']],links:[['Website Jaraguá Post',ABOUT_WEBSITE]]},
  {title:'Links oficiais',links:[['Aplicativo oficial',GAME_URL],['Código-fonte','https://github.com/magpe-stack/Jaragua-MEMO'],['README','https://github.com/magpe-stack/Jaragua-MEMO/blob/main/README.md']]}
 ]},
 {tab:'Conteúdo',blocks:[
  {title:'Proposta educativa',text:'Jogo da memória sobre a história, a cultura, o patrimônio, a fauna e a flora do distrito do Jaraguá, um dos 96 distritos de São Paulo. '+technicalReady.length+' fases disponíveis, com '+technicalPlaces+' fichas educativas e '+technicalPlaces*2+' cartas ao todo.'},
  {title:'Ilustrações',text:'Representações artísticas aproximadas geradas com IA; não são fotografias ou documentos históricos autênticos. Retratos e reconstruções hipotéticas são distinguidos nas fichas. Fauna e flora representam organismos registrados no Parque Estadual do Jaraguá e imediações; as imagens são ilustrações, não fotografias de campo.'},
 ]},
 {tab:'Áudio',blocks:[
  {title:'Trilha sonora',lines:[['Fases 1 a 6','Suspense Cinematic Violin Underscore — Farran_ez']],text:'Gravação fornecida pelo editor, adaptada em volume, equalização e transições para reprodução em loop.'},
  {title:'Efeitos sonoros',lines:[['Virada de carta','Bloop 2 — Floraphonic'],['Primeiro acerto','youpi — breizhizou29 (Freesound)'],['Combos','Quatro exclamações — SoundDino']],text:'Gravações fornecidas pelo editor. Um erro reinicia a sequência; os combos não alteram os pontos. Trilha em volume inferior aos efeitos. Créditos e condições de uso na Bibliografia; autoria individual das exclamações não informada.',links:[['Licença dos áudios Pixabay','https://pixabay.com/service/license-summary/'],['SoundDino — condições de uso','https://sounddino.com/pt/']]},
  {title:'Licença e direitos',text:'Uso gratuito para jogar e instalar. Licença proprietária; não é uma licença de código aberto. Todos os direitos reservados, respeitados os direitos de terceiros e as exceções legais.',links:[['Licença de uso','LICENSE.txt']]}
 ]},
 {tab:'Sistema',blocks:[
  {title:'Tecnologia',lines:[['Plataforma','PWA responsivo (HTML, CSS e JavaScript)'],['Disponibilidade','Instalação e funcionamento offline após cache inicial'],['Idioma','Português do Brasil']]},
  {title:'Privacidade',text:'A partida, as pontuações e preferências ficam no armazenamento local deste navegador. Sem cadastro ou banco de dados próprio. Verificações de atualização e links externos, inclusive compartilhamento, podem realizar conexões pela internet.'},
  {title:'Como jogar',text:'Use o joystick em Iniciar. Encontre 12 pares por fase, consulte as fichas e avance. Cada par vale 100 pontos; cada erro desconta 10. Uma única partida por fase, com salvamento automático.'}
 ]}
];
function technicalElement(tag,className,text){
 const node=document.createElement(tag);
 if(className)node.className=className;
 if(text!==undefined)node.textContent=text;
 return node;
}
function technicalLink(label,url){
 const a=technicalElement('a','',label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;
}
function renderAbout(){
 const body=$('modal-content');body.replaceChildren();
 const sheet=technicalElement('div','technical-sheet');
 const identity=technicalElement('div','tech-identity');
 const logo=technicalElement('img','tech-logo');logo.src='icons/icon-192.png';logo.alt='Logo do Jaraguá MEMO';
 const identityCopy=technicalElement('div','tech-identity-copy');
 const brand=technicalElement('div','tech-brand');brand.append(technicalElement('strong','','Jaraguá MEMO'),technicalElement('span','tech-version','v'+JARAGUA_VERSION));
 identityCopy.append(brand,technicalElement('p','tech-subtitle','Jogo educativo da memória • História, patrimônio e biodiversidade do Jaraguá'));
 identity.append(logo,identityCopy);
 const tabs=technicalElement('div','tech-tabs');tabs.setAttribute('aria-label','Seções da ficha técnica');
 const pages=technicalElement('div','tech-pages');
 const buttons=[],panels=[];
 function select(index){
  buttons.forEach((button,i)=>{button.setAttribute('aria-pressed',String(index===i));button.classList.toggle('active',index===i)});
  panels.forEach((panel,i)=>panel.classList.toggle('active',index===i));
 }
 technicalSections.forEach((section,index)=>{
  const tab=technicalElement('button','tech-tab',section.tab);tab.type='button';tab.onclick=()=>select(index);tab.setAttribute('aria-controls','tech-panel-'+index);tabs.append(tab);buttons.push(tab);
  const panel=technicalElement('section','tech-panel');panel.id='tech-panel-'+index;panel.setAttribute('aria-label',section.tab);panels.push(panel);
  section.blocks.forEach(block=>{
   const box=technicalElement('div','tech-block');box.append(technicalElement('h3','',block.title));
   if(block.lines)block.lines.forEach(([label,value])=>{const p=technicalElement('p','tech-line');p.append(technicalElement('strong','',label+': '),technicalElement('span','',value));box.append(p)});
   if(block.text)box.append(technicalElement('p','',block.text));
   if(block.links){const links=technicalElement('div','tech-links');block.links.forEach(([label,url])=>links.append(technicalLink(label,url)));box.append(links)}
   panel.append(box);
  });
  pages.append(panel);
 });
 select(0);
 const copyright=technicalElement('div','tech-copyright');copyright.append(technicalElement('strong','','© 2026 — Magpe Stack'),technicalElement('span','','Um distrito, muitas histórias.'));
 const bibliography=technicalElement('button','tech-tab tech-bibliography','Bibliografia');
 bibliography.type='button';bibliography.onclick=()=>{dialog.close();showBibliography()};
 tabs.append(bibliography);
 sheet.append(identity,tabs,pages,copyright);body.append(sheet);
}
$('about').onclick=()=>{openModal('Sobre o Jaraguá MEMO');renderAbout()};
$('fullscreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{openMessage('Tela cheia','Seu navegador não permite tela cheia neste momento. O jogo continua ajustado à área disponível.')}};
function updateFullscreen(){
 const active=!!document.fullscreenElement,button=$('fullscreen');
 button.setAttribute('aria-pressed',String(active));button.setAttribute('aria-label',active?'Sair da tela cheia':'Tela cheia');button.title=active?'Sair da tela cheia':'Tela cheia';
}
document.addEventListener('fullscreenchange',updateFullscreen);updateFullscreen();
// Mantém o controle visível; navegadores sem API recebem a explicação ao clicar.

document.addEventListener('visibilitychange',()=>{if(view==='play'&&game&&!game.finished){if(document.hidden)stopClock();else if(!dialog.open)startClock()}syncMusic()});
window.addEventListener('pagehide',()=>{saveActiveGame();phaseMusic.pause();stopFlipSounds();stopMatchSound()});
places.forEach(p=>{const img=new Image();img.src=p.img});
restoreActiveGame();renderStart();selectNav();updateTotalPoints();
if(typeof location!=='undefined'&&location.hash==='#bibliografia')showBibliography();
