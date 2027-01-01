'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8'),src=read('app.js'),html=read('index.html');
class Node{
 constructor(tag='div'){this.tagName=tag;this.children=[];this._text='';this.className='';this.attributes={};this.listeners={};this.style={setProperty(k,v){this[k]=v}};this.hidden=false;this.disabled=false;this.open=false;this.paused=true;this.currentTime=0;this.clientWidth=900;this.clientHeight=530;
  this.classList={toggle:(key,on)=>{const c=new Set(this.className.split(/\s+/).filter(Boolean));if(on===undefined)on=!c.has(key);on?c.add(key):c.delete(key);this.className=[...c].join(' ');return on},add:(key)=>this.classList.toggle(key,true),contains:key=>this.className.split(/\s+/).includes(key)};
 }
 set textContent(t){this._text=String(t);this.children=[]}
 get textContent(){return this._text+this.children.map(n=>n.textContent).join('')}
 append(...ns){ns.forEach(n=>{this.children.push(n);n.parent=this})}
 replaceChildren(...ns){this._text='';this.children=[];this.append(...ns)}
 get descendants(){return this.children.flatMap(n=>[n,...n.descendants])}
 querySelector(s){return this.descendants.find(n=>s.startsWith('.')&&n.classList.contains(s.slice(1)))||null}
 setAttribute(k,v){this.attributes[k]=String(v)}
 addEventListener(k,fn){(this.listeners[k]??=[]).push(fn)}
 focus(){this.focused=true}
 click(){if(this.disabled||this.hidden)return;this.onclick?.();this.listeners.click?.forEach(f=>f())}
 play(){this.paused=false;this.playCount=(this.playCount||0)+1;return Promise.resolve()}
 pause(){this.paused=true}
 showModal(){this.open=true}
 close(){if(!this.open)return;this.open=false;this.listeners.close?.forEach(f=>f())}
}
const cardActions=n=>n['modal-actions'].children.map(group=>group.children[0]);
function harness(seed={},navigatorMock={}){
 const nodes={};for(const m of html.matchAll(/<(\w+)[^>]*?\bid="([^"]+)"[^>]*>/g)){const n=new Node(m[1]);n.hidden=/\bhidden\b/.test(m[0]);nodes[m[2]]=n;}
 const resultImage=new Node();resultImage.className='result-image';nodes.result.append(resultImage);
 const mem=new Map(Object.entries(seed).map(([k,v])=>[k,JSON.stringify(v)]));let now=1000,id=0;const timers=new Map();
 const context=vm.createContext({navigator:navigatorMock,document:{getElementById:k=>nodes[k],createElement:tag=>new Node(tag),addEventListener(){},hidden:false,fullscreenEnabled:true},window:{addEventListener(){}},localStorage:{getItem:k=>mem.get(k)??null,setItem:(k,v)=>mem.set(k,v)},innerWidth:1280,innerHeight:800,performance:{now:()=>now},Image:class{},ResizeObserver:class{observe(){}},requestAnimationFrame:f=>f(),setInterval(){},setTimeout:(f,ms)=>{timers.set(++id,{f,t:now+ms});return id},clearTimeout:n=>timers.delete(n)});
 vm.runInContext(read('version.js')+'\n'+read('bibliografia.js')+'\n'+src,context);
 const evalJS=code=>vm.runInContext(code,context);
 function tick(ms){now+=ms;for(const [k,v] of [...timers])if(v.t<=now){timers.delete(k);v.f()}}
 function phase(i=0){evalJS('openPhase(phases['+i+'],"play")')}
 const match=id=>{const pair=evalJS('game.deck').map((v,i)=>v===id?i:-1).filter(i=>i>=0);pair.forEach(i=>nodes.board.children[i].click());return pair}
 return {nodes,evalJS,tick,phase,match,mem};
}
test('starts on independent Iniciar dashboard with joystick; archive is separate and initially locked',()=>{
 const h=harness(),n=h.nodes;assert.equal(h.evalJS('view'),'start');assert.equal(n.start.hidden,false);assert.equal(n.catalog.hidden,true);assert.equal(n['start-play'].disabled,false);
 n.collection.click();assert.equal(h.evalJS('view'),'catalog');assert.equal(n['phase-grid'].children[0].disabled,true);assert.equal(n['phase-grid'].children[1].disabled,true);
 n['catalog-back'].click();assert.equal(h.evalJS('view'),'start');n['start-play'].click();
 assert.equal(h.evalJS('view'),'play');assert.equal(n.board.children.length,24);assert.equal(n.discover.disabled,true);assert.equal(n.restart,undefined);
});
test('matched pairs reveal optional educational information, pause time and never change game counters',()=>{
 const h=harness({'jaragua-memo-discovery-mode-v1':'manual'}),{nodes:n}=h;h.phase();h.tick(4000);const pair=h.match(0);assert.equal(h.evalJS('game.pairs'),1);assert.equal(h.evalJS('game.moves'),1);assert.equal(n.discover.disabled,false);assert.match(n['game-message'].textContent,/Pico do Jaraguá/);
 n.board.children[pair[0]].click();assert.equal(n.modal.open,true);assert.equal(h.evalJS('game.started'),null);assert.match(n['modal-title'].textContent,/Pico do Jaraguá/);assert.match(n['modal-content'].textContent,/Ilustração aproximada por IA/);
 const elapsed=h.evalJS('elapsed()');h.tick(60000);assert.equal(h.evalJS('elapsed()'),elapsed);cardActions(n).at(-1).click();assert.equal(n.modal.open,false);h.tick(1000);assert.equal(h.evalJS('elapsed()'),elapsed+1000);assert.equal(h.evalJS('game.pairs'),1);assert.equal(h.evalJS('game.moves'),1);assert.equal(n.board.children[pair[0]].disabled,false);
 n.discover.click();assert.equal(n.modal.open,true);n['close-modal'].click();assert.equal(n.modal.open,false);
 h.evalJS('openDiscovery(1)');assert.equal(n.modal.open,false);
});
test('misses still count; revealing a history does not remove open cards or reset game',()=>{
 const h=harness({'jaragua-memo-discovery-mode-v1':'manual'}),{nodes:n}=h;h.phase();const deck=Array.from(h.evalJS('game.deck'));const a=deck.indexOf(0),b=deck.indexOf(1);n.board.children[a].click();n.board.children[b].click();assert.equal(h.evalJS('game.moves'),1);h.tick(850);assert.equal(h.evalJS('game.open.length'),0);assert.equal(h.evalJS('game.pairs'),0);
 h.match(2);n.board.children[a].click();n.discover.click();assert.equal(n.modal.open,true);n['close-modal'].click();assert.equal(h.evalJS('game.open.length'),1);assert.equal(h.evalJS('game.open[0]'),a);assert.equal(h.evalJS('game.moves'),2);
});
test('completion persists before result, opens Acervo catalog, and cannot be replayed',()=>{
 const h=harness({'jaragua-memo-discovery-mode-v1':'manual'}),n=h.nodes;h.phase();for(let i=0;i<12;i++){h.tick(200);h.match(i)}
 assert.equal(h.evalJS('game.finished'),true);assert.equal(h.evalJS('archiveUnlocked(phases[0])'),true);assert.equal(h.evalJS('unlocked(phases[1])'),true);assert.equal(h.evalJS('archiveUnlocked(phases[1])'),false);
 assert.deepEqual(JSON.parse(h.mem.get('jaragua-memo-progress-v1')),[1]);assert.equal(JSON.parse(h.mem.get('jaragua-memo-fase1-record-v1')).points,1200);h.tick(420);assert.equal(h.evalJS('view'),'result');
 assert.equal(n.again,undefined);n['view-acervo'].click();assert.equal(h.evalJS('view'),'catalog');n['phase-grid'].children[0].click();assert.equal(h.evalJS('view'),'study');assert.equal(n['study-cards'].children.length,3);n.prev.click();assert.equal(h.evalJS('view'),'catalog');
 h.phase();assert.equal(h.evalJS('view'),'catalog');n['catalog-back'].click();n['start-play'].click();assert.equal(h.evalJS('game.phaseId'),2);assert.equal(h.evalJS('game.pairs'),0);
});
test('archive of a completed phase can be consulted during another game without changing deck or progress',()=>{
 const h=harness({'jaragua-memo-progress-v1':[1],'jaragua-memo-discovery-mode-v1':'manual'});const {nodes:n}=h;h.evalJS('phases[1].cards = historicalPlaces.map(p=>({...p}))');n['play-menu'].click();h.phase(1);
 assert.equal(h.evalJS('currentPhase.id'),2);h.match(3);const deck=JSON.stringify(h.evalJS('game.deck'));
 n.collection.click();assert.equal(n['phase-grid'].children[0].disabled,false);assert.equal(n['phase-grid'].children[1].disabled,true);n['phase-grid'].children[0].click();
 assert.equal(h.evalJS('view'),'study');assert.equal(h.evalJS('archivePhase.id'),1);assert.equal(h.evalJS('currentPhase.id'),2);assert.equal(JSON.stringify(h.evalJS('game.deck')),deck);assert.equal(h.evalJS('game.pairs'),1);
 n.prev.click();assert.equal(h.evalJS('view'),'catalog');n['catalog-back'].click();assert.equal(h.evalJS('view'),'start');n['start-play'].click();assert.equal(h.evalJS('view'),'play');assert.equal(h.evalJS('game.pairs'),1);assert.equal(JSON.stringify(h.evalJS('game.deck')),deck);
});
test('legacy records still unlock completed archives; service worker version includes all existing illustrations',()=>{
 const h=harness({'jaragua-memo-fase1-record-v1':{points:1000,time:12345,moves:15}});assert.equal(h.evalJS('archiveUnlocked(phases[0])'),true);
 h.nodes.collection.click();assert.equal(h.nodes['phase-grid'].children[0].disabled,false);assert.equal(h.nodes['phase-grid'].children[1].disabled,true);
 const sw=read('sw.js');assert.match(sw,/APP_VERSION = JARAGUA_VERSION/);assert.match(read('version.js'),/JARAGUA_VERSION = '0\.1\.27'/);assert.match(sw,/length: 12/);
 for(let i=1;i<=12;i++)assert.ok(fs.existsSync(path.join(root,'assets',String(i).padStart(2,'0')+'.webp')));
});

const MODE='jaragua-memo-discovery-mode-v1',SEEN='jaragua-memo-discovery-seen-v1';
test('default first-discovery interlude waits for reveal, pauses time, and preserves scores',()=>{
 const h=harness(),n=h.nodes;h.phase();h.tick(3500);const pair=h.match(0);
 assert.equal(n.modal.open,false);assert.equal(h.evalJS('game.started'),null);const elapsed=h.evalJS('elapsed()');
 const other=Array.from(h.evalJS('game.deck')).indexOf(1);n.board.children[other].click();assert.equal(h.evalJS('game.open.length'),0);
 h.tick(519);assert.equal(n.modal.open,false);h.tick(1);assert.equal(n.modal.open,true);
 assert.match(n['modal-title'].textContent,/Pico do Jaraguá/);assert.equal(cardActions(n).at(-1).attributes['aria-label'],'Voltar ao jogo');
 h.tick(9000);assert.equal(h.evalJS('elapsed()'),elapsed);
 cardActions(n).at(-1).click();h.tick(500);assert.equal(h.evalJS('elapsed()'),elapsed+500);
 assert.equal(h.evalJS('game.pairs'),1);assert.equal(h.evalJS('game.moves'),1);assert.equal(n.score.textContent,'100');
 assert.deepEqual(JSON.parse(h.mem.get(SEEN)),['1:0']);
 n.board.children[pair[0]].click();assert.equal(n.modal.open,true);n['close-modal'].click();
});
test('first discovery is persisted across restarts; manual consultation remains accessible',()=>{
 const h=harness({[SEEN]:['1:0']}),n=h.nodes;h.phase();h.match(0);h.tick(600);
 assert.equal(n.modal.open,false);assert.notEqual(h.evalJS('game.started'),null);
 n.discover.click();assert.equal(n.modal.open,true);n['close-modal'].click();
 h.match(1);h.tick(520);assert.equal(n.modal.open,true);assert.deepEqual(JSON.parse(h.mem.get(SEEN)),['1:0','1:1']);
});
test('always and manual modes are selected via settings and saved',()=>{
 const h=harness({[SEEN]:['1:0']}),n=h.nodes;
 function select(mode){
  n.settings.click();assert.equal(n.modal.open,true);
  const radios=n['modal-content'].descendants.filter(node=>node.type==='radio');
  assert.equal(radios.length,3);const radio=radios.find(node=>node.value===mode);radio.checked=true;
  radio.listeners.change.forEach(fn=>fn());assert.equal(JSON.parse(h.mem.get(MODE)),mode);n['modal-actions'].children[0].click();
 }
 select('always');h.phase();h.match(0);h.tick(520);assert.equal(n.modal.open,true);n['close-modal'].click();
 select('manual');h.match(1);h.tick(600);assert.equal(n.modal.open,false);n.discover.click();assert.equal(n.modal.open,true);n['close-modal'].click();n.discover.click();n['close-modal'].click();
 assert.deepEqual(JSON.parse(h.mem.get(SEEN)),['1:0','1:1']);
 select('first');h.evalJS('startGame()');assert.equal(h.evalJS('game.pairs'),2);h.tick(600);assert.equal(n.modal.open,false);
});
test('the final automatic discovery precedes the result and record is safely persisted',()=>{
 const h=harness(),n=h.nodes;h.phase();for(let i=0;i<12;i++){h.tick(200);h.match(i);assert.equal(n.modal.open,false);h.tick(520);assert.equal(n.modal.open,true);if(i<11)cardActions(n).at(-1).click()}
 assert.equal(h.evalJS('game.finished'),true);assert.equal(h.evalJS('view'),'play');assert.equal(JSON.parse(h.mem.get('jaragua-memo-fase1-record-v1')).points,1200);
 h.tick(6000);assert.equal(h.evalJS('view'),'play');assert.equal(n.modal.open,true);
 cardActions(n).at(-1).click();assert.equal(h.evalJS('view'),'result');assert.equal(h.evalJS('game.started'),null);
});
test('pending discovery defers when another modal is open; closing it does not resume timer early',()=>{
 const h=harness(),n=h.nodes;h.phase();h.match(0);n.settings.click();assert.equal(n['modal-title'].textContent,'Configurações');h.tick(520);
 assert.equal(n['modal-title'].textContent,'Configurações');assert.equal(h.evalJS('game.started'),null);
 n['close-modal'].click();assert.match(n['modal-title'].textContent,/Pico do Jaraguá/);assert.equal(n.modal.open,true);
 h.tick(600);assert.equal(h.evalJS('game.started'),null);cardActions(n).at(-1).click();assert.notEqual(h.evalJS('game.started'),null);
});
test('pending reveal survives navigation and refresh without resetting the board',()=>{
 const h=harness(),n=h.nodes;h.phase();h.match(0);
 const deck=JSON.stringify(h.evalJS('game.deck'));
 const resumed=harness(Object.fromEntries([...h.mem].map(([k,v])=>[k,JSON.parse(v)])));
 resumed.nodes['start-play'].click();assert.equal(resumed.nodes.modal.open,true);assert.equal(resumed.evalJS('game.pairs'),1);assert.equal(JSON.stringify(resumed.evalJS('game.deck')),deck);
 cardActions(resumed.nodes).at(-1).click();assert.notEqual(resumed.evalJS('game.started'),null);
});
test('discovery history is phase-scoped, including cards sharing the same local ID',()=>{
 const h=harness({[SEEN]:['1:0'],'jaragua-memo-progress-v1':[1]});h.evalJS('phases[1].cards = historicalPlaces.map(p=>({...p}))');h.nodes['play-menu'].click();h.phase(1);h.match(0);h.tick(520);
 assert.equal(h.nodes.modal.open,true);assert.deepEqual(JSON.parse(h.mem.get(SEEN)),['1:0','2:0']);
});

test('Estrada Turística card uses revised road history without estimated illustration date',()=>{
 const h=harness(),n=h.nodes;h.phase();h.match(7);h.tick(520);
 assert.equal(n['modal-title'].textContent,'Estrada Turística do Jaraguá');
 assert.match(n['modal-content'].textContent,/Em 1964/);
 assert.doesNotMatch(n['modal-content'].textContent,/ilustração.*196[0-9]/i);
 assert.doesNotMatch(read('README.md'),/década de 1960/);
});
test('icon help toggles independently of action and preserves the game',()=>{
 const h=harness(),n=h.nodes;h.phase();assert.equal(n.discover.disabled,true);
 n['help-discover'].click();assert.equal(n['control-tip'].hidden,false);assert.match(n['control-tip'].textContent,/ordem da descoberta/);assert.equal(n['help-discover'].attributes['aria-expanded'],'true');
 n['help-pause'].click();assert.match(n['control-tip'].textContent,/cronômetro/);assert.equal(n['help-discover'].attributes['aria-expanded'],'false');assert.equal(n.modal.open,false);assert.notEqual(h.evalJS('game.started'),null);
 n['help-pause'].click();assert.equal(n['control-tip'].hidden,true);
 assert.equal(n['help-restart'],undefined);n.pause.click();assert.equal(n['control-tip'].hidden,true);assert.equal(n.modal.open,true);assert.equal(h.evalJS('game.moves'),0);
});
test('responsive board fits available area and keeps all 24 square cards',()=>{
 const h=harness(),n=h.nodes;h.phase();
 for(const [w,height] of [[310,355],[350,430],[380,600],[420,650],[550,205],[700,240],[1200,540]]){
  n['board-zone'].clientWidth=w;n['board-zone'].clientHeight=height;h.evalJS('fitBoard()');
  const cols=Number(n.board.style['--cols']),card=parseInt(n.board.style['--card']),gap=parseInt(n.board.style['--gap']),rows=24/cols;
  assert.equal(rows*cols,24);assert.ok(card>0);assert.ok(cols*card+(cols-1)*gap<=w);assert.ok(rows*card+(rows-1)*gap<=height);
 }
});
test('History rotates in discovery order, incorporates new pairs and persists during navigation',()=>{
 const h=harness({[MODE]:'manual'}),n=h.nodes;h.phase();
 h.match(7);h.match(2);h.match(4);
 function history(id){n.discover.click();assert.equal(n.modal.open,true);assert.equal(n['modal-title'].textContent,h.evalJS('places['+id+'].name'));n['close-modal'].click()}
 history(7);history(2);history(4);history(7);history(2);
 h.match(8);history(4);history(8);history(7);
 assert.equal(h.evalJS('game.moves'),4);assert.equal(h.evalJS('game.pairs'),4);assert.equal(n.score.textContent,'400');
 n['start-menu'].click();n['start-play'].click();assert.equal(n.discover.disabled,false);assert.equal(h.evalJS('game.discoveries.length'),4);
 h.match(6);assert.equal(h.evalJS('game.discoveries.length'),5);
});
test('legacy scores remain final and completed phases cannot be replayed',()=>{
 const h=harness({[MODE]:'manual','jaragua-memo-fase1-record-v1':{points:1000,time:1000,moves:32},'jaragua-memo-fase2-record-v1':{points:800,time:3000,moves:52}}),n=h.nodes;
 assert.equal(h.evalJS('totalPoints()'),1800);assert.equal(n['start-total-score'].textContent,(1800).toLocaleString('pt-BR'));
 h.phase();h.phase(1);assert.equal(h.evalJS('game'),null);assert.equal(n['start-play'].disabled,false);assert.equal(h.evalJS('nextPhase().id'),3);
 assert.equal(h.evalJS('totalPoints()'),1800);
});
test('hamburger opens and closes, navigation actions dismiss it without affecting record',()=>{
 const h=harness(),n=h.nodes;
 n['menu-toggle'].click();assert.equal(n.navigation.classList.contains('menu-open'),true);assert.equal(n['menu-toggle'].attributes['aria-expanded'],'true');
 n['menu-toggle'].click();assert.equal(n.navigation.classList.contains('menu-open'),false);
 n['menu-toggle'].click();n.collection.click();assert.equal(n.navigation.classList.contains('menu-open'),false);assert.equal(h.evalJS('catalogMode'),'archive');
 n['menu-toggle'].click();n.settings.click();assert.equal(n.navigation.classList.contains('menu-open'),false);assert.equal(n.modal.open,true);
});
test('discovery modal shows navigation only with multiple pairs and cycles without resuming time',()=>{
 const h=harness({[MODE]:'manual'}),n=h.nodes;h.phase();h.match(7);n.discover.click();
 assert.deepEqual(cardActions(n).map(b=>b.attributes['aria-label']),['Configurações das fichas','Voltar ao jogo']);
 cardActions(n).at(-1).click();h.match(2);h.match(4);h.tick(2300);
 n.discover.click();assert.deepEqual(cardActions(n).map(b=>b.attributes['aria-label']),['Voltar à ficha anterior','Próxima ficha','Configurações das fichas','Voltar ao jogo']);
 assert.equal(n['modal-title'].textContent,h.evalJS('places[2].name'));
 const [back,next,,exit]=cardActions(n);
 const elapsed=h.evalJS('elapsed()');
 next.click();assert.equal(n['modal-title'].textContent,h.evalJS('places[4].name'));
 next.click();assert.equal(n['modal-title'].textContent,h.evalJS('places[7].name'));
 back.click();assert.equal(n['modal-title'].textContent,h.evalJS('places[4].name'));
 h.tick(8000);assert.equal(h.evalJS('elapsed()'),elapsed);
 assert.equal(n.modal.open,true);assert.equal(h.evalJS('game.pairs'),3);assert.equal(h.evalJS('game.moves'),3);
 assert.equal(n.score.textContent,'300');
 exit.click();assert.equal(n.modal.open,false);h.tick(1000);assert.equal(h.evalJS('elapsed()'),elapsed+1000);
 n.discover.click();assert.equal(n['modal-title'].textContent,h.evalJS('places[7].name'));n['close-modal'].click();
});
test('automatic discovery navigation preserves pause and final phase transition',()=>{
 const h=harness({[MODE]:'always'}),n=h.nodes;h.phase();
 for(let i=0;i<12;i++){
  h.match(i);h.tick(520);
  assert.equal(n.modal.open,true);
  const actions=cardActions(n);
  if(i>0){
   const elapsed=h.evalJS('elapsed()');
   actions[0].click();assert.equal(n['modal-title'].textContent,h.evalJS('places['+(i-1)+'].name'));
   h.tick(500);assert.equal(h.evalJS('elapsed()'),elapsed);
  }
  if(i===11){
   assert.equal(actions.at(-1).attributes['aria-label'],'Ver resultado');
   assert.equal(h.evalJS('view'),'play');assert.equal(h.evalJS('game.finished'),true);
   assert.equal(h.evalJS('totalPoints()'),1200);
  }
  actions.at(-1).click();
 }
 assert.equal(h.evalJS('view'),'result');assert.equal(n.modal.open,false);assert.equal(h.evalJS('game.started'),null);
});
test('total is grouped with the four match statistics and synchronized with progress and result',()=>{
 const h=harness({[MODE]:'manual','jaragua-memo-fase1-record-v1':{points:880,time:1000,moves:44}}),n=h.nodes;
 const header=html.match(/<header\b[\s\S]*?<\/header>/)[0];
 assert.doesNotMatch(header,/total-score/);
 const panel=html.match(/<div class="stats"[\s\S]*?<div class="game-controls"/)[0];
 assert.deepEqual([...panel.matchAll(/<strong id="([^"]+)"/g)].map(m=>m[1]),['pairs','time','moves','score','total-score']);
 for(const id of ['total-score','catalog-total-score','result-total-score'])assert.equal(n[id].textContent,'880');
 h.phase(1);for(let i=0;i<12;i++)h.match(i);h.tick(420);
 for(const id of ['total-score','catalog-total-score','result-total-score','start-total-score'])assert.equal(n[id].textContent,(2080).toLocaleString('pt-BR'));
 assert.equal(n['result-score'].textContent,'1200');
 assert.equal(h.evalJS('view'),'result');
});
test('board uses a fixed top gap and top alignment instead of distributing vertical surplus above cards',()=>{
 const css=read('style.css');
 assert.match(css,/\.play\{--board-top-gap:12px;gap:var\(--board-top-gap\)\}/);
 assert.match(css,/\.board-zone\{align-items:flex-start\}/);
 assert.match(css,/\.game-head \.stats\{display:grid;grid-template-columns:repeat\(5,minmax\(0,1fr\)\)/);
});
test('card controls are icons with accessible labels, touch help and settings that preserve the current card and timer',()=>{
 const h=harness({[MODE]:'manual'}),n=h.nodes;h.phase();h.match(7);h.match(4);h.tick(1000);n.discover.click();
 const title=n['modal-title'].textContent,elapsed=h.evalJS('elapsed()');
 const controls=n['modal-actions'].children;
 assert.equal(controls.length,4);
 for(const group of controls){
  const [action,help]=group.children;assert.equal(action.textContent,'');assert.match(action.innerHTML,/<svg/);
  assert.ok(action.title);assert.ok(action.attributes['aria-label']);assert.ok(help.attributes['aria-label']);assert.equal(help.attributes['aria-controls'],'discovery-tip');
 }
 controls[0].children[1].click();assert.equal(n['discovery-tip'].hidden,false);assert.match(n['discovery-tip'].textContent,/anterior/);assert.equal(n['modal-title'].textContent,title);
 controls[0].children[1].click();assert.equal(n['discovery-tip'].hidden,true);
 cardActions(n)[2].click();assert.equal(n['card-settings-modal'].open,true);assert.equal(n.modal.open,true);
 const radio=n['card-settings-body'].descendants.find(x=>x.type==='radio'&&x.value==='always');
 radio.checked=true;radio.listeners.change.forEach(fn=>fn());
 assert.equal(h.evalJS('discoveryMode'),'always');assert.equal(JSON.parse(h.mem.get(MODE)),'always');
 h.tick(5000);assert.equal(h.evalJS('elapsed()'),elapsed);n['back-card-settings'].click();
 assert.equal(n['card-settings-modal'].open,false);assert.equal(n.modal.open,true);assert.equal(n['modal-title'].textContent,title);
 assert.equal(h.evalJS('elapsed()'),elapsed);cardActions(n).at(-1).click();h.tick(500);assert.equal(h.evalJS('elapsed()'),elapsed+500);
});
test('desktop hamburger uses global rules and is not closed merely on a desktop resize',()=>{
 const css=read('style.css'),global=css.slice(css.indexOf('/* v0.1.10'));
 assert.match(global,/\.menu-toggle\{display:grid/);
 assert.match(global,/\.masthead nav,\.app:has\(#play:not\(\[hidden\]\)\) \.masthead nav\{display:none/);
 assert.doesNotMatch(src,/innerWidth>900\)closeMainMenu/);
});
test('phase one soundtrack follows clock, mute preference, navigation without disrupting game',()=>{
 const h=harness({[MODE]:'manual'}),n=h.nodes,audio=n['phase-music'];
 assert.equal(audio.paused,true);assert.equal(n['music-toggle'].attributes['aria-pressed'],'true');
 h.phase();assert.equal(audio.paused,false);audio.currentTime=18;
 n.pause.click();assert.equal(audio.paused,true);assert.equal(audio.currentTime,18);n['modal-actions'].children[0].click();assert.equal(audio.paused,false);
 h.match(0);n.discover.click();assert.equal(audio.paused,true);cardActions(n).at(-1).click();assert.equal(audio.paused,false);
 n['music-toggle'].click();assert.equal(audio.paused,true);assert.equal(JSON.parse(h.mem.get('jaragua-memo-music-v1')),false);assert.notEqual(h.evalJS('game.started'),null);
 n['music-toggle'].click();assert.equal(audio.paused,false);assert.equal(JSON.parse(h.mem.get('jaragua-memo-music-v1')),true);
 n['start-menu'].click();assert.equal(audio.paused,true);n['start-play'].click();assert.equal(audio.paused,false);assert.equal(audio.currentTime,18);
 for(let i=0;i<12;i++)h.match(i);assert.equal(audio.paused,true);
 const muted=harness({[MODE]:'manual','jaragua-memo-music-v1':false});muted.phase();assert.equal(muted.nodes['phase-music'].paused,true);
});
test('music follows the phase and automatically pauses on discovered pair reading',()=>{
 const h=harness(),n=h.nodes;h.phase();h.match(0);assert.equal(n['phase-music'].paused,true);h.tick(520);assert.equal(n.modal.open,true);cardActions(n).at(-1).click();assert.equal(n['phase-music'].paused,false);
 const other=harness({[MODE]:'manual','jaragua-memo-progress-v1':[1]});other.phase(1);assert.equal(other.nodes['phase-music'].paused,false);assert.equal(other.nodes['phase-music'].src,'assets/audio/violino.mp3');other.nodes.pause.click();assert.equal(other.nodes['phase-music'].paused,true);other.nodes['modal-actions'].children[0].click();assert.equal(other.nodes['phase-music'].paused,false);
});

test('revised phase one and complete phase two content are present',()=>{
 const h=harness({'jaragua-memo-progress-v1':[1]});
 const history=JSON.parse(h.evalJS('JSON.stringify(historicalPlaces)'));
 assert.match(history[4].description,/aldeamento de Barueri/);
 assert.match(history[6].description,/Coral da Paz/);
 assert.match(history[7].description,/oito quilômetros/);
 const cards=JSON.parse(h.evalJS('JSON.stringify(phases[1].cards)'));
 assert.equal(cards.length,12);
 assert.equal(new Set(cards.map(card=>card.name)).size,12);
 assert.equal(cards.every((card,i)=>card.id===i&&card.description.trim().split(/\s+/).length<=50&&card.img==='assets/fase2/'+String(i+1).padStart(2,'0')+'.webp'&&fs.existsSync(path.join(root,card.img))),true);
 assert.match(cards[1].description,/Camocim de São Félix/);
 assert.match(cards[3].description,/Vila Chica Luísa/);
 assert.match(cards[10].description,/dezembro de 1998/);
 assert.match(cards[11].description,/julho de 2014/);
 assert.equal(h.evalJS('unlocked(phases[1])'),true);
 assert.equal(h.evalJS('ready(phases[1])'),true);
 assert.equal(h.nodes['start-play'].disabled,false);
 assert.match(cards[5].name,/Biblioteca Pública Érico Veríssimo/);
 assert.match(history[8].description,/quartzito/);
 h.phase(1);assert.equal(h.evalJS('view'),'play');
});

test('phase two has independent artwork, persistent progress, combined record and music switching',()=>{
 const h=harness({[MODE]:'manual'}),n=h.nodes;
 h.phase();for(let i=0;i<12;i++)h.match(i);h.tick(420);
 n['play-menu'].click();h.phase(1);assert.equal(h.evalJS('game.phaseId'),2);
 assert.equal(n['phase-music'].src,'assets/audio/violino.mp3');
 for(let i=0;i<12;i++)h.match(i);h.tick(420);
 assert.equal(h.evalJS('totalPoints()'),2400);
 assert.deepEqual(JSON.parse(h.mem.get('jaragua-memo-progress-v1')),[1,2]);
 assert.equal(h.evalJS('archiveUnlocked(phases[1])'),true);
 assert.equal(h.evalJS('ready(phases[2])'),true);
 n['play-menu'].click();h.phase();assert.equal(h.evalJS('view'),'play');assert.equal(h.evalJS('game.phaseId'),3);
 const restored=harness(Object.fromEntries([...h.mem].map(([k,v])=>[k,JSON.parse(v)])));
 assert.equal(restored.evalJS('totalPoints()'),2400);assert.equal(restored.evalJS('archiveUnlocked(phases[1])'),true);
});

test('common bloop plays on each valid flip including successful second flips; global mute is respected',()=>{
 const h=harness({[MODE]:'manual'}),n=h.nodes;
 h.phase();const a=h.evalJS('game.deck.indexOf(0)'),b=h.evalJS('game.deck.lastIndexOf(0)');
 n.board.children[a].click();assert.equal(n['flip-sound'].playCount,1);
 n.board.children[a].click();assert.equal(n['flip-sound'].playCount,1);
 n.board.children[b].click();assert.equal(n['flip-sound'].playCount,2);assert.equal(n['match-sound'].playCount,1);
 n.board.children[b].click();assert.equal(n['flip-sound'].playCount,2);assert.equal(n['match-sound'].playCount,1);assert.equal(n['flip-sound'].paused,true);n['close-modal'].click();
 n['music-toggle'].click();h.match(1);assert.equal(n['flip-sound'].playCount,2);assert.equal(n['phase-music'].paused,true);
 n['music-toggle'].click();for(let i=2;i<12;i++)h.match(i);h.tick(420);const previousFlip=n['flip-sound'].playCount,previousMatch=n['match-sound'].playCount;n['continue-game'].click();h.match(0);
 assert.equal(n['flip-sound'].playCount,previousFlip+2);assert.equal(n['match-sound'].playCount,previousMatch+1);
 n['music-toggle'].click();assert.equal(n['flip-sound'].paused,true);assert.equal(n['match-sound'].paused,true);
 assert.deepEqual(fs.readdirSync(path.join(root,'assets/audio')).sort(),['bloop.mp3','combo-2.mp3','combo-3.mp3','combo-4.mp3','combo-5.mp3','violino.mp3','youpi.mp3']);
});

test('match cue plays only on real success, not a mistake or history card, and stays audible on automatic discovery',()=>{
 const h=harness(),n=h.nodes;h.phase();
 const a=h.evalJS('game.deck.indexOf(0)'),b=h.evalJS('game.deck.indexOf(1)');
 n.board.children[a].click();n.board.children[b].click();assert.equal(n['match-sound'].playCount,undefined);h.tick(850);
 h.match(2);assert.equal(n['match-sound'].playCount,1);assert.equal(n['match-sound'].paused,false);
 h.tick(520);assert.equal(n.modal.open,true);assert.equal(n['match-sound'].paused,false);
 cardActions(n).at(-1).click();n.discover.click();assert.equal(n['match-sound'].playCount,1);n['close-modal'].click();
 n['music-toggle'].click();h.match(3);assert.equal(n['match-sound'].playCount,1);assert.equal(n['match-sound'].paused,true);
 assert.ok(fs.existsSync(path.join(root,'assets/audio/youpi.mp3')));
});

test('saved unfinished game restores exact deck, first open card, matches, time and attempts',()=>{
 const h=harness({[MODE]:'manual'}),n=h.nodes;h.phase();h.tick(2200);h.match(4);
 const a=h.evalJS('game.deck.indexOf(0)'),b=h.evalJS('game.deck.indexOf(1)');
 n.board.children[a].click();n.board.children[b].click();h.tick(850);
 n.board.children[a].click();h.tick(1000);n['start-menu'].click();
 const deck=JSON.stringify(h.evalJS('game.deck')),elapsed=h.evalJS('game.elapsed');
 const restored=harness(Object.fromEntries([...h.mem].map(([k,v])=>[k,JSON.parse(v)])));
 assert.equal(restored.evalJS('view'),'start');assert.match(restored.nodes['start-status'].textContent,/em andamento/);
 restored.nodes['start-play'].click();
 assert.equal(JSON.stringify(restored.evalJS('game.deck')),deck);assert.equal(restored.evalJS('game.pairs'),1);assert.equal(restored.evalJS('game.moves'),2);assert.equal(restored.evalJS('game.elapsed'),Math.round(elapsed));assert.equal(restored.evalJS('game.open[0]'),a);
 restored.evalJS('startGame()');assert.equal(JSON.stringify(restored.evalJS('game.deck')),deck);
 restored.phase(1);assert.equal(restored.evalJS('game.phaseId'),1);
});

test('volume and mute are separate, persisted and applied to every sound, visible only in play/result',()=>{
 const h=harness({'jaragua-memo-volume-v1':35}),n=h.nodes;
 assert.equal(n['audio-controls'].hidden,true);h.phase();assert.equal(n['audio-controls'].hidden,false);
 n['volume-toggle'].click();assert.equal(n['volume-panel'].hidden,false);
 n['volume-level'].value='47';n['volume-level'].listeners.input[0]();assert.equal(n['volume-value'].textContent,'47%');
 for(const id of ['phase-music','flip-sound','match-sound','combo-sound-2','combo-sound-3','combo-sound-4','combo-sound-5'])assert.equal(n[id].volume,.47);
 n['music-toggle'].click();assert.equal(n['phase-music'].muted,true);assert.equal(JSON.parse(h.mem.get('jaragua-memo-volume-v1')),47);
 n['music-toggle'].click();assert.equal(n['phase-music'].muted,false);n['start-menu'].click();assert.equal(n['audio-controls'].hidden,true);assert.equal(n['volume-panel'].hidden,true);
});
test('shares the current card, not the previous one, with official link and preserves discovery or archive',()=>{
 const h=harness({[MODE]:'manual'}),n=h.nodes;h.phase();h.match(0);h.match(1);n.discover.click();n['share-card'].click();
 assert.equal(n['share-modal'].open,true);assert.match(n['share-whatsapp'].href,/Pico/);assert.match(decodeURIComponent(n['share-whatsapp'].href),/https:\/\/magpe-stack.github.io\/Jaragua-MEMO\//);
 n['close-share'].click();cardActions(n)[1].click();n['share-card'].click();assert.match(decodeURIComponent(n['share-telegram'].href),/Casarão/);assert.equal(n.modal.open,true);
 n['close-share'].click();n['close-modal'].click();assert.equal(n['share-card'].hidden,true);
 for(let i=2;i<12;i++)h.match(i);h.tick(420);n['view-acervo'].click();n['phase-grid'].children[0].click();
 const share=n['study-cards'].descendants.find(el=>el.classList.contains('share-card-button'));share.click();assert.equal(n['share-modal'].open,true);assert.match(n['share-preview'].textContent,/Pico/);
});
test('result has logo, score and share CTA with accurate result and native sharing',async()=>{
 let data;const h=harness({[MODE]:'manual'},{share:async value=>{data=value}}),n=h.nodes;h.phase();for(let i=0;i<12;i++)h.match(i);h.tick(420);
 n['share-result'].click();assert.equal(n['share-modal'].open,true);assert.equal(n['download-result'].hidden,false);await n['native-share'].onclick();
 assert.match(data.text,/1200/);assert.equal(data.url,'https://magpe-stack.github.io/Jaragua-MEMO/');assert.equal(n['share-modal'].open,false);
 assert.match(html,/id="result-logo" src="icons\/icon-192.png"/);assert.match(html,/class="result-cta" href="https:\/\/magpe-stack.github.io\/Jaragua-MEMO\/"/);
 const nav=html.match(/<nav[\s\S]*?<\/nav>/)[0];assert.doesNotMatch(nav,/id="fullscreen"/);
 const joystick=html.match(/id="start-play"[\s\S]*?<path d="([^"]+)"/)[1];assert.ok(src.includes(joystick));
});

test('technical About sheet uses live version, logo, editorial credit, website and official links',()=>{
 const h=harness(),n=h.nodes;n.about.click();
 assert.equal(n.modal.open,true);assert.equal(n['modal-title'].textContent,'Sobre o Jaraguá MEMO');
 const body=n['modal-content'],sheet=body.querySelector('.technical-sheet');
 assert.ok(sheet);assert.match(sheet.textContent,/v0.1.27/);assert.match(sheet.textContent,/jornalista Marinaldo Gomes Pedrosa/);assert.match(sheet.textContent,/Magpe Stack/);assert.match(sheet.textContent,/Privacidade/);assert.match(sheet.textContent,/Licença e direitos/);
 assert.ok(sheet.descendants.some(node=>node.tagName==='img'&&node.src==='icons/icon-192.png'));
 const links=sheet.descendants.filter(node=>node.tagName==='a');
 assert.ok(links.some(a=>a.textContent==='Website Jaraguá Post'&&a.href==='https://jaraguapost.substack.com/'));
 assert.ok(links.some(a=>a.href==='https://github.com/magpe-stack/Jaragua-MEMO'));
 assert.ok(links.some(a=>a.href==='LICENSE.txt'));
 assert.ok(!links.some(a=>a.href==='https://jaraguasp.blogspot.com/'));
 assert.doesNotMatch(sheet.textContent,/Pesquisa e referências|Conpresp • antiga pedreira|Memórias locais • 125 anos/);
 assert.equal(n['bibliografia-menu'],undefined);
 assert.equal(sheet.descendants.filter(el=>el.tagName==='button'&&el.textContent==='Bibliografia').length,1);
 assert.ok(sheet.querySelector('.tech-bibliography'));
 assert.ok(!links.some(a=>a.href==='#bibliografia'));
 const tabs=sheet.descendants.filter(el=>el.classList.contains('tech-tab')),panels=sheet.descendants.filter(el=>el.classList.contains('tech-panel'));
 assert.equal(tabs.length,5);assert.equal(panels.length,4);assert.deepEqual(tabs.map(el=>el.textContent),['Projeto','Conteúdo','Áudio','Sistema','Bibliografia']);assert.equal(tabs[0].attributes['aria-pressed'],'true');
 tabs[3].click();assert.equal(tabs[3].attributes['aria-pressed'],'true');assert.equal(tabs[0].attributes['aria-pressed'],'false');assert.equal(panels[3].classList.contains('active'),true);assert.equal(panels[0].classList.contains('active'),false);
 n['close-modal'].click();assert.equal(n.modal.open,false);n.about.click();assert.equal(n['modal-content'].querySelector('.tech-tab').attributes['aria-pressed'],'true');
});
test('opening About pauses gameplay and closes without altering match progress',()=>{
 const h=harness({[MODE]:'manual'}),n=h.nodes;h.phase();h.match(0);h.tick(2000);n.about.click();
 assert.equal(h.evalJS('game.started'),null);const elapsed=h.evalJS('game.elapsed');h.tick(3000);
 assert.equal(h.evalJS('game.elapsed'),elapsed);n['close-modal'].click();assert.notEqual(h.evalJS('game.started'),null);assert.equal(h.evalJS('game.pairs'),1);
});

test('phases 3 and 4 contain the revised biographies, portraits and dates',()=>{
 const h=harness();
 for (const phase of [3,4]){
  const cards=JSON.parse(h.evalJS('JSON.stringify(phases['+(phase-1)+'].cards)'));
  assert.equal(cards.length,12);
  assert.equal(new Set(cards.map(c=>c.name)).size,12);
  assert.ok(cards.every((c,i)=>c.id===i&&c.description.split(/\s+/).length<=50&&c.img==='assets/fase'+phase+'/'+String(i+1).padStart(2,'0')+'.webp'&&fs.existsSync(path.join(root,c.img))));
 }
 const p3=JSON.parse(h.evalJS('JSON.stringify(phases[2].cards)')),p4=JSON.parse(h.evalJS('JSON.stringify(phases[3].cards)'));
 assert.match(p3[3].description,/1963/);assert.match(p3[5].description,/Alambique Irmãos Vivan/);assert.match(p3[8].name,/Karai Poty/);
 assert.equal(p3[5].kind,'Retrato hipotético por IA');assert.equal(p3[0].years,'1919–1992');
 assert.match(p4[2].description,/Johann Baptist von Spix/);assert.match(p4[9].description,/Brasil imperial/);
 assert.match(p4[10].description,/1907/);
});
test('existing records unlock phase 3, progressive phases 4, 5 and 6, and final result unlocks all archives without replay',()=>{
 const record={points:1000,time:1000,moves:32};
 let h=harness({[MODE]:'manual','jaragua-memo-fase1-record-v1':record,'jaragua-memo-fase2-record-v1':record}),n=h.nodes;
 assert.equal(h.evalJS('nextPhase().id'),3);
 h.phase(3);assert.equal(h.evalJS('game'),null);
 n['start-play'].click();assert.equal(h.evalJS('game.phaseId'),3);assert.equal(n.board.children.length,24);
 assert.equal(n['phase-music'].src,'assets/audio/violino.mp3');
 h.match(8);n.discover.click();assert.match(n['modal-title'].textContent,/Karai Poty/);assert.match(n['modal-content'].textContent,/1940–2021/);n['close-modal'].click();
 assert.equal(n['flip-sound'].playCount,2);
 const saved=Object.fromEntries([...h.mem].map(([k,v])=>[k,JSON.parse(v)]));
 h=harness(saved);n=h.nodes;n['start-play'].click();assert.equal(h.evalJS('game.phaseId'),3);assert.equal(h.evalJS('game.pairs'),1);
 for(let i=0;i<12;i++)if(i!==8)h.match(i);h.tick(420);assert.equal(h.evalJS('view'),'result');
 assert.equal(h.evalJS('archiveUnlocked(phases[2])'),true);assert.equal(h.evalJS('archiveUnlocked(phases[3])'),false);
 assert.equal(h.evalJS('totalPoints()'),3200);assert.equal(n['continue-game'].hidden,false);
 n['continue-game'].click();assert.equal(h.evalJS('game.phaseId'),4);assert.equal(n['phase-music'].src,'assets/audio/violino.mp3');
 h.match(0);assert.equal(n['flip-sound'].playCount,24);
 for(let i=1;i<12;i++)h.match(i);h.tick(420);
 assert.equal(h.evalJS('view'),'result');assert.equal(h.evalJS('totalPoints()'),4400);assert.equal(n['continue-game'].hidden,false);
 assert.match(n.record.textContent,/Fase 5 desbloqueada/);
 assert.equal(h.evalJS('archiveUnlocked(phases[4])'),false);
 n['continue-game'].click();assert.equal(h.evalJS('game.phaseId'),5);assert.equal(n.board.children.length,24);assert.equal(n['phase-music'].src,'assets/audio/violino.mp3');
 h.match(2);n.discover.click();assert.match(n['modal-content'].textContent,/Sapajus nigritus/);assert.match(n['modal-content'].textContent,/provenientes de outros locais/);n['close-modal'].click();
 for(let i=0;i<12;i++)if(i!==2)h.match(i);h.tick(420);
 assert.equal(h.evalJS('view'),'result');assert.equal(h.evalJS('totalPoints()'),5600);assert.equal(n['continue-game'].hidden,false);
 assert.match(n.record.textContent,/Fase 6 desbloqueada/);
 assert.equal(h.evalJS('archiveUnlocked(phases[5])'),false);
 n['continue-game'].click();assert.equal(h.evalJS('game.phaseId'),6);assert.equal(n.board.children.length,24);
 h.match(11);n.discover.click();assert.match(n['modal-content'].textContent,/Vitex polygama/);assert.match(n['modal-content'].textContent,/abelhas/);n['close-modal'].click();
 for(let i=0;i<11;i++)h.match(i);h.tick(420);
 assert.equal(h.evalJS('view'),'result');assert.equal(h.evalJS('totalPoints()'),6800);assert.equal(n['continue-game'].hidden,true);
 assert.match(n.record.textContent,/Todas as fases foram concluídas/);
 assert.deepEqual(JSON.parse(h.mem.get('jaragua-memo-progress-v1')).sort(),[1,2,3,4,5,6]);
 n['view-acervo'].click();assert.ok(n['phase-grid'].children.every(b=>!b.disabled));
 n['phase-grid'].children[3].click();assert.equal(h.evalJS('view'),'study');assert.match(n['study-cards'].textContent,/John Mawe/);assert.match(n['study-cards'].textContent,/1764–1829/);
 n['start-menu'].click();assert.equal(n['start-play'].disabled,true);h.phase(2);h.phase(3);assert.equal(h.evalJS('view'),'start');
});

test('bibliography is accessible before completing any phase; continuous list, source filter, search and game resume work',()=>{
 const h=harness({[MODE]:'manual'}),n=h.nodes;
 assert.equal(n.bibliografia.hidden,true);
 n.about.click();n['modal-content'].querySelector('.tech-bibliography').click();assert.equal(h.evalJS('view'),'bibliografia');assert.equal(n.bibliografia.hidden,false);assert.equal(n.start.hidden,true);
 const count=h.evalJS('bibliographyEntries.length');assert.ok(count>=100);assert.match(n['bib-count'].textContent,new RegExp(String(count)));
 assert.equal(n['bib-list'].children.length,count);assert.equal(n['bib-prev'],undefined);assert.equal(n['bib-next'],undefined);assert.equal(n['bib-page'],undefined);
 n['bib-filter'].value='4';n['bib-filter'].listeners.change[0]();assert.ok(h.evalJS('filteredBibliography().every(e=>e.groups.includes("4"))'));assert.equal(n['bib-list'].children.length,h.evalJS('filteredBibliography().length'));
 n['bib-search'].value='spix';n['bib-search'].listeners.input[0]();assert.ok(h.evalJS('filteredBibliography().length')>0);
 n['bib-search'].value='zzzz_not_found';n['bib-search'].listeners.input[0]();assert.match(n['bib-list'].textContent,/Nenhuma referência/);assert.equal(n['bib-list'].children.length,1);
 n['play-menu'].click();h.match(0);h.tick(1000);const deck=JSON.stringify(h.evalJS('game.deck'));n.about.click();n['modal-content'].querySelector('.tech-bibliography').click();
 assert.equal(h.evalJS('game.started'),null);let time=h.evalJS('game.elapsed');h.tick(5000);assert.equal(h.evalJS('game.elapsed'),time);
 assert.equal(n['phase-music'].paused,true);n['play-menu'].click();assert.equal(h.evalJS('game.pairs'),1);assert.equal(JSON.stringify(h.evalJS('game.deck')),deck);assert.notEqual(h.evalJS('game.started'),null);
 n.about.click();const button=n['modal-content'].querySelector('.tech-bibliography');assert.ok(button);button.click();assert.equal(h.evalJS('view'),'bibliografia');assert.equal(n.modal.open,false);
});
test('bibliography includes historical, institutional and creative source groups, credits and downloadable references',()=>{
 const h=harness();const data=JSON.parse(h.evalJS('JSON.stringify(bibliographyEntries)'));
 for(const g of ['1','2','3','4','5','6','research','credits'])assert.ok(data.some(e=>e.groups.includes(g)));
 assert.ok(data.some(e=>e.citation.includes('Karai Poty')||e.citation.includes('José Fernandes')));
 assert.ok(data.some(e=>e.citation.includes('ABNT NBR 6023:2025')));
 assert.ok(data.some(e=>e.pending));
 assert.ok(data.length>=115);
 assert.match(read('bibliografia.md'),new RegExp(data.length+' registros únicos'));
 for(const url of ['conpresp-aprova-tombamento','decreto-20967-de-4-de-junho-de-1985','bairro-jaragua-completa-125-anos'])assert.ok(data.some(e=>e.url.includes(url)));
 for(const slug of ['bloop-2-186531','youpi-87023','violin-underscore-537498','license-summary'])assert.ok(data.some(e=>e.url.includes(slug)&&!e.pending));
 assert.ok(data.every(e=>e.citation.includes(e.ref)&&(!e.url||e.citation.includes('Disponível em: '))));
 assert.match(read('bibliografia.md'),/ABNT NBR 6023:2025/);
 assert.match(read('index.html'),/href="bibliografia.md" download/);
});

test('phase 5 has 12 unique fauna cards, scientific names, approved corrections and the fifth bibliography group',()=>{
 const h=harness(),cards=JSON.parse(h.evalJS('JSON.stringify(phases[4].cards)'));
 assert.equal(cards.length,12);assert.equal(new Set(cards.map(c=>c.name)).size,12);
 assert.ok(cards.every((c,i)=>c.id===i&&c.scientific&&c.description.split(/\s+/).length<=50&&c.img==='assets/fase5/'+String(i+1).padStart(2,'0')+'.webp'&&fs.existsSync(path.join(root,c.img))));
 assert.match(cards[2].description,/provenientes de outros locais/);assert.match(cards[4].description,/provenientes de outros locais/);
 assert.ok(!h.evalJS('unlocked(phases[4])'));
 const record={points:1000,time:1000,moves:32};
 const legacy=harness(Object.fromEntries([1,2,3,4].map(id=>['jaragua-memo-fase'+id+'-record-v1',record])));
 assert.equal(legacy.nodes['start-count'].textContent,'4/6');
 assert.equal(legacy.evalJS('nextPhase().id'),5);assert.equal(legacy.evalJS('totalPoints()'),4000);
 legacy.nodes['start-play'].click();assert.equal(legacy.evalJS('game.phaseId'),5);
 const n=h.nodes;n.about.click();n['modal-content'].querySelector('.tech-bibliography').click();n['bib-filter'].value='5';n['bib-filter'].listeners.change[0]();
 assert.ok(h.evalJS('filteredBibliography().length')>=21);assert.ok(h.evalJS('filteredBibliography().every(e=>e.groups.includes("5"))'));
 assert.match(read('bibliografia.md'),/## Fase 5 — Fauna/);
});

test('consecutive successful matches play youpi then the four combo sounds in order and cycle; errors restart the sequence',()=>{
 const h=harness({[MODE]:'manual'}),n=h.nodes;h.phase();
 const ids=['match-sound','combo-sound-2','combo-sound-3','combo-sound-4','combo-sound-5'];
 for(let i=0;i<6;i++){
  h.match(i);assert.equal(h.evalJS('game.streak'),i+1);
  const selected=i===0?0:1+(i-1)%4;
  assert.equal(n[ids[selected]].paused,false);
  for(let a=0;a<ids.length;a++)if(a!==selected)assert.equal(n[ids[a]].paused,true);
 }
 assert.equal(n['combo-sound-2'].playCount,2);assert.match(n['game-message'].textContent,/Combo ×6/);assert.equal(n.score.textContent,'600');
 const a=h.evalJS('game.deck.indexOf(6)'),b=h.evalJS('game.deck.indexOf(7)');
 n.board.children[a].click();n.board.children[b].click();assert.equal(h.evalJS('game.streak'),0);
 assert.ok(ids.every(id=>n[id].paused));assert.equal(n.score.textContent,'590');
 h.tick(850);h.match(6);assert.equal(h.evalJS('game.streak'),1);assert.equal(n['match-sound'].playCount,2);assert.equal(n.score.textContent,'690');
});
test('combo continuity survives educational modal, mute, pause and saved game; no combo score bonus',()=>{
 let h=harness({[MODE]:'manual'}),n=h.nodes;h.phase();h.match(0);n.discover.click();n['close-modal'].click();h.match(1);
 assert.equal(n['combo-sound-2'].playCount,1);assert.equal(JSON.parse(h.mem.get('jaragua-memo-active-v1')).streak,2);
 n['music-toggle'].click();h.match(2);assert.equal(h.evalJS('game.streak'),3);assert.equal(n['combo-sound-3'].playCount,undefined);
 n['music-toggle'].click();n['start-menu'].click();const saved=Object.fromEntries([...h.mem].map(([k,v])=>[k,JSON.parse(v)]));h=harness(saved);n=h.nodes;n['start-play'].click();
 assert.equal(h.evalJS('game.streak'),3);h.match(3);assert.equal(n['combo-sound-4'].playCount,1);assert.equal(n.score.textContent,'400');
 n['volume-level'].value='0';n['volume-level'].listeners.input[0]();h.match(4);assert.equal(n['combo-sound-5'].playCount,undefined);assert.equal(n['combo-sound-5'].muted,true);
 assert.equal(h.evalJS('game.streak'),5);assert.equal(n.score.textContent,'500');
});
test('phase 5 plays the common soundtrack and identical combo sequence; new phase resets streak',()=>{
 const seed={[MODE]:'manual'};for(let i=1;i<=4;i++)seed['jaragua-memo-fase'+i+'-record-v1']={points:1000,time:1000,moves:32};
 const h=harness(seed),n=h.nodes;n['start-play'].click();assert.equal(h.evalJS('game.phaseId'),5);
 assert.equal(n['phase-music'].paused,false);assert.equal(h.evalJS('game.streak'),0);
 h.match(0);h.match(1);assert.equal(n['match-sound'].playCount,1);assert.equal(n['combo-sound-2'].playCount,1);
 for(let i=2;i<12;i++)h.match(i);h.tick(420);assert.equal(h.evalJS('totalPoints()'),5200);assert.equal(h.evalJS('view'),'result');
});

test('SoundDino credits identify all four combo sounds and the declared license conditions',()=>{
 const h=harness(),data=JSON.parse(h.evalJS('JSON.stringify(bibliographyEntries)'));
 const effects=data.filter(e=>e.subjects.includes('SoundDino')&&e.title!=='Efeitos sonoros gratuitos para edição e áudios livres de royalties: perguntas frequentes');
 assert.equal(effects.length,4);assert.ok(effects.every(e=>e.url.includes('sounddino.com')&&e.pending&&e.access==='1 jan. 2027'));
 assert.ok(data.some(e=>e.url==='https://sounddino.com/pt/'&&e.notes.some(n=>n.includes('redistribuição'))));
 assert.match(read('bibliografia.md'),new RegExp(data.length+' registros únicos'));assert.ok(data.length>141);
 h.nodes.about.click();assert.match(h.nodes['modal-content'].textContent,/SoundDino/);
});

test('phase 6 has 12 verified flora cards, correct replacement, bibliography, and legacy progression',()=>{
 const h=harness(),cards=JSON.parse(h.evalJS('JSON.stringify(phases[5].cards)'));
 assert.equal(cards.length,12);assert.equal(new Set(cards.map(c=>c.name)).size,12);
 assert.ok(cards.every((c,i)=>c.id===i&&c.scientific&&c.description.split(/\s+/).length<=50&&c.img==='assets/fase6/'+String(i+1).padStart(2,'0')+'.webp'&&fs.existsSync(path.join(root,c.img))));
 assert.match(cards[0].description,/plataforma colaborativa/);assert.match(cards[1].description,/exótica invasora/);assert.match(cards[2].description,/criticamente em perigo/);
 assert.match(cards[6].description,/Malvaviscus arboreus/);assert.match(cards[7].description,/plataforma colaborativa/);
 assert.equal(cards[11].scientific,'Vitex polygama');assert.ok(!cards.some(c=>/jurubeba/i.test(c.name)));
 assert.ok(!h.evalJS('unlocked(phases[5])'));
 const record={points:1000,time:1000,moves:32};
 const legacy=harness(Object.fromEntries([1,2,3,4,5].map(id=>['jaragua-memo-fase'+id+'-record-v1',record])));
 assert.equal(legacy.nodes['start-count'].textContent,'5/6');assert.equal(legacy.evalJS('nextPhase().id'),6);assert.equal(legacy.evalJS('totalPoints()'),5000);
 legacy.nodes['start-play'].click();assert.equal(legacy.evalJS('game.phaseId'),6);assert.equal(legacy.nodes['phase-music'].paused,false);
 legacy.match(0);legacy.tick(520);legacy.nodes['close-modal'].click();legacy.match(1);assert.equal(legacy.nodes['combo-sound-2'].playCount,1);
 const n=h.nodes;n.about.click();n['modal-content'].querySelector('.tech-bibliography').click();n['bib-filter'].value='6';n['bib-filter'].listeners.change[0]();
 assert.ok(h.evalJS('filteredBibliography().length')>=40);assert.ok(h.evalJS('filteredBibliography().every(e=>e.groups.includes("6"))'));
 const sources=JSON.parse(h.evalJS('JSON.stringify(filteredBibliography())'));assert.equal(sources.filter(e=>e.url.includes('observations?project_id=51461&taxon_id=')).length,12);
 assert.match(read('bibliografia.md'),/## Fase 6 — Flora/);assert.match(read('referencias-fase-6.md'),/59 observações/);
});
