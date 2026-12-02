/* SFW PWA installation and offline activation — no external dependencies */
(function(){
'use strict';
let installEvent=null;
function installed(){return window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;}
function notify(message){
  if(typeof window.showCustomAlert==='function')window.showCustomAlert(message,'Install SFW App',6500);
  else window.alert(message);
}
function button(){return document.getElementById('sfw-install-app');}
function refreshButton(){const btn=button();if(!btn)return;btn.hidden=installed();btn.style.display=installed()?'none':'';}
window.addEventListener('beforeinstallprompt',event=>{
  event.preventDefault();installEvent=event;refreshButton();
});
window.addEventListener('appinstalled',()=>{installEvent=null;refreshButton();});
window.sfwInstallPWA=async function(){
  if(installed()){notify('SFW is already installed on this device.');return;}
  if(installEvent){
    const event=installEvent;installEvent=null;
    try{await event.prompt();await event.userChoice;refreshButton();}catch(err){console.warn('SFW install prompt:',err);}
    return;
  }
  const ios=/iPhone|iPad|iPod/.test(navigator.userAgent);
  if(ios){notify('iPhone/iPad: Open SFW in Safari, tap the Share button, then select Add to Home Screen and Add.');return;}
  if(!location.protocol.startsWith('https') && location.hostname!=='localhost' && location.hostname!=='127.0.0.1'){
    notify('Install requires the live HTTPS website. Upload the PWA files to GitHub Pages and open that website.');return;
  }
  notify('In Chrome or Edge, open the browser menu and select Install SFW / Install app / Add to Home Screen. You may also see an Install icon in the address bar.');
};
if('serviceWorker' in navigator && (location.protocol==='https:' || ['localhost','127.0.0.1'].includes(location.hostname))){
  window.addEventListener('load',()=>{
    navigator.serviceWorker.register('./sw.js',{scope:'./'}).catch(err=>console.warn('SFW offline caching unavailable:',err));
  });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',refreshButton);
else refreshButton();
})();
