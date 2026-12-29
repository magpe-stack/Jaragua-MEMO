'use strict';
const places=[
['Pico do Jaraguá','Com 1.135 metros de altitude, o Pico do Jaraguá é o ponto mais elevado do município de São Paulo. Referência geográfica desde o período colonial, testemunhou a exploração de ouro e tornou-se um dos principais símbolos naturais, turísticos e históricos da capital paulista.'],
['Casarão Afonso Sardinha','Associado ao bandeirante Afonso Sardinha e à exploração colonial de ouro, o casarão é tradicionalmente datado de 1580. Construído com a técnica de taipa de pilão, passou por alterações ao longo do tempo. É um patrimônio histórico protegido pelo Condephaat.'],
['Igreja Nossa Senhora da Conceição','Importante referência religiosa do Jaraguá, a igreja teve sua trajetória marcada pelos frades franciscanos, que iniciaram a construção de sua residência em 1947. Em 13 de junho de 1966, os Padres de Schoenstatt assumiram a paróquia, dando continuidade às atividades comunitárias.'],
['Estação Ferroviária do Jaraguá','Inaugurada em 1º de outubro de 1891 pela São Paulo Railway, com o nome de Taipas, a estação desempenhou papel fundamental no desenvolvimento do bairro. Ao seu redor formou-se um núcleo urbano que contribuiu para a transformação da antiga região rural do Jaraguá.'],
['Terra Indígena Jaraguá','Território tradicional do povo Guarani, com vínculos com a história indígena da região. A ocupação contemporânea consolidou-se a partir da década de 1950. Suas aldeias preservam a língua, a espiritualidade, os conhecimentos ancestrais e a identidade cultural indígena.'],
['Parque Estadual do Jaraguá','Criado em 1961, o Parque Estadual do Jaraguá protege aproximadamente 492 hectares de vegetação, incluindo remanescentes da Mata Atlântica. Abriga trilhas, nascentes, espécies nativas e vestígios históricos da mineração colonial, conciliando conservação ambiental, educação e lazer.'],
['Galeria Narciza','A Galeria Narciza ocupa o imóvel que serviu como residência e ateliê do pintor Henrique Manzo. Seu nome homenageia sua esposa, Narciza. O espaço preserva pinturas, esculturas, móveis e objetos ligados à trajetória do artista e à memória cultural do Jaraguá.'],
['Estrada Turística do Jaraguá','Com aproximadamente 4,6 quilômetros de extensão, a Estrada Turística constitui o principal acesso viário ao Pico do Jaraguá. Seu percurso atravessa áreas de vegetação nativa e proporciona vistas panorâmicas. A ilustração remete possivelmente ao final da década de 1960.'],
['Antiga Pedreira do Jaraguá','Antiga área de extração de quartzo, cujos remanescentes testemunham o passado minerador do Jaraguá. Em 2019, o Conpresp aprovou o tombamento de um muro da antiga pedreira, reconhecendo sua importância para a preservação do patrimônio histórico e da memória das atividades econômicas locais.'],
['Escola Isabel Vieira','Referência da memória educacional do Jaraguá, a escola recebeu o nome de Isabel Vieira por meio do Decreto nº 26.118, de 16 de julho de 1956. A homenageada foi professora e poetisa. A instituição integra as lembranças de diversas gerações de moradores do bairro.'],
['Santuário de Schoenstatt','Inaugurado em 31 de maio de 1969, o Santuário Sião da Unidade dos Corações no Pai foi o primeiro santuário de Schoenstatt construído na Região Sudeste do Brasil. Tornou-se um importante centro de peregrinação, espiritualidade e formação religiosa.'],
['Alambique dos Irmãos Vivan','Segundo registros de memória local, o estabelecimento produtor de aguardente ficava na área do atual Jardim Vivan, em meio a uma fazenda com plantações. A família é lembrada também na Praça Pedro Guilherme Vivan, denominada oficialmente em 1985. A arquitetura ilustrada é hipotética.']
].map(([name,description],id)=>({id,name,description,img:'assets/'+String(id+1).padStart(2,'0')+'.webp',kind:id===11?'Reconstrução hipotética por IA':'Ilustração aproximada por IA'}));
const $=id=>document.getElementById(id);
const safeStore={get(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const key='jaragua-memo-fase1-record-v1';
let completed=!!safeStore.get(key), view='study',studyMode='intro',studyIndex=0,perPage=0,game=null,modalPause=false,aboutPage=0;
const dialog=$('modal');
function selectNav(){ $('review').classList.toggle('active',view==='study'&&studyMode!=='archive');$('collection').classList.toggle('active',view==='study'&&studyMode==='archive'); }
function show(id){view=id;['study','play','result'].forEach(s=>$(s).hidden=s!==id);selectNav();requestAnimationFrame(()=>{if(id==='study')renderStudy();if(id==='play')fitBoard()});}
function studyPageSize(){
 const w=innerWidth,h=innerHeight;
 if(w>=1040&&h>=620)return 3;
 if(w>=720&&h>=580)return 2;
 return 1;
}
function renderStudy(){
 if(view!=='study')return;
 perPage=studyPageSize();studyIndex=Math.min(Math.floor(studyIndex/perPage)*perPage,12-perPage);
 const last=studyIndex+perPage>=places.length;
 $('study-cards').style.setProperty('--study-cols',perPage);
 $('study-title').textContent=studyMode==='archive'?'Acervo de lugares históricos':'Conheça o Jaraguá';
 $('study-subtitle').textContent=studyMode==='archive'?'Revisite as histórias das doze cartas.':'Explore as histórias por trás das cartas antes de jogar.';
 $('study-count').textContent=(studyIndex+1)+(perPage>1?'–'+Math.min(studyIndex+perPage,12):'')+' de 12';
 $('study-progress').style.width=((studyIndex+perPage)/12*100)+'%';
 $('study-cards').replaceChildren(...places.slice(studyIndex,studyIndex+perPage).map(p=>{
 const article=document.createElement('article');article.className='study-card';
 const photo=document.createElement('div');photo.className='study-photo';const img=document.createElement('img');img.src=p.img;img.alt=p.name;photo.append(img);
 const copy=document.createElement('div');copy.className='study-copy';
 const h=document.createElement('h2');h.textContent=p.name;
 const desc=document.createElement('p');desc.textContent=p.description;
 const kind=document.createElement('p');kind.className='kind';kind.textContent=p.kind;copy.append(h,desc,kind);article.append(photo,copy);return article;
 }));
 $('prev').disabled=studyIndex===0;
 $('next').textContent=last?(game&&!game.finished?'Retomar':studyMode==='archive'?'Jogar novamente':'Jogar'):'Próximo';
 const dots=$('dots');dots.replaceChildren();
 for(let i=0;i<12;i+=perPage){const b=document.createElement('button');b.className='dot'+(i===studyIndex?' active':'');b.setAttribute('aria-label','Cartas '+(i+1)+' a '+Math.min(i+perPage,12));b.setAttribute('aria-current',i===studyIndex?'page':'false');b.onclick=()=>{studyIndex=i;renderStudy()};dots.append(b)}
}
$('prev').onclick=()=>{studyIndex=Math.max(0,studyIndex-perPage);renderStudy()};
$('next').onclick=()=>{if(studyIndex+perPage<12){studyIndex+=perPage;renderStudy()}else if(game&&!game.finished){resumeGame()}else{startGame()}};
function enterStudy(mode='intro'){
 if(game&&!game.finished)stopClock();studyMode=mode;studyIndex=0;show('study');
}
$('home').onclick=()=>enterStudy(game&&!game.finished?'review':'intro');
$('review').onclick=()=>enterStudy('review');
$('collection').onclick=()=>{if(completed){enterStudy('archive')}else openMessage('Acervo','Encontre os 12 pares para desbloquear o acervo de lugares históricos. Você pode conhecer todas as cartas na apresentação.')};
$('view-acervo').onclick=()=>enterStudy('archive');
function shuffled(){const list=places.flatMap(p=>[p.id,p.id]);for(let i=list.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[list[i],list[j]]=[list[j],list[i]]}return list;}
function fmt(ms){const s=Math.floor(ms/1000);return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}
function elapsed(){return game?game.elapsed+(game.started===null?0:performance.now()-game.started):0}
function stopClock(){if(game&&game.started!==null){game.elapsed=elapsed();game.started=null;updateStats()}}
function startClock(){if(game&&!game.finished&&game.started===null)game.started=performance.now()}
function updateStats(){if(!game)return;$('pairs').textContent=game.pairs+'/12';$('time').textContent=fmt(elapsed());$('moves').textContent=game.moves;$('score').textContent=Math.max(0,game.pairs*100-(game.moves-game.pairs)*10)}
setInterval(()=>{if(game&&game.started!==null)updateStats()},250);
function startGame(){
 if(game?.pending)clearTimeout(game.pending);
 game={deck:shuffled(),open:[],matched:new Set(),pairs:0,moves:0,elapsed:0,started:null,pending:null,locked:false,finished:false};
 const board=$('board');board.replaceChildren();
 game.deck.forEach((id,i)=>{
 const b=document.createElement('button');b.type='button';b.className='tile';b.setAttribute('aria-label','Carta '+(i+1)+' virada para baixo');
 const flip=document.createElement('span');flip.className='flip';const back=document.createElement('span');back.className='side back';back.innerHTML='<span class="brand-mark" aria-hidden="true"><i></i></span>';const front=document.createElement('span');front.className='side front';const img=document.createElement('img');img.src=places[id].img;img.alt='';img.draggable=false;front.append(img);flip.append(back,front);b.append(flip);b.addEventListener('click',()=>choose(i));board.append(b);
 });
 $('game-message').textContent='Vire duas cartas para encontrar um par.';updateStats();show('play');startClock();requestAnimationFrame(fitBoard);
}
function resumeGame(){show('play');startClock();}
function setTile(i,state){const tile=$('board').children[i];tile.classList.toggle('open',state==='open');tile.classList.toggle('matched',state==='matched');tile.disabled=state==='matched';tile.setAttribute('aria-label','Carta '+(i+1)+': '+(state==='down'?'virada para baixo':places[game.deck[i]].name+(state==='matched'?', par encontrado':'')))}
function choose(i){
 if(view!=='play'||dialog.open||!game||game.finished||game.locked||game.matched.has(i)||game.open.includes(i))return;
 game.open.push(i);setTile(i,'open');
 if(game.open.length===1){$('game-message').textContent='Encontre outra carta igual.';return}
 game.moves++;const [a,b]=game.open;
 if(game.deck[a]===game.deck[b]){
 game.matched.add(a);game.matched.add(b);game.pairs++;setTile(a,'matched');setTile(b,'matched');game.open=[];$('game-message').textContent='Par encontrado: '+places[game.deck[a]].name+'.';updateStats();
 if(game.pairs===12){game.locked=true;stopClock();game.finished=true;setTimeout(showResult,420)}
 } else {
 game.locked=true;$('game-message').textContent='Não foi dessa vez. Tente outro par.';updateStats();
 const g=game;game.pending=setTimeout(()=>{if(game!==g)return;setTile(a,'down');setTile(b,'down');g.open=[];g.locked=false;g.pending=null},850);
 }
}
function fitBoard(){
 if(view!=='play')return;
 const zone=$('board-zone'),w=zone.clientWidth,h=zone.clientHeight;
 if(w<1||h<1)return;
 const gap=Math.max(4,Math.min(12,Math.floor(Math.min(w,h)*.018)));
 let best={size:0,cols:4};
 let candidates=w<h?[4,3,6,2,8,12]:[6,8,4,12,3,24];
 for(const cols of candidates){const rows=24/cols,size=Math.floor(Math.min((w-gap*(cols-1))/cols,(h-gap*(rows-1))/rows));if(size>best.size)best={size,cols}}
 const board=$('board');board.style.setProperty('--cols',best.cols);board.style.setProperty('--gap',gap+'px');board.style.setProperty('--card',Math.max(1,best.size)+'px');
}
new ResizeObserver(()=>{if(view==='play')fitBoard()}).observe($('board-zone'));
let resizeID;window.addEventListener('resize',()=>{clearTimeout(resizeID);resizeID=setTimeout(()=>{if(view==='study')renderStudy();if(view==='play')fitBoard()},80)});
function showResult(){
 if(!game?.finished)return;
 const points=Math.max(0,1200-(game.moves-12)*10),best=safeStore.get(key),time=Math.round(game.elapsed);
 const isRecord=!best||points>best.points||(points===best.points&&time<best.time);
 if(isRecord)safeStore.set(key,{points,time,moves:game.moves});
 completed=true;
 $('result-stats').replaceChildren(...[['Tempo',fmt(time)],['Tentativas',game.moves],['Pontos',points]].map(([label,value])=>{const div=document.createElement('div'),s=document.createElement('span'),b=document.createElement('strong');s.textContent=label;b.textContent=value;div.append(s,b);return div}));
 $('record').textContent=isRecord?'Novo recorde! As doze fichas estão disponíveis no acervo.':'As doze fichas estão disponíveis no acervo.';
 if(dialog.open)dialog.close();show('result');
}
$('again').onclick=()=>enterStudy('intro');
function modalButton(label,fn,primary=true){const b=document.createElement('button');b.className='button '+(primary?'primary':'secondary');b.textContent=label;b.onclick=fn;return b}
function openModal(title){
 modalPause=view==='play'&&game&&!game.finished&&game.started!==null;
 if(modalPause)stopClock();
 $('modal-title').textContent=title;$('modal-content').replaceChildren();$('modal-actions').replaceChildren();if(!dialog.open)dialog.showModal();
}
function openMessage(title,message){openModal(title);const p=document.createElement('p');p.textContent=message;$('modal-content').append(p);$('modal-actions').append(modalButton('Entendi',()=>dialog.close()))}
$('close-modal').onclick=()=>dialog.close();
dialog.addEventListener('close',()=>{if(modalPause&&view==='play')startClock();modalPause=false});
$('pause').onclick=()=>{openModal('Partida pausada');const p=document.createElement('p');p.textContent='Seu tempo está pausado. Retome quando estiver pronto.';$('modal-content').append(p);$('modal-actions').append(modalButton('Retomar',()=>dialog.close()))};
$('restart').onclick=()=>{openModal('Reiniciar partida?');const p=document.createElement('p');p.textContent='As cartas serão embaralhadas e o progresso desta partida será perdido.';$('modal-content').append(p);$('modal-actions').append(modalButton('Cancelar',()=>dialog.close(),false),modalButton('Reiniciar',()=>{modalPause=false;dialog.close();startGame()}))};
const aboutContent=[
 ['Sobre o jogo','Jaraguá MEMO é um jogo educativo da memória sobre a história e o patrimônio do bairro Jaraguá, em São Paulo. A primeira fase apresenta doze lugares históricos. As imagens são representações artísticas aproximadas feitas por IA, não fotografias nem reproduções documentais exatas. Podem apresentar diferenças de arquitetura, vegetação e outros detalhes.'],
 ['Sobre as ilustrações','Imagens de referência foram fornecidas ao longo do projeto. A data da fotografia da Estrada Turística é estimada. O Alambique dos Irmãos Vivan é uma reconstrução artística hipotética: a disposição das construções, dos cultivos e dos equipamentos não está documentada. Os textos têm finalidade educativa.'],
 ['Referências históricas','A pesquisa baseou-se em publicações municipais, registros patrimoniais, estudos históricos, relatos de memória local e fontes institucionais.',[['Jaraguá SP Post','https://jaraguasp.blogspot.com/'],['Conpresp: antiga pedreira (R7)','https://noticias.r7.com/sao-paulo/conpresp-aprova-tombamento-de-muro-de-antiga-pedreira-do-jaragua-17052019/'],['Decreto nº 20.967/1985','https://legislacao.prefeitura.sp.gov.br/decreto-20967-de-4-de-junho-de-1985'],['Memórias locais: 125 anos','https://jaraguasp.blogspot.com/2016/10/bairro-jaragua-completa-125-anos.html']]],
 ['Como jogar','Leia as fichas da apresentação. Vire duas cartas; se forem iguais, elas permanecem reveladas. Encontre os 12 pares para concluir a fase. Cada par vale 100 pontos, e cada tentativa sem par desconta 10 pontos, até o mínimo de zero. O recorde e o desbloqueio do acervo ficam salvos neste navegador.']
];
function renderAbout(){
 const [title,desc,links]=aboutContent[aboutPage];$('modal-title').textContent=title;const body=$('modal-content');body.replaceChildren();const p=document.createElement('p');p.textContent=desc;body.append(p);
 if(links)for(const [label,url] of links){const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=label;body.append(a)}
 const nav=document.createElement('div');nav.className='about-pages';const prev=modalButton('Anterior',()=>{aboutPage--;renderAbout()},false);prev.disabled=aboutPage===0;const count=document.createElement('span');count.textContent=(aboutPage+1)+' / '+aboutContent.length;const next=modalButton(aboutPage===aboutContent.length-1?'Fechar':'Próximo',()=>{if(aboutPage===aboutContent.length-1)dialog.close();else{aboutPage++;renderAbout()}});nav.append(prev,count,next);body.append(nav);
}
$('about').onclick=()=>{openModal('Sobre');aboutPage=0;renderAbout()};
$('fullscreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{openMessage('Tela cheia','Seu navegador não permite tela cheia neste momento. O jogo continua ajustado à área disponível.')}};
if(!document.fullscreenEnabled)$('fullscreen').hidden=true;
document.addEventListener('visibilitychange',()=>{if(view==='play'&&game&&!game.finished){if(document.hidden)stopClock();else if(!dialog.open)startClock()}});
places.forEach(p=>{const img=new Image();img.src=p.img});
renderStudy();selectNav();
