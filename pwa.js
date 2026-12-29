'use strict';
(() => {
  let installEvent = null;
  const button = document.getElementById('install');
  let offlineReady = false;
  const status = () => {
    const installed = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
    button.hidden = installed;
    button.title = offlineReady ? 'Instalar Jaraguá MEMO — pronto para uso offline' : 'Instalar Jaraguá MEMO';
  };
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    installEvent = event;
    status();
  });
  window.addEventListener('appinstalled', () => {
    installEvent = null;
    button.hidden = true;
  });

  button.addEventListener('click', async () => {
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
    if (location.protocol === 'file:') {
      openMessage('Instalar Jaraguá MEMO','Publique o jogo no GitHub Pages para instalar. A instalação e o modo offline exigem acesso pelo endereço HTTPS.');
      return;
    }
    const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const instructions = ios
      ? 'No Safari, toque em Compartilhar e em Adicionar à Tela de Início.'
      : 'No Chrome ou Edge, abra o menu do navegador e procure Instalar aplicativo ou Instalar esta página como aplicativo. Se a opção não aparecer, aguarde o carregamento completo e tente novamente.';
    openMessage('Instalar Jaraguá MEMO', instructions + (offlineReady ? ' O conteúdo já foi preparado para uso offline.' : ' Na primeira visita, mantenha a conexão até o carregamento completo.'));
  });

  if ('serviceWorker' in navigator && window.isSecureContext) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', {scope:'./', updateViaCache:'none'})
        .then(() => navigator.serviceWorker.ready)
        .then(() => {offlineReady = true; status()})
        .catch(error => {console.warn('Não foi possível preparar o modo offline:', error)});
    }, {once:true});
  }
  status();
})();
