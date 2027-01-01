const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const read=name=>fs.readFileSync(path.join(__dirname,'..',name),'utf8');
class Element{
 constructor(){this.hidden=false;this.children=[];this.handlers={};this.attrs={};this.isConnected=true;this.textContent='';}
 addEventListener(n,f){this.handlers[n]=f}
 setAttribute(n,v){this.attrs[n]=v}
 append(...nodes){this.children.push(...nodes)}
 prepend(...nodes){this.children.unshift(...nodes)}
 focus(){this.focused=true}
 click(){return this.handlers.click?.()??this.onclick?.()}
 remove(){this.isConnected=false}
}
function harness(remote, {standalone=false,offline=false}={}){
 const nodes=Object.fromEntries(['system','system-options','verify','install','modal-content'].map(n=>[n,new Element()]));
 nodes['system-options'].hidden=true;
 const document={getElementById:n=>nodes[n],createElement:()=>new Element(),handlers:{},addEventListener(n,f){this.handlers[n]=f}};
 const dialog={open:false,close(){this.open=false}};
 const location={href:'https://example.test/Jaragua-MEMO/',protocol:'https:',reload(){this.reloaded=true}};
 let message,request;
 const window={isSecureContext:true,matchMedia:()=>({matches:standalone}),addEventListener(){},confirm:()=>true};
 const ctx=vm.createContext({document,window,location,navigator:{},dialog,game:null,URL,AbortController,Date,setTimeout,clearTimeout,console,
   fetch:async(url,opts)=>{request={url,opts};if(offline)throw Error('offline');return{ok:true,text:async()=>`const JARAGUA_VERSION = '${remote}';`}},
   openModal:()=>{dialog.open=true;nodes['modal-content'].children=[]},
   openMessage:(title,msg)=>{message={title,msg}},
   modalButton:(label,fn)=>{const n=new Element();n.textContent=label;n.onclick=fn;return n}
 });
 vm.runInContext(read('version.js')+'\n'+read('pwa.js'),ctx);
 return{nodes,document,dialog,location,get message(){return message},get request(){return request}};
}
const flush=()=>new Promise(resolve=>setImmediate(resolve));
test('Sistema contains only Verificar and Instalar; disclosure closes with Escape and outside click',()=>{
 const h=harness('0.1.27'),n=h.nodes;
 const options=read('index.html').match(/id="system-options" hidden>(.*?)<\/div>/)[1];
 assert.deepEqual([...options.matchAll(/<button[^>]*>([^<]*)<\/button>/g)].map(x=>x[1]),['Verificar','Instalar']);
 assert.equal(n['system-options'].hidden,true);
 n.system.click();assert.equal(n['system-options'].hidden,false);assert.equal(n.system.attrs['aria-expanded'],'true');
 h.document.handlers.keydown({key:'Escape',preventDefault(){}});assert.equal(n['system-options'].hidden,true);assert.ok(n.system.focused);
 n.system.click();h.document.handlers.click({target:{closest:()=>null}});assert.equal(n['system-options'].hidden,true);
});
test('version check reports current version using a fresh server request',async()=>{
 const h=harness('0.1.27');h.nodes.verify.click();await flush();
 const children=h.nodes['modal-content'].children;
 assert.equal(children[1].textContent,'Versão atual: 0.1.27');assert.equal(children[2].textContent,'Não há novas versões disponíveis.');
 assert.equal(h.request.opts.cache,'no-store');assert.ok(h.request.url.searchParams.has('verificar'));
});
test('offline checking never reports that the installation is up to date',async()=>{
 const h=harness('0.1.27',{offline:true});h.nodes.verify.click();await flush();
 assert.match(h.nodes['modal-content'].children[2].textContent,/Não foi possível verificar/);
});
test('newer server version offers manual update without immediate reload',async()=>{
 const h=harness('0.1.28');h.nodes.verify.click();await flush();
 const children=h.nodes['modal-content'].children;
 assert.equal(children[2].textContent,'Nova versão disponível: 0.1.28.');
 assert.equal(children[3].children[0].textContent,'Atualizar');assert.equal(h.location.reloaded,undefined);
});
test('installed PWA retains Instalar menu option and provides confirmation',async()=>{
 const h=harness('0.1.27',{standalone:true});await h.nodes.install.click();
 assert.match(h.message.msg,/já está instalado/);
});
test('service worker bypasses cache for explicit version request; activation waits for user command',async()=>{
 const handlers={};let skipped=0,added=[],replied;
 const self={registration:{scope:'https://example.test/Jaragua-MEMO/'},addEventListener:(n,f)=>handlers[n]=f,skipWaiting:async()=>{skipped++}};
 const context=vm.createContext({self,URL,Request,caches:{open:async()=>({addAll:async requests=>{added=requests}})},importScripts:()=>{}});
 vm.runInContext(read('version.js')+'\n'+read('sw.js'),context);
 let promise;
 handlers.install({waitUntil:p=>{promise=p}});await promise;assert.equal(skipped,0);assert.ok(added.some(r=>r.url.endsWith('/version.js')));for(const phase of [2,3,4,5,6])for(let i=1;i<=12;i++)assert.ok(added.some(r=>r.url.endsWith('/assets/fase'+phase+'/'+String(i).padStart(2,'0')+'.webp')));assert.ok(added.some(r=>r.url.endsWith('/referencias.html')));assert.ok(added.some(r=>r.url.endsWith('/bibliografia.js')));assert.ok(added.some(r=>r.url.endsWith('/bibliografia.md')));assert.ok(added.some(r=>r.url.endsWith('/referencias-fases-3-e-4.md')));assert.ok(added.some(r=>r.url.endsWith('/referencias-fase-5.md')));assert.ok(added.some(r=>r.url.endsWith('/referencias-fase-6.md')));assert.ok(added.some(r=>r.url.endsWith('/assets/audio/violino.mp3')));
 handlers.fetch({request:new Request('https://example.test/Jaragua-MEMO/version.js?verificar=123'),respondWith:()=>assert.fail('Must use network')});
 handlers.message({data:{type:'GET_VERSION'},ports:[{postMessage:v=>{replied=v.version}}]});assert.equal(replied,'0.1.27');
 handlers.message({data:{type:'SKIP_WAITING'},waitUntil:p=>{promise=p}});await promise;assert.equal(skipped,1);
});
test('offline soundtrack supports complete and partial media reads from the cached MP3',async()=>{
 const handlers={};let added=[];
 const data=Uint8Array.from([0,1,2,3,4,5,6,7,8,9]);
 for(const track of ['violino','bloop','youpi','combo-2','combo-3','combo-4','combo-5']){
 const url='https://example.test/Jaragua-MEMO/assets/audio/'+track+'.mp3';
 const cache={addAll:async requests=>{added=requests},match:async key=>key===url?new Response(data,{headers:{'Content-Type':'audio/mpeg'}}):undefined};
 const self={registration:{scope:'https://example.test/Jaragua-MEMO/'},addEventListener:(n,f)=>handlers[n]=f};
 vm.runInContext(read('version.js')+'\n'+read('sw.js'),vm.createContext({self,URL,Request,Response,caches:{open:async()=>cache},importScripts:()=>{},fetch:()=>assert.fail('Offline playback must not call the network')}));
 let promise;handlers.install({waitUntil:p=>{promise=p}});await promise;assert.ok(added.some(r=>r.url===url));
 async function request(range){handlers.fetch({request:new Request(url,range?{headers:{Range:range}}:{}),respondWith:p=>{promise=p}});return promise}
 const full=await request();assert.equal(full.status,200);assert.deepEqual([...new Uint8Array(await full.arrayBuffer())],[...data]);
 const partial=await request('bytes=2-5');assert.equal(partial.status,206);assert.equal(partial.headers.get('Content-Range'),'bytes 2-5/10');assert.deepEqual([...new Uint8Array(await partial.arrayBuffer())],[2,3,4,5]);
 const suffix=await request('bytes=-3');assert.equal(suffix.headers.get('Content-Range'),'bytes 7-9/10');assert.equal(suffix.status,206);
 const invalid=await request('bytes=12-');assert.equal(invalid.status,416);assert.equal(invalid.headers.get('Content-Range'),'bytes */10');
 }
});
