'use strict';
const bibliographyEntries = [
  {
    "groups": [
      "research"
    ],
    "ref": "[Documento sobre Pedro Guilherme Vivan]. Scribd.",
    "url": "https://pt.scribd.com/document/839326461/1739208101-2qpf0Eka",
    "access": "",
    "notes": [
      "Fonte indicada pelo editor; autoria, título original e acesso a confirmar"
    ],
    "pending": true,
    "subjects": [
      "Pedro Guilherme Vivan"
    ],
    "citation": "[Documento sobre Pedro Guilherme Vivan]. Scribd. Disponível em: https://pt.scribd.com/document/839326461/1739208101-2qpf0Eka.",
    "lead": "[Documento sobre Pedro Guilherme Vivan]. ",
    "title": "Scribd",
    "tail": "."
  },
  {
    "groups": [
      "credits"
    ],
    "ref": "[Fotografias e retratos de referência dos personagens]. Acervos diversos, fornecidos pelo editor.",
    "url": "",
    "access": "",
    "notes": [
      "Oscar Blois, Henrique e Narciza Manzo, Cacica Jandira, Karai Poty, Padre Roberto, Germano Mathias e viajantes. Autores, datas e acervos individuais ainda não confirmados; não atribuir autenticidade às reconstruções"
    ],
    "pending": true,
    "subjects": [
      "Retratos das fases 3 e 4"
    ],
    "citation": "[Fotografias e retratos de referência dos personagens]. Acervos diversos, fornecidos pelo editor.",
    "lead": "[Fotografias e retratos de referência dos personagens]. ",
    "title": "Acervos diversos, fornecidos pelo editor",
    "tail": "."
  },
  {
    "groups": [
      "research"
    ],
    "ref": "[Informações sobre Jardim Vivan]. QuintoAndar.",
    "url": "https://www.quintoandar.com.br/regioes-atendidas/jardim-vivan-sao-paulo-sp-brasil-ek9mtr6jdo",
    "access": "",
    "notes": [
      "Fonte indicada pelo editor; metadados e conteúdo não conferidos"
    ],
    "pending": true,
    "subjects": [
      "Pedro Guilherme Vivan"
    ],
    "citation": "[Informações sobre Jardim Vivan]. QuintoAndar. Disponível em: https://www.quintoandar.com.br/regioes-atendidas/jardim-vivan-sao-paulo-sp-brasil-ek9mtr6jdo.",
    "lead": "[Informações sobre Jardim Vivan]. ",
    "title": "QuintoAndar",
    "tail": "."
  },
  {
    "groups": [
      "research"
    ],
    "ref": "[Vídeo de referência de Germano Mathias]. YouTube.",
    "url": "https://www.youtube.com/watch?v=XFDLVAfuYuY",
    "access": "",
    "notes": [
      "Link fornecido pelo editor; autoria, título original e crédito iconográfico ainda não confirmados"
    ],
    "pending": true,
    "subjects": [
      "Germano Mathias"
    ],
    "citation": "[Vídeo de referência de Germano Mathias]. YouTube. Disponível em: https://www.youtube.com/watch?v=XFDLVAfuYuY.",
    "lead": "[Vídeo de referência de Germano Mathias]. ",
    "title": "YouTube",
    "tail": "."
  },
  {
    "groups": [
      "2"
    ],
    "ref": "ADE SAMPA. Teia Pinheirinho.",
    "url": "https://adesampa.com.br/teia/work/pinheirinho/",
    "access": "",
    "notes": [],
    "pending": true,
    "subjects": [],
    "citation": "ADE SAMPA. Teia Pinheirinho. Disponível em: https://adesampa.com.br/teia/work/pinheirinho/.",
    "lead": "ADE SAMPA. ",
    "title": "Teia Pinheirinho",
    "tail": "."
  },
  {
    "groups": [
      "5"
    ],
    "ref": "AMERICAN SOCIETY OF MAMMALOGISTS. Mammal Diversity Database. Sciurus brasiliensis: Brazilian squirrel.",
    "url": "https://www.mammaldiversity.org/taxon/1006709/",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Caxinguelê"
    ],
    "citation": "AMERICAN SOCIETY OF MAMMALOGISTS. Mammal Diversity Database. Sciurus brasiliensis: Brazilian squirrel. Disponível em: https://www.mammaldiversity.org/taxon/1006709/. Acesso em: 1 jan. 2027.",
    "lead": "AMERICAN SOCIETY OF MAMMALOGISTS. Mammal Diversity Database. ",
    "title": "Sciurus brasiliensis: Brazilian squirrel",
    "tail": "."
  },
  {
    "groups": [
      "credits"
    ],
    "ref": "An exclamation of surprise from the small crowd. [S. l.]: SoundDino, [2024]. 1 arquivo sonoro (MP3).",
    "url": "https://sounddino.com/en/effects/surprise/",
    "access": "1 jan. 2027",
    "notes": [
      "Arquivo fornecido pelo editor: an-exclamation-of-surprise-from-the-small-crowd.mp3. Título e ano conforme metadados do MP3. Fonte confirmada pelo editor como SoundDino; autoria individual não informada. O catálogo declara licença gratuita para jogos e edições; efeito de combo a partir da v0.1.25, adaptado por corte de silêncio, filtragem, ajuste de volume e fades. Ano conforme metadados do arquivo, não data de publicação verificada."
    ],
    "pending": true,
    "subjects": [
      "Áudio",
      "Combos",
      "Efeitos sonoros",
      "SoundDino"
    ],
    "citation": "An exclamation of surprise from the small crowd. [S. l.]: SoundDino, [2024]. 1 arquivo sonoro (MP3). Disponível em: https://sounddino.com/en/effects/surprise/. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "An exclamation of surprise from the small crowd",
    "tail": ". [S. l.]: SoundDino, [2024]. 1 arquivo sonoro (MP3)."
  },
  {
    "groups": [
      "4"
    ],
    "ref": "ANPUH. Anais do encontro regional de 2018, p. 6.",
    "url": "https://www.encontro2018.rj.anpuh.org/resources/anais/8/1520732426_ARQUIVO_AnpuhRiodeJaneiro-Julho2018.pdf",
    "access": "31 dez. 2026",
    "notes": [],
    "pending": false,
    "subjects": [
      "Daniel Parish Kidder (1815–1891)"
    ],
    "citation": "ANPUH. Anais do encontro regional de 2018, p. 6. Disponível em: https://www.encontro2018.rj.anpuh.org/resources/anais/8/1520732426_ARQUIVO_AnpuhRiodeJaneiro-Julho2018.pdf. Acesso em: 31 dez. 2026.",
    "lead": "ANPUH. ",
    "title": "Anais do encontro regional de 2018, p",
    "tail": ". 6."
  },
  {
    "groups": [
      "3",
      "1"
    ],
    "ref": "ARQUIDIOCESE DE SÃO PAULO. Paróquia Nossa Senhora da Conceição – Jaraguá.",
    "url": "https://arquisp.org.br/regiao-brasilandia/paroquia-nossa-senhora-da-conceicao-jaragua/",
    "access": "31 dez. 2026",
    "notes": [],
    "pending": false,
    "subjects": [
      "Dona Gertrudes Galvão de Oliveira e Lacerda",
      "Ana Eufrosina de Araújo Ribeiro",
      "Lucrécia Leme de Araújo",
      "Padre Roberto Ostheimer (1930–2019)"
    ],
    "citation": "ARQUIDIOCESE DE SÃO PAULO. Paróquia Nossa Senhora da Conceição – Jaraguá. Disponível em: https://arquisp.org.br/regiao-brasilandia/paroquia-nossa-senhora-da-conceicao-jaragua/. Acesso em: 31 dez. 2026.",
    "lead": "ARQUIDIOCESE DE SÃO PAULO. ",
    "title": "Paróquia Nossa Senhora da Conceição – Jaraguá",
    "tail": "."
  },
  {
    "groups": [
      "3",
      "4",
      "1"
    ],
    "ref": "ASBRAP. A fazenda Santa Gertrudes. Revista da ASBRAP, n. 18.",
    "url": "https://www.asbrap.org.br/revista/artigos/rev18_art2.pdf",
    "access": "31 dez. 2026",
    "notes": [
      "Registro relacionado: KIDDER, Daniel P. Reminiscências de viagens e permanências no Brasil. Relato citado em Revista da ASBRAP, n. 18, p. 20"
    ],
    "pending": false,
    "subjects": [
      "Dona Gertrudes Galvão de Oliveira e Lacerda",
      "Daniel Parish Kidder (1815–1891)"
    ],
    "citation": "ASBRAP. A fazenda Santa Gertrudes. Revista da ASBRAP, n. 18. Disponível em: https://www.asbrap.org.br/revista/artigos/rev18_art2.pdf. Acesso em: 31 dez. 2026.",
    "lead": "ASBRAP. ",
    "title": "A fazenda Santa Gertrudes",
    "tail": ". Revista da ASBRAP, n. 18."
  },
  {
    "groups": [
      "3"
    ],
    "ref": "ASSEMBLEIA LEGISLATIVA DO ESTADO DE SÃO PAULO. Ícone do samba paulista é homenageado na Alesp. 2017.",
    "url": "https://www.al.sp.gov.br/noticia/?id=383524",
    "access": "31 dez. 2026",
    "notes": [
      "referência visual"
    ],
    "pending": false,
    "subjects": [],
    "citation": "ASSEMBLEIA LEGISLATIVA DO ESTADO DE SÃO PAULO. Ícone do samba paulista é homenageado na Alesp. 2017. Disponível em: https://www.al.sp.gov.br/noticia/?id=383524. Acesso em: 31 dez. 2026.",
    "lead": "ASSEMBLEIA LEGISLATIVA DO ESTADO DE SÃO PAULO. ",
    "title": "Ícone do samba paulista é homenageado na Alesp",
    "tail": ". 2017."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "BAY OF PLENTY REGIONAL COUNCIL. Cathedral bells.",
    "url": "https://www.boprc.govt.nz/environment/pests/pest-plants/climber/cathedral-bells/",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Estefânia — Sino-de-catedral"
    ],
    "citation": "BAY OF PLENTY REGIONAL COUNCIL. Cathedral bells. Disponível em: https://www.boprc.govt.nz/environment/pests/pest-plants/climber/cathedral-bells/. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "BAY OF PLENTY REGIONAL COUNCIL. Cathedral bells",
    "tail": "."
  },
  {
    "groups": [
      "4"
    ],
    "ref": "BERALDO, K. et al. Florística e aspectos fitogeográficos dos “campos” do Parque Estadual do Jaraguá, São Paulo, Brasil. Boletim de Botânica da Universidade de São Paulo, v. 36, 2018.",
    "url": "https://doi.org/10.11606/issn.2316-9052.v36ip1-22",
    "access": "31 dez. 2026",
    "notes": [],
    "pending": false,
    "subjects": [
      "Friedrich Sellow (1789–1831)",
      "Auguste François Marie Glaziou (1828–1906)",
      "Alfred Usteri (1869–1948)"
    ],
    "citation": "BERALDO, K. et al. Florística e aspectos fitogeográficos dos “campos” do Parque Estadual do Jaraguá, São Paulo, Brasil. Boletim de Botânica da Universidade de São Paulo, v. 36, 2018. Disponível em: https://doi.org/10.11606/issn.2316-9052.v36ip1-22. Acesso em: 31 dez. 2026.",
    "lead": "BERALDO, K. ",
    "title": "et al",
    "tail": ". Florística e aspectos fitogeográficos dos “campos” do Parque Estadual do Jaraguá, São Paulo, Brasil. Boletim de Botânica da Universidade de São Paulo, v. 36, 2018."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "BISHOP MUSEUM. Malvaviscus penduliflorus. Plants of Hawai'i.",
    "url": "https://plantsofhawaii.org/detail/%7BE50FD332-BE34-434D-8590-E502D6C34B9B%7D",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Hibisco-colibri",
      "Malvaviscus penduliflorus"
    ],
    "citation": "BISHOP MUSEUM. Malvaviscus penduliflorus. Plants of Hawai'i. Disponível em: https://plantsofhawaii.org/detail/%7BE50FD332-BE34-434D-8590-E502D6C34B9B%7D. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "BISHOP MUSEUM. Malvaviscus penduliflorus. Plants of Hawai'i",
    "tail": "."
  },
  {
    "groups": [
      "3"
    ],
    "ref": "BRASIL DE FATO. Morre Xeramõi Karai Poty, uma das mais importantes lideranças Guarani de São Paulo. 22 maio 2021.",
    "url": "https://www.brasildefato.com.br/2021/05/22/morre-xeramoi-karai-poty-uma-das-mais-importantes-liderancas-guarani-de-sao-paulo/",
    "access": "31 dez. 2026",
    "notes": [],
    "pending": false,
    "subjects": [
      "José Fernandes Soares — Karai Poty (c. 1940–2021)"
    ],
    "citation": "BRASIL DE FATO. Morre Xeramõi Karai Poty, uma das mais importantes lideranças Guarani de São Paulo. 22 maio 2021. Disponível em: https://www.brasildefato.com.br/2021/05/22/morre-xeramoi-karai-poty-uma-das-mais-importantes-liderancas-guarani-de-sao-paulo/. Acesso em: 31 dez. 2026.",
    "lead": "BRASIL DE FATO. ",
    "title": "Morre Xeramõi Karai Poty, uma das mais importantes lideranças Guarani de São Paulo",
    "tail": ". 22 maio 2021."
  },
  {
    "groups": [
      "2"
    ],
    "ref": "BRASIL. Ministério da Saúde. Cadastro Nacional de Estabelecimentos de Saúde: CECCO Jaraguá.",
    "url": "https://cnes2.datasus.gov.br/Exibe_Ficha_Estabelecimento.asp?VCo_Unidade=3550307534876",
    "access": "",
    "notes": [],
    "pending": true,
    "subjects": [
      "CECCO Jaraguá"
    ],
    "citation": "BRASIL. Ministério da Saúde. Cadastro Nacional de Estabelecimentos de Saúde: CECCO Jaraguá. Disponível em: https://cnes2.datasus.gov.br/Exibe_Ficha_Estabelecimento.asp?VCo_Unidade=3550307534876.",
    "lead": "BRASIL. ",
    "title": "Ministério da Saúde",
    "tail": ". Cadastro Nacional de Estabelecimentos de Saúde: CECCO Jaraguá."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "BRASIL. Portaria GM/MMA nº 1.783, de 26 de outubro de 2026.",
    "url": "https://www.in.gov.br/web/dou/-/portaria-gm/mma-n-1.783-de-26-de-outubro-de-2026-740664196",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Araucária",
      "Lista nacional de espécies ameaçadas"
    ],
    "citation": "BRASIL. Portaria GM/MMA nº 1.783, de 26 de outubro de 2026. Disponível em: https://www.in.gov.br/web/dou/-/portaria-gm/mma-n-1.783-de-26-de-outubro-de-2026-740664196. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "BRASIL. Portaria GM/MMA nº 1.783, de 26 de outubro de 2026",
    "tail": "."
  },
  {
    "groups": [
      "credits"
    ],
    "ref": "BREIZHIZOU29 (Freesound). youpi. Pixabay, 16 ago. 2022. 1 arquivo sonoro (MP3).",
    "url": "https://pixabay.com/sound-effects/people-youpi-87023/",
    "access": "31 dez. 2026",
    "notes": [
      "Publicado no Pixabay pela conta freesound_community. Arquivo fornecido pelo editor; efeito de acerto em todas as fases desde a versão 0.1.21, com ajustes de silêncio, equalização e nível."
    ],
    "pending": false,
    "subjects": [
      "Efeitos sonoros",
      "youpi"
    ],
    "citation": "BREIZHIZOU29 (Freesound). youpi. Pixabay, 16 ago. 2022. 1 arquivo sonoro (MP3). Disponível em: https://pixabay.com/sound-effects/people-youpi-87023/. Acesso em: 31 dez. 2026.",
    "lead": "BREIZHIZOU29 (Freesound). ",
    "title": "youpi",
    "tail": ". Pixabay, 16 ago. 2022. 1 arquivo sonoro (MP3)."
  },
  {
    "groups": [
      "1"
    ],
    "ref": "CADERNOS BRASILEIROS DE ARQUITETURA. [Projeto arquitetônico e paisagístico do Parque Estadual do Jaraguá]. 1986.",
    "url": "",
    "access": "",
    "notes": [
      "Referência indireta citada na pesquisa editorial; autoria, volume e páginas a confirmar"
    ],
    "pending": true,
    "subjects": [
      "Parque Estadual"
    ],
    "citation": "CADERNOS BRASILEIROS DE ARQUITETURA. [Projeto arquitetônico e paisagístico do Parque Estadual do Jaraguá]. 1986.",
    "lead": "CADERNOS BRASILEIROS DE ARQUITETURA. ",
    "title": "[Projeto arquitetônico e paisagístico do Parque Estadual do Jaraguá]",
    "tail": ". 1986."
  },
  {
    "groups": [
      "research"
    ],
    "ref": "CAMPOS, Pedro Dias de. As minas de ouro no Jaraguá. Revista do Instituto Histórico e Geográfico de São Paulo, v. 27. Conferência de 21 jun. 1929.",
    "url": "https://ihgsp.org.br/wp-content/uploads/2018/03/Vol-27.pdf",
    "access": "31 dez. 2026",
    "notes": [
      "propriedade de Manuel Preto em 1615. Conferir paginação e ano de publicação"
    ],
    "pending": false,
    "subjects": [],
    "citation": "CAMPOS, Pedro Dias de. As minas de ouro no Jaraguá. Revista do Instituto Histórico e Geográfico de São Paulo, v. 27. Conferência de 21 jun. 1929. Disponível em: https://ihgsp.org.br/wp-content/uploads/2018/03/Vol-27.pdf. Acesso em: 31 dez. 2026.",
    "lead": "CAMPOS, Pedro Dias de. ",
    "title": "As minas de ouro no Jaraguá",
    "tail": ". Revista do Instituto Histórico e Geográfico de São Paulo, v. 27. Conferência de 21 jun. 1929."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "CARVALHO, P. E. R. Embaúba-vermelha: Cecropia glazioui. In: Espécies arbóreas brasileiras. v. 4. Embrapa Florestas, 2010.",
    "url": "https://www.embrapa.br/busca-de-publicacoes/-/publicacao/1139867/embauba-vermelha-cecropia-glazioui",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Embaúba-vermelha",
      "Cecropia glaziovii"
    ],
    "citation": "CARVALHO, P. E. R. Embaúba-vermelha: Cecropia glazioui. In: Espécies arbóreas brasileiras. v. 4. Embrapa Florestas, 2010. Disponível em: https://www.embrapa.br/busca-de-publicacoes/-/publicacao/1139867/embauba-vermelha-cecropia-glazioui. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "CARVALHO, P. E. R. Embaúba-vermelha: Cecropia glazioui. In: Espécies arbóreas brasileiras. v. 4. Embrapa Florestas, 2010",
    "tail": "."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "CARVALHO, P. E. R. Pau-jacaré: Piptadenia gonoacantha. In: Espécies arbóreas brasileiras. v. 1. Brasília: Embrapa Informação Tecnológica; Colombo: Embrapa Florestas, 2003.",
    "url": "https://www.alice.cnptia.embrapa.br/alice/handle/doc/1140108",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Pau-jacaré",
      "Piptadenia gonoacantha"
    ],
    "citation": "CARVALHO, P. E. R. Pau-jacaré: Piptadenia gonoacantha. In: Espécies arbóreas brasileiras. v. 1. Brasília: Embrapa Informação Tecnológica; Colombo: Embrapa Florestas, 2003. Disponível em: https://www.alice.cnptia.embrapa.br/alice/handle/doc/1140108. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "CARVALHO, P. E. R. Pau-jacaré: Piptadenia gonoacantha. In: Espécies arbóreas brasileiras. v. 1. Brasília: Embrapa Informação Tecnológica; Colombo: Embrapa Florestas, 2003",
    "tail": "."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "CARVALHO, P. E. R. Tarumã-açu: Vitex polygama. In: Espécies arbóreas brasileiras, v. 5. Embrapa.",
    "url": "https://www.embrapa.br/busca-de-publicacoes/-/publicacao/1140598/taruma-acu-vitex-polygama",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Tarumã-do-cerrado",
      "Vitex polygama"
    ],
    "citation": "CARVALHO, P. E. R. Tarumã-açu: Vitex polygama. In: Espécies arbóreas brasileiras, v. 5. Embrapa. Disponível em: https://www.embrapa.br/busca-de-publicacoes/-/publicacao/1140598/taruma-acu-vitex-polygama. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "CARVALHO, P. E. R. Tarumã-açu: Vitex polygama. In: Espécies arbóreas brasileiras, v. 5. Embrapa",
    "tail": "."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "CAÇAPAVA (SP). Prefeitura Municipal. Beijo.",
    "url": "https://cacapava.sp.gov.br/beijo",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Beijo-turco",
      "Impatiens walleriana"
    ],
    "citation": "CAÇAPAVA (SP). Prefeitura Municipal. Beijo. Disponível em: https://cacapava.sp.gov.br/beijo. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "CAÇAPAVA (SP). Prefeitura Municipal. Beijo",
    "tail": "."
  },
  {
    "groups": [
      "research"
    ],
    "ref": "CEPLITE. Praça Pedro Guilherme Vivan.",
    "url": "https://ceplite.com.br/sp/sao-paulo/rua/praca-pedro-guilherme-vivan",
    "access": "",
    "notes": [
      "Fonte indicada pelo editor para o logradouro"
    ],
    "pending": true,
    "subjects": [
      "Pedro Guilherme Vivan"
    ],
    "citation": "CEPLITE. Praça Pedro Guilherme Vivan. Disponível em: https://ceplite.com.br/sp/sao-paulo/rua/praca-pedro-guilherme-vivan.",
    "lead": "CEPLITE. ",
    "title": "Praça Pedro Guilherme Vivan",
    "tail": "."
  },
  {
    "groups": [
      "credits"
    ],
    "ref": "chisper-message-pop-638350.mp3. [Arquivo sonoro fornecido pelo editor].",
    "url": "",
    "access": "",
    "notes": [
      "Efeito de virada das fases 2 e 4. Autor, origem e licença não confirmados; gravações de referência não incorporadas às trilhas originais",
      "Crédito histórico: material ou referência de versões anteriores; não incorporado à versão 0.1.21."
    ],
    "pending": true,
    "subjects": [],
    "citation": "chisper-message-pop-638350.mp3. [Arquivo sonoro fornecido pelo editor].",
    "lead": "chisper-message-pop-638350.mp3. ",
    "title": "[Arquivo sonoro fornecido pelo editor]",
    "tail": "."
  },
  {
    "groups": [
      "3"
    ],
    "ref": "CORREIO JUQUERY. Morreu o padre Roberto Ostheimer. 28 mar. 2019.",
    "url": "https://correiojuquery.com.br/morreu-o-padre-roberto-ostheimer/",
    "access": "31 dez. 2026",
    "notes": [],
    "pending": false,
    "subjects": [],
    "citation": "CORREIO JUQUERY. Morreu o padre Roberto Ostheimer. 28 mar. 2019. Disponível em: https://correiojuquery.com.br/morreu-o-padre-roberto-ostheimer/. Acesso em: 31 dez. 2026.",
    "lead": "CORREIO JUQUERY. ",
    "title": "Morreu o padre Roberto Ostheimer",
    "tail": ". 28 mar. 2019."
  },
  {
    "groups": [
      "research"
    ],
    "ref": "CÂMARA MUNICIPAL DE SÃO PAULO. [Emenda ao Projeto de Lei n. 536/2018].",
    "url": "https://www.saopaulo.sp.leg.br/iah/fulltext/emenda/EPL0536-2018-1262A6532.pdf",
    "access": "",
    "notes": [],
    "pending": true,
    "subjects": [
      "Pedro Guilherme Vivan"
    ],
    "citation": "CÂMARA MUNICIPAL DE SÃO PAULO. [Emenda ao Projeto de Lei n. 536/2018]. Disponível em: https://www.saopaulo.sp.leg.br/iah/fulltext/emenda/EPL0536-2018-1262A6532.pdf.",
    "lead": "CÂMARA MUNICIPAL DE SÃO PAULO. ",
    "title": "[Emenda ao Projeto de Lei n",
    "tail": ". 536/2018]."
  },
  {
    "groups": [
      "3"
    ],
    "ref": "CÂMARA MUNICIPAL DE SÃO PAULO. Manhã de Sol em São Paulo, 1925.",
    "url": "https://www.saopaulo.sp.leg.br/memoria/especial/manha-de-sol-em-sao-paulo-1925/",
    "access": "31 dez. 2026",
    "notes": [],
    "pending": false,
    "subjects": [
      "Henrique Manzo (1896–1982)"
    ],
    "citation": "CÂMARA MUNICIPAL DE SÃO PAULO. Manhã de Sol em São Paulo, 1925. Disponível em: https://www.saopaulo.sp.leg.br/memoria/especial/manha-de-sol-em-sao-paulo-1925/. Acesso em: 31 dez. 2026.",
    "lead": "CÂMARA MUNICIPAL DE SÃO PAULO. ",
    "title": "Manhã de Sol em São Paulo, 1925",
    "tail": "."
  },
  {
    "groups": [
      "research"
    ],
    "ref": "CÂMARA MUNICIPAL DE SÃO PAULO. Revista Apartes, ago. 2014, p. 26–33.",
    "url": "https://www.saopaulo.sp.leg.br/apartes-anteriores/wp-content/uploads/sites/9/2017/03/revista_APARTES_AGO14_26a33.pdf",
    "access": "31 dez. 2026",
    "notes": [
      "mineração de Manuel Preto"
    ],
    "pending": false,
    "subjects": [],
    "citation": "CÂMARA MUNICIPAL DE SÃO PAULO. Revista Apartes, ago. 2014, p. 26–33. Disponível em: https://www.saopaulo.sp.leg.br/apartes-anteriores/wp-content/uploads/sites/9/2017/03/revista_APARTES_AGO14_26a33.pdf. Acesso em: 31 dez. 2026.",
    "lead": "CÂMARA MUNICIPAL DE SÃO PAULO. ",
    "title": "Revista Apartes, ago",
    "tail": ". 2014, p. 26–33."
  },
  {
    "groups": [
      "2"
    ],
    "ref": "DADOS CRIMES SÃO PAULO. 74º DP Jaraguá (SP): crimes e endereço da delegacia.",
    "url": "https://dadoscrimesp.com.br/delegacias/74-dp-jaragua/",
    "access": "31 dez. 2026",
    "notes": [
      "Informações estatísticas são dinâmicas; recorte temporal da ficha deve ser revisto"
    ],
    "pending": false,
    "subjects": [
      "74º Distrito Policial"
    ],
    "citation": "DADOS CRIMES SÃO PAULO. 74º DP Jaraguá (SP): crimes e endereço da delegacia. Disponível em: https://dadoscrimesp.com.br/delegacias/74-dp-jaragua/. Acesso em: 31 dez. 2026.",
    "lead": "DADOS CRIMES SÃO PAULO. ",
    "title": "74º DP Jaraguá (SP): crimes e endereço da delegacia",
    "tail": "."
  },
  {
    "groups": [
      "3"
    ],
    "ref": "DICIONÁRIO CRAVO ALBIN. Germano Mathias.",
    "url": "https://dicionariompb.com.br/artista/germano-mathias/",
    "access": "31 dez. 2026",
    "notes": [
      "trajetória e datas"
    ],
    "pending": false,
    "subjects": [
      "Germano Mathias (1934–2023)"
    ],
    "citation": "DICIONÁRIO CRAVO ALBIN. Germano Mathias. Disponível em: https://dicionariompb.com.br/artista/germano-mathias/. Acesso em: 31 dez. 2026.",
    "lead": "DICIONÁRIO CRAVO ALBIN. ",
    "title": "Germano Mathias",
    "tail": "."
  },
  {
    "groups": [
      "3"
    ],
    "ref": "ESCOLA DA CIDADE. Chão coletivo: memórias, saberes e técnicas construtivas dos Guarani Mbya na Terra Indígena Jaraguá.",
    "url": "https://editora.escoladacidade.edu.br/wp-content/uploads/2023/03/chao_coletivo_memorias-saberes-e-tecnicas-construtivas-dos-guarani-mbya-na-terra-indigena-jaragua.pdf",
    "access": "31 dez. 2026",
    "notes": [],
    "pending": false,
    "subjects": [
      "José Fernandes Soares — Karai Poty (c. 1940–2021)"
    ],
    "citation": "ESCOLA DA CIDADE. Chão coletivo: memórias, saberes e técnicas construtivas dos Guarani Mbya na Terra Indígena Jaraguá. Disponível em: https://editora.escoladacidade.edu.br/wp-content/uploads/2023/03/chao_coletivo_memorias-saberes-e-tecnicas-construtivas-dos-guarani-mbya-na-terra-indigena-jaragua.pdf. Acesso em: 31 dez. 2026.",
    "lead": "ESCOLA DA CIDADE. ",
    "title": "Chão coletivo: memórias, saberes e técnicas construtivas dos Guarani Mbya na Terra Indígena Jaraguá",
    "tail": "."
  },
  {
    "groups": [
      "credits"
    ],
    "ref": "Exclamation of surprise. [S. l.]: SoundDino, [2024]. 1 arquivo sonoro (MP3).",
    "url": "https://sounddino.com/en/effects/surprise/",
    "access": "1 jan. 2027",
    "notes": [
      "Arquivo fornecido pelo editor: exclamation-of-surprise (1).mp3. Título e ano conforme metadados do MP3. Fonte confirmada pelo editor como SoundDino; autoria individual não informada. O catálogo declara licença gratuita para jogos e edições; efeito de combo a partir da v0.1.25, adaptado por corte de silêncio, filtragem, ajuste de volume e fades. Ano conforme metadados do arquivo, não data de publicação verificada."
    ],
    "pending": true,
    "subjects": [
      "Áudio",
      "Combos",
      "Efeitos sonoros",
      "SoundDino"
    ],
    "citation": "Exclamation of surprise. [S. l.]: SoundDino, [2024]. 1 arquivo sonoro (MP3). Disponível em: https://sounddino.com/en/effects/surprise/. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "Exclamation of surprise",
    "tail": ". [S. l.]: SoundDino, [2024]. 1 arquivo sonoro (MP3)."
  },
  {
    "groups": [
      "credits"
    ],
    "ref": "FARRAN_EZ. Suspense Cinematic Violin Underscore. Pixabay, 5 jun. 2026. 1 arquivo sonoro (MP3).",
    "url": "https://pixabay.com/sound-effects/musical-suspense-cinematic-violin-underscore-537498/",
    "access": "31 dez. 2026",
    "notes": [
      "Sinalizado como gerado por IA na página de origem. Arquivo fornecido pelo editor; trilha de todas as fases desde a versão 0.1.21, adaptada em nível, equalização e fades. Antes disso, serviu como referência de atmosfera."
    ],
    "pending": false,
    "subjects": [
      "Trilha sonora",
      "Violino"
    ],
    "citation": "FARRAN_EZ. Suspense Cinematic Violin Underscore. Pixabay, 5 jun. 2026. 1 arquivo sonoro (MP3). Disponível em: https://pixabay.com/sound-effects/musical-suspense-cinematic-violin-underscore-537498/. Acesso em: 31 dez. 2026.",
    "lead": "FARRAN_EZ. ",
    "title": "Suspense Cinematic Violin Underscore",
    "tail": ". Pixabay, 5 jun. 2026. 1 arquivo sonoro (MP3)."
  },
  {
    "groups": [
      "4"
    ],
    "ref": "FLORA BRASILIENSIS. Prooemium: Collectores. Von Martius, p. 57; Sellow, p. 110.",
    "url": "https://www.e-rara.ch/download/pdf/13887154.pdf",
    "access": "31 dez. 2026",
    "notes": [
      "Registro relacionado: FLORA BRASILIENSIS. Prooemium: Collectores: Sellow. p. 110"
    ],
    "pending": true,
    "subjects": [
      "Carl Friedrich Philipp von Martius (1794–1868)",
      "Friedrich Sellow (1789–1831)"
    ],
    "citation": "FLORA BRASILIENSIS. Prooemium: Collectores. Von Martius, p. 57; Sellow, p. 110. Disponível em: https://www.e-rara.ch/download/pdf/13887154.pdf. Acesso em: 31 dez. 2026.",
    "lead": "FLORA BRASILIENSIS. ",
    "title": "Prooemium: Collectores",
    "tail": ". Von Martius, p. 57; Sellow, p. 110."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "FLORA de Santa Maria revisitada: angiospermas nativas e naturalizadas. p. 25.",
    "url": "https://api.pageplace.de/preview/DT0400.9786557160657_A43849111/preview-9786557160657_A43849111.pdf",
    "access": "1 jan. 2027",
    "notes": [
      "Dados editoriais incompletos na pesquisa; verificar antes de citar formalmente."
    ],
    "pending": true,
    "subjects": [
      "Jacobínia",
      "Justicia carnea"
    ],
    "citation": "FLORA de Santa Maria revisitada: angiospermas nativas e naturalizadas. p. 25. Disponível em: https://api.pageplace.de/preview/DT0400.9786557160657_A43849111/preview-9786557160657_A43849111.pdf. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "FLORA de Santa Maria revisitada: angiospermas nativas e naturalizadas. p. 25",
    "tail": "."
  },
  {
    "groups": [
      "credits"
    ],
    "ref": "FLORAPHONIC. Bloop 2. Pixabay, 17 jan. 2024. 1 arquivo sonoro (MP3).",
    "url": "https://pixabay.com/sound-effects/film-special-effects-bloop-2-186531/",
    "access": "31 dez. 2026",
    "notes": [
      "Arquivo fornecido pelo editor: efeito de virada de todas as fases desde a versão 0.1.21. Adaptado por corte de silêncio, filtro, fade e ajuste de volume. Também serviu de referência às versões anteriores."
    ],
    "pending": false,
    "subjects": [
      "Efeitos sonoros",
      "Bloop 2"
    ],
    "citation": "FLORAPHONIC. Bloop 2. Pixabay, 17 jan. 2024. 1 arquivo sonoro (MP3). Disponível em: https://pixabay.com/sound-effects/film-special-effects-bloop-2-186531/. Acesso em: 31 dez. 2026.",
    "lead": "FLORAPHONIC. ",
    "title": "Bloop 2",
    "tail": ". Pixabay, 17 jan. 2024. 1 arquivo sonoro (MP3)."
  },
  {
    "groups": [
      "1"
    ],
    "ref": "FOLHA DA MANHÃ. [Convite para visita ao Pico do Jaraguá e Pico do Papagaio]. 4 set. 1937.",
    "url": "https://acervo.folha.com.br/index.do",
    "access": "",
    "notes": [
      "Referência indireta, citada por Marinaldo Gomes Pedrosa; título exato e página a confirmar"
    ],
    "pending": true,
    "subjects": [
      "Estrada Turística"
    ],
    "citation": "FOLHA DA MANHÃ. [Convite para visita ao Pico do Jaraguá e Pico do Papagaio]. 4 set. 1937. Disponível em: https://acervo.folha.com.br/index.do.",
    "lead": "FOLHA DA MANHÃ. ",
    "title": "[Convite para visita ao Pico do Jaraguá e Pico do Papagaio]",
    "tail": ". 4 set. 1937."
  },
  {
    "groups": [
      "3"
    ],
    "ref": "FOLHA DE S.PAULO. A cacique guarani 'mãe de todos'. 2012.",
    "url": "https://www1.folha.uol.com.br/fsp/cotidiano/29878-a-cacique-guarani-mae-de-todos.shtml",
    "access": "31 dez. 2026",
    "notes": [],
    "pending": false,
    "subjects": [],
    "citation": "FOLHA DE S.PAULO. A cacique guarani 'mãe de todos'. 2012. Disponível em: https://www1.folha.uol.com.br/fsp/cotidiano/29878-a-cacique-guarani-mae-de-todos.shtml. Acesso em: 31 dez. 2026.",
    "lead": "FOLHA DE S.PAULO. ",
    "title": "A cacique guarani 'mãe de todos'",
    "tail": ". 2012."
  },
  {
    "groups": [
      "1"
    ],
    "ref": "FOLHA DE S.PAULO. Escalada do Jaraguá não é mais aventura. 10 abr. 1964.",
    "url": "https://acervo.folha.com.br/index.do",
    "access": "",
    "notes": [
      "Citado na pesquisa de Marinaldo Gomes Pedrosa, não consultado diretamente; página a confirmar"
    ],
    "pending": true,
    "subjects": [
      "Estrada Turística"
    ],
    "citation": "FOLHA DE S.PAULO. Escalada do Jaraguá não é mais aventura. 10 abr. 1964. Disponível em: https://acervo.folha.com.br/index.do.",
    "lead": "FOLHA DE S.PAULO. ",
    "title": "Escalada do Jaraguá não é mais aventura",
    "tail": ". 10 abr. 1964."
  },
  {
    "groups": [
      "3"
    ],
    "ref": "FOLHA DE S.PAULO. Jandira Augusta Venício (1934-2012) – A cacique guarani ‘mãe de todos’. 2012.",
    "url": "https://www1.folha.uol.com.br/cotidiano/1058134-jandira-augusta-venicio-1934-2012---a-cacique-guarani-mae-de-todos.shtml",
    "access": "31 dez. 2026",
    "notes": [],
    "pending": false,
    "subjects": [
      "Cacica Jandira (1934–2012)"
    ],
    "citation": "FOLHA DE S.PAULO. Jandira Augusta Venício (1934-2012) – A cacique guarani ‘mãe de todos’. 2012. Disponível em: https://www1.folha.uol.com.br/cotidiano/1058134-jandira-augusta-venicio-1934-2012---a-cacique-guarani-mae-de-todos.shtml. Acesso em: 31 dez. 2026.",
    "lead": "FOLHA DE S.PAULO. ",
    "title": "Jandira Augusta Venício (1934-2012) – A cacique guarani ‘mãe de todos’",
    "tail": ". 2012."
  },
  {
    "groups": [
      "3"
    ],
    "ref": "FOLHA DE S.PAULO. Música: reduto de escolas, região é inspiração para sambas. 14 set. 2008.",
    "url": "https://www1.folha.uol.com.br/fsp/especial/fj1409200819.htm",
    "access": "31 dez. 2026",
    "notes": [
      "residência de Germano Mathias em Taipas desde aproximadamente 1993",
      "Registro relacionado: FOLHA DE S.PAULO. Reduto de escolas, região é inspiração para sambas. 14 set. 2008"
    ],
    "pending": false,
    "subjects": [
      "Germano Mathias (1934–2023)"
    ],
    "citation": "FOLHA DE S.PAULO. Música: reduto de escolas, região é inspiração para sambas. 14 set. 2008. Disponível em: https://www1.folha.uol.com.br/fsp/especial/fj1409200819.htm. Acesso em: 31 dez. 2026.",
    "lead": "FOLHA DE S.PAULO. ",
    "title": "Música: reduto de escolas, região é inspiração para sambas",
    "tail": ". 14 set. 2008."
  },
  {
    "groups": [
      "1"
    ],
    "ref": "FOLHA DE S.PAULO. Turismo prepara nova roupagem do Jaraguá. 31 out. 1971.",
    "url": "https://acervo.folha.com.br/index.do",
    "access": "",
    "notes": [
      "Citado na pesquisa de Marinaldo Gomes Pedrosa, não consultado diretamente; página a confirmar"
    ],
    "pending": true,
    "subjects": [
      "Estrada Turística"
    ],
    "citation": "FOLHA DE S.PAULO. Turismo prepara nova roupagem do Jaraguá. 31 out. 1971. Disponível em: https://acervo.folha.com.br/index.do.",
    "lead": "FOLHA DE S.PAULO. ",
    "title": "Turismo prepara nova roupagem do Jaraguá",
    "tail": ". 31 out. 1971."
  },
  {
    "groups": [
      "1"
    ],
    "ref": "FOLHA DE S.PAULO. Via de acesso ao Jaraguá. dez. 1961.",
    "url": "https://acervo.folha.com.br/index.do",
    "access": "",
    "notes": [
      "Citado na pesquisa de Marinaldo Gomes Pedrosa, não consultado diretamente; página a confirmar"
    ],
    "pending": true,
    "subjects": [
      "Estrada Turística"
    ],
    "citation": "FOLHA DE S.PAULO. Via de acesso ao Jaraguá. dez. 1961. Disponível em: https://acervo.folha.com.br/index.do.",
    "lead": "FOLHA DE S.PAULO. ",
    "title": "Via de acesso ao Jaraguá",
    "tail": ". dez. 1961."
  },
  {
    "groups": [
      "1",
      "3"
    ],
    "ref": "FUNAI. Funai publica estudos de identificação da Terra Indígena Jaraguá (SP). 2013.",
    "url": "https://www.gov.br/funai/pt-br/assuntos/noticias/2013/funai-publica-estudos-de-identificacao-da-terra-indigena-jaragua-sp",
    "access": "31 dez. 2026",
    "notes": [
      "ocupação Guarani e lideranças"
    ],
    "pending": false,
    "subjects": [],
    "citation": "FUNAI. Funai publica estudos de identificação da Terra Indígena Jaraguá (SP). 2013. Disponível em: https://www.gov.br/funai/pt-br/assuntos/noticias/2013/funai-publica-estudos-de-identificacao-da-terra-indigena-jaragua-sp. Acesso em: 31 dez. 2026.",
    "lead": "FUNAI. ",
    "title": "Funai publica estudos de identificação da Terra Indígena Jaraguá (SP)",
    "tail": ". 2013."
  },
  {
    "groups": [
      "3",
      "1"
    ],
    "ref": "FUNDAÇÃO FLORESTAL. Edital, 2016, p. 16.",
    "url": "https://smastr16.blob.core.windows.net/fundacaoflorestal/2016/10/Edital-1.pdf",
    "access": "31 dez. 2026",
    "notes": [],
    "pending": false,
    "subjects": [
      "Afonso Sardinha (séculos XVI–XVII)"
    ],
    "citation": "FUNDAÇÃO FLORESTAL. Edital, 2016, p. 16. Disponível em: https://smastr16.blob.core.windows.net/fundacaoflorestal/2016/10/Edital-1.pdf. Acesso em: 31 dez. 2026.",
    "lead": "FUNDAÇÃO FLORESTAL. ",
    "title": "Edital, 2016, p",
    "tail": ". 16."
  },
  {
    "groups": [
      "2"
    ],
    "ref": "FUNDO SOCIAL DE SÃO PAULO. CIC Oeste Jaraguá abriga o primeiro Centro Intersetorial de Assistência à Mulher.",
    "url": "https://www.fundosocial.sp.gov.br/cic-oeste-jaragua-abriga-o-primeiro-centro-intersetorial-de-assistencia-a-mulher/",
    "access": "",
    "notes": [],
    "pending": true,
    "subjects": [],
    "citation": "FUNDO SOCIAL DE SÃO PAULO. CIC Oeste Jaraguá abriga o primeiro Centro Intersetorial de Assistência à Mulher. Disponível em: https://www.fundosocial.sp.gov.br/cic-oeste-jaragua-abriga-o-primeiro-centro-intersetorial-de-assistencia-a-mulher/.",
    "lead": "FUNDO SOCIAL DE SÃO PAULO. ",
    "title": "CIC Oeste Jaraguá abriga o primeiro Centro Intersetorial de Assistência à Mulher",
    "tail": "."
  },
  {
    "groups": [
      "1"
    ],
    "ref": "GIESBRECHT, Ralph Mennucci. Jaraguá. Estações Ferroviárias do Estado de São Paulo.",
    "url": "https://www.estacoesferroviarias.com.br/j/jaragua.htm",
    "access": "31 dez. 2026",
    "notes": [],
    "pending": false,
    "subjects": [
      "Estação Ferroviária do Jaraguá"
    ],
    "citation": "GIESBRECHT, Ralph Mennucci. Jaraguá. Estações Ferroviárias do Estado de São Paulo. Disponível em: https://www.estacoesferroviarias.com.br/j/jaragua.htm. Acesso em: 31 dez. 2026.",
    "lead": "GIESBRECHT, Ralph Mennucci. ",
    "title": "Jaraguá",
    "tail": ". Estações Ferroviárias do Estado de São Paulo."
  },
  {
    "groups": [
      "credits"
    ],
    "ref": "GOOGLE. Google Maps: Street View. [Capturas da Estrada das Taipas, Rua Paulo Arentino e outros locais do Jaraguá]. 2022–2024.",
    "url": "",
    "access": "",
    "notes": [
      "Capturas fornecidas pelo editor; não incorporadas diretamente ao jogo. Datas e URLs individuais não plenamente registradas"
    ],
    "pending": true,
    "subjects": [
      "Imagens das fases 1 e 2"
    ],
    "citation": "GOOGLE. Google Maps: Street View. [Capturas da Estrada das Taipas, Rua Paulo Arentino e outros locais do Jaraguá]. 2022–2024.",
    "lead": "GOOGLE. ",
    "title": "Google Maps: Street View",
    "tail": ". [Capturas da Estrada das Taipas, Rua Paulo Arentino e outros locais do Jaraguá]. 2022–2024."
  },
  {
    "groups": [
      "2"
    ],
    "ref": "GOVERNO DE SÃO PAULO. Portal de serviços: CIC Oeste.",
    "url": "https://servicos.sp.gov.br/fcarta/49C41B09-46CF-42DD-8479-23D5534D56FE",
    "access": "",
    "notes": [],
    "pending": true,
    "subjects": [],
    "citation": "GOVERNO DE SÃO PAULO. Portal de serviços: CIC Oeste. Disponível em: https://servicos.sp.gov.br/fcarta/49C41B09-46CF-42DD-8479-23D5534D56FE.",
    "lead": "GOVERNO DE SÃO PAULO. ",
    "title": "Portal de serviços: CIC Oeste",
    "tail": "."
  },
  {
    "groups": [
      "3"
    ],
    "ref": "HOMEBIOGAS BRASIL. Xeramõi José Fernandes.",
    "url": "https://www.homebiogas.com.br/post/xeram%C3%B5i-jos%C3%A9-fernandes",
    "access": "31 dez. 2026",
    "notes": [],
    "pending": false,
    "subjects": [
      "José Fernandes Soares — Karai Poty (c. 1940–2021)"
    ],
    "citation": "HOMEBIOGAS BRASIL. Xeramõi José Fernandes. Disponível em: https://www.homebiogas.com.br/post/xeram%C3%B5i-jos%C3%A9-fernandes. Acesso em: 31 dez. 2026.",
    "lead": "HOMEBIOGAS BRASIL. ",
    "title": "Xeramõi José Fernandes",
    "tail": "."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "INATURALIST. *Cobaea scandens*. Taxon 285911.",
    "url": "https://www.inaturalist.org/taxa/285911-Cobaea-scandens",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Estefânia — Sino-de-catedral",
      "Cobaea scandens"
    ],
    "citation": "INATURALIST. *Cobaea scandens*. Taxon 285911. Disponível em: https://www.inaturalist.org/taxa/285911-Cobaea-scandens. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "INATURALIST. *Cobaea scandens*. Taxon 285911",
    "tail": "."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "INATURALIST. API pública: contagens de espécies vegetais do projeto 51461.",
    "url": "https://api.inaturalist.org/v1/observations/species_counts?project_id=51461&iconic_taxa=Plantae&per_page=500",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Flora",
      "Verificação de ocorrências"
    ],
    "citation": "INATURALIST. API pública: contagens de espécies vegetais do projeto 51461. Disponível em: https://api.inaturalist.org/v1/observations/species_counts?project_id=51461&iconic_taxa=Plantae&per_page=500. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "INATURALIST. API pública: contagens de espécies vegetais do projeto 51461",
    "tail": "."
  },
  {
    "groups": [
      "5"
    ],
    "ref": "INATURALIST. Fauna e flora do Parque Estadual do Jaraguá. [S. l.], [2019–].",
    "url": "https://www.inaturalist.org/projects/fauna-e-flora-do-parque-estadual-do-jaragua?tab=observations&subtab=table",
    "access": "",
    "notes": [
      "Projeto indicado pelo editor. A tabela de observações não pôde ser consultada diretamente em 1 jan. 2027; os registros individuais são informados pelo editor."
    ],
    "pending": true,
    "subjects": [
      "Pica-pau-de-cabeça-amarela",
      "Martim-pescador-grande",
      "Macaco-prego-preto",
      "Sagui-de-tufos-brancos",
      "Quati-de-cauda-anelada",
      "Tucano-de-bico-verde",
      "Preguiça-comum-sudestina",
      "Carcará",
      "Jacuguaçu",
      "Caxinguelê",
      "Cascavel-sul-americana",
      "Tatu-galinha"
    ],
    "citation": "INATURALIST. Fauna e flora do Parque Estadual do Jaraguá. [S. l.], [2019–]. Disponível em: https://www.inaturalist.org/projects/fauna-e-flora-do-parque-estadual-do-jaragua?tab=observations&subtab=table.",
    "lead": "INATURALIST. ",
    "title": "Fauna e flora do Parque Estadual do Jaraguá",
    "tail": ". [S. l.], [2019–]."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "INATURALIST. Fauna e Flora do Parque Estadual do Jaraguá. Projeto 51461.",
    "url": "https://www.inaturalist.org/projects/fauna-e-flora-do-parque-estadual-do-jaragua",
    "access": "1 jan. 2027",
    "notes": [
      "Projeto colaborativo de documentação da biodiversidade: 59 observações das 12 espécies selecionadas, 44 com grau de pesquisa em 1 jan. 2027."
    ],
    "pending": false,
    "subjects": [
      "Estefânia — Sino-de-catedral",
      "Beijo-turco",
      "Araucária",
      "Jacobínia",
      "Cravo-do-mato",
      "Flor-camarão",
      "Hibisco-colibri",
      "Bromélia-graúda",
      "Oficial-de-sala",
      "Embaúba-vermelha",
      "Pau-jacaré",
      "Tarumã-do-cerrado"
    ],
    "citation": "INATURALIST. Fauna e Flora do Parque Estadual do Jaraguá. Projeto 51461. Disponível em: https://www.inaturalist.org/projects/fauna-e-flora-do-parque-estadual-do-jaragua. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "INATURALIST. Fauna e Flora do Parque Estadual do Jaraguá. Projeto 51461",
    "tail": "."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "INATURALIST. Fauna e Flora do Parque Estadual do Jaraguá: Araucaria angustifolia.",
    "url": "https://www.inaturalist.org/observations?project_id=51461&taxon_id=83168",
    "access": "1 jan. 2027",
    "notes": [
      "Registros locais do projeto 51461; consulta em 1 jan. 2027."
    ],
    "pending": false,
    "subjects": [
      "Araucária",
      "Araucaria angustifolia"
    ],
    "citation": "INATURALIST. Fauna e Flora do Parque Estadual do Jaraguá: Araucaria angustifolia. Disponível em: https://www.inaturalist.org/observations?project_id=51461&taxon_id=83168. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "INATURALIST. Fauna e Flora do Parque Estadual do Jaraguá: Araucaria angustifolia",
    "tail": "."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "INATURALIST. Fauna e Flora do Parque Estadual do Jaraguá: Asclepias curassavica.",
    "url": "https://www.inaturalist.org/observations?project_id=51461&taxon_id=75602",
    "access": "1 jan. 2027",
    "notes": [
      "Registros locais do projeto 51461; consulta em 1 jan. 2027."
    ],
    "pending": false,
    "subjects": [
      "Oficial-de-sala",
      "Asclepias curassavica"
    ],
    "citation": "INATURALIST. Fauna e Flora do Parque Estadual do Jaraguá: Asclepias curassavica. Disponível em: https://www.inaturalist.org/observations?project_id=51461&taxon_id=75602. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "INATURALIST. Fauna e Flora do Parque Estadual do Jaraguá: Asclepias curassavica",
    "tail": "."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "INATURALIST. Fauna e Flora do Parque Estadual do Jaraguá: Cecropia glaziovii.",
    "url": "https://www.inaturalist.org/observations?project_id=51461&taxon_id=83966",
    "access": "1 jan. 2027",
    "notes": [
      "Registros locais do projeto 51461; consulta em 1 jan. 2027."
    ],
    "pending": false,
    "subjects": [
      "Embaúba-vermelha",
      "Cecropia glaziovii"
    ],
    "citation": "INATURALIST. Fauna e Flora do Parque Estadual do Jaraguá: Cecropia glaziovii. Disponível em: https://www.inaturalist.org/observations?project_id=51461&taxon_id=83966. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "INATURALIST. Fauna e Flora do Parque Estadual do Jaraguá: Cecropia glaziovii",
    "tail": "."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "INATURALIST. Fauna e Flora do Parque Estadual do Jaraguá: Cobaea scandens.",
    "url": "https://www.inaturalist.org/observations?project_id=51461&taxon_id=285911",
    "access": "1 jan. 2027",
    "notes": [
      "Registros locais do projeto 51461; consulta em 1 jan. 2027."
    ],
    "pending": false,
    "subjects": [
      "Estefânia — Sino-de-catedral",
      "Cobaea scandens"
    ],
    "citation": "INATURALIST. Fauna e Flora do Parque Estadual do Jaraguá: Cobaea scandens. Disponível em: https://www.inaturalist.org/observations?project_id=51461&taxon_id=285911. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "INATURALIST. Fauna e Flora do Parque Estadual do Jaraguá: Cobaea scandens",
    "tail": "."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "INATURALIST. Fauna e Flora do Parque Estadual do Jaraguá: Impatiens walleriana.",
    "url": "https://www.inaturalist.org/observations?project_id=51461&taxon_id=68185",
    "access": "1 jan. 2027",
    "notes": [
      "Registros locais do projeto 51461; consulta em 1 jan. 2027."
    ],
    "pending": false,
    "subjects": [
      "Beijo-turco",
      "Impatiens walleriana"
    ],
    "citation": "INATURALIST. Fauna e Flora do Parque Estadual do Jaraguá: Impatiens walleriana. Disponível em: https://www.inaturalist.org/observations?project_id=51461&taxon_id=68185. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "INATURALIST. Fauna e Flora do Parque Estadual do Jaraguá: Impatiens walleriana",
    "tail": "."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "INATURALIST. Fauna e Flora do Parque Estadual do Jaraguá: Justicia brandegeeana.",
    "url": "https://www.inaturalist.org/observations?project_id=51461&taxon_id=84531",
    "access": "1 jan. 2027",
    "notes": [
      "Registros locais do projeto 51461; consulta em 1 jan. 2027."
    ],
    "pending": false,
    "subjects": [
      "Flor-camarão",
      "Justicia brandegeeana"
    ],
    "citation": "INATURALIST. Fauna e Flora do Parque Estadual do Jaraguá: Justicia brandegeeana. Disponível em: https://www.inaturalist.org/observations?project_id=51461&taxon_id=84531. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "INATURALIST. Fauna e Flora do Parque Estadual do Jaraguá: Justicia brandegeeana",
    "tail": "."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "INATURALIST. Fauna e Flora do Parque Estadual do Jaraguá: Justicia carnea.",
    "url": "https://www.inaturalist.org/observations?project_id=51461&taxon_id=327856",
    "access": "1 jan. 2027",
    "notes": [
      "Registros locais do projeto 51461; consulta em 1 jan. 2027."
    ],
    "pending": false,
    "subjects": [
      "Jacobínia",
      "Justicia carnea"
    ],
    "citation": "INATURALIST. Fauna e Flora do Parque Estadual do Jaraguá: Justicia carnea. Disponível em: https://www.inaturalist.org/observations?project_id=51461&taxon_id=327856. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "INATURALIST. Fauna e Flora do Parque Estadual do Jaraguá: Justicia carnea",
    "tail": "."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "INATURALIST. Fauna e Flora do Parque Estadual do Jaraguá: Malvaviscus penduliflorus.",
    "url": "https://www.inaturalist.org/observations?project_id=51461&taxon_id=165118",
    "access": "1 jan. 2027",
    "notes": [
      "Registros locais do projeto 51461; consulta em 1 jan. 2027."
    ],
    "pending": false,
    "subjects": [
      "Hibisco-colibri",
      "Malvaviscus penduliflorus"
    ],
    "citation": "INATURALIST. Fauna e Flora do Parque Estadual do Jaraguá: Malvaviscus penduliflorus. Disponível em: https://www.inaturalist.org/observations?project_id=51461&taxon_id=165118. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "INATURALIST. Fauna e Flora do Parque Estadual do Jaraguá: Malvaviscus penduliflorus",
    "tail": "."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "INATURALIST. Fauna e Flora do Parque Estadual do Jaraguá: Piptadenia gonoacantha.",
    "url": "https://www.inaturalist.org/observations?project_id=51461&taxon_id=556961",
    "access": "1 jan. 2027",
    "notes": [
      "Registros locais do projeto 51461; consulta em 1 jan. 2027."
    ],
    "pending": false,
    "subjects": [
      "Pau-jacaré",
      "Piptadenia gonoacantha"
    ],
    "citation": "INATURALIST. Fauna e Flora do Parque Estadual do Jaraguá: Piptadenia gonoacantha. Disponível em: https://www.inaturalist.org/observations?project_id=51461&taxon_id=556961. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "INATURALIST. Fauna e Flora do Parque Estadual do Jaraguá: Piptadenia gonoacantha",
    "tail": "."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "INATURALIST. Fauna e Flora do Parque Estadual do Jaraguá: Tillandsia tricholepis.",
    "url": "https://www.inaturalist.org/observations?project_id=51461&taxon_id=706009",
    "access": "1 jan. 2027",
    "notes": [
      "Registros locais do projeto 51461; consulta em 1 jan. 2027."
    ],
    "pending": false,
    "subjects": [
      "Cravo-do-mato",
      "Tillandsia tricholepis"
    ],
    "citation": "INATURALIST. Fauna e Flora do Parque Estadual do Jaraguá: Tillandsia tricholepis. Disponível em: https://www.inaturalist.org/observations?project_id=51461&taxon_id=706009. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "INATURALIST. Fauna e Flora do Parque Estadual do Jaraguá: Tillandsia tricholepis",
    "tail": "."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "INATURALIST. Fauna e Flora do Parque Estadual do Jaraguá: Vitex polygama.",
    "url": "https://www.inaturalist.org/observations?project_id=51461&taxon_id=563930",
    "access": "1 jan. 2027",
    "notes": [
      "Registros locais do projeto 51461; consulta em 1 jan. 2027."
    ],
    "pending": false,
    "subjects": [
      "Tarumã-do-cerrado",
      "Vitex polygama"
    ],
    "citation": "INATURALIST. Fauna e Flora do Parque Estadual do Jaraguá: Vitex polygama. Disponível em: https://www.inaturalist.org/observations?project_id=51461&taxon_id=563930. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "INATURALIST. Fauna e Flora do Parque Estadual do Jaraguá: Vitex polygama",
    "tail": "."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "INATURALIST. Fauna e Flora do Parque Estadual do Jaraguá: Vriesea gigantea.",
    "url": "https://www.inaturalist.org/observations?project_id=51461&taxon_id=803739",
    "access": "1 jan. 2027",
    "notes": [
      "Registros locais do projeto 51461; consulta em 1 jan. 2027."
    ],
    "pending": false,
    "subjects": [
      "Bromélia-graúda",
      "Vriesea gigantea"
    ],
    "citation": "INATURALIST. Fauna e Flora do Parque Estadual do Jaraguá: Vriesea gigantea. Disponível em: https://www.inaturalist.org/observations?project_id=51461&taxon_id=803739. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "INATURALIST. Fauna e Flora do Parque Estadual do Jaraguá: Vriesea gigantea",
    "tail": "."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "INATURALIST. Impatiens walleriana. Taxon 68185.",
    "url": "https://www.inaturalist.org/taxa/68185",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Beijo-turco",
      "Impatiens walleriana"
    ],
    "citation": "INATURALIST. Impatiens walleriana. Taxon 68185. Disponível em: https://www.inaturalist.org/taxa/68185. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "INATURALIST. Impatiens walleriana. Taxon 68185",
    "tail": "."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "INATURALIST. Justicia brandegeeana. Taxon 84531.",
    "url": "https://www.inaturalist.org/taxa/84531",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Flor-camarão",
      "Justicia brandegeeana"
    ],
    "citation": "INATURALIST. Justicia brandegeeana. Taxon 84531. Disponível em: https://www.inaturalist.org/taxa/84531. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "INATURALIST. Justicia brandegeeana. Taxon 84531",
    "tail": "."
  },
  {
    "groups": [
      "5"
    ],
    "ref": "INATURALIST. Preguiça-comum-sudestina. Taxon 1275838.",
    "url": "https://www.inaturalist.org/taxa/1275838",
    "access": "",
    "notes": [
      "Página indicada pelo editor, não diretamente acessível nesta consulta; vínculo do identificador com Bradypus variegatus brasiliensis corroborado em Wikimedia Commons: https://commons.wikimedia.org/wiki/Category:Bradypus_variegatus_brasiliensis."
    ],
    "pending": true,
    "subjects": [
      "Preguiça-comum-sudestina"
    ],
    "citation": "INATURALIST. Preguiça-comum-sudestina. Taxon 1275838. Disponível em: https://www.inaturalist.org/taxa/1275838.",
    "lead": "INATURALIST. ",
    "title": "Preguiça-comum-sudestina",
    "tail": ". Taxon 1275838."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "INATURALIST. Tillandsia tricholepis. Taxon 706009.",
    "url": "https://www.inaturalist.org/taxa/706009-Tillandsia-tricholepis",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Cravo-do-mato",
      "Tillandsia tricholepis"
    ],
    "citation": "INATURALIST. Tillandsia tricholepis. Taxon 706009. Disponível em: https://www.inaturalist.org/taxa/706009-Tillandsia-tricholepis. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "INATURALIST. Tillandsia tricholepis. Taxon 706009",
    "tail": "."
  },
  {
    "groups": [
      "5"
    ],
    "ref": "INSTITUTO BUTANTAN. Cobra cascavel, a agitadora de chocalho das terras brasileiras.",
    "url": "https://butantan.gov.br/bubutantan/cobra-cascavel-a-agitadora-de-chocalho-das-terras-brasileiras",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Cascavel-sul-americana"
    ],
    "citation": "INSTITUTO BUTANTAN. Cobra cascavel, a agitadora de chocalho das terras brasileiras. Disponível em: https://butantan.gov.br/bubutantan/cobra-cascavel-a-agitadora-de-chocalho-das-terras-brasileiras. Acesso em: 1 jan. 2027.",
    "lead": "INSTITUTO BUTANTAN. ",
    "title": "Cobra cascavel, a agitadora de chocalho das terras brasileiras",
    "tail": "."
  },
  {
    "groups": [
      "5"
    ],
    "ref": "INSTITUTO CHICO MENDES DE CONSERVAÇÃO DA BIODIVERSIDADE. Parque Nacional do Itatiaia. [Fichas educativas de mamíferos]. Ficha 15: Quati ou cuati.",
    "url": "https://www.icmbio.gov.br/parnaitatiaia/images/stories/o-que-fazemos/2019/all_cards_1.pdf",
    "access": "1 jan. 2027",
    "notes": [
      "Título editorial completo a confirmar."
    ],
    "pending": true,
    "subjects": [
      "Quati-de-cauda-anelada"
    ],
    "citation": "INSTITUTO CHICO MENDES DE CONSERVAÇÃO DA BIODIVERSIDADE. Parque Nacional do Itatiaia. [Fichas educativas de mamíferos]. Ficha 15: Quati ou cuati. Disponível em: https://www.icmbio.gov.br/parnaitatiaia/images/stories/o-que-fazemos/2019/all_cards_1.pdf. Acesso em: 1 jan. 2027.",
    "lead": "INSTITUTO CHICO MENDES DE CONSERVAÇÃO DA BIODIVERSIDADE. Parque Nacional do Itatiaia. ",
    "title": "[Fichas educativas de mamíferos]",
    "tail": ". Ficha 15: Quati ou cuati."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "INSTITUTO CHICO MENDES DE CONSERVAÇÃO DA BIODIVERSIDADE. Plano de manejo da RPPN Odir Zanelatto. 2025. Lista de flora (p. 134 do PDF).",
    "url": "https://www.gov.br/icmbio/pt-br/assuntos/unidade-de-conservacao/unidades-de-biomas/mata-atlantica/lista-de-ucs/rppn-odir-zanelatto/arquivos/plano_de_manejo_rppn_odir_zanelatto_28_08_2025_ajustes_assinado.pdf",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Bromélia-graúda",
      "Vriesea gigantea"
    ],
    "citation": "INSTITUTO CHICO MENDES DE CONSERVAÇÃO DA BIODIVERSIDADE. Plano de manejo da RPPN Odir Zanelatto. 2025. Lista de flora (p. 134 do PDF). Disponível em: https://www.gov.br/icmbio/pt-br/assuntos/unidade-de-conservacao/unidades-de-biomas/mata-atlantica/lista-de-ucs/rppn-odir-zanelatto/arquivos/plano_de_manejo_rppn_odir_zanelatto_28_08_2025_ajustes_assinado.pdf. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "INSTITUTO CHICO MENDES DE CONSERVAÇÃO DA BIODIVERSIDADE. Plano de manejo da RPPN Odir Zanelatto. 2025. Lista de flora (p. 134 do PDF)",
    "tail": "."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "INSTITUTO CHICO MENDES DE CONSERVAÇÃO DA BIODIVERSIDADE. Plano de manejo das RPPNs Passarim. Lista de flora (p. 92 do PDF).",
    "url": "https://www.gov.br/icmbio/pt-br/assuntos/biodiversidade/unidade-de-conservacao/unidades-de-biomas/mata-atlantica/lista-de-ucs/rppn-passarim-ii/arquivos/plano_manejo_rppns_passarimplanodemanejo.pdf",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Bromélia-graúda",
      "Vriesea gigantea"
    ],
    "citation": "INSTITUTO CHICO MENDES DE CONSERVAÇÃO DA BIODIVERSIDADE. Plano de manejo das RPPNs Passarim. Lista de flora (p. 92 do PDF). Disponível em: https://www.gov.br/icmbio/pt-br/assuntos/biodiversidade/unidade-de-conservacao/unidades-de-biomas/mata-atlantica/lista-de-ucs/rppn-passarim-ii/arquivos/plano_manejo_rppns_passarimplanodemanejo.pdf. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "INSTITUTO CHICO MENDES DE CONSERVAÇÃO DA BIODIVERSIDADE. Plano de manejo das RPPNs Passarim. Lista de flora (p. 92 do PDF)",
    "tail": "."
  },
  {
    "groups": [
      "4"
    ],
    "ref": "INTERNATIONAL PLANT NAMES INDEX. Cyclopogon torusus. Brade 6207, Jaraguá, 11 ago. 1912.",
    "url": "https://www.ipni.org/n/77080236-1",
    "access": "31 dez. 2026",
    "notes": [],
    "pending": false,
    "subjects": [
      "Alexander Curt Brade (1881–1971)"
    ],
    "citation": "INTERNATIONAL PLANT NAMES INDEX. Cyclopogon torusus. Brade 6207, Jaraguá, 11 ago. 1912. Disponível em: https://www.ipni.org/n/77080236-1. Acesso em: 31 dez. 2026.",
    "lead": "INTERNATIONAL PLANT NAMES INDEX. ",
    "title": "Cyclopogon torusus",
    "tail": ". Brade 6207, Jaraguá, 11 ago. 1912."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "IPÊ – INSTITUTO DE PESQUISAS ECOLÓGICAS. Cecropia glaziovii. Flora Regional.",
    "url": "https://flora.ipe.org.br/sp/227",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Embaúba-vermelha",
      "Cecropia glaziovii"
    ],
    "citation": "IPÊ – INSTITUTO DE PESQUISAS ECOLÓGICAS. Cecropia glaziovii. Flora Regional. Disponível em: https://flora.ipe.org.br/sp/227. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "IPÊ – INSTITUTO DE PESQUISAS ECOLÓGICAS. Cecropia glaziovii. Flora Regional",
    "tail": "."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "IPÊ – INSTITUTO DE PESQUISAS ECOLÓGICAS. Piptadenia gonoacantha. Flora Regional.",
    "url": "https://flora.ipe.org.br/sp/149",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Pau-jacaré",
      "Piptadenia gonoacantha"
    ],
    "citation": "IPÊ – INSTITUTO DE PESQUISAS ECOLÓGICAS. Piptadenia gonoacantha. Flora Regional. Disponível em: https://flora.ipe.org.br/sp/149. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "IPÊ – INSTITUTO DE PESQUISAS ECOLÓGICAS. Piptadenia gonoacantha. Flora Regional",
    "tail": "."
  },
  {
    "groups": [
      "3"
    ],
    "ref": "JORNAL DO COMÉRCIO. Morre Germano Mathias, o 'catedrático do samba', aos 88 anos. 22 fev. 2023.",
    "url": "https://www.jornaldocomercio.com/cultura/2023/02/1095606-morre-germano-mathias-o-catedratico-do-samba-aos-88-anos.html",
    "access": "31 dez. 2026",
    "notes": [
      "referência visual, foto de Ernane Galvão,"
    ],
    "pending": false,
    "subjects": [],
    "citation": "JORNAL DO COMÉRCIO. Morre Germano Mathias, o 'catedrático do samba', aos 88 anos. 22 fev. 2023. Disponível em: https://www.jornaldocomercio.com/cultura/2023/02/1095606-morre-germano-mathias-o-catedratico-do-samba-aos-88-anos.html. Acesso em: 31 dez. 2026.",
    "lead": "JORNAL DO COMÉRCIO. ",
    "title": "Morre Germano Mathias, o 'catedrático do samba', aos 88 anos",
    "tail": ". 22 fev. 2023."
  },
  {
    "groups": [
      "credits"
    ],
    "ref": "Joyful exclamation of a small group. [S. l.]: SoundDino, [2024]. 1 arquivo sonoro (MP3).",
    "url": "https://sounddino.com/en/effects/crowd/",
    "access": "1 jan. 2027",
    "notes": [
      "Arquivo fornecido pelo editor: joyful-exclamation-of-a-small-group.mp3. Título e ano conforme metadados do MP3. Fonte confirmada pelo editor como SoundDino; autoria individual não informada. O catálogo declara licença gratuita para jogos e edições; efeito de combo a partir da v0.1.25, adaptado por corte de silêncio, filtragem, ajuste de volume e fades. Ano conforme metadados do arquivo, não data de publicação verificada.",
      "No catálogo, título correspondente: Joyful exclamation of approval from a small group."
    ],
    "pending": true,
    "subjects": [
      "Áudio",
      "Combos",
      "Efeitos sonoros",
      "SoundDino"
    ],
    "citation": "Joyful exclamation of a small group. [S. l.]: SoundDino, [2024]. 1 arquivo sonoro (MP3). Disponível em: https://sounddino.com/en/effects/crowd/. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "Joyful exclamation of a small group",
    "tail": ". [S. l.]: SoundDino, [2024]. 1 arquivo sonoro (MP3)."
  },
  {
    "groups": [
      "3"
    ],
    "ref": "LADEIRA, Maria Inês. Xamõi Kambá Puku eternizou. Centro de Trabalho Indigenista, 22 maio 2021.",
    "url": "https://trabalhoindigenista.org.br/xamoi-kamba-puku-eternizou/",
    "access": "31 dez. 2026",
    "notes": [
      "Inclui fotografias do acervo CTI"
    ],
    "pending": false,
    "subjects": [
      "Karai Poty"
    ],
    "citation": "LADEIRA, Maria Inês. Xamõi Kambá Puku eternizou. Centro de Trabalho Indigenista, 22 maio 2021. Disponível em: https://trabalhoindigenista.org.br/xamoi-kamba-puku-eternizou/. Acesso em: 31 dez. 2026.",
    "lead": "LADEIRA, Maria Inês. ",
    "title": "Xamõi Kambá Puku eternizou",
    "tail": ". Centro de Trabalho Indigenista, 22 maio 2021."
  },
  {
    "groups": [
      "2"
    ],
    "ref": "LOBO, Renato. CPTM inaugura estação Vila Aurora nesta segunda-feira (9). Via Trolebus, 8 set. 2013. Atualizado em 9 set. 2013.",
    "url": "https://viatrolebus.com.br/2013/09/cptm-inaugura-estacao-vila-aurora-nesta-segunda-feira-9/",
    "access": "31 dez. 2026",
    "notes": [],
    "pending": false,
    "subjects": [
      "Estação Vila Aurora"
    ],
    "citation": "LOBO, Renato. CPTM inaugura estação Vila Aurora nesta segunda-feira (9). Via Trolebus, 8 set. 2013. Atualizado em 9 set. 2013. Disponível em: https://viatrolebus.com.br/2013/09/cptm-inaugura-estacao-vila-aurora-nesta-segunda-feira-9/. Acesso em: 31 dez. 2026.",
    "lead": "LOBO, Renato. ",
    "title": "CPTM inaugura estação Vila Aurora nesta segunda-feira (9)",
    "tail": ". Via Trolebus, 8 set. 2013. Atualizado em 9 set. 2013."
  },
  {
    "groups": [
      "credits"
    ],
    "ref": "MAGPE STACK. Ecos do Passado. 2026. 1 arquivo sonoro (MP3, 72 s).",
    "url": "",
    "access": "",
    "notes": [
      "Trilha original criada com assistência de IA (OpenAI), usada nas fases 1 e 3. Arquivo integrante do aplicativo",
      "Crédito histórico: material ou referência de versões anteriores; não incorporado à versão 0.1.21."
    ],
    "pending": false,
    "subjects": [],
    "citation": "MAGPE STACK. Ecos do Passado. 2026. 1 arquivo sonoro (MP3, 72 s).",
    "lead": "MAGPE STACK. ",
    "title": "Ecos do Passado",
    "tail": ". 2026. 1 arquivo sonoro (MP3, 72 s)."
  },
  {
    "groups": [
      "credits"
    ],
    "ref": "MAGPE STACK. Jaraguá MEMO. Jogo educativo da memória. Versão 0.1.23. 2027.",
    "url": "https://magpe-stack.github.io/Jaragua-MEMO/",
    "access": "",
    "notes": [
      "Idealização e desenvolvimento: Magpe Stack. Assistência: ChatGPT, OpenAI. Editor-chefe: Marinaldo Gomes Pedrosa"
    ],
    "pending": true,
    "subjects": [],
    "citation": "MAGPE STACK. Jaraguá MEMO. Jogo educativo da memória. Versão 0.1.23. 2027. Disponível em: https://magpe-stack.github.io/Jaragua-MEMO/.",
    "lead": "MAGPE STACK. ",
    "title": "Jaraguá MEMO",
    "tail": ". Jogo educativo da memória. Versão 0.1.23. 2027."
  },
  {
    "groups": [
      "credits"
    ],
    "ref": "MAGPE STACK. Jaraguá MEMO: código-fonte e documentação. GitHub.",
    "url": "https://github.com/magpe-stack/Jaragua-MEMO",
    "access": "",
    "notes": [
      "HTML, CSS, JavaScript e APIs nativas do navegador; sem bibliotecas de terceiros em execução. Licença proprietária"
    ],
    "pending": true,
    "subjects": [],
    "citation": "MAGPE STACK. Jaraguá MEMO: código-fonte e documentação. GitHub. Disponível em: https://github.com/magpe-stack/Jaragua-MEMO.",
    "lead": "MAGPE STACK. ",
    "title": "Jaraguá MEMO: código-fonte e documentação",
    "tail": ". GitHub."
  },
  {
    "groups": [
      "5",
      "credits"
    ],
    "ref": "MAGPE STACK. Jaraguá MEMO: ilustrações da fase 5. São Paulo, 2027. 12 imagens digitais.",
    "url": "",
    "access": "",
    "notes": [
      "Representações aproximadas geradas com IA a partir de referências fornecidas pelo editor; composições próprias, fundo claro e desfocado. Não são registros fotográficos do iNaturalist. Autoria, datas e licenças das fotografias individuais de referência a confirmar."
    ],
    "pending": true,
    "subjects": [
      "Fauna",
      "Pica-pau-de-cabeça-amarela",
      "Martim-pescador-grande",
      "Macaco-prego-preto",
      "Sagui-de-tufos-brancos",
      "Quati-de-cauda-anelada",
      "Tucano-de-bico-verde",
      "Preguiça-comum-sudestina",
      "Carcará",
      "Jacuguaçu",
      "Caxinguelê",
      "Cascavel-sul-americana",
      "Tatu-galinha"
    ],
    "lead": "MAGPE STACK. ",
    "title": "Jaraguá MEMO: ilustrações da fase 5",
    "tail": ". São Paulo, 2027. 12 imagens digitais.",
    "citation": "MAGPE STACK. Jaraguá MEMO: ilustrações da fase 5. São Paulo, 2027. 12 imagens digitais."
  },
  {
    "groups": [
      "credits"
    ],
    "ref": "MAGPE STACK. Jaraguá MEMO: ilustrações das fases 1 a 4. São Paulo, 2026. 48 imagens digitais.",
    "url": "",
    "access": "",
    "notes": [
      "Representações aproximadas geradas com IA (OpenAI). Não são fotografias ou retratos históricos autênticos; referências documentais são distintas das reconstruções hipotéticas"
    ],
    "pending": false,
    "subjects": [],
    "citation": "MAGPE STACK. Jaraguá MEMO: ilustrações das fases 1 a 4. São Paulo, 2026. 48 imagens digitais.",
    "lead": "MAGPE STACK. ",
    "title": "Jaraguá MEMO: ilustrações das fases 1 a 4",
    "tail": ". São Paulo, 2026. 48 imagens digitais."
  },
  {
    "groups": [
      "credits"
    ],
    "ref": "MAGPE STACK. Par encontrado. 2026. 1 arquivo sonoro (MP3).",
    "url": "",
    "access": "",
    "notes": [
      "Efeito original criado com assistência de IA (OpenAI)",
      "Crédito histórico: material ou referência de versões anteriores; não incorporado à versão 0.1.21."
    ],
    "pending": false,
    "subjects": [],
    "citation": "MAGPE STACK. Par encontrado. 2026. 1 arquivo sonoro (MP3).",
    "lead": "MAGPE STACK. ",
    "title": "Par encontrado",
    "tail": ". 2026. 1 arquivo sonoro (MP3)."
  },
  {
    "groups": [
      "credits"
    ],
    "ref": "MAGPE STACK. Pulso do Jaraguá. 2026. 1 arquivo sonoro (MP3).",
    "url": "",
    "access": "",
    "notes": [
      "Trilha original criada com assistência de IA (OpenAI), usada nas fases 2 e 4",
      "Crédito histórico: material ou referência de versões anteriores; não incorporado à versão 0.1.21."
    ],
    "pending": false,
    "subjects": [],
    "citation": "MAGPE STACK. Pulso do Jaraguá. 2026. 1 arquivo sonoro (MP3).",
    "lead": "MAGPE STACK. ",
    "title": "Pulso do Jaraguá",
    "tail": ". 2026. 1 arquivo sonoro (MP3)."
  },
  {
    "groups": [
      "4"
    ],
    "ref": "MAWE, John. Travels in the interior of Brazil. 1812.",
    "url": "https://acervo.ler.app.br/livros/tecnico-outros/cp021278.pdf",
    "access": "31 dez. 2026",
    "notes": [
      "Relato citado em estudo secundário arquivado no endereço indicado"
    ],
    "pending": true,
    "subjects": [
      "John Mawe (1764–1829)"
    ],
    "citation": "MAWE, John. Travels in the interior of Brazil. 1812. Disponível em: https://acervo.ler.app.br/livros/tecnico-outros/cp021278.pdf. Acesso em: 31 dez. 2026.",
    "lead": "MAWE, John. ",
    "title": "Travels in the interior of Brazil",
    "tail": ". 1812."
  },
  {
    "groups": [
      "5"
    ],
    "ref": "MOGI DAS CRUZES. Prefeitura. Prefeitura orienta população a não alimentar macacos e animais silvestres nos parques.",
    "url": "https://www.mogidascruzes.sp.gov.br/noticia/prefeitura-orienta-populacao-a-nao-alimentar-macacos-e-animais-silvestres-nos-parques",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Sagui-de-tufos-brancos"
    ],
    "citation": "MOGI DAS CRUZES. Prefeitura. Prefeitura orienta população a não alimentar macacos e animais silvestres nos parques. Disponível em: https://www.mogidascruzes.sp.gov.br/noticia/prefeitura-orienta-populacao-a-nao-alimentar-macacos-e-animais-silvestres-nos-parques. Acesso em: 1 jan. 2027.",
    "lead": "MOGI DAS CRUZES. Prefeitura. ",
    "title": "Prefeitura orienta população a não alimentar macacos e animais silvestres nos parques",
    "tail": "."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "MORAES, Marta; ROSA, Patricia da. Cecropia glaziovii (Urticaceae). Lista Vermelha da Flora Brasileira. CNCFlora/Jardim Botânico do Rio de Janeiro, 2018.",
    "url": "https://proflora.jbrj.gov.br/html/Cecropia%20glaziovii_2018.html",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Embaúba-vermelha",
      "Cecropia glaziovii"
    ],
    "citation": "MORAES, Marta; ROSA, Patricia da. Cecropia glaziovii (Urticaceae). Lista Vermelha da Flora Brasileira. CNCFlora/Jardim Botânico do Rio de Janeiro, 2018. Disponível em: https://proflora.jbrj.gov.br/html/Cecropia%20glaziovii_2018.html. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "MORAES, Marta; ROSA, Patricia da. Cecropia glaziovii (Urticaceae). Lista Vermelha da Flora Brasileira. CNCFlora/Jardim Botânico do Rio de Janeiro, 2018",
    "tail": "."
  },
  {
    "groups": [
      "4"
    ],
    "ref": "MUSÉUM NATIONAL D’HISTOIRE NATURELLE. Niphidium crassifolium. Exemplar P01350101; coleta 304, fevereiro de 1839.",
    "url": "https://science.mnhn.fr/institution/mnhn/collection/p/item/p01350101",
    "access": "31 dez. 2026",
    "notes": [],
    "pending": false,
    "subjects": [
      "Jean-Baptiste Antoine Guillemin (1796–1842)"
    ],
    "citation": "MUSÉUM NATIONAL D’HISTOIRE NATURELLE. Niphidium crassifolium. Exemplar P01350101; coleta 304, fevereiro de 1839. Disponível em: https://science.mnhn.fr/institution/mnhn/collection/p/item/p01350101. Acesso em: 31 dez. 2026.",
    "lead": "MUSÉUM NATIONAL D’HISTOIRE NATURELLE. ",
    "title": "Niphidium crassifolium",
    "tail": ". Exemplar P01350101; coleta 304, fevereiro de 1839."
  },
  {
    "groups": [
      "3"
    ],
    "ref": "NAÇÕES UNIDAS BRASIL. Em São Paulo, gêmeos Guarani unem saneamento e tradição ancestral.",
    "url": "https://brasil.un.org/pt-br/306454-em-s%C3%A3o-paulo-g%C3%AAmeos-guarani-unem-saneamento-e-tradi%C3%A7%C3%A3o-ancestral",
    "access": "31 dez. 2026",
    "notes": [],
    "pending": false,
    "subjects": [
      "Cacica Jandira (1934–2012)"
    ],
    "citation": "NAÇÕES UNIDAS BRASIL. Em São Paulo, gêmeos Guarani unem saneamento e tradição ancestral. Disponível em: https://brasil.un.org/pt-br/306454-em-s%C3%A3o-paulo-g%C3%AAmeos-guarani-unem-saneamento-e-tradi%C3%A7%C3%A3o-ancestral. Acesso em: 31 dez. 2026.",
    "lead": "NAÇÕES UNIDAS BRASIL. ",
    "title": "Em São Paulo, gêmeos Guarani unem saneamento e tradição ancestral",
    "tail": "."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "NUNES, C. da S. et al. Interpretação da natureza em trilhas do Parque Estadual do Jaraguá, São Paulo – SP. IF Série Registros, São Paulo, n. 36, p. 57–62, jul. 2008.",
    "url": "https://smastr16.blob.core.windows.net/iflorestal/RIF/SerieRegistros/IFSR36/IFSR36_57-62.pdf",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Embaúba-vermelha",
      "Cecropia glaziovii"
    ],
    "citation": "NUNES, C. da S. et al. Interpretação da natureza em trilhas do Parque Estadual do Jaraguá, São Paulo – SP. IF Série Registros, São Paulo, n. 36, p. 57–62, jul. 2008. Disponível em: https://smastr16.blob.core.windows.net/iflorestal/RIF/SerieRegistros/IFSR36/IFSR36_57-62.pdf. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "NUNES, C. da S. et al. Interpretação da natureza em trilhas do Parque Estadual do Jaraguá, São Paulo – SP. IF Série Registros, São Paulo, n. 36, p. 57–62, jul. 2008",
    "tail": "."
  },
  {
    "groups": [
      "1"
    ],
    "ref": "O ESTADO DE S. PAULO. Estátua ficou na promessa. 5 maio 1967.",
    "url": "http://acervo.estadao.com.br/",
    "access": "",
    "notes": [
      "Citado na pesquisa de Marinaldo Gomes Pedrosa, não consultado diretamente; página a confirmar"
    ],
    "pending": true,
    "subjects": [
      "Estrada Turística"
    ],
    "citation": "O ESTADO DE S. PAULO. Estátua ficou na promessa. 5 maio 1967. Disponível em: http://acervo.estadao.com.br/.",
    "lead": "O ESTADO DE S. ",
    "title": "PAULO",
    "tail": ". Estátua ficou na promessa. 5 maio 1967."
  },
  {
    "groups": [
      "1"
    ],
    "ref": "O ESTADO DE S. PAULO. Para breve o início da pavimentação da Estrada do Jaraguá. 15 fev. 1962.",
    "url": "http://acervo.estadao.com.br/",
    "access": "",
    "notes": [
      "Citado na pesquisa de Marinaldo Gomes Pedrosa, não consultado diretamente; página a confirmar"
    ],
    "pending": true,
    "subjects": [
      "Estrada Turística"
    ],
    "citation": "O ESTADO DE S. PAULO. Para breve o início da pavimentação da Estrada do Jaraguá. 15 fev. 1962. Disponível em: http://acervo.estadao.com.br/.",
    "lead": "O ESTADO DE S. ",
    "title": "PAULO",
    "tail": ". Para breve o início da pavimentação da Estrada do Jaraguá. 15 fev. 1962."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "PATRO, Raquel. *Estefânia: Cobaea scandens*. Jardineiro.net, 16 maio 2020.",
    "url": "https://www.jardineiro.net/plantas/estefania-cobaea-scandens.html",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Estefânia — Sino-de-catedral",
      "Cobaea scandens"
    ],
    "citation": "PATRO, Raquel. *Estefânia: Cobaea scandens*. Jardineiro.net, 16 maio 2020. Disponível em: https://www.jardineiro.net/plantas/estefania-cobaea-scandens.html. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "PATRO, Raquel. *Estefânia: Cobaea scandens*. Jardineiro.net, 16 maio 2020",
    "tail": "."
  },
  {
    "groups": [
      "1"
    ],
    "ref": "PEDROSA, Marinaldo Gomes. Bairro Jaraguá completa 125 anos. Jaraguá SP Post, 2016.",
    "url": "https://jaraguasp.blogspot.com/2016/10/bairro-jaragua-completa-125-anos.html",
    "access": "",
    "notes": [],
    "pending": true,
    "subjects": [
      "Memória local e alambique"
    ],
    "citation": "PEDROSA, Marinaldo Gomes. Bairro Jaraguá completa 125 anos. Jaraguá SP Post, 2016. Disponível em: https://jaraguasp.blogspot.com/2016/10/bairro-jaragua-completa-125-anos.html.",
    "lead": "PEDROSA, Marinaldo Gomes. ",
    "title": "Bairro Jaraguá completa 125 anos",
    "tail": ". Jaraguá SP Post, 2016."
  },
  {
    "groups": [
      "3"
    ],
    "ref": "PEDROSA, Marinaldo Gomes. Cinema no Jaraguá: lista de filmes produzidos no distrito desde 1978. Jaraguá SP Post, 2018.",
    "url": "https://jaraguasp.blogspot.com/2018/06/cinema-no-jaragua-lista-filmes-distrito.html",
    "access": "31 dez. 2026",
    "notes": [],
    "pending": false,
    "subjects": [
      "Oscar Blois (1919–1992)"
    ],
    "citation": "PEDROSA, Marinaldo Gomes. Cinema no Jaraguá: lista de filmes produzidos no distrito desde 1978. Jaraguá SP Post, 2018. Disponível em: https://jaraguasp.blogspot.com/2018/06/cinema-no-jaragua-lista-filmes-distrito.html. Acesso em: 31 dez. 2026.",
    "lead": "PEDROSA, Marinaldo Gomes. ",
    "title": "Cinema no Jaraguá: lista de filmes produzidos no distrito desde 1978",
    "tail": ". Jaraguá SP Post, 2018."
  },
  {
    "groups": [
      "3"
    ],
    "ref": "PEDROSA, Marinaldo Gomes. Dona Gertrudes: Senhora da Fazenda Jaraguá e Dama da Corte Imperial. 2025.",
    "url": "",
    "access": "",
    "notes": [
      "Título localizado no levantamento anterior; URL exata ainda não recuperada"
    ],
    "pending": true,
    "subjects": [
      "Dona Gertrudes"
    ],
    "citation": "PEDROSA, Marinaldo Gomes. Dona Gertrudes: Senhora da Fazenda Jaraguá e Dama da Corte Imperial. 2025.",
    "lead": "PEDROSA, Marinaldo Gomes. ",
    "title": "Dona Gertrudes: Senhora da Fazenda Jaraguá e Dama da Corte Imperial",
    "tail": ". 2025."
  },
  {
    "groups": [
      "1"
    ],
    "ref": "PEDROSA, Marinaldo Gomes. Escola Isabel Vieira: ex-alunos (título completo a conferir).",
    "url": "https://jaraguasp.blogspot.com/2018/05/escola-isabel-vieira-ex-alunos-se.html",
    "access": "",
    "notes": [
      "fonte indicada; história da escola, não do vínculo residencial da patronesse"
    ],
    "pending": true,
    "subjects": [],
    "citation": "PEDROSA, Marinaldo Gomes. Escola Isabel Vieira: ex-alunos (título completo a conferir). Disponível em: https://jaraguasp.blogspot.com/2018/05/escola-isabel-vieira-ex-alunos-se.html.",
    "lead": "PEDROSA, Marinaldo Gomes. ",
    "title": "Escola Isabel Vieira: ex-alunos (título completo a conferir)",
    "tail": "."
  },
  {
    "groups": [
      "1",
      "3"
    ],
    "ref": "PEDROSA, Marinaldo Gomes. História da Estrada Turística do Jaraguá: a aventura continua. Jaraguá SP Post, abr. 2018.",
    "url": "https://jaraguasp.blogspot.com/2018/04/historia-estrada-turistica-do-jaragua-via-aventura.html",
    "access": "31 dez. 2026",
    "notes": [],
    "pending": false,
    "subjects": [
      "Estrada Turística, Henrique Manzo e Terra Indígena",
      "Henrique Manzo"
    ],
    "citation": "PEDROSA, Marinaldo Gomes. História da Estrada Turística do Jaraguá: a aventura continua. Jaraguá SP Post, abr. 2018. Disponível em: https://jaraguasp.blogspot.com/2018/04/historia-estrada-turistica-do-jaragua-via-aventura.html. Acesso em: 31 dez. 2026.",
    "lead": "PEDROSA, Marinaldo Gomes. ",
    "title": "História da Estrada Turística do Jaraguá: a aventura continua",
    "tail": ". Jaraguá SP Post, abr. 2018."
  },
  {
    "groups": [
      "2"
    ],
    "ref": "PEDROSA, Marinaldo Gomes. Inaugurado o Centro Intersetorial de Assistência à Mulher no distrito Jaraguá. 2018.",
    "url": "https://jaraguasp.blogspot.com/2018/07/inaugurado-centro-intersetorial-assistencia-mulher-distrito-jaragua.html",
    "access": "",
    "notes": [],
    "pending": true,
    "subjects": [],
    "citation": "PEDROSA, Marinaldo Gomes. Inaugurado o Centro Intersetorial de Assistência à Mulher no distrito Jaraguá. 2018. Disponível em: https://jaraguasp.blogspot.com/2018/07/inaugurado-centro-intersetorial-assistencia-mulher-distrito-jaragua.html.",
    "lead": "PEDROSA, Marinaldo Gomes. ",
    "title": "Inaugurado o Centro Intersetorial de Assistência à Mulher no distrito Jaraguá",
    "tail": ". 2018."
  },
  {
    "groups": [
      "credits"
    ],
    "ref": "PEDROSA, Marinaldo Gomes. Jaraguá Post. Website.",
    "url": "https://jaraguapost.substack.com/",
    "access": "",
    "notes": [
      "Website editorial oficial"
    ],
    "pending": true,
    "subjects": [],
    "citation": "PEDROSA, Marinaldo Gomes. Jaraguá Post. Website. Disponível em: https://jaraguapost.substack.com/.",
    "lead": "PEDROSA, Marinaldo Gomes. ",
    "title": "Jaraguá Post",
    "tail": ". Website."
  },
  {
    "groups": [
      "5"
    ],
    "ref": "PEDROSA, Marinaldo Gomes. Lançado o projeto Fauna e Flora do Parque Estadual Jaraguá. Participe! iNaturalist, 6 out. 2019.",
    "url": "https://www.inaturalist.org/posts/27976-lancado-o-projeto-fauna-e-flora-do-parque-estadual-jaragua-participe",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [],
    "citation": "PEDROSA, Marinaldo Gomes. Lançado o projeto Fauna e Flora do Parque Estadual Jaraguá. Participe! iNaturalist, 6 out. 2019. Disponível em: https://www.inaturalist.org/posts/27976-lancado-o-projeto-fauna-e-flora-do-parque-estadual-jaragua-participe. Acesso em: 1 jan. 2027.",
    "lead": "PEDROSA, Marinaldo Gomes. Lançado o projeto Fauna e Flora do Parque Estadual Jaraguá. Participe! ",
    "title": "iNaturalist",
    "tail": ", 6 out. 2019."
  },
  {
    "groups": [
      "3"
    ],
    "ref": "PEDROSA, Marinaldo Gomes. O distrito Jaraguá e sua produção cinematográfica. 2018.",
    "url": "https://jaraguasp.blogspot.com/2018/02/distrito-jaragua-producao-cinematografica.html",
    "access": "31 dez. 2026",
    "notes": [
      "Oscar Blois,"
    ],
    "pending": false,
    "subjects": [],
    "citation": "PEDROSA, Marinaldo Gomes. O distrito Jaraguá e sua produção cinematográfica. 2018. Disponível em: https://jaraguasp.blogspot.com/2018/02/distrito-jaragua-producao-cinematografica.html. Acesso em: 31 dez. 2026.",
    "lead": "PEDROSA, Marinaldo Gomes. ",
    "title": "O distrito Jaraguá e sua produção cinematográfica",
    "tail": ". 2018."
  },
  {
    "groups": [
      "3",
      "1"
    ],
    "ref": "PEDROSA, Marinaldo Gomes. O que revela o opúsculo de Narciza Manzo? 23 abr. 2017.",
    "url": "https://jaraguasp.blogspot.com/2017/04/revela-opusculo-narciza-manzo.html",
    "access": "31 dez. 2026",
    "notes": [
      "depoimento publicado de Narciza, residência do casal a partir de 1960, pintura histórica do casal",
      "Registro relacionado: PEDROSA, Marinaldo Gomes. O que revela o opúsculo de Narciza Manzo? 23 abr. 2017"
    ],
    "pending": false,
    "subjects": [
      "Narciza Ferreira da Silva Manzo"
    ],
    "citation": "PEDROSA, Marinaldo Gomes. O que revela o opúsculo de Narciza Manzo? 23 abr. 2017. Disponível em: https://jaraguasp.blogspot.com/2017/04/revela-opusculo-narciza-manzo.html. Acesso em: 31 dez. 2026.",
    "lead": "PEDROSA, Marinaldo Gomes. ",
    "title": "O que revela o opúsculo de Narciza Manzo? 23 abr",
    "tail": ". 2017."
  },
  {
    "groups": [
      "3",
      "1"
    ],
    "ref": "PEDROSA, Marinaldo Gomes. Pintura a céu aberto no bairro Jaraguá resiste a mais de 50 anos de intempéries. 21 abr. 2017.",
    "url": "https://jaraguasp.blogspot.com/2017/04/pintura-ceu-aberto-bairro-jaragua-resiste-mais-50-anos-intemperies.html",
    "access": "31 dez. 2026",
    "notes": [
      "Galeria Narciza, Coral da Paz, retratos e fotografias do acervo Paulo Rezzutti",
      "Registro relacionado: PEDROSA, Marinaldo Gomes. Pintura a céu aberto no bairro Jaraguá resiste a mais de 50 anos de intempéries. 21 abr. 2017"
    ],
    "pending": true,
    "subjects": [
      "Henrique Manzo (1896–1982)"
    ],
    "citation": "PEDROSA, Marinaldo Gomes. Pintura a céu aberto no bairro Jaraguá resiste a mais de 50 anos de intempéries. 21 abr. 2017. Disponível em: https://jaraguasp.blogspot.com/2017/04/pintura-ceu-aberto-bairro-jaragua-resiste-mais-50-anos-intemperies.html. Acesso em: 31 dez. 2026.",
    "lead": "PEDROSA, Marinaldo Gomes. ",
    "title": "Pintura a céu aberto no bairro Jaraguá resiste a mais de 50 anos de intempéries",
    "tail": ". 21 abr. 2017."
  },
  {
    "groups": [
      "3"
    ],
    "ref": "PEDROSA, Marinaldo Gomes. RTV Unicamp libera documentário sobre Oscar Blois para o Jaraguá SP Post. 2017.",
    "url": "https://jaraguasp.blogspot.com/2017/08/rtv-unicamp-libera-documentario-oscar-blois-jaragua-sp-post.html",
    "access": "31 dez. 2026",
    "notes": [],
    "pending": false,
    "subjects": [
      "Oscar Blois (1919–1992)"
    ],
    "citation": "PEDROSA, Marinaldo Gomes. RTV Unicamp libera documentário sobre Oscar Blois para o Jaraguá SP Post. 2017. Disponível em: https://jaraguasp.blogspot.com/2017/08/rtv-unicamp-libera-documentario-oscar-blois-jaragua-sp-post.html. Acesso em: 31 dez. 2026.",
    "lead": "PEDROSA, Marinaldo Gomes. ",
    "title": "RTV Unicamp libera documentário sobre Oscar Blois para o Jaraguá SP Post",
    "tail": ". 2017."
  },
  {
    "groups": [
      "3",
      "1"
    ],
    "ref": "PEDROSA, Marinaldo Gomes. Uma joia escondida. 17 dez. 2009.",
    "url": "https://gomesnaldo.wordpress.com/2009/12/17/uma-joia-escondida-jaragua-jornalismo-freelance/",
    "access": "31 dez. 2026",
    "notes": [
      "galeria, acervo e tentativa de doação",
      "Registro relacionado: PEDROSA, Marinaldo Gomes. Uma joia escondida. 17 dez. 2009"
    ],
    "pending": false,
    "subjects": [
      "Narciza Ferreira da Silva Manzo"
    ],
    "citation": "PEDROSA, Marinaldo Gomes. Uma joia escondida. 17 dez. 2009. Disponível em: https://gomesnaldo.wordpress.com/2009/12/17/uma-joia-escondida-jaragua-jornalismo-freelance/. Acesso em: 31 dez. 2026.",
    "lead": "PEDROSA, Marinaldo Gomes. ",
    "title": "Uma joia escondida",
    "tail": ". 17 dez. 2009."
  },
  {
    "groups": [
      "3"
    ],
    "ref": "PIRES, Aline Marinho Marks. O espelho Guarani Mbya: a autoimagem do Guarani Mbya na transição da infância para a juventude. 2019. Dissertação (Mestrado) – Universidade de São Paulo, São Paulo, 2019.",
    "url": "https://teses.usp.br/teses/disponiveis/8/8161/tde-23102019-174615/publico/2019_AlineMarinhoMarksPires_VCorr.pdf",
    "access": "31 dez. 2026",
    "notes": [
      "Registro relacionado: PIRES, Aline Marinho Marks. Dissertação, USP, 2019 (título a conferir)",
      "Página 50 consultada no levantamento"
    ],
    "pending": false,
    "subjects": [
      "Cacica Jandira (1934–2012)"
    ],
    "citation": "PIRES, Aline Marinho Marks. O espelho Guarani Mbya: a autoimagem do Guarani Mbya na transição da infância para a juventude. 2019. Dissertação (Mestrado) – Universidade de São Paulo, São Paulo, 2019. Disponível em: https://teses.usp.br/teses/disponiveis/8/8161/tde-23102019-174615/publico/2019_AlineMarinhoMarksPires_VCorr.pdf. Acesso em: 31 dez. 2026.",
    "lead": "PIRES, Aline Marinho Marks. ",
    "title": "O espelho Guarani Mbya: a autoimagem do Guarani Mbya na transição da infância para a juventude",
    "tail": ". 2019. Dissertação (Mestrado) – Universidade de São Paulo, São Paulo, 2019."
  },
  {
    "groups": [
      "credits"
    ],
    "ref": "PIXABAY. Content License Summary. [S. l.], [s. d.].",
    "url": "https://pixabay.com/service/license-summary/",
    "access": "31 dez. 2026",
    "notes": [
      "Condições de uso e adaptação dos materiais sonoros incorporados ao jogo; a distribuição independente dos arquivos não é autorizada pela licença."
    ],
    "pending": false,
    "subjects": [
      "Licença",
      "Áudio"
    ],
    "citation": "PIXABAY. Content License Summary. [S. l.], [s. d.]. Disponível em: https://pixabay.com/service/license-summary/. Acesso em: 31 dez. 2026.",
    "lead": "PIXABAY. ",
    "title": "Content License Summary",
    "tail": ". [S. l.], [s. d.]."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "PORT ST. LUCIE BOTANICAL GARDENS. Turk’s Cap – Wax Mallow.",
    "url": "https://www.pslbg.org/turk-cap-wax-mallow/",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Hibisco-colibri",
      "Malvaviscus penduliflorus"
    ],
    "citation": "PORT ST. LUCIE BOTANICAL GARDENS. Turk’s Cap – Wax Mallow. Disponível em: https://www.pslbg.org/turk-cap-wax-mallow/. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "PORT ST. LUCIE BOTANICAL GARDENS. Turk’s Cap – Wax Mallow",
    "tail": "."
  },
  {
    "groups": [
      "2"
    ],
    "ref": "PREFEITURA DE SÃO PAULO. Ade Sampa inaugura unidade do Teia no bairro do Jaraguá em São Paulo.",
    "url": "https://prefeitura.sp.gov.br/web/desenvolvimento/w/ade-sampa-inaugura-unidade-do-teia-no-bairro-do-jaragu%C3%A1-em-s%C3%A3o-paulo",
    "access": "",
    "notes": [],
    "pending": true,
    "subjects": [],
    "citation": "PREFEITURA DE SÃO PAULO. Ade Sampa inaugura unidade do Teia no bairro do Jaraguá em São Paulo. Disponível em: https://prefeitura.sp.gov.br/web/desenvolvimento/w/ade-sampa-inaugura-unidade-do-teia-no-bairro-do-jaragu%C3%A1-em-s%C3%A3o-paulo.",
    "lead": "PREFEITURA DE SÃO PAULO. ",
    "title": "Ade Sampa inaugura unidade do Teia no bairro do Jaraguá em São Paulo",
    "tail": "."
  },
  {
    "groups": [
      "3"
    ],
    "ref": "PREFEITURA DE SÃO PAULO. Bairro da Freguesia do Ó.",
    "url": "https://prefeitura.sp.gov.br/web/cultura/w/bibliotecas/bibliotecas_bairro/bibliotecas_m_z/thalescastanhodeandrade/5570",
    "access": "31 dez. 2026",
    "notes": [],
    "pending": false,
    "subjects": [],
    "citation": "PREFEITURA DE SÃO PAULO. Bairro da Freguesia do Ó. Disponível em: https://prefeitura.sp.gov.br/web/cultura/w/bibliotecas/bibliotecas_bairro/bibliotecas_m_z/thalescastanhodeandrade/5570. Acesso em: 31 dez. 2026.",
    "lead": "PREFEITURA DE SÃO PAULO. ",
    "title": "Bairro da Freguesia do Ó",
    "tail": "."
  },
  {
    "groups": [
      "2"
    ],
    "ref": "PREFEITURA DE SÃO PAULO. Centros de Convivência e Cooperativa por território.",
    "url": "https://prefeitura.sp.gov.br/web/saude/w/servi%C3%A7os-dos-centros-de-conviv%C3%AAncia-e-cooperativa-cecco-por-territ%C3%B3rio",
    "access": "",
    "notes": [],
    "pending": true,
    "subjects": [],
    "citation": "PREFEITURA DE SÃO PAULO. Centros de Convivência e Cooperativa por território. Disponível em: https://prefeitura.sp.gov.br/web/saude/w/servi%C3%A7os-dos-centros-de-conviv%C3%AAncia-e-cooperativa-cecco-por-territ%C3%B3rio.",
    "lead": "PREFEITURA DE SÃO PAULO. ",
    "title": "Centros de Convivência e Cooperativa por território",
    "tail": "."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "PREFEITURA DE SÃO PAULO. Pequena trilha pelas plantas medicinais da Mata Atlântica. 2026.",
    "url": "https://prefeitura.sp.gov.br/documents/d/meio_ambiente/pequena-trilha-pelas-plantas-medicinais-da-mata-atlantica_2026-pdf",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Flora"
    ],
    "citation": "PREFEITURA DE SÃO PAULO. Pequena trilha pelas plantas medicinais da Mata Atlântica. 2026. Disponível em: https://prefeitura.sp.gov.br/documents/d/meio_ambiente/pequena-trilha-pelas-plantas-medicinais-da-mata-atlantica_2026-pdf. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "PREFEITURA DE SÃO PAULO. Pequena trilha pelas plantas medicinais da Mata Atlântica. 2026",
    "tail": "."
  },
  {
    "groups": [
      "2"
    ],
    "ref": "PREFEITURA DE SÃO PAULO. Prefeitura de São Paulo comemora aniversário de coworking na zona noroeste da cidade.",
    "url": "https://prefeitura.sp.gov.br/web/desenvolvimento/w/prefeitura-de-s%C3%A3o-paulo-comemora-anivers%C3%A1rio-de-coworking-na-zona-noroeste-da-cidade-1",
    "access": "",
    "notes": [],
    "pending": true,
    "subjects": [],
    "citation": "PREFEITURA DE SÃO PAULO. Prefeitura de São Paulo comemora aniversário de coworking na zona noroeste da cidade. Disponível em: https://prefeitura.sp.gov.br/web/desenvolvimento/w/prefeitura-de-s%C3%A3o-paulo-comemora-anivers%C3%A1rio-de-coworking-na-zona-noroeste-da-cidade-1.",
    "lead": "PREFEITURA DE SÃO PAULO. ",
    "title": "Prefeitura de São Paulo comemora aniversário de coworking na zona noroeste da cidade",
    "tail": "."
  },
  {
    "groups": [
      "2"
    ],
    "ref": "PREFEITURA DE SÃO PAULO. Rede de saúde mental/CECCO.",
    "url": "https://prefeitura.sp.gov.br/web/saude/w/saude_mental_ad/303568",
    "access": "",
    "notes": [],
    "pending": true,
    "subjects": [],
    "citation": "PREFEITURA DE SÃO PAULO. Rede de saúde mental/CECCO. Disponível em: https://prefeitura.sp.gov.br/web/saude/w/saude_mental_ad/303568.",
    "lead": "PREFEITURA DE SÃO PAULO. ",
    "title": "Rede de saúde mental/CECCO",
    "tail": "."
  },
  {
    "groups": [
      "research"
    ],
    "ref": "QEDU. [Ficha da Escola Estadual Professora Isabel Vieira de Serpa e Paiva].",
    "url": "https://qedu.org.br/escola/35000243-isabel-vieira-de-serpa-e-paiva-professora",
    "access": "",
    "notes": [
      "Portal QEdu; responsabilidade institucional exata a conferir. Fonte indicada pelo editor"
    ],
    "pending": true,
    "subjects": [
      "Escola Isabel Vieira"
    ],
    "citation": "QEDU. [Ficha da Escola Estadual Professora Isabel Vieira de Serpa e Paiva]. Disponível em: https://qedu.org.br/escola/35000243-isabel-vieira-de-serpa-e-paiva-professora.",
    "lead": "QEDU. ",
    "title": "[Ficha da Escola Estadual Professora Isabel Vieira de Serpa e Paiva]",
    "tail": "."
  },
  {
    "groups": [
      "1"
    ],
    "ref": "R7. Conpresp aprova tombamento de muro de antiga pedreira do Jaraguá. 17 maio 2019.",
    "url": "https://noticias.r7.com/sao-paulo/conpresp-aprova-tombamento-de-muro-de-antiga-pedreira-do-jaragua-17052019/",
    "access": "",
    "notes": [],
    "pending": true,
    "subjects": [
      "Antiga Pedreira"
    ],
    "citation": "R7. Conpresp aprova tombamento de muro de antiga pedreira do Jaraguá. 17 maio 2019. Disponível em: https://noticias.r7.com/sao-paulo/conpresp-aprova-tombamento-de-muro-de-antiga-pedreira-do-jaragua-17052019/.",
    "lead": "R7. ",
    "title": "Conpresp aprova tombamento de muro de antiga pedreira do Jaraguá",
    "tail": ". 17 maio 2019."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "RANGE-WIDE patterns of nuclear and chloroplast DNA diversity in Vriesea gigantea (Bromeliaceae), a neotropical forest species. Heredity, 2009. DOI: 10.1038/hdy.2009.116.",
    "url": "https://www.nature.com/articles/hdy2009116",
    "access": "1 jan. 2027",
    "notes": [
      "Dados editoriais incompletos na pesquisa; verificar antes de citar formalmente."
    ],
    "pending": true,
    "subjects": [
      "Bromélia-graúda",
      "Vriesea gigantea"
    ],
    "citation": "RANGE-WIDE patterns of nuclear and chloroplast DNA diversity in Vriesea gigantea (Bromeliaceae), a neotropical forest species. Heredity, 2009. DOI: 10.1038/hdy.2009.116. Disponível em: https://www.nature.com/articles/hdy2009116. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "RANGE-WIDE patterns of nuclear and chloroplast DNA diversity in Vriesea gigantea (Bromeliaceae), a neotropical forest species. Heredity, 2009. DOI: 10.1038/hdy.2009.116",
    "tail": "."
  },
  {
    "groups": [
      "3"
    ],
    "ref": "REIS, Aquiles. São Paulo, berço de sambas e de sambistas como Germano Mathias. A Gazeta, 8 jun. 2021.",
    "url": "https://www.agazeta.com.br/colunas/aquiles-reis/sao-paulo-berco-de-sambas-e-de-sambistas-como-germano-mathias-0621",
    "access": "31 dez. 2026",
    "notes": [
      "residência e fotografia de Henrique Manreza/Folhapress"
    ],
    "pending": false,
    "subjects": [
      "Germano Mathias (1934–2023)"
    ],
    "citation": "REIS, Aquiles. São Paulo, berço de sambas e de sambistas como Germano Mathias. A Gazeta, 8 jun. 2021. Disponível em: https://www.agazeta.com.br/colunas/aquiles-reis/sao-paulo-berco-de-sambas-e-de-sambistas-como-germano-mathias-0621. Acesso em: 31 dez. 2026.",
    "lead": "REIS, Aquiles. ",
    "title": "São Paulo, berço de sambas e de sambistas como Germano Mathias",
    "tail": ". A Gazeta, 8 jun. 2021."
  },
  {
    "groups": [
      "4"
    ],
    "ref": "RENNER, Susanne Sabine. A revision of Rhynchanthera (Melastomataceae). Nordic Journal of Botany, Copenhagen, v. 9, p. 601–630, 1990.",
    "url": "https://citeseerx.ist.psu.edu/document?doi=b3456fbe95312083e82f5bbd3352a96d2dbcfc96&repid=rep1&type=pdf",
    "access": "31 dez. 2026",
    "notes": [
      "Registro Usteri 2 = 11580 (BR), janeiro de 1907"
    ],
    "pending": false,
    "subjects": [
      "Alfred Usteri (1869–1948)"
    ],
    "citation": "RENNER, Susanne Sabine. A revision of Rhynchanthera (Melastomataceae). Nordic Journal of Botany, Copenhagen, v. 9, p. 601–630, 1990. Disponível em: https://citeseerx.ist.psu.edu/document?doi=b3456fbe95312083e82f5bbd3352a96d2dbcfc96&repid=rep1&type=pdf. Acesso em: 31 dez. 2026.",
    "lead": "RENNER, Susanne Sabine. ",
    "title": "A revision of Rhynchanthera (Melastomataceae)",
    "tail": ". Nordic Journal of Botany, Copenhagen, v. 9, p. 601–630, 1990."
  },
  {
    "groups": [
      "3"
    ],
    "ref": "REPEP/USP. Referências culturais: TICP Jaraguá–Perus.",
    "url": "https://repep.fflch.usp.br/sites/repep.fflch.usp.br/files/upload/TICP%20JPA_mapa_16%20gr_fica_compressao.pdf",
    "access": "31 dez. 2026",
    "notes": [],
    "pending": false,
    "subjects": [
      "Henrique Manzo (1896–1982)"
    ],
    "citation": "REPEP/USP. Referências culturais: TICP Jaraguá–Perus. Disponível em: https://repep.fflch.usp.br/sites/repep.fflch.usp.br/files/upload/TICP%20JPA_mapa_16%20gr_fica_compressao.pdf. Acesso em: 31 dez. 2026.",
    "lead": "REPEP/USP. ",
    "title": "Referências culturais: TICP Jaraguá–Perus",
    "tail": "."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "ROYAL BOTANIC GARDEN EDINBURGH. Araucaria angustifolia. Threatened Conifers of the World.",
    "url": "https://threatenedconifers.rbge.org.uk/conifers/araucaria-angustifolia",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Araucária",
      "Araucaria angustifolia"
    ],
    "citation": "ROYAL BOTANIC GARDEN EDINBURGH. Araucaria angustifolia. Threatened Conifers of the World. Disponível em: https://threatenedconifers.rbge.org.uk/conifers/araucaria-angustifolia. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "ROYAL BOTANIC GARDEN EDINBURGH. Araucaria angustifolia. Threatened Conifers of the World",
    "tail": "."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "ROYAL BOTANIC GARDENS, KEW. *Cobaea scandens* Cav. Plants of the World Online.",
    "url": "https://powo.science.kew.org/taxon/urn%3Alsid%3Aipni.org%3Anames%3A61922-2",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Estefânia — Sino-de-catedral",
      "Cobaea scandens"
    ],
    "citation": "ROYAL BOTANIC GARDENS, KEW. *Cobaea scandens* Cav. Plants of the World Online. Disponível em: https://powo.science.kew.org/taxon/urn%3Alsid%3Aipni.org%3Anames%3A61922-2. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "ROYAL BOTANIC GARDENS, KEW. *Cobaea scandens* Cav. Plants of the World Online",
    "tail": "."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "ROYAL BOTANIC GARDENS, KEW. Asclepias curassavica L. Plants of the World Online.",
    "url": "https://powo.science.kew.org/taxon/94213-1",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Oficial-de-sala",
      "Asclepias curassavica"
    ],
    "citation": "ROYAL BOTANIC GARDENS, KEW. Asclepias curassavica L. Plants of the World Online. Disponível em: https://powo.science.kew.org/taxon/94213-1. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "ROYAL BOTANIC GARDENS, KEW. Asclepias curassavica L. Plants of the World Online",
    "tail": "."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "ROYAL BOTANIC GARDENS, KEW. Cecropia glaziovii Snethl. Plants of the World Online.",
    "url": "https://powo.science.kew.org/taxon/292376-2",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Embaúba-vermelha",
      "Cecropia glaziovii"
    ],
    "citation": "ROYAL BOTANIC GARDENS, KEW. Cecropia glaziovii Snethl. Plants of the World Online. Disponível em: https://powo.science.kew.org/taxon/292376-2. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "ROYAL BOTANIC GARDENS, KEW. Cecropia glaziovii Snethl. Plants of the World Online",
    "tail": "."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "ROYAL BOTANIC GARDENS, KEW. Impatiens walleriana Hook.f. Plants of the World Online.",
    "url": "https://powo.science.kew.org/taxon/urn%3Alsid%3Aipni.org%3Anames%3A374419-1",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Beijo-turco",
      "Impatiens walleriana"
    ],
    "citation": "ROYAL BOTANIC GARDENS, KEW. Impatiens walleriana Hook.f. Plants of the World Online. Disponível em: https://powo.science.kew.org/taxon/urn%3Alsid%3Aipni.org%3Anames%3A374419-1. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "ROYAL BOTANIC GARDENS, KEW. Impatiens walleriana Hook.f. Plants of the World Online",
    "tail": "."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "ROYAL BOTANIC GARDENS, KEW. Justicia brandegeeana Wassh. & L.B.Sm. Plants of the World Online.",
    "url": "https://powo.science.kew.org/taxon/urn%3Alsid%3Aipni.org%3Anames%3A289220-2/general-information",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Flor-camarão",
      "Justicia brandegeeana"
    ],
    "citation": "ROYAL BOTANIC GARDENS, KEW. Justicia brandegeeana Wassh. & L.B.Sm. Plants of the World Online. Disponível em: https://powo.science.kew.org/taxon/urn%3Alsid%3Aipni.org%3Anames%3A289220-2/general-information. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "ROYAL BOTANIC GARDENS, KEW. Justicia brandegeeana Wassh. & L.B.Sm. Plants of the World Online",
    "tail": "."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "ROYAL BOTANIC GARDENS, KEW. Justicia carnea Lindl. Plants of the World Online.",
    "url": "https://powo.science.kew.org/taxon/132826-2",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Jacobínia",
      "Justicia carnea"
    ],
    "citation": "ROYAL BOTANIC GARDENS, KEW. Justicia carnea Lindl. Plants of the World Online. Disponível em: https://powo.science.kew.org/taxon/132826-2. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "ROYAL BOTANIC GARDENS, KEW. Justicia carnea Lindl. Plants of the World Online",
    "tail": "."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "ROYAL BOTANIC GARDENS, KEW. Malvaviscus penduliflorus Moc. & Sessé ex DC. Plants of the World Online.",
    "url": "https://powo.science.kew.org/taxon/150478-2",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Hibisco-colibri",
      "Malvaviscus penduliflorus"
    ],
    "citation": "ROYAL BOTANIC GARDENS, KEW. Malvaviscus penduliflorus Moc. & Sessé ex DC. Plants of the World Online. Disponível em: https://powo.science.kew.org/taxon/150478-2. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "ROYAL BOTANIC GARDENS, KEW. Malvaviscus penduliflorus Moc. & Sessé ex DC. Plants of the World Online",
    "tail": "."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "ROYAL BOTANIC GARDENS, KEW. Piptadenia gonoacantha (Mart.) J.F.Macbr. Plants of the World Online.",
    "url": "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:199637-2",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Pau-jacaré",
      "Piptadenia gonoacantha"
    ],
    "citation": "ROYAL BOTANIC GARDENS, KEW. Piptadenia gonoacantha (Mart.) J.F.Macbr. Plants of the World Online. Disponível em: https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:199637-2. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "ROYAL BOTANIC GARDENS, KEW. Piptadenia gonoacantha (Mart.) J.F.Macbr. Plants of the World Online",
    "tail": "."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "ROYAL BOTANIC GARDENS, KEW. Tillandsia tricholepis Baker. Plants of the World Online.",
    "url": "https://powo.science.kew.org/taxon/urn%3Alsid%3Aipni.org%3Anames%3A125736-1",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Cravo-do-mato",
      "Tillandsia tricholepis"
    ],
    "citation": "ROYAL BOTANIC GARDENS, KEW. Tillandsia tricholepis Baker. Plants of the World Online. Disponível em: https://powo.science.kew.org/taxon/urn%3Alsid%3Aipni.org%3Anames%3A125736-1. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "ROYAL BOTANIC GARDENS, KEW. Tillandsia tricholepis Baker. Plants of the World Online",
    "tail": "."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "ROYAL BOTANIC GARDENS, KEW. Vitex polygama Cham. Plants of the World Online.",
    "url": "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:865939-1",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Tarumã-do-cerrado",
      "Vitex polygama"
    ],
    "citation": "ROYAL BOTANIC GARDENS, KEW. Vitex polygama Cham. Plants of the World Online. Disponível em: https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:865939-1. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "ROYAL BOTANIC GARDENS, KEW. Vitex polygama Cham. Plants of the World Online",
    "tail": "."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "ROYAL BOTANIC GARDENS, KEW. Vriesea gigantea Gaudich. Plants of the World Online.",
    "url": "https://powo.science.kew.org/taxon/urn%3Alsid%3Aipni.org%3Anames%3A126149-1",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Bromélia-graúda",
      "Vriesea gigantea"
    ],
    "citation": "ROYAL BOTANIC GARDENS, KEW. Vriesea gigantea Gaudich. Plants of the World Online. Disponível em: https://powo.science.kew.org/taxon/urn%3Alsid%3Aipni.org%3Anames%3A126149-1. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "ROYAL BOTANIC GARDENS, KEW. Vriesea gigantea Gaudich. Plants of the World Online",
    "tail": "."
  },
  {
    "groups": [
      "4"
    ],
    "ref": "SAINT-HILAIRE, Auguste de. Viagem à Província de São Paulo. Relato de 1819 citado em PAULA NETA, Maria Lina de. Lembranças de um pouso de tropeiros.",
    "url": "https://educapes.capes.gov.br/bitstream/capes/713102/2/Lembran%C3%A7as%20de%20um%20pouso%20de%20tropeiros.%20Disserta%C3%A7%C3%A3o%20Maria%20Lina%20de%20Paula%20Neta.pdf",
    "access": "31 dez. 2026",
    "notes": [],
    "pending": false,
    "subjects": [
      "Auguste de Saint-Hilaire (1779–1853)"
    ],
    "citation": "SAINT-HILAIRE, Auguste de. Viagem à Província de São Paulo. Relato de 1819 citado em PAULA NETA, Maria Lina de. Lembranças de um pouso de tropeiros. Disponível em: https://educapes.capes.gov.br/bitstream/capes/713102/2/Lembran%C3%A7as%20de%20um%20pouso%20de%20tropeiros.%20Disserta%C3%A7%C3%A3o%20Maria%20Lina%20de%20Paula%20Neta.pdf. Acesso em: 31 dez. 2026.",
    "lead": "SAINT-HILAIRE, Auguste de. ",
    "title": "Viagem à Província de São Paulo",
    "tail": ". Relato de 1819 citado em PAULA NETA, Maria Lina de. Lembranças de um pouso de tropeiros."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "SANCHES, Amanda Cristina Garito; ROCHA, Maria Eduarda Sousa Dayrell; AOYAMA, Elisa Mitsuko. [Estudo anatômico de órgãos de sustentação de Cobaea scandens]. In: ENCONTRO REGIONAL DE BOTÂNICOS MG, BA E ES, 42. Anais, p. 66 do PDF.",
    "url": "https://www.botanica.org.br/wp-content/uploads/Ebook-Anais42Erbot-1mar23-compressed.pdf",
    "access": "1 jan. 2027",
    "notes": [
      "Dados editoriais incompletos na pesquisa; verificar antes de citar formalmente."
    ],
    "pending": true,
    "subjects": [
      "Estefânia — Sino-de-catedral",
      "Cobaea scandens"
    ],
    "citation": "SANCHES, Amanda Cristina Garito; ROCHA, Maria Eduarda Sousa Dayrell; AOYAMA, Elisa Mitsuko. [Estudo anatômico de órgãos de sustentação de Cobaea scandens]. In: ENCONTRO REGIONAL DE BOTÂNICOS MG, BA E ES, 42. Anais, p. 66 do PDF. Disponível em: https://www.botanica.org.br/wp-content/uploads/Ebook-Anais42Erbot-1mar23-compressed.pdf. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "SANCHES, Amanda Cristina Garito; ROCHA, Maria Eduarda Sousa Dayrell; AOYAMA, Elisa Mitsuko. [Estudo anatômico de órgãos de sustentação de Cobaea scandens]. In: ENCONTRO REGIONAL DE BOTÂNICOS MG, BA E ES, 42. Anais, p. 66 do PDF",
    "tail": "."
  },
  {
    "groups": [
      "5"
    ],
    "ref": "SANTOS, Bárbara Gambaré dos; CAVENAGHI, Airton José. O processo de concretização do imaginário e a visitação no Parque Estadual do Jaraguá (SP). Revista Brasileira de Ecoturismo, São Paulo, v. 7, n. 1, p. 119–137, fev./abr. 2014.",
    "url": "https://periodicos.unifesp.br/index.php/ecoturismo/article/download/6343/4045",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Cascavel-sul-americana"
    ],
    "citation": "SANTOS, Bárbara Gambaré dos; CAVENAGHI, Airton José. O processo de concretização do imaginário e a visitação no Parque Estadual do Jaraguá (SP). Revista Brasileira de Ecoturismo, São Paulo, v. 7, n. 1, p. 119–137, fev./abr. 2014. Disponível em: https://periodicos.unifesp.br/index.php/ecoturismo/article/download/6343/4045. Acesso em: 1 jan. 2027.",
    "lead": "SANTOS, Bárbara Gambaré dos; CAVENAGHI, Airton José. O processo de concretização do imaginário e a visitação no Parque Estadual do Jaraguá (SP). ",
    "title": "Revista Brasileira de Ecoturismo",
    "tail": ", São Paulo, v. 7, n. 1, p. 119–137, fev./abr. 2014."
  },
  {
    "groups": [
      "1"
    ],
    "ref": "SANTUÁRIO SIÃO JARAGUÁ. Santuário: história.",
    "url": "https://santuariosiaojaragua.websiteseguro.com/santuario",
    "access": "31 dez. 2026",
    "notes": [],
    "pending": false,
    "subjects": [],
    "citation": "SANTUÁRIO SIÃO JARAGUÁ. Santuário: história. Disponível em: https://santuariosiaojaragua.websiteseguro.com/santuario. Acesso em: 31 dez. 2026.",
    "lead": "SANTUÁRIO SIÃO JARAGUÁ. ",
    "title": "Santuário: história",
    "tail": "."
  },
  {
    "groups": [
      "2"
    ],
    "ref": "SECRETARIA DA JUSTIÇA E CIDADANIA. Governo de São Paulo inaugura Espaço Prevenir no Jaraguá.",
    "url": "https://www.justica.sp.gov.br/sec_justica/imprensa/noticias/governodesaopauloinauguraespacoprevenirnojaragua",
    "access": "",
    "notes": [],
    "pending": true,
    "subjects": [],
    "citation": "SECRETARIA DA JUSTIÇA E CIDADANIA. Governo de São Paulo inaugura Espaço Prevenir no Jaraguá. Disponível em: https://www.justica.sp.gov.br/sec_justica/imprensa/noticias/governodesaopauloinauguraespacoprevenirnojaragua.",
    "lead": "SECRETARIA DA JUSTIÇA E CIDADANIA. ",
    "title": "Governo de São Paulo inaugura Espaço Prevenir no Jaraguá",
    "tail": "."
  },
  {
    "groups": [
      "4"
    ],
    "ref": "SENADO FEDERAL. História dos fundadores do Império do Brasil. v. 1, p. 158.",
    "url": "https://www2.senado.leg.br/bdsf/bitstream/handle/id/609577/Historia_fundadores_imperio_Brasil_v.1.pdf",
    "access": "31 dez. 2026",
    "notes": [],
    "pending": false,
    "subjects": [
      "José Bonifácio de Andrada e Silva (1763–1838)",
      "Martim Francisco Ribeiro de Andrada (1775–1844)"
    ],
    "citation": "SENADO FEDERAL. História dos fundadores do Império do Brasil. v. 1, p. 158. Disponível em: https://www2.senado.leg.br/bdsf/bitstream/handle/id/609577/Historia_fundadores_imperio_Brasil_v.1.pdf. Acesso em: 31 dez. 2026.",
    "lead": "SENADO FEDERAL. ",
    "title": "História dos fundadores do Império do Brasil",
    "tail": ". v. 1, p. 158."
  },
  {
    "groups": [
      "3"
    ],
    "ref": "SILVA, Carlos Alex (autor a conferir). Germano Mathias — O Catedrático do Samba.",
    "url": "https://www.linkedin.com/pulse/germano-mathias-o-catedr%C3%A1tico-do-samba-carlos-alex-silva",
    "access": "31 dez. 2026",
    "notes": [
      "referência visual, autoria da fotografia a conferir"
    ],
    "pending": true,
    "subjects": [],
    "citation": "SILVA, Carlos Alex (autor a conferir). Germano Mathias — O Catedrático do Samba. Disponível em: https://www.linkedin.com/pulse/germano-mathias-o-catedr%C3%A1tico-do-samba-carlos-alex-silva. Acesso em: 31 dez. 2026.",
    "lead": "SILVA, Carlos Alex (autor a conferir). ",
    "title": "Germano Mathias — O Catedrático do Samba",
    "tail": "."
  },
  {
    "groups": [
      "4"
    ],
    "ref": "SILVA, Rosilene Rodrigues. Tese, UFPR, registro Brade & Tamandaré 6406, Jaraguá, 5 jun. 1913.",
    "url": "https://acervodigital.ufpr.br/xmlui/bitstream/handle/1884/87543/D%20-%20D%20-%20ROSILENE%20RODRIGUES%20SILVA.pdf?isAllowed=y&sequence=1",
    "access": "31 dez. 2026",
    "notes": [],
    "pending": false,
    "subjects": [
      "Alexander Curt Brade (1881–1971)"
    ],
    "citation": "SILVA, Rosilene Rodrigues. Tese, UFPR, registro Brade & Tamandaré 6406, Jaraguá, 5 jun. 1913. Disponível em: https://acervodigital.ufpr.br/xmlui/bitstream/handle/1884/87543/D%20-%20D%20-%20ROSILENE%20RODRIGUES%20SILVA.pdf?isAllowed=y&sequence=1. Acesso em: 31 dez. 2026.",
    "lead": "SILVA, Rosilene Rodrigues. ",
    "title": "Tese, UFPR, registro Brade & Tamandaré 6406, Jaraguá, 5 jun",
    "tail": ". 1913."
  },
  {
    "groups": [
      "credits"
    ],
    "ref": "SOUNDDINO. Efeitos sonoros gratuitos para edição e áudios livres de royalties: perguntas frequentes. [S. l.], [s. d.].",
    "url": "https://sounddino.com/pt/",
    "access": "1 jan. 2027",
    "notes": [
      "A seção de perguntas frequentes declara permissão de uso comercial em jogos, adaptação dos efeitos e dispensa de atribuição. Não foi verificada autorização específica para redistribuição dos arquivos isoladamente. Fonte dos efeitos indicada pelo editor: https://sounddino.com/pt/search/?kind=sound&s=exclama%C3%A7%C3%A3o."
    ],
    "pending": false,
    "subjects": [
      "Áudio",
      "Combos",
      "SoundDino",
      "Licença"
    ],
    "lead": "SOUNDDINO. ",
    "title": "Efeitos sonoros gratuitos para edição e áudios livres de royalties: perguntas frequentes",
    "tail": ". [S. l.], [s. d.].",
    "citation": "SOUNDDINO. Efeitos sonoros gratuitos para edição e áudios livres de royalties: perguntas frequentes. [S. l.], [s. d.]. Disponível em: https://sounddino.com/pt/. Acesso em: 1 jan. 2027."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "SOUZA, F. M. et al. Caracterização da vegetação do Parque Estadual do Jaraguá: subsídios para o plano de manejo. IF Série Registros, n. 47, p. 1–47, mar. 2012.",
    "url": "https://smastr16.blob.core.windows.net/iflorestal/RIF/SerieRegistros/IFSR47/IFSR47.pdf",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Vegetação do parque",
      "Pau-jacaré",
      "Tarumã-do-cerrado",
      "Piptadenia gonoacantha",
      "Vitex polygama"
    ],
    "citation": "SOUZA, F. M. et al. Caracterização da vegetação do Parque Estadual do Jaraguá: subsídios para o plano de manejo. IF Série Registros, n. 47, p. 1–47, mar. 2012. Disponível em: https://smastr16.blob.core.windows.net/iflorestal/RIF/SerieRegistros/IFSR47/IFSR47.pdf. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "SOUZA, F. M. et al. Caracterização da vegetação do Parque Estadual do Jaraguá: subsídios para o plano de manejo. IF Série Registros, n. 47, p. 1–47, mar. 2012",
    "tail": "."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "SOUZA, F. M. et al. Caracterização da vegetação do Parque Estadual do Jaraguá: subsídios para o plano de manejo. IF Série Registros, n. 47, p. 1–47, mar. 2012.",
    "url": "https://www.infraestruturameioambiente.sp.gov.br/institutoflorestal/RIF/SerieRegistros/IFSR47/IFSR47.pdf",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Embaúba-vermelha",
      "Cecropia glaziovii"
    ],
    "citation": "SOUZA, F. M. et al. Caracterização da vegetação do Parque Estadual do Jaraguá: subsídios para o plano de manejo. IF Série Registros, n. 47, p. 1–47, mar. 2012. Disponível em: https://www.infraestruturameioambiente.sp.gov.br/institutoflorestal/RIF/SerieRegistros/IFSR47/IFSR47.pdf. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "SOUZA, F. M. et al. Caracterização da vegetação do Parque Estadual do Jaraguá: subsídios para o plano de manejo. IF Série Registros, n. 47, p. 1–47, mar. 2012",
    "tail": "."
  },
  {
    "groups": [
      "4"
    ],
    "ref": "SPIX, Johann Baptist von; MARTIUS, Carl Friedrich Philipp von. Travels in Brazil, in the years 1817–1820. v. 2.",
    "url": "https://upload.wikimedia.org/wikipedia/commons/9/99/Travels_in_Brazil%2C_in_the_years_1817-1820_vol2.pdf",
    "access": "31 dez. 2026",
    "notes": [
      "Registro relacionado: SPIX; MARTIUS. Travels in Brazil, in the years 1817–1820. v. 2"
    ],
    "pending": false,
    "subjects": [
      "Johann Baptist von Spix (1781–1826)",
      "Carl Friedrich Philipp von Martius (1794–1868)"
    ],
    "citation": "SPIX, Johann Baptist von; MARTIUS, Carl Friedrich Philipp von. Travels in Brazil, in the years 1817–1820. v. 2. Disponível em: https://upload.wikimedia.org/wikipedia/commons/9/99/Travels_in_Brazil%2C_in_the_years_1817-1820_vol2.pdf. Acesso em: 31 dez. 2026.",
    "lead": "SPIX, Johann Baptist von; MARTIUS, Carl Friedrich Philipp von. ",
    "title": "Travels in Brazil, in the years 1817–1820",
    "tail": ". v. 2."
  },
  {
    "groups": [
      "4"
    ],
    "ref": "STREAPCO, João Paulo França. Não há ponto final no morro das ambições! O bairro do Jaguaré como estudo de caso do processo de urbanização do município de São Paulo (1850–1935). 2022. Tese (Doutorado) – Universidade de São Paulo, São Paulo, 2022.",
    "url": "https://teses.usp.br/teses/disponiveis/8/8137/tde-06102022-122141/publico/2022_JoaoPauloFrancaStreapco_VCorrig.pdf",
    "access": "31 dez. 2026",
    "notes": [
      "Página 45 consultada no levantamento"
    ],
    "pending": false,
    "subjects": [
      "John Mawe (1764–1829)"
    ],
    "citation": "STREAPCO, João Paulo França. Não há ponto final no morro das ambições! O bairro do Jaguaré como estudo de caso do processo de urbanização do município de São Paulo (1850–1935). 2022. Tese (Doutorado) – Universidade de São Paulo, São Paulo, 2022. Disponível em: https://teses.usp.br/teses/disponiveis/8/8137/tde-06102022-122141/publico/2022_JoaoPauloFrancaStreapco_VCorrig.pdf. Acesso em: 31 dez. 2026.",
    "lead": "STREAPCO, João Paulo França. ",
    "title": "Não há ponto final no morro das ambições! O bairro do Jaguaré como estudo de caso do processo de urbanização do município de São Paulo (1850–1935)",
    "tail": ". 2022. Tese (Doutorado) – Universidade de São Paulo, São Paulo, 2022."
  },
  {
    "groups": [
      "credits"
    ],
    "ref": "studiokolomna-clock-ticking-60-second-countdown-118231.mp3. [Arquivo sonoro fornecido pelo editor].",
    "url": "",
    "access": "",
    "notes": [
      "Referência de pulsação da fase 2. Autor, origem e licença não confirmados; gravações de referência não incorporadas às trilhas originais",
      "Crédito histórico: material ou referência de versões anteriores; não incorporado à versão 0.1.21."
    ],
    "pending": true,
    "subjects": [],
    "citation": "studiokolomna-clock-ticking-60-second-countdown-118231.mp3. [Arquivo sonoro fornecido pelo editor].",
    "lead": "studiokolomna-clock-ticking-60-second-countdown-118231.mp3. ",
    "title": "[Arquivo sonoro fornecido pelo editor]",
    "tail": "."
  },
  {
    "groups": [
      "1"
    ],
    "ref": "SÃO PAULO (Estado). Decreto n. 26.118, de 16 de julho de 1956. Dá a denominação de Professora Isabel Vieira de Serpa e Paiva ao grupo escolar de Vila Jaraguá.",
    "url": "https://www.al.sp.gov.br/repositorio/legislacao/decreto/1956/decreto-26118-16.07.1956.html",
    "access": "31 dez. 2026",
    "notes": [],
    "pending": false,
    "subjects": [
      "Escola Isabel Vieira"
    ],
    "citation": "SÃO PAULO (Estado). Decreto n. 26.118, de 16 de julho de 1956. Dá a denominação de Professora Isabel Vieira de Serpa e Paiva ao grupo escolar de Vila Jaraguá. Disponível em: https://www.al.sp.gov.br/repositorio/legislacao/decreto/1956/decreto-26118-16.07.1956.html. Acesso em: 31 dez. 2026.",
    "lead": "SÃO PAULO (Estado). ",
    "title": "Decreto n",
    "tail": ". 26.118, de 16 de julho de 1956. Dá a denominação de Professora Isabel Vieira de Serpa e Paiva ao grupo escolar de Vila Jaraguá."
  },
  {
    "groups": [
      "5"
    ],
    "ref": "SÃO PAULO (Estado). Fundação Florestal. Guia dos primatas [das unidades de conservação estaduais]. São Paulo, 2020.",
    "url": "https://smastr12.blob.core.windows.net/fundacaoflorestal/sites/243/2020/10/guia-dos-primatas-ff-setembro-2020.pdf",
    "access": "1 jan. 2027",
    "notes": [
      "Título editorial completo a confirmar."
    ],
    "pending": true,
    "subjects": [
      "Macaco-prego-preto",
      "Sagui-de-tufos-brancos"
    ],
    "citation": "SÃO PAULO (Estado). Fundação Florestal. Guia dos primatas [das unidades de conservação estaduais]. São Paulo, 2020. Disponível em: https://smastr12.blob.core.windows.net/fundacaoflorestal/sites/243/2020/10/guia-dos-primatas-ff-setembro-2020.pdf. Acesso em: 1 jan. 2027.",
    "lead": "SÃO PAULO (Estado). Fundação Florestal. ",
    "title": "Guia dos primatas",
    "tail": " [das unidades de conservação estaduais]. São Paulo, 2020."
  },
  {
    "groups": [
      "1",
      "5",
      "6"
    ],
    "ref": "SÃO PAULO (Estado). Fundação Florestal. Plano de manejo do Parque Estadual do Jaraguá. Volume principal.",
    "url": "https://smastr16.blob.core.windows.net/fundacaoflorestal/2012/01/PE_%20JARAGUA/Volume_Principal_completo.pdf",
    "access": "31 dez. 2026",
    "notes": [
      "Seção 4.2; populações originais de quatis e macacos-prego desapareceram; novas populações provêm de solturas. Identificação dos macacos em nível de espécie não confirmada."
    ],
    "pending": false,
    "subjects": [
      "Pico, Parque Estadual e Casarão",
      "Pica-pau-de-cabeça-amarela",
      "Martim-pescador-grande",
      "Macaco-prego-preto",
      "Sagui-de-tufos-brancos",
      "Quati-de-cauda-anelada",
      "Tucano-de-bico-verde",
      "Preguiça-comum-sudestina",
      "Carcará",
      "Jacuguaçu",
      "Caxinguelê",
      "Tatu-galinha",
      "Araucária",
      "Araucaria angustifolia"
    ],
    "citation": "SÃO PAULO (Estado). Fundação Florestal. Plano de manejo do Parque Estadual do Jaraguá. Volume principal. Disponível em: https://smastr16.blob.core.windows.net/fundacaoflorestal/2012/01/PE_%20JARAGUA/Volume_Principal_completo.pdf. Acesso em: 31 dez. 2026.",
    "lead": "SÃO PAULO (Estado). ",
    "title": "Fundação Florestal",
    "tail": ". Plano de manejo do Parque Estadual do Jaraguá. Volume principal."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "SÃO PAULO (Estado). Fundação Florestal; Instituto Florestal. Parque Estadual do Jaraguá: Plano de Manejo. Volume principal e anexos.",
    "url": "https://documentacao.socioambiental.org/ato_normativo/UC/4206_20200211_150243.pdf",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Beijo-turco",
      "Araucária",
      "Embaúba-vermelha",
      "Pau-jacaré",
      "Tarumã-do-cerrado",
      "Plano de manejo",
      "Vitex polygama"
    ],
    "citation": "SÃO PAULO (Estado). Fundação Florestal; Instituto Florestal. Parque Estadual do Jaraguá: Plano de Manejo. Volume principal e anexos. Disponível em: https://documentacao.socioambiental.org/ato_normativo/UC/4206_20200211_150243.pdf. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "SÃO PAULO (Estado). Fundação Florestal; Instituto Florestal. Parque Estadual do Jaraguá: Plano de Manejo. Volume principal e anexos",
    "tail": "."
  },
  {
    "groups": [
      "2"
    ],
    "ref": "SÃO PAULO (Estado). Nova estação Vila Aurora da CPTM começa a operar. 15 set. 2013.",
    "url": "https://www.sp.gov.br/sp/canais-comunicacao/noticias/nova-estacao-vila-aurora-da-cptm-comeca-a-operar/",
    "access": "31 dez. 2026",
    "notes": [],
    "pending": false,
    "subjects": [
      "Estação Vila Aurora"
    ],
    "citation": "SÃO PAULO (Estado). Nova estação Vila Aurora da CPTM começa a operar. 15 set. 2013. Disponível em: https://www.sp.gov.br/sp/canais-comunicacao/noticias/nova-estacao-vila-aurora-da-cptm-comeca-a-operar/. Acesso em: 31 dez. 2026.",
    "lead": "SÃO PAULO (Estado). ",
    "title": "Nova estação Vila Aurora da CPTM começa a operar",
    "tail": ". 15 set. 2013."
  },
  {
    "groups": [
      "2"
    ],
    "ref": "SÃO PAULO (Estado). Relatório anual do governo do Estado de São Paulo. 2003, p. 240.",
    "url": "https://portal.fazenda.sp.gov.br/acessoinformacao/Downloads/Relat%C3%B3rio-Anual-do-Governo-do-Estado/Relat%C3%B3rio%20Anual%20do%20Governo%20do%20Estado%20relatorio%20%202003.pdf#page=240",
    "access": "",
    "notes": [],
    "pending": true,
    "subjects": [
      "CIC Oeste"
    ],
    "citation": "SÃO PAULO (Estado). Relatório anual do governo do Estado de São Paulo. 2003, p. 240. Disponível em: https://portal.fazenda.sp.gov.br/acessoinformacao/Downloads/Relat%C3%B3rio-Anual-do-Governo-do-Estado/Relat%C3%B3rio%20Anual%20do%20Governo%20do%20Estado%20relatorio%20%202003.pdf#page=240.",
    "lead": "SÃO PAULO (Estado). ",
    "title": "Relatório anual do governo do Estado de São Paulo",
    "tail": ". 2003, p. 240."
  },
  {
    "groups": [
      "research"
    ],
    "ref": "SÃO PAULO (Estado). Secretaria da Educação. Transparência Educação: ficha da escola código 243.",
    "url": "https://transparencia.educacao.sp.gov.br/Home/DetalhesEscola?codesc=243",
    "access": "",
    "notes": [],
    "pending": true,
    "subjects": [
      "Escola Isabel Vieira"
    ],
    "citation": "SÃO PAULO (Estado). Secretaria da Educação. Transparência Educação: ficha da escola código 243. Disponível em: https://transparencia.educacao.sp.gov.br/Home/DetalhesEscola?codesc=243.",
    "lead": "SÃO PAULO (Estado). ",
    "title": "Secretaria da Educação",
    "tail": ". Transparência Educação: ficha da escola código 243."
  },
  {
    "groups": [
      "2"
    ],
    "ref": "SÃO PAULO (Estado). Secretaria da Segurança Pública. [Dados estatísticos de ocorrências por distrito policial].",
    "url": "",
    "access": "",
    "notes": [
      "Fonte primária indicada pelo levantamento; série, URL exata e data de consulta não registradas"
    ],
    "pending": true,
    "subjects": [
      "74º Distrito Policial"
    ],
    "citation": "SÃO PAULO (Estado). Secretaria da Segurança Pública. [Dados estatísticos de ocorrências por distrito policial].",
    "lead": "SÃO PAULO (Estado). ",
    "title": "Secretaria da Segurança Pública",
    "tail": ". [Dados estatísticos de ocorrências por distrito policial]."
  },
  {
    "groups": [
      "5"
    ],
    "ref": "SÃO PAULO (Estado). Secretaria de Meio Ambiente, Infraestrutura e Logística. Pró-Primatas Paulistas.",
    "url": "https://semil.sp.gov.br/sma/proprimatas/",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Sagui-de-tufos-brancos"
    ],
    "citation": "SÃO PAULO (Estado). Secretaria de Meio Ambiente, Infraestrutura e Logística. Pró-Primatas Paulistas. Disponível em: https://semil.sp.gov.br/sma/proprimatas/. Acesso em: 1 jan. 2027.",
    "lead": "SÃO PAULO (Estado). Secretaria de Meio Ambiente, Infraestrutura e Logística. ",
    "title": "Pró-Primatas Paulistas",
    "tail": "."
  },
  {
    "groups": [
      "3"
    ],
    "ref": "SÃO PAULO (Município). A retomada: São Paulo é território indígena.",
    "url": "https://autodromodeinterlagos.prefeitura.sp.gov.br/documents/d/assistencia_social/a-retomada-sao-paulo-e-territorio-indigena-pdf",
    "access": "31 dez. 2026",
    "notes": [],
    "pending": false,
    "subjects": [
      "José Fernandes Soares — Karai Poty (c. 1940–2021)"
    ],
    "citation": "SÃO PAULO (Município). A retomada: São Paulo é território indígena. Disponível em: https://autodromodeinterlagos.prefeitura.sp.gov.br/documents/d/assistencia_social/a-retomada-sao-paulo-e-territorio-indigena-pdf. Acesso em: 31 dez. 2026.",
    "lead": "SÃO PAULO (Município). ",
    "title": "A retomada: São Paulo é território indígena",
    "tail": "."
  },
  {
    "groups": [
      "3",
      "1"
    ],
    "ref": "SÃO PAULO (Município). Aniversário do Bairro. 3 out. 2017.",
    "url": "https://prefeitura.sp.gov.br/web/pirituba_jaragua/w/noticias/77011",
    "access": "31 dez. 2026",
    "notes": [
      "fonte indicada pelo editor; proprietários de áreas da Fazenda Jaraguá",
      "Registro relacionado: PREFEITURA DE SÃO PAULO. Histórico de Pirituba/Jaraguá (título a conferir)"
    ],
    "pending": true,
    "subjects": [
      "Ana Eufrosina de Araújo Ribeiro",
      "Lucrécia Leme de Araújo"
    ],
    "citation": "SÃO PAULO (Município). Aniversário do Bairro. 3 out. 2017. Disponível em: https://prefeitura.sp.gov.br/web/pirituba_jaragua/w/noticias/77011. Acesso em: 31 dez. 2026.",
    "lead": "SÃO PAULO (Município). ",
    "title": "Aniversário do Bairro",
    "tail": ". 3 out. 2017."
  },
  {
    "groups": [
      "2"
    ],
    "ref": "SÃO PAULO (Município). Comissão do Patrimônio Imobiliário. Pauta da reunião ordinária de 7 de julho de 2022, p. 6.",
    "url": "https://www.prefeitura.sp.gov.br/cidade/secretarias/upload/governo/gestao/arquivos/QUADRO%20DE%20RESUMO%20DA%20PAUTA%2007_07_22.pdf#page=6",
    "access": "31 dez. 2026",
    "notes": [
      "O documento informa execução da obra em 2003; a data de inauguração de 2002 da ficha precisa ser revisada"
    ],
    "pending": false,
    "subjects": [
      "Posto de Bombeiros do Jaraguá"
    ],
    "citation": "SÃO PAULO (Município). Comissão do Patrimônio Imobiliário. Pauta da reunião ordinária de 7 de julho de 2022, p. 6. Disponível em: https://www.prefeitura.sp.gov.br/cidade/secretarias/upload/governo/gestao/arquivos/QUADRO%20DE%20RESUMO%20DA%20PAUTA%2007_07_22.pdf#page=6. Acesso em: 31 dez. 2026.",
    "lead": "SÃO PAULO (Município). ",
    "title": "Comissão do Patrimônio Imobiliário",
    "tail": ". Pauta da reunião ordinária de 7 de julho de 2022, p. 6."
  },
  {
    "groups": [
      "1"
    ],
    "ref": "SÃO PAULO (Município). Decreto n. 20.967, de 4 de junho de 1985.",
    "url": "https://legislacao.prefeitura.sp.gov.br/decreto-20967-de-4-de-junho-de-1985",
    "access": "",
    "notes": [
      "Denominação da Praça Pedro Guilherme Vivan"
    ],
    "pending": true,
    "subjects": [
      "Alambique dos Irmãos Vivan"
    ],
    "citation": "SÃO PAULO (Município). Decreto n. 20.967, de 4 de junho de 1985. Disponível em: https://legislacao.prefeitura.sp.gov.br/decreto-20967-de-4-de-junho-de-1985.",
    "lead": "SÃO PAULO (Município). ",
    "title": "Decreto n",
    "tail": ". 20.967, de 4 de junho de 1985."
  },
  {
    "groups": [
      "3"
    ],
    "ref": "SÃO PAULO (Município). Diário Oficial do Município, 5 jun. 1985, p. 2.",
    "url": "https://www.imprensaoficial.com.br/DO/GatewayPDF.aspx?caderno=Di%C3%A1rio+do+Munic%C3%ADpio&data=05%2F06%2F1985&link=%2F1985%2Fdiario+do+municipio%2Fjunho%2F05%2Fpag_0002_37BKOVL5OHTUUe793DECD5QHUK4.pdf&pagina=2&paginaordenacao=100002",
    "access": "31 dez. 2026",
    "notes": [],
    "pending": false,
    "subjects": [
      "Pedro Guilherme Vivan (1904–1977)"
    ],
    "citation": "SÃO PAULO (Município). Diário Oficial do Município, 5 jun. 1985, p. 2. Disponível em: https://www.imprensaoficial.com.br/DO/GatewayPDF.aspx?caderno=Di%C3%A1rio+do+Munic%C3%ADpio&data=05%2F06%2F1985&link=%2F1985%2Fdiario+do+municipio%2Fjunho%2F05%2Fpag_0002_37BKOVL5OHTUUe793DECD5QHUK4.pdf&pagina=2&paginaordenacao=100002. Acesso em: 31 dez. 2026.",
    "lead": "SÃO PAULO (Município). ",
    "title": "Diário Oficial do Município, 5 jun",
    "tail": ". 1985, p. 2."
  },
  {
    "groups": [
      "2"
    ],
    "ref": "SÃO PAULO (Município). Entulho no lugar certo. 14 jun. 2012.",
    "url": "https://prefeitura.sp.gov.br/web/pirituba_jaragua/w/noticias/33673",
    "access": "31 dez. 2026",
    "notes": [],
    "pending": false,
    "subjects": [
      "Ecopontos Voith e Alexios Jafet"
    ],
    "citation": "SÃO PAULO (Município). Entulho no lugar certo. 14 jun. 2012. Disponível em: https://prefeitura.sp.gov.br/web/pirituba_jaragua/w/noticias/33673. Acesso em: 31 dez. 2026.",
    "lead": "SÃO PAULO (Município). ",
    "title": "Entulho no lugar certo",
    "tail": ". 14 jun. 2012."
  },
  {
    "groups": [
      "2"
    ],
    "ref": "SÃO PAULO (Município). Histórico da Biblioteca Érico Veríssimo.",
    "url": "https://prefeitura.sp.gov.br/web/cultura/w/bibliotecas/bibliotecas_bairro/bibliotecas_a_l/ericoverissimo/4673",
    "access": "31 dez. 2026",
    "notes": [],
    "pending": false,
    "subjects": [
      "Biblioteca Pública Érico Veríssimo"
    ],
    "citation": "SÃO PAULO (Município). Histórico da Biblioteca Érico Veríssimo. Disponível em: https://prefeitura.sp.gov.br/web/cultura/w/bibliotecas/bibliotecas_bairro/bibliotecas_a_l/ericoverissimo/4673. Acesso em: 31 dez. 2026.",
    "lead": "SÃO PAULO (Município). ",
    "title": "Histórico da Biblioteca Érico Veríssimo",
    "tail": "."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "SÃO PAULO (Município). Portaria SVMA nº 19/2010.",
    "url": "https://legislacao.prefeitura.sp.gov.br/portaria-secretaria-municipal-do-verde-e-do-meio-ambiente-19-de-1-de-abril-de-2010/consolidado",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Beijo-turco",
      "Espécies exóticas invasoras"
    ],
    "citation": "SÃO PAULO (Município). Portaria SVMA nº 19/2010. Disponível em: https://legislacao.prefeitura.sp.gov.br/portaria-secretaria-municipal-do-verde-e-do-meio-ambiente-19-de-1-de-abril-de-2010/consolidado. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "SÃO PAULO (Município). Portaria SVMA nº 19/2010",
    "tail": "."
  },
  {
    "groups": [
      "2"
    ],
    "ref": "SÃO PAULO (Município). Prefeitura entrega segundo viaduto do Complexo Viário Jaraguá. 18 mar. 2010.",
    "url": "https://prefeitura.sp.gov.br/web/comunicacao/w/noticias/114729",
    "access": "31 dez. 2026",
    "notes": [],
    "pending": false,
    "subjects": [
      "Viaduto do Jaraguá"
    ],
    "citation": "SÃO PAULO (Município). Prefeitura entrega segundo viaduto do Complexo Viário Jaraguá. 18 mar. 2010. Disponível em: https://prefeitura.sp.gov.br/web/comunicacao/w/noticias/114729. Acesso em: 31 dez. 2026.",
    "lead": "SÃO PAULO (Município). ",
    "title": "Prefeitura entrega segundo viaduto do Complexo Viário Jaraguá",
    "tail": ". 18 mar. 2010."
  },
  {
    "groups": [
      "2"
    ],
    "ref": "SÃO PAULO (Município). Prefeitura inaugura segundo Armazém Solidário, em que população de baixa renda pode comprar alimentos por até metade do preço. 2024.",
    "url": "https://prefeitura.sp.gov.br/web/direitos_humanos/w/noticias/362872",
    "access": "31 dez. 2026",
    "notes": [],
    "pending": false,
    "subjects": [
      "Sacolão City Jaraguá"
    ],
    "citation": "SÃO PAULO (Município). Prefeitura inaugura segundo Armazém Solidário, em que população de baixa renda pode comprar alimentos por até metade do preço. 2024. Disponível em: https://prefeitura.sp.gov.br/web/direitos_humanos/w/noticias/362872. Acesso em: 31 dez. 2026.",
    "lead": "SÃO PAULO (Município). ",
    "title": "Prefeitura inaugura segundo Armazém Solidário, em que população de baixa renda pode comprar alimentos por até metade do preço",
    "tail": ". 2024."
  },
  {
    "groups": [
      "2"
    ],
    "ref": "SÃO PAULO (Município). Saiba mais sobre os Ecopontos.",
    "url": "https://smartsampa.prefeitura.sp.gov.br/web/pirituba_jaragua/w/noticias/129844",
    "access": "31 dez. 2026",
    "notes": [],
    "pending": false,
    "subjects": [
      "Ecopontos Voith e Alexios Jafet"
    ],
    "citation": "SÃO PAULO (Município). Saiba mais sobre os Ecopontos. Disponível em: https://smartsampa.prefeitura.sp.gov.br/web/pirituba_jaragua/w/noticias/129844. Acesso em: 31 dez. 2026.",
    "lead": "SÃO PAULO (Município). ",
    "title": "Saiba mais sobre os Ecopontos",
    "tail": "."
  },
  {
    "groups": [
      "5"
    ],
    "ref": "SÃO PAULO (Município). Secretaria Municipal do Verde e do Meio Ambiente. Caracará.",
    "url": "https://prefeitura.sp.gov.br/web/meio_ambiente/w/servicos/fauna/especies_da_cidade/13235",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Carcará"
    ],
    "citation": "SÃO PAULO (Município). Secretaria Municipal do Verde e do Meio Ambiente. Caracará. Disponível em: https://prefeitura.sp.gov.br/web/meio_ambiente/w/servicos/fauna/especies_da_cidade/13235. Acesso em: 1 jan. 2027.",
    "lead": "SÃO PAULO (Município). Secretaria Municipal do Verde e do Meio Ambiente. ",
    "title": "Caracará",
    "tail": "."
  },
  {
    "groups": [
      "5"
    ],
    "ref": "SÃO PAULO (Município). Secretaria Municipal do Verde e do Meio Ambiente. Caxinguelê.",
    "url": "https://prefeitura.sp.gov.br/web/meio_ambiente/w/servicos/fauna/especies_da_cidade/8908",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Caxinguelê"
    ],
    "citation": "SÃO PAULO (Município). Secretaria Municipal do Verde e do Meio Ambiente. Caxinguelê. Disponível em: https://prefeitura.sp.gov.br/web/meio_ambiente/w/servicos/fauna/especies_da_cidade/8908. Acesso em: 1 jan. 2027.",
    "lead": "SÃO PAULO (Município). Secretaria Municipal do Verde e do Meio Ambiente. ",
    "title": "Caxinguelê",
    "tail": "."
  },
  {
    "groups": [
      "5"
    ],
    "ref": "SÃO PAULO (Município). Secretaria Municipal do Verde e do Meio Ambiente. Jacuguaçú (jacuaçu). 15 dez. 2009.",
    "url": "https://prefeitura.sp.gov.br/web/meio_ambiente/w/servicos/fauna/especies_da_cidade/13263",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Jacuguaçu"
    ],
    "citation": "SÃO PAULO (Município). Secretaria Municipal do Verde e do Meio Ambiente. Jacuguaçú (jacuaçu). 15 dez. 2009. Disponível em: https://prefeitura.sp.gov.br/web/meio_ambiente/w/servicos/fauna/especies_da_cidade/13263. Acesso em: 1 jan. 2027.",
    "lead": "SÃO PAULO (Município). Secretaria Municipal do Verde e do Meio Ambiente. ",
    "title": "Jacuguaçú (jacuaçu)",
    "tail": ". 15 dez. 2009."
  },
  {
    "groups": [
      "5"
    ],
    "ref": "SÃO PAULO (Município). Secretaria Municipal do Verde e do Meio Ambiente. Tatu-galinha.",
    "url": "https://coleta.prefeitura.sp.gov.br/web/meio_ambiente/w/servicos/fauna/especies_da_cidade/8622",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Tatu-galinha"
    ],
    "citation": "SÃO PAULO (Município). Secretaria Municipal do Verde e do Meio Ambiente. Tatu-galinha. Disponível em: https://coleta.prefeitura.sp.gov.br/web/meio_ambiente/w/servicos/fauna/especies_da_cidade/8622. Acesso em: 1 jan. 2027.",
    "lead": "SÃO PAULO (Município). Secretaria Municipal do Verde e do Meio Ambiente. ",
    "title": "Tatu-galinha",
    "tail": "."
  },
  {
    "groups": [
      "5"
    ],
    "ref": "SÃO PAULO (Município). Secretaria Municipal do Verde e do Meio Ambiente. Tucano-de-bico-verde.",
    "url": "https://www2.prefeitura.sp.gov.br/web/meio_ambiente/w/servicos/fauna/especies_da_cidade/11287",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Tucano-de-bico-verde"
    ],
    "citation": "SÃO PAULO (Município). Secretaria Municipal do Verde e do Meio Ambiente. Tucano-de-bico-verde. Disponível em: https://www2.prefeitura.sp.gov.br/web/meio_ambiente/w/servicos/fauna/especies_da_cidade/11287. Acesso em: 1 jan. 2027.",
    "lead": "SÃO PAULO (Município). Secretaria Municipal do Verde e do Meio Ambiente. ",
    "title": "Tucano-de-bico-verde",
    "tail": "."
  },
  {
    "groups": [
      "5"
    ],
    "ref": "SÃO PAULO (Município). Secretaria Municipal do Verde e do Meio Ambiente. Você conhece a preguiça-de-três-dedos?",
    "url": "https://prefeitura.sp.gov.br/web/meio_ambiente/w/noticias/232171",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Preguiça-comum-sudestina"
    ],
    "citation": "SÃO PAULO (Município). Secretaria Municipal do Verde e do Meio Ambiente. Você conhece a preguiça-de-três-dedos? Disponível em: https://prefeitura.sp.gov.br/web/meio_ambiente/w/noticias/232171. Acesso em: 1 jan. 2027.",
    "lead": "SÃO PAULO (Município). Secretaria Municipal do Verde e do Meio Ambiente. ",
    "title": "Você conhece a preguiça-de-três-dedos?",
    "tail": ""
  },
  {
    "groups": [
      "5"
    ],
    "ref": "SÃO PAULO (Município). Secretaria Municipal do Verde e do Meio Ambiente. Você conhece o Parque Pinheirinho d’Água? São Paulo, [2019].",
    "url": "https://prefeitura.sp.gov.br/web/meio_ambiente/w/noticias/269428",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Caxinguelê"
    ],
    "citation": "SÃO PAULO (Município). Secretaria Municipal do Verde e do Meio Ambiente. Você conhece o Parque Pinheirinho d’Água? São Paulo, [2019]. Disponível em: https://prefeitura.sp.gov.br/web/meio_ambiente/w/noticias/269428. Acesso em: 1 jan. 2027.",
    "lead": "SÃO PAULO (Município). Secretaria Municipal do Verde e do Meio Ambiente. ",
    "title": "Você conhece o Parque Pinheirinho d’Água?",
    "tail": " São Paulo, [2019]."
  },
  {
    "groups": [
      "research"
    ],
    "ref": "SÃO PAULO BAIRROS. Jardim Vivan.",
    "url": "https://saopaulobairros.com.br/bairros/jardim-vivan",
    "access": "",
    "notes": [],
    "pending": true,
    "subjects": [
      "Pedro Guilherme Vivan"
    ],
    "citation": "SÃO PAULO BAIRROS. Jardim Vivan. Disponível em: https://saopaulobairros.com.br/bairros/jardim-vivan.",
    "lead": "SÃO PAULO BAIRROS. ",
    "title": "Jardim Vivan",
    "tail": "."
  },
  {
    "groups": [
      "3"
    ],
    "ref": "SÃO PAULO BAIRROS. Praça Pedro Guilherme Vivan.",
    "url": "https://saopaulobairros.com.br/ruas/praca-pedro-guilherme-vivan",
    "access": "31 dez. 2026",
    "notes": [
      "fonte indicada pelo editor, indisponível na consulta atual)",
      "fonte indicada, conferir registro municipal original e datas",
      "Registro relacionado: DICIONÁRIO DE RUAS / São Paulo Bairros. Praça Pedro Guilherme Vivan"
    ],
    "pending": true,
    "subjects": [
      "Pedro Guilherme Vivan (1904–1977)"
    ],
    "citation": "SÃO PAULO BAIRROS. Praça Pedro Guilherme Vivan. Disponível em: https://saopaulobairros.com.br/ruas/praca-pedro-guilherme-vivan. Acesso em: 31 dez. 2026.",
    "lead": "SÃO PAULO BAIRROS. ",
    "title": "Praça Pedro Guilherme Vivan",
    "tail": "."
  },
  {
    "groups": [
      "3"
    ],
    "ref": "TESTA, Adriana. Caminhos de saberes. USP.",
    "url": "https://spap.fflch.usp.br/sites/spap.fflch.usp.br/files/Adriana%20Testa%20-%20Caminhos%20de%20saberes%2011%2007%202018.pdf",
    "access": "31 dez. 2026",
    "notes": [],
    "pending": false,
    "subjects": [
      "José Fernandes Soares — Karai Poty (c. 1940–2021)"
    ],
    "citation": "TESTA, Adriana. Caminhos de saberes. USP. Disponível em: https://spap.fflch.usp.br/sites/spap.fflch.usp.br/files/Adriana%20Testa%20-%20Caminhos%20de%20saberes%2011%2007%202018.pdf. Acesso em: 31 dez. 2026.",
    "lead": "TESTA, Adriana. ",
    "title": "Caminhos de saberes",
    "tail": ". USP."
  },
  {
    "groups": [
      "3"
    ],
    "ref": "TV BRASIL. Sambista Germano Mathias morre aos 88 anos. 23 fev. 2023.",
    "url": "https://tvbrasil.ebc.com.br/reporter-sao-paulo/2023/02/sambista-germano-mathias-morre-aos-88-anos?page=1",
    "access": "31 dez. 2026",
    "notes": [],
    "pending": false,
    "subjects": [
      "Germano Mathias (1934–2023)"
    ],
    "citation": "TV BRASIL. Sambista Germano Mathias morre aos 88 anos. 23 fev. 2023. Disponível em: https://tvbrasil.ebc.com.br/reporter-sao-paulo/2023/02/sambista-germano-mathias-morre-aos-88-anos?page=1. Acesso em: 31 dez. 2026.",
    "lead": "TV BRASIL. ",
    "title": "Sambista Germano Mathias morre aos 88 anos",
    "tail": ". 23 fev. 2023."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "UFRJ. Museu Nacional. Horto Botânico: Vitex polygama.",
    "url": "https://museunacional.ufrj.br/hortobotanico/restinga/vitexpolygama.html",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Tarumã-do-cerrado",
      "Vitex polygama"
    ],
    "citation": "UFRJ. Museu Nacional. Horto Botânico: Vitex polygama. Disponível em: https://museunacional.ufrj.br/hortobotanico/restinga/vitexpolygama.html. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "UFRJ. Museu Nacional. Horto Botânico: Vitex polygama",
    "tail": "."
  },
  {
    "groups": [
      "4"
    ],
    "ref": "UNESP. Dissertação, p. 62.",
    "url": "https://repositorio.unesp.br/server/api/core/bitstreams/c7532bad-4b23-4fc9-be95-18643a38b661/content",
    "access": "31 dez. 2026",
    "notes": [],
    "pending": true,
    "subjects": [
      "John Mawe (1764–1829)"
    ],
    "citation": "UNESP. Dissertação, p. 62. Disponível em: https://repositorio.unesp.br/server/api/core/bitstreams/c7532bad-4b23-4fc9-be95-18643a38b661/content. Acesso em: 31 dez. 2026.",
    "lead": "UNESP. ",
    "title": "Dissertação, p",
    "tail": ". 62."
  },
  {
    "groups": [
      "2"
    ],
    "ref": "UNIFESP. Pesquisa sobre CECCO (metadados a conferir).",
    "url": "https://repositorio.unifesp.br/items/e5751549-18b1-45ab-8872-6a75cae74d88",
    "access": "",
    "notes": [],
    "pending": true,
    "subjects": [],
    "citation": "UNIFESP. Pesquisa sobre CECCO (metadados a conferir). Disponível em: https://repositorio.unifesp.br/items/e5751549-18b1-45ab-8872-6a75cae74d88.",
    "lead": "UNIFESP. ",
    "title": "Pesquisa sobre CECCO (metadados a conferir)",
    "tail": "."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "UNIVERSIDADE DE SÃO PAULO. Escola Superior de Agricultura Luiz de Queiroz. Justícia. Dicionário Terminológico Bilingue – Plantas.",
    "url": "https://www.esalq.usp.br/d-plant/node/2483",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Jacobínia",
      "Justicia carnea"
    ],
    "citation": "UNIVERSIDADE DE SÃO PAULO. Escola Superior de Agricultura Luiz de Queiroz. Justícia. Dicionário Terminológico Bilingue – Plantas. Disponível em: https://www.esalq.usp.br/d-plant/node/2483. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "UNIVERSIDADE DE SÃO PAULO. Escola Superior de Agricultura Luiz de Queiroz. Justícia. Dicionário Terminológico Bilingue – Plantas",
    "tail": "."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "UNIVERSIDADE DE SÃO PAULO. Escola Superior de Agricultura Luiz de Queiroz. Metamorfose de uma espécie. Borboletas.",
    "url": "https://www.esalq.usp.br/borboletas/metamorfose.php",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Oficial-de-sala",
      "Asclepias curassavica"
    ],
    "citation": "UNIVERSIDADE DE SÃO PAULO. Escola Superior de Agricultura Luiz de Queiroz. Metamorfose de uma espécie. Borboletas. Disponível em: https://www.esalq.usp.br/borboletas/metamorfose.php. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "UNIVERSIDADE DE SÃO PAULO. Escola Superior de Agricultura Luiz de Queiroz. Metamorfose de uma espécie. Borboletas",
    "tail": "."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "UNIVERSIDADE DE SÃO PAULO. Escola Superior de Agricultura Luiz de Queiroz. Oficial-de-sala. Dicionário Terminológico Bilingue – Plantas.",
    "url": "https://www.esalq.usp.br/d-plant/node/1270",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Oficial-de-sala",
      "Asclepias curassavica"
    ],
    "citation": "UNIVERSIDADE DE SÃO PAULO. Escola Superior de Agricultura Luiz de Queiroz. Oficial-de-sala. Dicionário Terminológico Bilingue – Plantas. Disponível em: https://www.esalq.usp.br/d-plant/node/1270. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "UNIVERSIDADE DE SÃO PAULO. Escola Superior de Agricultura Luiz de Queiroz. Oficial-de-sala. Dicionário Terminológico Bilingue – Plantas",
    "tail": "."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "UNIVERSIDADE DE SÃO PAULO. Laboratório de Sistemática de Plantas. Camarãozinho-vermelho – Justicia brandegeeana.",
    "url": "https://sites.usp.br/jardimdabotanicausprp/camaraozinho-vermelho-justicia-brandegeeana/",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Flor-camarão",
      "Justicia brandegeeana"
    ],
    "citation": "UNIVERSIDADE DE SÃO PAULO. Laboratório de Sistemática de Plantas. Camarãozinho-vermelho – Justicia brandegeeana. Disponível em: https://sites.usp.br/jardimdabotanicausprp/camaraozinho-vermelho-justicia-brandegeeana/. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "UNIVERSIDADE DE SÃO PAULO. Laboratório de Sistemática de Plantas. Camarãozinho-vermelho – Justicia brandegeeana",
    "tail": "."
  },
  {
    "groups": [
      "5"
    ],
    "ref": "UNIVERSIDADE ESTADUAL DO PARANÁ. Pica-pau-de-cabeça-amarela (Celeus flavescens). Coleção de Biodiversidade.",
    "url": "https://biodiversidade.unespar.edu.br/colecoes/zoologica/aves/pica-pau-de-cabeca-amarela-celeus-flavescens",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Pica-pau-de-cabeça-amarela"
    ],
    "citation": "UNIVERSIDADE ESTADUAL DO PARANÁ. Pica-pau-de-cabeça-amarela (Celeus flavescens). Coleção de Biodiversidade. Disponível em: https://biodiversidade.unespar.edu.br/colecoes/zoologica/aves/pica-pau-de-cabeca-amarela-celeus-flavescens. Acesso em: 1 jan. 2027.",
    "lead": "UNIVERSIDADE ESTADUAL DO PARANÁ. ",
    "title": "Pica-pau-de-cabeça-amarela (Celeus flavescens)",
    "tail": ". Coleção de Biodiversidade."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "UNIVERSIDADE ESTADUAL PAULISTA. Instituto de Biociências de Botucatu. Jardim Botânico. Asclepias curassavica – Oficial-de-sala.",
    "url": "https://jb.ibb.unesp.br/detalhe_guia.php?id=10",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Oficial-de-sala",
      "Asclepias curassavica"
    ],
    "citation": "UNIVERSIDADE ESTADUAL PAULISTA. Instituto de Biociências de Botucatu. Jardim Botânico. Asclepias curassavica – Oficial-de-sala. Disponível em: https://jb.ibb.unesp.br/detalhe_guia.php?id=10. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "UNIVERSIDADE ESTADUAL PAULISTA. Instituto de Biociências de Botucatu. Jardim Botânico. Asclepias curassavica – Oficial-de-sala",
    "tail": "."
  },
  {
    "groups": [
      "credits"
    ],
    "ref": "UNIVERSIDADE FEDERAL DE JATAÍ. Elaboração de referências – ABNT NBR 6023:2025. Sistema de Bibliotecas.",
    "url": "https://sibi.ufj.edu.br/elaboracao-de-referencias-abnt-nbr-60232025/",
    "access": "31 dez. 2026",
    "notes": [],
    "pending": false,
    "subjects": [
      "Normalização bibliográfica"
    ],
    "citation": "UNIVERSIDADE FEDERAL DE JATAÍ. Elaboração de referências – ABNT NBR 6023:2025. Sistema de Bibliotecas. Disponível em: https://sibi.ufj.edu.br/elaboracao-de-referencias-abnt-nbr-60232025/. Acesso em: 31 dez. 2026.",
    "lead": "UNIVERSIDADE FEDERAL DE JATAÍ. ",
    "title": "Elaboração de referências – ABNT NBR 6023:2025",
    "tail": ". Sistema de Bibliotecas."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "UNIVERSIDADE FEDERAL DE SANTA CATARINA. Maria-sem-vergonha. Horto Didático de Plantas Medicinais do HU/CCS, 29 ago. 2024.",
    "url": "https://hortodidatico.ufsc.br/maria-sem-vergonha/",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Beijo-turco",
      "Impatiens walleriana"
    ],
    "citation": "UNIVERSIDADE FEDERAL DE SANTA CATARINA. Maria-sem-vergonha. Horto Didático de Plantas Medicinais do HU/CCS, 29 ago. 2024. Disponível em: https://hortodidatico.ufsc.br/maria-sem-vergonha/. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "UNIVERSIDADE FEDERAL DE SANTA CATARINA. Maria-sem-vergonha. Horto Didático de Plantas Medicinais do HU/CCS, 29 ago. 2024",
    "tail": "."
  },
  {
    "groups": [
      "5"
    ],
    "ref": "UNIVERSIDADE FEDERAL DO CEARÁ. Secretaria de Meio Ambiente. Martim-pescador-grande. 11 nov. 2020.",
    "url": "https://sma.ufc.br/pt/martim-pescador-grande/",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Martim-pescador-grande"
    ],
    "citation": "UNIVERSIDADE FEDERAL DO CEARÁ. Secretaria de Meio Ambiente. Martim-pescador-grande. 11 nov. 2020. Disponível em: https://sma.ufc.br/pt/martim-pescador-grande/. Acesso em: 1 jan. 2027.",
    "lead": "UNIVERSIDADE FEDERAL DO CEARÁ. Secretaria de Meio Ambiente. ",
    "title": "Martim-pescador-grande",
    "tail": ". 11 nov. 2020."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "UNIVERSIDADE FEDERAL DO RIO DE JANEIRO. Museu Nacional. Horto Botânico. Justicia brandegeeana.",
    "url": "https://www.museunacional.ufrj.br/hortobotanico/herbaceas/justicia.html",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Flor-camarão",
      "Justicia brandegeeana"
    ],
    "citation": "UNIVERSIDADE FEDERAL DO RIO DE JANEIRO. Museu Nacional. Horto Botânico. Justicia brandegeeana. Disponível em: https://www.museunacional.ufrj.br/hortobotanico/herbaceas/justicia.html. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "UNIVERSIDADE FEDERAL DO RIO DE JANEIRO. Museu Nacional. Horto Botânico. Justicia brandegeeana",
    "tail": "."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "UNIVERSIDADE FEDERAL RURAL DO RIO DE JANEIRO. Jardim Botânico. Guia de campo: epífitas do Jardim Botânico. p. 13.",
    "url": "https://institucional.ufrrj.br/jardimbotanico/files/2023/11/Guia-de-Campo-Epifitas-do-JB-2.pdf",
    "access": "1 jan. 2027",
    "notes": [
      "Dados editoriais incompletos na pesquisa; verificar antes de citar formalmente."
    ],
    "pending": true,
    "subjects": [
      "Cravo-do-mato",
      "Tillandsia tricholepis"
    ],
    "citation": "UNIVERSIDADE FEDERAL RURAL DO RIO DE JANEIRO. Jardim Botânico. Guia de campo: epífitas do Jardim Botânico. p. 13. Disponível em: https://institucional.ufrrj.br/jardimbotanico/files/2023/11/Guia-de-Campo-Epifitas-do-JB-2.pdf. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "UNIVERSIDADE FEDERAL RURAL DO RIO DE JANEIRO. Jardim Botânico. Guia de campo: epífitas do Jardim Botânico. p. 13",
    "tail": "."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "UNIVERSITY OF FLORIDA. IFAS Extension. Turk’s Cap. Gardening Solutions.",
    "url": "https://gardeningsolutions.ifas.ufl.edu/plants/ornamentals/turks-cap/",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Hibisco-colibri",
      "Malvaviscus penduliflorus"
    ],
    "citation": "UNIVERSITY OF FLORIDA. IFAS Extension. Turk’s Cap. Gardening Solutions. Disponível em: https://gardeningsolutions.ifas.ufl.edu/plants/ornamentals/turks-cap/. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "UNIVERSITY OF FLORIDA. IFAS Extension. Turk’s Cap. Gardening Solutions",
    "tail": "."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "USP. Escola Superior de Agricultura Luiz de Queiroz. Trilhas da ESALQ: Pau-jacaré.",
    "url": "https://www.esalq.usp.br/trilhas/uteis/ut03.php",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Pau-jacaré",
      "Piptadenia gonoacantha"
    ],
    "citation": "USP. Escola Superior de Agricultura Luiz de Queiroz. Trilhas da ESALQ: Pau-jacaré. Disponível em: https://www.esalq.usp.br/trilhas/uteis/ut03.php. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "USP. Escola Superior de Agricultura Luiz de Queiroz. Trilhas da ESALQ: Pau-jacaré",
    "tail": "."
  },
  {
    "groups": [
      "3",
      "1"
    ],
    "ref": "VALENTINI, Aline de Alcantara. Dissertação, PUC-SP, p. 22.",
    "url": "https://ariel.pucsp.br/bitstream/handle/10273/1/Aline%20de%20Alcantara%20Valentini.pdf",
    "access": "31 dez. 2026",
    "notes": [],
    "pending": false,
    "subjects": [
      "Afonso Sardinha (séculos XVI–XVII)"
    ],
    "citation": "VALENTINI, Aline de Alcantara. Dissertação, PUC-SP, p. 22. Disponível em: https://ariel.pucsp.br/bitstream/handle/10273/1/Aline%20de%20Alcantara%20Valentini.pdf. Acesso em: 31 dez. 2026.",
    "lead": "VALENTINI, Aline de Alcantara. ",
    "title": "Dissertação, PUC-SP, p",
    "tail": ". 22."
  },
  {
    "groups": [
      "4"
    ],
    "ref": "VARELA, Alex Gonçalves; LOPES, Maria Margaret. A viagem mineralógica pela Capitania de São Paulo realizada pelos naturalistas José Bonifácio de Andrada e Silva, e Martim Francisco Ribeiro de Andrada (1820). Cadernos de História, v. 7, n. 2, dez. 2012.",
    "url": "https://periodicos.ufop.br/cadernosdehistoria/pt_BR/article/download/5484/4056/",
    "access": "31 dez. 2026",
    "notes": [],
    "pending": false,
    "subjects": [
      "José Bonifácio de Andrada e Silva (1763–1838)",
      "Martim Francisco Ribeiro de Andrada (1775–1844)"
    ],
    "citation": "VARELA, Alex Gonçalves; LOPES, Maria Margaret. A viagem mineralógica pela Capitania de São Paulo realizada pelos naturalistas José Bonifácio de Andrada e Silva, e Martim Francisco Ribeiro de Andrada (1820). Cadernos de História, v. 7, n. 2, dez. 2012. Disponível em: https://periodicos.ufop.br/cadernosdehistoria/pt_BR/article/download/5484/4056/. Acesso em: 31 dez. 2026.",
    "lead": "VARELA, Alex Gonçalves; LOPES, Maria Margaret. ",
    "title": "A viagem mineralógica pela Capitania de São Paulo realizada pelos naturalistas José Bonifácio de Andrada e Silva, e Martim Francisco Ribeiro de Andrada (1820)",
    "tail": ". Cadernos de História, v. 7, n. 2, dez. 2012."
  },
  {
    "groups": [
      "3"
    ],
    "ref": "VILARINHO, Sueli. Muito obrigado pela sua dedicação, Padre Roberto Ostheimer. Schoenstatt.org, 28 mar. 2019.",
    "url": "https://www.schoenstatt.org/pt/vida-em-alianca/testemunho-vivo/2019/03/muito-obrigado-pela-sua-dedicacao-padre-roberto-ostheimer/",
    "access": "31 dez. 2026",
    "notes": [
      "biografia e fotografia (crédito da fotografia a conferir)"
    ],
    "pending": false,
    "subjects": [
      "Padre Roberto Ostheimer (1930–2019)"
    ],
    "citation": "VILARINHO, Sueli. Muito obrigado pela sua dedicação, Padre Roberto Ostheimer. Schoenstatt.org, 28 mar. 2019. Disponível em: https://www.schoenstatt.org/pt/vida-em-alianca/testemunho-vivo/2019/03/muito-obrigado-pela-sua-dedicacao-padre-roberto-ostheimer/. Acesso em: 31 dez. 2026.",
    "lead": "VILARINHO, Sueli. ",
    "title": "Muito obrigado pela sua dedicação, Padre Roberto Ostheimer",
    "tail": ". Schoenstatt.org, 28 mar. 2019."
  },
  {
    "groups": [
      "5"
    ],
    "ref": "WILSON, Don E.; REEDER, DeeAnn M. (ed.). Mammal species of the world: a taxonomic and geographic reference. 3. ed. Baltimore: Johns Hopkins University Press, 2005. Verbete Bradypus variegatus.",
    "url": "https://www.departments.bucknell.edu/biology/resources/msw3/browse.asp?id=11800008&s=y",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Preguiça-comum-sudestina"
    ],
    "citation": "WILSON, Don E.; REEDER, DeeAnn M. (ed.). Mammal species of the world: a taxonomic and geographic reference. 3. ed. Baltimore: Johns Hopkins University Press, 2005. Verbete Bradypus variegatus. Disponível em: https://www.departments.bucknell.edu/biology/resources/msw3/browse.asp?id=11800008&s=y. Acesso em: 1 jan. 2027.",
    "lead": "WILSON, Don E.; REEDER, DeeAnn M. (ed.). ",
    "title": "Mammal species of the world: a taxonomic and geographic reference",
    "tail": ". 3. ed. Baltimore: Johns Hopkins University Press, 2005. Verbete Bradypus variegatus."
  },
  {
    "groups": [
      "credits"
    ],
    "ref": "Wind breath exclamation surprise. [S. l.]: SoundDino, [2024]. 1 arquivo sonoro (MP3).",
    "url": "https://sounddino.com/en/effects/surprise/",
    "access": "1 jan. 2027",
    "notes": [
      "Arquivo fornecido pelo editor: wind-breath-exclamation-surprise.mp3. Título e ano conforme metadados do MP3. Fonte confirmada pelo editor como SoundDino; autoria individual não informada. O catálogo declara licença gratuita para jogos e edições; efeito de combo a partir da v0.1.25, adaptado por corte de silêncio, filtragem, ajuste de volume e fades. Ano conforme metadados do arquivo, não data de publicação verificada."
    ],
    "pending": true,
    "subjects": [
      "Áudio",
      "Combos",
      "Efeitos sonoros",
      "SoundDino"
    ],
    "citation": "Wind breath exclamation surprise. [S. l.]: SoundDino, [2024]. 1 arquivo sonoro (MP3). Disponível em: https://sounddino.com/en/effects/surprise/. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "Wind breath exclamation surprise",
    "tail": ". [S. l.]: SoundDino, [2024]. 1 arquivo sonoro (MP3)."
  },
  {
    "groups": [
      "6"
    ],
    "ref": "WORLD FLORA ONLINE. Tillandsia tricholepis Baker.",
    "url": "https://www.worldfloraonline.org/taxon/wfo-0000585931",
    "access": "1 jan. 2027",
    "notes": [],
    "pending": false,
    "subjects": [
      "Cravo-do-mato",
      "Tillandsia tricholepis"
    ],
    "citation": "WORLD FLORA ONLINE. Tillandsia tricholepis Baker. Disponível em: https://www.worldfloraonline.org/taxon/wfo-0000585931. Acesso em: 1 jan. 2027.",
    "lead": "",
    "title": "WORLD FLORA ONLINE. Tillandsia tricholepis Baker",
    "tail": "."
  }
];
