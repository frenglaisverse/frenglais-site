/* écran d'ouverture (une fois par visite), puis la Courbe se dessine */
(function ouverture(){
  const o=document.getElementById('ouverture'), piste=document.getElementById('piste');
  const scene=document.getElementById('scene');
  let pret=false, vue=false;
  const lancer=()=>{ if(pret&&vue){ scene.classList.add('vue'); setTimeout(()=>{ if(piste) piste.classList.add('dessin'); },500); } };
  const dessiner=()=>{ pret=true; lancer(); };
  if(scene&&'IntersectionObserver' in window){ const io=new IntersectionObserver(es=>{ if(es.some(e=>e.isIntersecting)){ vue=true; io.disconnect(); lancer(); } },{threshold:.12}); io.observe(scene); } else vue=true;
  // si la scène est plus haute que l'écran, elle s'arrête quand son bas atteint le bas de l'écran
  const caler=()=>{ if(scene) scene.style.top=Math.min(0,innerHeight-scene.offsetHeight)+'px'; };
  caler(); addEventListener('resize',caler);
  /* une seule fois par appareil, jamais pour un visiteur venu d'une pub ou d'un lien suivi : il doit voir l'offre tout de suite */
  let vu=false; try{ vu=localStorage.getItem('frg-ouverture')==='1'||sessionStorage.getItem('frg-ouverture')==='1'; localStorage.setItem('frg-ouverture','1'); }catch(e){}
  if(/[?&](utm_|fbclid|gclid|ttclid|parrain)/.test(location.search)) vu=true;
  if(/[?&]ouverture\b/.test(location.search)){ vu=false; try{ history.replaceState(null,'',location.pathname+location.hash); }catch(e){} }   // frenglais.co/?ouverture : rejouer l'écran d'ouverture
  const calme=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!o||vu||calme){ if(o) o.remove(); dessiner(); return; }
  document.body.style.overflow='hidden';
  let fini=false; const fermer=()=>{ if(fini) return; fini=true; o.classList.add('fin'); document.body.style.overflow=''; setTimeout(()=>{ o.remove(); },450); dessiner(); };
  o.addEventListener("pointerdown",fermer); setTimeout(fermer,900);
})();

/* ---------- démo : toucher une vitre ---------- */
(function demo(){
  const verbes = [
    { base:'jump', s:['jump','s'], ed:['jump','ed'] },
    { base:'live', s:['live','s'], ed:['live','d'] },
    { base:'eat',  s:['eat','s'],  ed:['ate',''],  why:'ate = eat + ed' },
    { base:'go',   s:['go','es'],  ed:['went',''], why:'went = go + ed' },
    { base:'have', s:['ha','s'],   ed:['had',''],  why:'had = have + ed' }
  ];
  let vitre = 'none', v = 0;
  const lab = document.getElementById('demo-lab'), phrase = document.getElementById('demo-phrase'),
        note = document.getElementById('demo-note'), zone = document.getElementById('verbes');
  if (!zone) return;
  zone.innerHTML = verbes.map((x,i)=>`<button type="button" data-v="${i}" aria-pressed="${i===0}">${x.base}</button>`).join('');
  function rendu(){
    const r = verbes[v];
    let sujet = 'I', forme = r.base, code = '', fantome = false, n = '';
    if (vitre === 's'){ sujet = 'She'; forme = r.s[0]; code = r.s[1]; if (r.base==='have') n = 'Même have garde son code : has = ha + -s.'; }
    if (vitre === 'ed'){ forme = r.ed[0]; code = r.ed[1]; if (!code){ fantome = true; n = 'Irrégulier : le code -ed est bien là, mais invisible. ' + r.why + '.'; } }
    lab.textContent = vitre==='s' ? 'T0 · présent · code -s' : vitre==='ed' ? 'T-1 · passé · code -ed' : 'Base verbale · touchez -ed ou -s';
    // le mot entier ; son code (-s / -ed) apparaît au-dessus, dans sa couleur
    const c = vitre==='s' ? 's' : 'ed';
    const mot = vitre==='none' ? forme : forme + `<span class="fin ${c}${fantome?' vide':''}">${code}<span class="etiq ${c}${fantome?' fant':''}">-${c}</span></span>`;
    const quand = vitre==='ed' ? 'Yesterday,' : vitre==='s' ? 'Every day,' : '';
    phrase.innerHTML = (quand?`<span class="quand">${quand}</span> `:'') + `<span>${quand&&sujet!=='I'?sujet.toLowerCase():sujet} <span class="mc">${mot}</span>.</span>`;
    phrase.classList.toggle('uv', fantome);
    const cur = document.getElementById('curseur');
    if (cur){ cur.className = 'curseur' + (vitre==='none' ? '' : ' on ' + vitre); cur.style.left = vitre==='ed' ? '38%' : vitre==='s' ? '62%' : '50%'; }
    note.textContent = n;
    document.querySelectorAll('[data-vitre]').forEach(b=>b.setAttribute('aria-pressed', b.dataset.vitre===vitre));
    zone.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed', +b.dataset.v===v));
  }
  let auto = null, touche = false;
  const stop = () => { touche = true; if (auto){ clearTimeout(auto); auto = null; } };
  document.querySelectorAll('[data-vitre]').forEach(b=>b.addEventListener('click',e=>{ if(e.isTrusted) stop(); vitre = vitre===b.dataset.vitre ? 'none' : b.dataset.vitre; rendu(); }));
  zone.addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return; if(e.isTrusted) stop(); v=+b.dataset.v; rendu(); });
  rendu();
  /* démonstration automatique, une fois : jump → jumped → jumps → went (le code invisible). Elle s'arrête dès qu'on touche. */
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches, piste = document.getElementById('piste');
  if (!calme && piste && 'IntersectionObserver' in window){
    const pas = [[2600,'ed',0],[1900,'s',0],[1900,'ed',3],[3200,'none',0]];
    const jouer = i => { if (touche || i >= pas.length) return; auto = setTimeout(()=>{ if (touche) return; vitre = pas[i][1]; v = pas[i][2]; rendu(); jouer(i+1); }, pas[i][0]); };
    const io = new IntersectionObserver(es=>{ if (es.some(x=>x.isIntersecting)){ io.disconnect(); jouer(0); } }, {threshold:.5});
    io.observe(piste);
  }
})();

/* ---------- formulaire de devis ----------
   Envoi par Web3Forms : la clé est publique par conception, elle ne sert
   qu'à faire arriver le message dans la boîte e-mail liée au compte. */
const WEB3FORMS_KEY = '9c80d821-b9dd-4ced-b68f-da52bf63e6ad';
(function formulaire(){
  const f=document.getElementById('form-devis'); if(!f) return;
  const $=id=>document.getElementById(id);
  const etat=$('f-etat'), btn=$('f-envoyer');
  // les champs n'apparaissent que s'ils servent
  function maj(){
    const pro=$('p-pro').checked, ent=$('p-ent').checked;
    $('ligne-secteur').hidden=!(pro||ent);
    $('champ-effectif').hidden=!ent;
    /* un particulier n'a ni entreprise ni e-mail professionnel : le formulaire s'adapte */
    const part=$('p-part').checked, lsoc=$('f-societe').closest('.ligne2'); if(lsoc) lsoc.hidden=part;
    const lab=t=>{const l=document.querySelector('label[for="'+t[0]+'"]'); if(l&&l.firstChild) l.firstChild.textContent=t[1];};
    lab(['f-email',ent?'E-mail professionnel':'E-mail']); lab(['f-societe',pro?'Entreprise ou activité':'Entreprise']);
    $('f-msg').placeholder=ent?'Vos équipes, leur niveau, vos objectifs, votre calendrier.':'Votre niveau, votre objectif (travail, examen, voyage…), vos disponibilités.';
    const t2=document.querySelector('.dv-tete li[data-i="1"]'); if(t2&&t2.lastChild) t2.lastChild.textContent=ent?'Votre équipe':'Votre formation';
    /* téléphone toujours visible (facultatif) ; obligatoire seulement si « être rappelé » */
    $('champ-heures').hidden=$('f-duree').value!=='Cours particuliers';
  }
  f.addEventListener('change',maj); maj();
  /* formulaire en trois étapes : vous, votre projet, votre besoin */
  const NOMS=['Vous','Votre équipe','Votre besoin'], kids=[...f.children], grp=[[],[],[]];
  kids.forEach(el=>{ if(el.classList.contains('piege')){ grp[2].push(el); return; }
    const k=el.querySelector('#f-nom,#f-email,#f-societe')?0:(el.tagName==='FIELDSET'||el.querySelector('#f-duree,#f-heures,#f-secteur'))?1:2; grp[k].push(el); });
  const tete=document.createElement('ol'); tete.className='dv-tete'; tete.innerHTML=NOMS.map((n,i)=>`<li data-i="${i}"><span>${i+1}</span>${n}</li>`).join(''); f.prepend(tete);
  const etapes=grp.map((g,i)=>{ const d=document.createElement('div'); d.className='dv-etape'; d.dataset.i=i; g.forEach(el=>d.append(el)); f.append(d); return d; });
  [0,1].forEach(i=>{ const n=document.createElement('div'); n.className='dv-nav'; n.innerHTML=(i?'<button type="button" class="btn btn-contour dv-ret">Retour</button>':'')+'<button type="button" class="btn btn-bleu dv-suiv">Continuer</button>'; etapes[i].append(n); });
  const envoi=etapes[2].querySelector('.envoi'); envoi.insertAdjacentHTML('afterbegin','<button type="button" class="btn btn-contour dv-ret">Retour</button>');
  let cur=0;
  const aller=(i,focus)=>{ cur=i; etapes.forEach((d,k)=>d.hidden=k!==i); tete.querySelectorAll('li').forEach((li,k)=>{ li.classList.toggle('fait',k<i); li.classList.toggle('actif',k===i); });
    etat.textContent=''; if(focus){ const c=etapes[i].querySelector('input:not([type=hidden]):not(.piege):not([type=radio]),select,textarea'); c&&c.focus({preventScroll:true}); } };
  const valide=i=>{ if(i===0){ if(!$('f-nom').value.trim()){ dire('Indiquez votre prénom.'); $('f-nom').focus(); return false; }
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($('f-email').value.trim())){ dire('Indiquez une adresse e-mail valide.'); $('f-email').focus(); return false; } } return true; };
  f.addEventListener('click',e=>{ if(e.target.closest('.dv-suiv')){ if(valide(cur)) aller(cur+1,true); } else if(e.target.closest('.dv-ret')) aller(cur-1,true); });
  tete.addEventListener('click',e=>{ const li=e.target.closest('li'); if(!li) return; const i=+li.dataset.i; if(i<cur||valide(cur)&&i===cur+1) aller(i,true); });
  f.addEventListener('keydown',e=>{ if(e.key==='Enter'&&cur<2&&e.target.tagName==='INPUT'){ e.preventDefault(); if(valide(cur)) aller(cur+1,true); } });
  aller(0); maj();
  window.FRG_DEVIS_ETAPE=aller;
  const dire=(txt,ok)=>{ etat.className='etat '+(ok?'ok':'ko'); etat.textContent=txt; };
  f.addEventListener('submit',async e=>{
    e.preventDefault(); etat.textContent='';
    const vide=[['f-nom','votre prénom'],['f-email','votre e-mail'],['f-msg','votre besoin']].filter(([id])=>!$(id).value.trim());
    if($('f-rappel').checked&&!$('f-tel').value.trim()) vide.push(['f-tel','votre téléphone']);
    if(vide.length){ const k=vide[0][0]==='f-msg'?2:0; if(window.FRG_DEVIS_ETAPE) FRG_DEVIS_ETAPE(k); dire('Il manque '+vide.map(v=>v[1]).join(', ')+'.'); $(vide[0][0]).focus(); return; }
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($('f-email').value.trim())){ dire('Cette adresse e-mail semble incomplète.'); $('f-email').focus(); return; }
    if(!$('f-accord').checked){ dire('Cochez la case d\'accord pour envoyer votre demande.'); return; }
    const d=Object.fromEntries([...new FormData(f).entries()].filter(([k,v])=>v!==''));
    if(d.duree!=='Cours particuliers') delete d.heures;
    const prio=d.heures==='3 h'||d.heures==='4 h';
    if(d.botcheck) return;
    btn.disabled=true; btn.textContent='Envoi…';
    try{
      const r=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},
        body:JSON.stringify({access_key:WEB3FORMS_KEY,subject:`${prio?'★ PRIORITAIRE · '+d.heures+' par semaine · ':''}Demande de devis · ${d.duree||d.profil} · ${d.name}${d.lastname?' '+d.lastname:''}${d.company?' · '+d.company:''}`,from_name:'Site Frenglais',...d})});
      const rep=await r.json().catch(()=>({}));
      if(!r.ok||rep.success===false) throw new Error();
      f.reset(); maj(); window.FRG_DEVIS_ETAPE&&FRG_DEVIS_ETAPE(0); window.goatcounter&&goatcounter.count&&goatcounter.count({path:'devis-envoye',title:'devis envoyé',event:true}); dire('Demande envoyée. Votre devis personnalisé arrive très vite.',true);
    }catch(err){ dire('L\'envoi n\'a pas abouti. Réessayez, ou écrivez à contact@frenglais.co.'); }
    finally{ btn.disabled=false; btn.textContent='Envoyer ma demande'; }
  });
})();

/* ---------- coffrets : durée, détail, secteur ---------- */
(function coffrets(){
  const noms={part:{6:"L'Accéléré",16:"L'Intégral",long:"Le Cercle"},ent:{8:"Impulsion",12:"Performance",16:"Leadership"}};
  const rythme={6:"12 modules · 2 par semaine · 45 min à 1 h",long:"Abonnement mensuel",8:"16 modules · 2 par semaine · 45 min à 1 h",12:"24 modules · 2 par semaine · 45 min à 1 h",16:"32 modules · 2 par semaine · 45 min à 1 h"};
  const objectif={6:"L'essentiel de la méthode, en accéléré",long:"Entretenir et faire progresser votre anglais professionnel, mois après mois",8:"L'essentiel de la méthode, à un rythme soutenu",12:"Le parcours complet, jusqu'au réflexe",16:"Le parcours complet, plus 8 ateliers d'oral et de mise en situation"};
  const inclus={part:["Votre espace et votre suivi","Un point progression régulier","Évaluation orale finale"],
                ent:["Modules de votre secteur","Suivi pour les RH, évaluation orale finale","Devis et facture entreprise"]};
  const exemples={"Reconversion":"Pour changer de métier, avec l'anglais en appui.","Professionnels":"Réunions, e-mails, appels.","Freelance":"Clients, devis, visios en anglais.","Internationaux":"Pour vivre et travailler en anglais.","Hôtellerie":"Check-in, réclamations, room service.","Restauration":"Commandes, allergies, service.","Commerce, luxe":"Accueil et conseil client.","Tourisme":"Visites, réservations, imprévus.","Immobilier":"Visites et négociation.","Sur mesure":"Votre métier, décrit dans votre demande."};
  document.querySelectorAll('.coffret[data-public]').forEach(c=>{
    const pub=c.dataset.public; let duree=pub==='part'?'16':'12', secteur=(c.querySelector('[data-secteur]')||{dataset:{}}).dataset.secteur||'Hôtellerie';
    const q=sel=>c.querySelector(sel), det=q('.details'), plus=q('.plus');
    /* ce que le parcours contient, selon le profil ou le secteur choisi */
    const PROPRE={"Professionnels":["Réunions, e-mails et appels : les situations de votre semaine","Un point progression régulier avec votre tuteur"],
      "Freelance":["Devis, relances et visios clients, en anglais","Vos vrais e-mails clients comme supports de travail"],
      "Internationaux":["Banque, logement, collègues : vivre et travailler en anglais","L'anglais réel et ses accents, tel qu'on le parle"],
      "Reconversion":["CV, lettre et entretien d'embauche en anglais","Le vocabulaire de votre nouveau métier"],
      "Hôtellerie":["Check-in, réclamations, room service : les phrases de la réception","Mises en situation à partir de vos vrais cas clients"],
      "Commerce, luxe":["Accueil, conseil et vente : le ton juste avec une clientèle internationale","Le vocabulaire de vos produits et de votre maison"],
      "Tourisme":["Visites, réservations, imprévus : guider et rassurer en anglais","Comprendre chaque visiteur, quel que soit son accent"],
      "Immobilier":["Visites, négociation, compromis : le vocabulaire de la transaction","Expliquer un achat en France à un client étranger, pas à pas"],
      "Sur mesure":["Un parcours construit sur vos situations réelles","Vos documents et vos cas comme supports de travail"]};
    const COMMUN={part:["Évaluation orale finale et certificat de niveau"],ent:["Suivi pour les RH, évaluation orale finale","Devis et facture entreprise"]};
    /* petite carte « en situation » : elle se retourne à chaque changement de profil ou de secteur */
    const SITU={"Professionnels":["Visio · lundi 9 h","“Any questions?”","Vous en aviez trois. Vous n’en posez aucune."],
      "Freelance":["Client à Londres","“Could you send me a quote by Friday?”","Le devis part vendredi, ou jamais."],
      "Internationaux":["Afterwork · 19 h","“So, what do you do?”","Trente secondes pour exister."],
      "Reconversion":["Entretien · 10 h","“Tell me about yourself.”","Pas de deuxième essai."],
      "Hôtellerie":["Réception · 23 h 40","“Could I get a late check-out tomorrow?”","Le client attend. Trois secondes."],
      "Commerce, luxe":["Boutique · 15 h 10","“I’m just looking.”","Elle repart, ou elle reste. Tout se joue sur votre première phrase."],
      "Tourisme":["Accueil · 9 h 30","“We booked a tour, but nobody came.”","Comprendre avant de s’excuser."],
      "Immobilier":["Visite · 11 h","“How long has it been on the market?”","L’acheteur attend une réponse nette."],
      "Sur mesure":["Votre métier","“Shall we start?”","Vos situations, vos phrases : on part de votre réalité."]};
    const sitIn=q('.sit-in'); let sitAvant=null;
    function situation(k){ if(!sitIn||k===sitAvant) return; const d=SITU[k]; if(!d) return;
      const faces=sitIn.querySelectorAll('.sit-face'), tourne=sitIn.classList.contains('tourne');
      const cible=sitAvant===null?faces[0]:faces[tourne?0:1];
      cible.innerHTML=`<span class="sit-lieu">${d[0]}</span><span class="sit-en" lang="en">${d[1]}</span><span class="sit-choc">${d[2]}</span>`;
      if(sitAvant!==null){ sitIn.classList.toggle('tourne'); faces.forEach(f=>f.setAttribute('aria-hidden',f!==cible)); }
      sitAvant=k; }
    function rendu(){
      q('.c-nom').textContent=noms[pub][duree]; q('.c-rythme').textContent=rythme[duree];
      q('.c-liste').innerHTML=['<strong>Communiquer partout, en déduisant au lieu de réciter</strong>',objectif[duree],...(PROPRE[secteur]||inclus[pub].slice(0,2)),...COMMUN[pub]].map(x=>`<li>${x}</li>`).join('');
      const ex=q('.secteur-ex'); if(ex) ex.textContent=exemples[secteur];
      situation(secteur);
      c.querySelectorAll('[data-duree]').forEach(b=>b.setAttribute('aria-checked',b.dataset.duree===duree));
      c.querySelectorAll('[data-secteur]').forEach(b=>b.setAttribute('aria-checked',b.dataset.secteur===secteur));
    }
    c.addEventListener('click',e=>{
      const d=e.target.closest('[data-duree]'), s=e.target.closest('[data-secteur]');
      if(d){ duree=d.dataset.duree; rendu(); }
      if(s){ secteur=s.dataset.secteur; rendu(); }
    });
    plus.addEventListener('click',()=>{ const ouvert=det.hidden; det.hidden=!ouvert; plus.setAttribute('aria-expanded',ouvert); plus.setAttribute('aria-label',ouvert?'Masquer le détail':'Voir le détail'); c.classList.toggle('ouvert',ouvert); });
    q('.c-devis').addEventListener('click',()=>{
      if(pub==='ent'){ const r=document.getElementById('p-ent'); if(r){ r.checked=true; r.dispatchEvent(new Event('change',{bubbles:true})); }
        const sl=document.getElementById('f-secteur'); if(sl) sl.value=(secteur==='Sur mesure'?'Autre':secteur); }
      if(pub==='part'){ const id={Professionnels:'p-pro',Freelance:'p-pro',Internationaux:'p-pro',Reconversion:'p-part'}[secteur]; const r=document.getElementById(id); if(r){ r.checked=true; r.dispatchEvent(new Event('change',{bubbles:true})); }
        const m=document.getElementById('f-msg'); if(m&&!m.value&&secteur!=='Professionnels') m.value=`Profil : ${secteur}. `; }
      const fd=document.getElementById('f-duree'); if(fd) fd.value=duree==='long'?'Long terme (abonnement mensuel)':`${duree} semaines`;
    });
    rendu();
  });
})();

/* ---------- Solo : formule, détail, puis le devis pré-rempli ---------- */
(function solo(){
  const c=document.querySelector('[data-solo]'); if(!c) return;
  let fmt='Complète', dur='0 à 3 mois';
  const rendu=()=>c.querySelectorAll('[data-fmt]').forEach(b=>b.setAttribute('aria-checked',b.dataset.fmt===fmt));
  /* situation : puces comme les autres coffrets, et la petite carte qui se retourne */
  const SIT={"Voyages":["Aéroport · 6 h 10","“Your flight has been cancelled.”","Comprendre la suite, ou dormir sur place."],
    "Expatriation":["Banque · premier rendez-vous","“Do you have proof of address?”","Le premier rendez-vous de votre nouvelle vie."],
    "Études":["Amphi · 8 h","“Any volunteers to present first?”","Lever la main, ou se faire tout petit."],
    "Tests officiels":["TOEIC · TOEFL · IELTS","“You have thirty seconds to prepare.”","Le chrono tourne. Vous savez où vous êtes sur la Courbe."],
    "Autre":["Votre projet","“So, where do we start?”","Par vous. Le parcours se construit autour de votre situation."]};
  /* ce que le parcours Solo contient, selon la situation choisie */
  const DET={"Voyages":["Aéroport, hôtel, restaurant, imprévus : les situations du voyage","Un point progression chaque semaine","Un parcours calé sur votre date de départ"],
    "Expatriation":["Banque, logement, santé, école : les démarches de l'installation","Un point progression chaque semaine","Votre arrivée préparée, étape par étape"],
    "Études":["Cours, exposés, e-mails aux professeurs","Un point progression chaque semaine","L'oral et la prise de notes, travaillés sur vos sujets"],
    "Tests officiels":["TOEIC, TOEFL ou IELTS : entraînement au format de votre test","Suivi hebdomadaire de progression avec votre tuteur","Un score cible, et un entraînement chronométré pour l'atteindre"],
    "Autre":["Un parcours construit autour de votre projet","Un point progression chaque semaine","Vos situations réelles comme supports de travail"]};
  const detail=k=>{ const u=c.querySelector('.solo-det'); if(u) u.innerHTML=[...DET[k],'Accès à la communauté VIP Frenglais'].map(x=>`<li>${x}</li>`).join(''); };
  let sit='Voyages', sitAvant=null; const sitIn=c.querySelector('.sit-in');
  const carte=k=>{ if(!sitIn||k===sitAvant) return; const d=SIT[k], faces=sitIn.querySelectorAll('.sit-face'), t=sitIn.classList.contains('tourne');
    const cible=sitAvant===null?faces[0]:faces[t?0:1];
    cible.innerHTML=`<span class="sit-lieu">${d[0]}</span><span class="sit-en" lang="en">${d[1]}</span><span class="sit-choc">${d[2]}</span>`;
    if(sitAvant!==null){ sitIn.classList.toggle('tourne'); faces.forEach(f=>f.setAttribute('aria-hidden',f!==cible)); } sitAvant=k;
    c.querySelectorAll('[data-sit]').forEach(b=>b.setAttribute('aria-checked',b.dataset.sit===k)); };
  carte(sit); detail(sit);
  c.addEventListener('click',e=>{ const f=e.target.closest('[data-fmt]'); if(f){ fmt=f.dataset.fmt; dur=f.dataset.dur; rendu(); }
    const st=e.target.closest('[data-sit]'); if(st){ sit=st.dataset.sit; carte(sit); detail(sit); } });
  const plus=c.querySelector('.solo-plus'), det=c.querySelector('.solo-det');
  plus.addEventListener('click',()=>{ const o=det.hidden; det.hidden=!o; plus.setAttribute('aria-expanded',o); plus.setAttribute('aria-label',o?'Masquer le détail':'Voir ce qui est inclus'); c.classList.toggle('ouvert',o); });
  c.querySelector('.solo-cta').addEventListener('click',()=>{
    const r=document.getElementById('p-part'); if(r){ r.checked=true; r.dispatchEvent(new Event('change',{bubbles:true})); }
    const fd=document.getElementById('f-duree'); if(fd) fd.value=`Solo ${fmt} (${dur})`;
    const m=document.getElementById('f-msg'); if(m&&!m.value) m.value=`Solo · ${sit==='Autre'?'ma situation : ':sit+'. '}`; });
  rendu();
})();

/* ---------- les trois coffrets à la même hauteur (fermés), côte à côte ---------- */
(function egaliser(){
  const els=[...document.querySelectorAll('.coffrets > .coffret, .coffrets > .solo')]; if(els.length<2) return;
  function caler(){ els.forEach(e=>e.style.minHeight='');
    if(innerWidth<1000) return;
    const h=Math.max(...els.map(e=>e.offsetHeight)); els.forEach(e=>e.style.minHeight=h+'px'); }
  caler(); addEventListener('resize',caler); if(document.fonts) document.fonts.ready.then(caler);
  document.querySelector('.coffrets').addEventListener('click',e=>{ if(e.target.closest('.plus,.solo-plus')) requestAnimationFrame(()=>{ els.forEach(x=>x.style.minHeight=''); }); });
})();

/* apparition douce au défilement */
(()=>{if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const els=[...document.querySelectorAll('.bloc>h2,.bloc .chapo,.coffrets>*,.offres>.offre,.courbe-totale,#methode li,.avis-titre,.avis-carte,.devis>*,.sem-etape')];
els.forEach(e=>{const r=e.getBoundingClientRect();if(r.top<innerHeight*.9)return;const sib=[...e.parentElement.children].filter(x=>els.includes(x));e.style.setProperty('--rv',(Math.max(0,sib.indexOf(e))*90)+'ms');e.classList.add('rv')});
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){const t=x.target;t.classList.add('vu');io.unobserve(t);setTimeout(()=>{t.classList.remove('rv','vu');t.style.removeProperty('--rv')},1000+(parseInt(t.style.getPropertyValue('--rv'))||0))}}),{threshold:.15,rootMargin:'0px 0px -6% 0px'});
document.querySelectorAll('.rv').forEach(e=>io.observe(e));})();


/* FAQ : l'onglet déroule les questions */
(()=>{const t=document.querySelector('.faq-tirette'),l=document.getElementById('faq-liste');if(!t||!l)return;
t.addEventListener('click',()=>{const o=l.hidden;l.hidden=!o;t.setAttribute('aria-expanded',o);
  if(o&&window.goatcounter&&goatcounter.count)goatcounter.count({path:'faq-ouverte',title:'FAQ ouverte',event:true});});
if(location.hash==='#faq'){l.hidden=false;t.setAttribute('aria-expanded','true');}})();
