/* typographie française : espace fine insécable avant ? ! : ; » et après «, codes « have + -en » insécables */
(function(){ var RE=/([^\s  (]) ([?!:;»])/g;
  function typo(r){ if(!r) return; var w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT),t;
    while((t=w.nextNode())){ var v=t.nodeValue; if(!/ [?!:;»]|« | \+ -/.test(v)||(t.parentElement&&t.parentElement.closest('textarea,input,script,style'))) continue;
      var n=v.replace(RE,'$1 $2').replace(/« /g,'« ').replace(/(\S) \+ -(?=\w)/g,'$1 + -⁠'); if(n!==v) t.nodeValue=n; } }
  function go(){ typo(document.body); new MutationObserver(function(ms){ ms.forEach(function(m){ m.addedNodes.forEach(function(n){ typo(n.nodeType===1?n:n.parentNode); }); }); }).observe(document.body,{childList:true,subtree:true}); }
  if(document.body) go(); else document.addEventListener('DOMContentLoaded',go); })();
