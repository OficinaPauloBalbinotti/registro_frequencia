(() => {
  let promptEvent = null;
  const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const panel = document.getElementById('installPanel');
  const link = document.getElementById('installLink');
  const help = document.getElementById('installHelp');
  const mobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  const dismissed = () => {try{return localStorage.getItem('freq:install-dismissed') === '1';}catch{return false;}};
  function update(){const available = !standalone() && (mobile || !!promptEvent); link.hidden = !available; panel.hidden = !available || dismissed();}
  window.addEventListener('beforeinstallprompt', e => {e.preventDefault();promptEvent=e;update();});
  window.addEventListener('appinstalled',()=>{promptEvent=null;panel.hidden=true;link.hidden=true;});
  document.getElementById('installLater').onclick=()=>{try{localStorage.setItem('freq:install-dismissed','1');}catch{} panel.hidden=true;};
  link.onclick=()=>{panel.hidden=false;panel.scrollIntoView({block:'center',behavior:'smooth'});};
  document.getElementById('installButton').onclick=async()=>{
    if(promptEvent){const e=promptEvent;promptEvent=null;try{await e.prompt();const choice=await e.userChoice;if(choice.outcome==='accepted'){panel.hidden=true;link.hidden=true;return;}}catch{} }
    const ua=navigator.userAgent;
    help.textContent=/SamsungBrowser/i.test(ua)?'No Samsung Internet, abra o menu ☰, escolha Adicionar página a ou Instalar aplicativo e selecione Tela inicial. Confirme.':/iPhone|iPad|iPod/i.test(ua)?'No Safari, toque em Compartilhar e escolha Adicionar à Tela de Início.': 'Abra o menu do navegador (⋮), escolha Instalar aplicativo ou Adicionar à tela inicial e confirme.';
    help.hidden=false;
  };
  update();
  if('serviceWorker' in navigator && window.isSecureContext) navigator.serviceWorker.register('./sw.js').catch(console.warn);
})();
