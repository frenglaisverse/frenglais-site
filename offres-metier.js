/* pages métier : mêmes formules et même rendu que l'accueil (prix Fondateurs jusqu'au 31/12/2026) */
(function(){
var FIN_FD=new Date("2026-12-31T23:59:59+01:00"),fd=Date.now()<FIN_FD;
var e=function(n){return n.toLocaleString("fr-FR",{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2}).replace(/ /g," ")+" €"};
var P={integral:{pub:490,lanc:290},signature:{pub:890,lanc:490}};
var fs=document.getElementById('formations'),sect=fs?fs.getAttribute('data-metier'):'';
document.querySelectorAll('#formations .offre').forEach(function(c){var t=c.dataset.offre,cta=c.querySelector('.o-cta'),bloc=c.querySelector('.o-tarif');
  c.querySelectorAll('a[href="#pourquoi-limite"]').forEach(function(a){a.href='index.html#pourquoi-limite'});
  if(P[t]){var p=P[t],tot=fd?p.lanc:p.pub,m3=Math.round(tot/3*100)/100;
    bloc.innerHTML=(fd?'<p class="o-barre"><small>Prix de lancement. '+e(p.pub)+' à partir du 1er janvier 2027</small></p>':'')+
      '<p class="o-prix-grand o-prix-3x"><b>3 × '+e(m3)+'</b><span>sans frais</span></p>'+
      '<p class="o-3x">ou <b>'+e(tot)+'</b> en une fois · soit '+e(Math.round(tot/365*100)/100)+' par jour sur un an</p>'+(Date.now()<new Date('2026-12-24T23:59:59+01:00')?'<p class="o-garantie o-noel"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.5l5.5 2v4.2c0 3.3-2.3 5.8-5.5 6.8-3.2-1-5.5-3.5-5.5-6.8V3.5z" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M5.4 8.2l1.8 1.8 3.4-3.6" fill="none" stroke="currentColor" stroke-width="1.5"/></svg><span><b>Un niveau gagné, ou remboursé</b> : garantie réservée aux 20 premiers inscrits, jusqu’au 24 décembre (<a href="cgv.html#garantie-niveau">conditions</a>).</span></p>':'')+(Date.now()<new Date('2026-12-24T23:59:59+01:00')?'<p class="o-garantie o-noel"><svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2.5" y="6" width="11" height="8" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M1.8 4h12.4v2H1.8zM8 4v10M8 4C6 1 3.5 2.5 5.5 4M8 4c2-3 4.5-1.5 2.5 0" fill="none" stroke="currentColor" stroke-width="1.4"/></svg><span><b>Noël à deux</b> : jusqu’au 24 décembre, un an d’Essentiel offert à la personne de votre choix.</span></p>':'')+
      '<p class="o-garantie"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.5 13.5 3.5V8c0 3-2.3 5.4-5.5 6.5C4.8 13.4 2.5 11 2.5 8V3.5Z" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="m5.6 8.1 1.7 1.7 3.2-3.4" fill="none" stroke="currentColor" stroke-width="1.4"/></svg><span>30 jours pour essayer : remboursé si vous changez d’avis. <a href="cgv.html#garantie">Conditions</a></span></p>';
    var n=c.querySelector('.o-note-fd');if(n)n.hidden=!fd;
    cta.textContent='Réserver';cta.href='paiement.html?formule='+t;
    var of=c.querySelector('.o-offrir');if(of)of.href='paiement.html?formule='+t+'&cadeau=1';
  }
  if(t==='equipe'){
    bloc.innerHTML='<p class="o-prix-grand"><b>Sur devis</b><span>selon votre secteur et votre équipe</span></p>';
    c.querySelector('.o-liste').innerHTML=['Un accès Signature complet par personne, de 3 à plus de 20','Scénarios et vocabulaire de votre secteur','Lancement en visio avec l’équipe','Suivi par personne et bilan pour vos RH','Facture au nom de l’entreprise, paiement par virement'].map(function(x){return '<li>'+x+'</li>'}).join('');
    cta.textContent='Recevoir le devis';cta.href='index.html?boardroom='+(sect||'equipe')+'#devis';
  }
  /* listes repliables, comme sur l'accueil */
  var L=c.querySelector('.o-liste');if(!L||t==='equipe')return;
  var b=document.createElement('button');b.type='button';b.className='o-plus';b.setAttribute('aria-expanded','false');L.after(b);
  function maj(){var it=[].slice.call(L.children),k=L.querySelector('.o-tout')?4:3,o=b.getAttribute('aria-expanded')==='true';
    if(it.length<=k){b.hidden=true;return;}
    it.forEach(function(li,i){li.hidden=!o&&i>=k});
    b.innerHTML='<span aria-hidden="true">'+(o?'−':'+')+'</span>'+(o?'Masquer le détail':'Voir tout le contenu ('+(it.length-k)+' de plus)');}
  b.addEventListener('click',function(){b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!=='true');maj();});maj();
});
})();
