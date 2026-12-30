'use strict';
(() => {
  const system = document.getElementById('system');
  const options = document.getElementById('system-options');
  const install = document.getElementById('install');
  const verify = document.getElementById('verify');
  let installEvent = null, offlineReady = false, installedThisSession = false;
  let registrationPromise = Promise.resolve(null);
  const workerSupported = 'serviceWorker' in navigator && window.isSecureContext;
  const standalone = () => installedThisSession || window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const closeMenu = (focus = false) => {
    options.hidden = true;
    system.setAttribute('aria-expanded', 'false');
    if (focus) system.focus();
  };
  system.addEventListener('click', () => {
    if (!options.hidden) return closeMenu();
    options.hidden = false;
    system.setAttribute('aria-expanded', 'true');
  });
  document.addEventListener('click', event => {
    if (!event.target.closest('.system-menu')) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !options.hidden) {
      event.preventDefault();
      closeMenu(true);
    }
  });

  const status = () => {
    install.title = standalone() ? 'Jaraguá MEMO já está instalado' : offlineReady ? 'Instalar Jaraguá MEMO — pronto para uso offline' : 'Instalar Jaraguá MEMO';
  };
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    installEvent = event;
    status();
  });
  window.addEventListener('appinstalled', () => {
    installEvent = null;
    installedThisSession = true;
    status();
  });
  install.addEventListener('click', async () => {
    closeMenu();
    if (standalone()) {
      openMessage('Instalar Jaraguá MEMO', 'O jogo já está instalado neste dispositivo.');
      return;
    }
    if (installEvent) {
      const prompt = installEvent;
      installEvent = null;
      try {
        await prompt.prompt();
        await prompt.userChoice;
      } catch {
        openMessage('Instalar Jaraguá MEMO','Use a opção de instalação no menu do navegador, quando disponível.');
      }
      status();
      return;
    }
    if (!window.isSecureContext || location.protocol === 'file:') {
      openMessage('Instalar Jaraguá MEMO','Acesse o jogo pelo endereço HTTPS publicado no GitHub Pages para instalá-lo.');
      return;
    }
    const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const instructions = ios
      ? 'No Safari, toque em Compartilhar e em Adicionar à Tela de Início.'
      : 'No Chrome ou Edge, abra o menu do navegador e procure Instalar aplicativo ou Instalar esta página como aplicativo.';
    openMessage('Instalar Jaraguá MEMO', instructions + (offlineReady ? ' O conteúdo já foi preparado para uso offline.' : ' Na primeira visita, mantenha a conexão até o carregamento completo.'));
  });

  if (workerSupported) {
    registrationPromise = navigator.serviceWorker.register('./sw.js', {scope:'./', updateViaCache:'none'}).catch(error => {
      console.warn('Não foi possível preparar o modo offline:', error);
      return null;
    });
    registrationPromise.then(registration => {
      if (registration) navigator.serviceWorker.ready.then(() => { offlineReady = true; status(); });
    });
  }

  const compare = (a,b) => {
    const x = a.split('.').map(Number), y = b.split('.').map(Number);
    for (let i=0;i<3;i++) if(x[i]!==y[i]) return x[i]-y[i];
    return 0;
  };
  const withTimeout = (promise, ms) => new Promise((resolve,reject) => {
    const timer = setTimeout(() => reject(new Error('Tempo limite')), ms);
    Promise.resolve(promise).then(value => {clearTimeout(timer);resolve(value)}, error => {clearTimeout(timer);reject(error)});
  });
  async function serverVersion() {
    const url = new URL('./version.js', location.href);
    url.searchParams.set('verificar', String(Date.now()));
    const abort = new AbortController();
    const timer = setTimeout(() => abort.abort(), 10000);
    try {
      const response = await fetch(url, {cache:'no-store', signal:abort.signal});
      if (!response.ok) throw new Error('Servidor indisponível');
      const source = await response.text();
      const match = source.match(/\bconst\s+JARAGUA_VERSION\s*=\s*['"](\d+\.\d+\.\d+)['"]/);
      if (!match) throw new Error('Versão inválida');
      return match[1];
    } finally {clearTimeout(timer)}
  }
  function workerVersion(worker) {
    if (!worker) return Promise.resolve(null);
    return new Promise(resolve => {
      const channel = new MessageChannel();
      const finish = value => {clearTimeout(timer);channel.port1.close();resolve(value)};
      const timer = setTimeout(() => finish(null), 900);
      channel.port1.onmessage = event => finish(event.data?.version || null);
      try {worker.postMessage({type:'GET_VERSION'}, [channel.port2]);}
      catch {finish(null)}
    });
  }
  function waitForWorker(worker) {
    if (!worker || ['installed','activated','redundant'].includes(worker.state)) return Promise.resolve();
    return withTimeout(new Promise(resolve => {
      const changed = () => {
        if (['installed','activated','redundant'].includes(worker.state)) {
          worker.removeEventListener('statechange', changed);
          resolve();
        }
      };
      worker.addEventListener('statechange', changed);
      changed();
      setTimeout(() => {worker.removeEventListener('statechange', changed);resolve()}, 12000);
    }), 13000);
  }
  let updating = false;
  async function applyUpdate(registration, target, message, button) {
    if (updating) return;
    if (game && !game.finished && !window.confirm('A partida em andamento será perdida ao atualizar. Deseja continuar?')) return;
    updating = true;
    const controls = [...dialog.querySelectorAll('button')];
    const previous = controls.map(control => control.disabled);
    controls.forEach(control => {control.disabled = true});
    const preventClose = event => event.preventDefault();
    dialog.addEventListener('cancel', preventClose);
    button.disabled = true;
    message.textContent = 'Aplicando a atualização…';
    try {
      if (!registration) {location.reload();return}
      const waiting = registration.waiting;
      if (await workerVersion(registration.active) === target && !waiting) {location.reload();return}
      if (await workerVersion(waiting) !== target) throw new Error('Atualização indisponível');
      await withTimeout(new Promise((resolve,reject) => {
        let timer;
        const cleanup = () => {clearTimeout(timer);navigator.serviceWorker.removeEventListener('controllerchange', changed)};
        const changed = async () => {
          if (await workerVersion(navigator.serviceWorker.controller) === target) {cleanup();resolve()}
        };
        timer = setTimeout(() => {cleanup();reject(new Error('Ativação não confirmada'))}, 12000);
        navigator.serviceWorker.addEventListener('controllerchange', changed);
        try {waiting.postMessage({type:'SKIP_WAITING'});changed()}
        catch (error) {cleanup();reject(error)}
      }), 13000);
      location.reload();
    } catch {
      message.textContent = 'Não foi possível aplicar a atualização. Verifique novamente.';
      button.disabled = false;
    } finally {
      dialog.removeEventListener('cancel', preventClose);
      controls.forEach((control,index) => {control.disabled = previous[index]});
      updating = false;
    }
  }

  verify.addEventListener('click', () => {
    closeMenu();
    openModal('Verificar atualizações');
    const body = document.getElementById('modal-content');
    const name = document.createElement('p');name.textContent = 'Jaraguá MEMO';name.className = 'system-version';
    const version = document.createElement('p');version.textContent = 'Versão atual: ' + JARAGUA_VERSION;
    const message = document.createElement('p');message.setAttribute('role','status');message.setAttribute('aria-live','polite');
    const actions = document.createElement('div');actions.className = 'system-update-actions';
    let apply = null;
    const close = modalButton('Fechar', () => dialog.close(), false);
    const retry = modalButton('Verificar novamente', check, false);
    actions.append(retry,close);
    body.append(name,version,message,actions);
    function current() {return dialog.open && message.isConnected}
    async function check() {
      if (!current() || updating) return;
      if (apply) {apply.remove();apply=null}
      retry.disabled = true;
      message.textContent = 'Verificando atualizações…';
      try {
        if (location.protocol === 'file:') {
          message.textContent = 'Acesse o jogo publicado na internet para verificar atualizações.';
          return;
        }
        const remote = await serverVersion();
        if (!current()) return;
        if (compare(remote,JARAGUA_VERSION)<=0) {
          message.textContent = remote===JARAGUA_VERSION ? 'Não há novas versões disponíveis.' : 'A versão publicada ('+remote+') é anterior à instalada.';
          return;
        }
        message.textContent = 'Nova versão disponível: '+remote+'. Preparando atualização…';
        const registration = await withTimeout(registrationPromise, 8000);
        if (registration) {
          if (await workerVersion(registration.waiting)!==remote && await workerVersion(registration.active)!==remote) {
            await withTimeout(registration.update(), 12000);
            await waitForWorker(registration.installing);
          }
          if (await workerVersion(registration.waiting)!==remote && await workerVersion(registration.active)!==remote) {
            if(current()) message.textContent='Nova versão disponível: '+remote+'. O download ainda não está pronto. Verifique novamente.';
            return;
          }
        } else if (workerSupported && navigator.serviceWorker.controller) {
          if(current()) message.textContent='Nova versão disponível: '+remote+'. Não foi possível preparar a instalação. Verifique novamente.';
          return;
        }
        if (!current()) return;
        message.textContent = 'Nova versão disponível: '+remote+'.';
        apply = modalButton('Atualizar', () => applyUpdate(registration, remote, message, apply));
        actions.prepend(apply);
      } catch {
        if(current()) message.textContent = 'Não foi possível verificar ou preparar a atualização. Confira sua conexão e tente novamente.';
      } finally {if(current()) retry.disabled=false}
    }
    check();
  });
  status();
})();
