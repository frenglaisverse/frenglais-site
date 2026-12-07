/* typographie française : espace fine insécable avant ? ! : ; » et après «, codes « have + -en » insécables */
(function(){ var RE=/([^\s  (]) ([?!:;»])/g;
  function typo(r){ if(!r) return; var w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT),t;
    while((t=w.nextNode())){ var v=t.nodeValue; if(!/ [?!:;»]|« | \+ -/.test(v)||(t.parentElement&&t.parentElement.closest('textarea,input,script,style'))) continue;
      var n=v.replace(RE,'$1 $2').replace(/« /g,'« ').replace(/(\S) \+ -(?=\w)/g,'$1 + -⁠'); if(n!==v) t.nodeValue=n; } }
  function go(){ typo(document.body); new MutationObserver(function(ms){ ms.forEach(function(m){ m.addedNodes.forEach(function(n){ typo(n.nodeType===1?n:n.parentNode); }); }); }).observe(document.body,{childList:true,subtree:true}); }
  if(document.body) go(); else document.addEventListener('DOMContentLoaded',go); })();

/* application installable : enregistre le service worker (pages toujours prises sur le réseau, copie locale seulement hors connexion) */
(function(){ try{
  if('serviceWorker' in navigator && (location.hostname==='frenglais.co'||location.hostname==='localhost')) addEventListener('load',function(){navigator.serviceWorker.register('/sw.js').catch(function(){});});
  var app=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
  if(app){document.documentElement.classList.add('frg-app');
    if(/^\/(index\.html)?$/.test(location.pathname)){var s=JSON.parse(localStorage.getItem('frg-session')||'null');if(s&&s.jeton)location.replace('/espace-eleve.html?source=app');}}
}catch(e){} })();
/* série de jours (streak) : la journée est validée côté serveur, commune au site et aux apps */
window.FRGSerie=function(act){try{var s=JSON.parse(localStorage.getItem('frg-session')||'null');if(!s||!s.jeton)return;var j=new Date().toLocaleDateString('en-CA',{timeZone:'Europe/Paris'}),k='frg-serie-'+act;if(localStorage.getItem(k)===j)return;fetch('https://courbe-classement.paulodubmx84.workers.dev/eleve/serie',{method:'POST',body:JSON.stringify({jeton:s.jeton,act:act})}).then(function(r){return r.json()}).then(function(r){if(r&&r.ok){localStorage.setItem(k,j);try{localStorage.setItem('frg-serie',JSON.stringify(r.serie))}catch(e){}}}).catch(function(){});}catch(e){}};
