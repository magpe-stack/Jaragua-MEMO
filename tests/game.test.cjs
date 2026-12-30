'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8'),src=read('app.js'),html=read('index.html');
class Node{
 constructor(tag='div'){this.tagName=tag;this.children=[];this._text='';this.className='';this.attributes={};this.listeners={};this.style={setProperty(k,v){this[k]=v}};this.hidden=false;this.disabled=false;this.open=false;this.clientWidth=900;this.clientHeight=530;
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
 click(){if(this.disabled||this.hidden)return;this.onclick?.();this.listeners.click?.forEach(f=>f())}
 showModal(){this.open=true}
 close(){if(!this.open)return;this.open=false;this.listeners.close?.forEach(f=>f())}
}
function harness(seed={}){
 const nodes={};for(const m of html.matchAll(/<(\w+)[^>]*?\bid="([^"]+)"[^>]*>/g)){const n=new Node(m[1]);n.hidden=/\bhidden\b/.test(m[0]);nodes[m[2]]=n;}
 const resultImage=new Node();resultImage.className='result-image';nodes.result.append(resultImage);
 const mem=new Map(Object.entries(seed).map(([k,v])=>[k,JSON.stringify(v)]));let now=1000,id=0;const timers=new Map();
 const context=vm.createContext({document:{getElementById:k=>nodes[k],createElement:tag=>new Node(tag),addEventListener(){},hidden:false,fullscreenEnabled:true},window:{addEventListener(){}},localStorage:{getItem:k=>mem.get(k)??null,setItem:(k,v)=>mem.set(k,v)},innerWidth:1280,innerHeight:800,performance:{now:()=>now},Image:class{},ResizeObserver:class{observe(){}},requestAnimationFrame:f=>f(),setInterval(){},setTimeout:(f,ms)=>{timers.set(++id,{f,t:now+ms});return id},clearTimeout:n=>timers.delete(n)});
 vm.runInContext(src,context);
 const evalJS=code=>vm.runInContext(code,context);
 function tick(ms){now+=ms;for(const [k,v] of [...timers])if(v.t<=now){timers.delete(k);v.f()}}
 function phase(i=0){nodes['phase-grid'].children[i].click()}
 const match=id=>{const pair=evalJS('game.deck').map((v,i)=>v===id?i:-1).filter(i=>i>=0);pair.forEach(i=>nodes.board.children[i].click());return pair}
 return {nodes,evalJS,tick,phase,match,mem};
}
test('starts directly from phase catalog; archive is locked before completing and no presentation screen remains',()=>{
 const h=harness(),{nodes:n}=h;assert.equal(h.evalJS('view'),'catalog');assert.equal(n.catalog.hidden,false);assert.equal(n.study.hidden,true);assert.equal(n['phase-grid'].children[0].disabled,false);assert.equal(n['phase-grid'].children[1].disabled,true);
 n.collection.click();assert.equal(n['phase-grid'].children[0].disabled,true);n['phase-grid'].children[0].click();assert.equal(h.evalJS('view'),'catalog');n['catalog-back'].click();h.phase();
 assert.equal(h.evalJS('view'),'play');assert.equal(n.board.children.length,24);assert.equal(n.study.hidden,true);assert.equal(n.discover.hidden,true);
 assert.doesNotMatch(html,/id="review"/);
});
test('matched pairs reveal optional educational information, pause time and never change game counters',()=>{
 const h=harness(),{nodes:n}=h;h.phase();h.tick(4000);const pair=h.match(0);assert.equal(h.evalJS('game.pairs'),1);assert.equal(h.evalJS('game.moves'),1);assert.equal(n.discover.hidden,false);assert.match(n['game-message'].textContent,/Pico do Jaraguá/);
 n.board.children[pair[0]].click();assert.equal(n.modal.open,true);assert.equal(h.evalJS('game.started'),null);assert.match(n['modal-title'].textContent,/Pico do Jaraguá/);assert.match(n['modal-content'].textContent,/Ilustração aproximada por IA/);
 const elapsed=h.evalJS('elapsed()');h.tick(60000);assert.equal(h.evalJS('elapsed()'),elapsed);n['modal-actions'].children[0].click();assert.equal(n.modal.open,false);h.tick(1000);assert.equal(h.evalJS('elapsed()'),elapsed+1000);assert.equal(h.evalJS('game.pairs'),1);assert.equal(h.evalJS('game.moves'),1);assert.equal(n.board.children[pair[0]].disabled,false);
 n.discover.click();assert.equal(n.modal.open,true);n['close-modal'].click();assert.equal(n.modal.open,false);
 h.evalJS('openDiscovery(1)');assert.equal(n.modal.open,false);
});
test('misses still count; revealing a history does not remove open cards or reset game',()=>{
 const h=harness(),{nodes:n}=h;h.phase();const deck=Array.from(h.evalJS('game.deck'));const a=deck.indexOf(0),b=deck.indexOf(1);n.board.children[a].click();n.board.children[b].click();assert.equal(h.evalJS('game.moves'),1);h.tick(850);assert.equal(h.evalJS('game.open.length'),0);assert.equal(h.evalJS('game.pairs'),0);
 h.match(2);n.board.children[a].click();n.discover.click();assert.equal(n.modal.open,true);n['close-modal'].click();assert.equal(h.evalJS('game.open.length'),1);assert.equal(h.evalJS('game.open[0]'),a);assert.equal(h.evalJS('game.moves'),2);
});
test('complete all pairs, records persist before result animation; result unlocks full archive and replay is direct',()=>{
 const h=harness(),{nodes:n}=h;h.phase();for(let i=0;i<12;i++){h.tick(200);h.match(i)}
 assert.equal(h.evalJS('game.finished'),true);assert.equal(h.evalJS('archiveUnlocked(phases[0])'),true);assert.equal(h.evalJS('unlocked(phases[1])'),true);assert.equal(h.evalJS('archiveUnlocked(phases[1])'),false);
 assert.deepEqual(JSON.parse(h.mem.get('jaragua-memo-progress-v1')),[1]);assert.equal(JSON.parse(h.mem.get('jaragua-memo-fase1-record-v1')).points,1200);h.tick(420);assert.equal(h.evalJS('view'),'result');
 n['view-acervo'].click();assert.equal(h.evalJS('view'),'study');assert.match(n['study-title'].textContent,/Acervo/);assert.equal(n.prev.textContent,'Voltar');assert.equal(n['study-cards'].children.length,3);n.prev.click();assert.equal(h.evalJS('view'),'result');
 n.again.click();assert.equal(h.evalJS('view'),'play');assert.equal(h.evalJS('game.pairs'),0);assert.equal(n.discover.hidden,true);assert.equal(h.evalJS('archiveUnlocked(phases[0])'),true);
});
test('archive of a completed phase can be consulted during another game without changing deck or progress',()=>{
 const h=harness({'jaragua-memo-progress-v1':[1]});const {nodes:n}=h;h.evalJS('phases[1].cards = historicalPlaces.map(p=>({...p}))');n['play-menu'].click();h.phase(1);
 assert.equal(h.evalJS('currentPhase.id'),2);h.match(3);const deck=JSON.stringify(h.evalJS('game.deck'));
 n.collection.click();assert.equal(n['phase-grid'].children[0].disabled,false);assert.equal(n['phase-grid'].children[1].disabled,true);h.phase(0);
 assert.equal(h.evalJS('view'),'study');assert.equal(h.evalJS('archivePhase.id'),1);assert.equal(h.evalJS('currentPhase.id'),2);assert.equal(JSON.stringify(h.evalJS('game.deck')),deck);assert.equal(h.evalJS('game.pairs'),1);
 n.prev.click();assert.equal(h.evalJS('view'),'catalog');n['catalog-back'].click();assert.equal(h.evalJS('view'),'play');assert.equal(h.evalJS('game.pairs'),1);assert.equal(JSON.stringify(h.evalJS('game.deck')),deck);
});
test('legacy records still unlock completed archives; service worker version includes all existing illustrations',()=>{
 const h=harness({'jaragua-memo-fase1-record-v1':{points:1000,time:12345,moves:15}});assert.equal(h.evalJS('archiveUnlocked(phases[0])'),true);
 h.nodes.collection.click();assert.equal(h.nodes['phase-grid'].children[0].disabled,false);assert.equal(h.nodes['phase-grid'].children[1].disabled,true);
 const sw=read('sw.js');assert.match(sw,/APP_VERSION = JARAGUA_VERSION/);assert.match(read('version.js'),/JARAGUA_VERSION = '0\.1\.3'/);assert.match(sw,/length: 12/);
 for(let i=1;i<=12;i++)assert.ok(fs.existsSync(path.join(root,'assets',String(i).padStart(2,'0')+'.webp')));
});
