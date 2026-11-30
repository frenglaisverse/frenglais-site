/* Lamantin d'aide : un tiroir qu'on étire depuis le bord droit de l'écran (site et espace élève).
   Répond aux questions pratiques ; ce qu'il ne sait pas part à Paul (Telegram), qui répond par e-mail. */
(function () {
  if (window.FRG_AIDE) return; window.FRG_AIDE = 1;
  var API = 'https://courbe-classement.paulodubmx84.workers.dev';
  var L = 380, ouvert = false, msgs = [], attente = false;
  try { msgs = JSON.parse(sessionStorage.getItem('frg-aide') || '[]'); } catch (e) {}
  var jeton = function () { try { var s = JSON.parse(localStorage.getItem('frg-session') || 'null'); return s && s.jeton || ''; } catch (e) { return ''; } };
  var prenom = function () { try { var e = JSON.parse(localStorage.getItem('frg-eleve') || 'null'); return e && e.prenom ? String(e.prenom).split(/\s+/)[0] : ''; } catch (e) { return ''; } };
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var lien = function (t) { return esc(t).replace(/(https?:\/\/[^\s<]+|frenglais\.co\/[^\s<,.;)]+)/g, function (u) { var h = /^http/.test(u) ? u : 'https://' + u; return '<a href="' + h + '">' + u + '</a>'; }).replace(/\n/g, '<br>'); };
  var gc = function (n) { try { window.goatcounter && window.goatcounter.count({ path: 'aide-' + n, title: n, event: true }); } catch (e) {} };

  var css = document.createElement('style');
  css.textContent = '.la-tir{transition:transform .45s cubic-bezier(.22,1,.36,1),opacity .3s}.la-tir.cache{transform:translate(120%,-50%)!important;opacity:0;pointer-events:none}@media (max-width:720px){.la-tir.cache{transform:translateX(120%)!important}}.la-tir{position:fixed;right:0;top:58%;z-index:2147483000;transform:translateY(-50%);width:54px;height:64px;border:0;padding:0;cursor:grab;background:none;touch-action:none;-webkit-tap-highlight-color:transparent}' +
    '.la-tir .la-poche{position:absolute;inset:0 0 0 auto;width:54px;border-radius:32px 0 0 32px;background:linear-gradient(180deg,#2557BE,#16357F);box-shadow:-6px 8px 24px -10px rgba(5,14,42,.7),inset 1px 1px 0 rgba(255,255,255,.25);transition:width .25s}' +
    '.la-tir img{-webkit-user-drag:none;user-select:none;pointer-events:none;position:absolute;left:7px;top:9px;width:46px;height:46px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 2px rgba(255,255,255,.55);transition:transform .3s}' +
    '.la-tir:hover .la-poche{width:60px}.la-tir img,.la-tete img{transform:scaleX(-1)}.la-tir:hover img{transform:scaleX(-1) translateX(4px) rotate(6deg)}' +
    '.la-tir .la-pastille{position:absolute;left:2px;top:2px;width:14px;height:14px;border-radius:50%;background:#F0766F;box-shadow:0 0 0 2px #0B1532;animation:laBip 2.4s ease-in-out infinite}' +
    '@keyframes laBip{0%,100%{transform:scale(1)}50%{transform:scale(1.18)}}' +
    '.la-tir.vu .la-pastille{display:none}.la-ouvert .la-tir{opacity:0;pointer-events:none}' +
    '.la-pan{position:fixed;right:0;top:50%;z-index:2147483001;width:min(' + L + 'px,94vw);height:min(600px,82vh);transform:translate(100%,-50%);display:flex;flex-direction:column;border-radius:22px 0 0 22px;' +
    'background:#0B1532;color:#EEF2FB;box-shadow:-24px 0 60px -20px rgba(0,0,0,.65),inset 1px 0 0 rgba(255,255,255,.12);font:15px/1.5 var(--f-txt,-apple-system,system-ui,sans-serif);overflow:hidden}' +
    '.la-pan.anime{transition:transform .38s cubic-bezier(.22,1,.36,1)}' +
    '.la-poignee{position:absolute;left:0;top:0;bottom:0;width:18px;cursor:grab;touch-action:none}.la-poignee::after{content:"";position:absolute;left:7px;top:50%;width:4px;height:44px;margin-top:-22px;border-radius:4px;background:rgba(255,255,255,.28)}' +
    '.la-tete{display:flex;align-items:center;gap:12px;padding:16px 16px 12px 26px;border-bottom:1px solid rgba(255,255,255,.09)}.la-tete img{width:40px;height:40px;border-radius:50%;object-fit:cover}' +
    '.la-tete b{display:block;font-size:15.5px}.la-tete span{font-size:12.5px;color:rgba(238,242,251,.62)}.la-x{margin-left:auto;width:34px;height:34px;border-radius:50%;border:0;background:rgba(255,255,255,.08);color:#fff;font-size:18px;cursor:pointer}' +
    '.la-fil{flex:1;overflow-y:auto;padding:16px 16px 8px 26px;display:flex;flex-direction:column;gap:10px;overscroll-behavior:contain}' +
    '.la-m{max-width:88%;padding:10px 13px;border-radius:16px;font-size:14.5px;line-height:1.5;word-wrap:break-word}.la-m a{color:#9CB8FF}' +
    '.la-m.a{align-self:flex-start;background:rgba(255,255,255,.07);border-bottom-left-radius:5px}.la-m.u{align-self:flex-end;background:linear-gradient(180deg,#2E62D0,#1C49A5);border-bottom-right-radius:5px}' +
    '.la-m.p{opacity:.65}.la-m.p i{display:inline-block;width:6px;height:6px;margin:0 2px;border-radius:50%;background:#fff;animation:laP 1s infinite}.la-m.p i:nth-child(2){animation-delay:.15s}.la-m.p i:nth-child(3){animation-delay:.3s}' +
    '@keyframes laP{0%,100%{opacity:.25}50%{opacity:1}}' +
    '.la-puces{display:flex;flex-wrap:wrap;gap:7px;padding:2px 16px 10px 26px}.la-puces button{font:13px inherit;font-family:inherit;padding:7px 11px;border-radius:999px;border:1px solid rgba(255,255,255,.16);background:transparent;color:#DCE5FA;cursor:pointer}.la-puces button:hover{border-color:#9CB8FF}' +
    '.la-paul{margin:2px 0 4px;align-self:flex-start;font:600 13.5px inherit;font-family:inherit;padding:9px 14px;border-radius:999px;border:0;background:#F0766F;color:#fff;cursor:pointer}' +
    '.la-pan form{margin:0}.la-pan textarea,.la-pan input{min-height:0!important;box-sizing:border-box;width:auto}.la-form{display:flex!important;flex-direction:row!important;align-items:flex-end;gap:8px;padding:12px 14px 14px 26px;border-top:1px solid rgba(255,255,255,.09)}.la-form textarea{flex:1;min-width:0;resize:none;height:44px!important;max-height:110px;padding:11px 13px;border-radius:14px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.05);color:#fff;font:15px inherit;font-family:inherit}' +
    '.la-form button{flex:none;width:44px;height:44px;border-radius:50%;border:0;background:#2557BE;color:#fff;cursor:pointer;font-size:18px}.la-form button:disabled{opacity:.4}' +
    '.la-ecrire{display:flex;flex-direction:column;gap:8px;padding:12px 14px 14px 26px;border-top:1px solid rgba(255,255,255,.09)}.la-ecrire input,.la-ecrire textarea{padding:10px 12px;border-radius:12px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.05);color:#fff;font:14.5px inherit;font-family:inherit}' +
    '.la-ecrire textarea{height:84px;resize:vertical}.la-ecrire .la-l{display:flex;gap:10px;align-items:center}.la-ecrire button{font:600 14px inherit;font-family:inherit;padding:10px 16px;border-radius:999px;border:0;background:#F0766F;color:#fff;cursor:pointer}.la-ecrire a{color:rgba(238,242,251,.6);font-size:13px}' +
    '.la-mini{margin:0;font-size:11.5px;color:rgba(238,242,251,.5)}' +
    '@media (max-width:720px){.la-tir{top:auto;bottom:calc(84px + env(safe-area-inset-bottom,0px));transform:none}.la-pan{top:auto;bottom:0;height:min(640px,86vh);border-radius:22px 22px 0 0;width:100vw;transform:translateX(100%)}}' +
    '@media (prefers-reduced-motion:reduce){.la-pan.anime{transition:none}.la-tir .la-pastille{animation:none}}' +
    '@media print{.la-tir,.la-pan{display:none}}';
  document.head.appendChild(css);

  var img = 'lamantin-aide.webp?v=1';
  var tir = document.createElement('button'); tir.type = 'button'; tir.className = 'la-tir'; tir.setAttribute('aria-label', 'Ouvrir l’aide du lamantin');
  tir.innerHTML = '<span class="la-poche"></span><img src="' + img + '" alt="" width="46" height="46" draggable="false"><span class="la-pastille" aria-hidden="true"></span>';
  try { if (localStorage.getItem('frg-aide-vu')) tir.classList.add('vu'); } catch (e) {}
  var pan = document.createElement('aside'); pan.className = 'la-pan'; pan.setAttribute('aria-label', 'Aide Frenglais'); pan.setAttribute('aria-hidden', 'true');
  pan.innerHTML = '<div class="la-poignee" aria-hidden="true"></div><div class="la-tete"><img src="' + img + '" alt="" width="40" height="40"><div><b>Le lamantin · aide</b><span>Accès, paiement, formation</span></div><button type="button" class="la-x" aria-label="Fermer">×</button></div>' +
    '<div class="la-fil" aria-live="polite"></div><div class="la-puces"></div>' +
    '<form class="la-form"><textarea rows="1" maxlength="600" placeholder="Votre question…" aria-label="Votre question"></textarea><button type="submit" aria-label="Envoyer">↑</button></form>';
  document.body.appendChild(tir); document.body.appendChild(pan);
  /* discret : la poignée n'apparaît qu'après être descendu jusqu'en bas de la page puis remonté (jamais sur l'écran de lancement) */
  var page = location.pathname.split('/').pop() || 'index.html', aide = /^(espace-eleve|paiement|paiement-merci|cadeau|lecons)\.html$/.test(page);
  var vu = false; try { vu = sessionStorage.getItem('frg-aide-dispo') === '1'; } catch (e) {}
  if (!vu) { tir.classList.add('cache'); var bas = false, maxY = 0;
    var montrer = function () { if (vu) return; vu = true; tir.classList.remove('cache'); try { sessionStorage.setItem('frg-aide-dispo', '1'); } catch (e) {} removeEventListener('scroll', guet); };
    var guet = function () { var y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
      if (h > 200 && y >= h - 80) bas = true; maxY = Math.max(maxY, y);
      if (bas && y < maxY - Math.min(500, innerHeight * .6)) montrer(); };
    addEventListener('scroll', guet, { passive: true });
    /* page trop courte pour défiler (espace élève vide, merci…) : la poignée vient après 20 secondes */
    setTimeout(function () { if (document.documentElement.scrollHeight - innerHeight < 200) montrer(); }, 20000);
    /* pages où l'on peut rester bloqué (connexion, paiement, cadeau) : la poignée vient seule après 8 secondes */
    if (aide) setTimeout(montrer, 8000); }
  var fil = pan.querySelector('.la-fil'), puces = pan.querySelector('.la-puces'), form = pan.querySelector('.la-form'), ta = form.querySelector('textarea');
  var mobile = function () { return window.innerWidth <= 720; };
  var largeur = function () { return pan.getBoundingClientRect().width || L; };
  var poser = function (x, anime) { pan.classList.toggle('anime', !!anime); pan.style.transform = mobile() ? 'translateX(' + x + 'px)' : 'translate(' + x + 'px,-50%)'; };

  var salut = function () { return 'Hello ! Moi, c’est le lamantin. Une question sur la formation, votre accès ou le paiement ? Je vous réponds tout de suite, et si je ne sais pas, je transmets à Paul.'; };
  var PUCES = jeton() ? ['Quand s’ouvre mon prochain module ?', 'Le son ou le micro ne marche pas', 'Mon code de parrainage', 'Écrire à Paul']
    : page === 'espace-eleve.html' ? ['Je n’ai pas reçu mes accès', 'Identifiant ou code refusé', 'Utilisé sur deux appareils', 'Écrire à Paul']
    : /^paiement/.test(page) ? ['Mon paiement est refusé', 'Le paiement en 3 fois', 'La garantie de 7 jours', 'Écrire à Paul']
    : page === 'cadeau.html' ? ['Mon code cadeau est refusé', 'Combien de temps est-il valable ?', 'Écrire à Paul']
    : ['Quelle formule choisir ?', 'Le paiement en 3 fois', 'La garantie de 7 jours', 'Écrire à Paul'];
  var garder = function () { try { sessionStorage.setItem('frg-aide', JSON.stringify(msgs.slice(-20))); } catch (e) {} };
  var bulle = function (r, t, cls) { var d = document.createElement('div'); d.className = 'la-m ' + r + (cls ? ' ' + cls : ''); d.innerHTML = r === 'a' ? lien(t) : esc(t); fil.appendChild(d); fil.scrollTop = fil.scrollHeight; return d; };
  var boutonPaul = function () { var b = document.createElement('button'); b.type = 'button'; b.className = 'la-paul'; b.textContent = 'Transmettre à Paul'; b.onclick = ecrirePaul; fil.appendChild(b); fil.scrollTop = fil.scrollHeight; };
  var dessiner = function () { fil.innerHTML = ''; bulle('a', salut()); msgs.forEach(function (m) { bulle(m.r, m.t); if (m.p) boutonPaul(); });
    puces.innerHTML = msgs.length ? '' : PUCES.map(function (t) { return '<button type="button">' + esc(t) + '</button>'; }).join('');
    puces.querySelectorAll('button').forEach(function (b) { b.onclick = function () { if (b.textContent === 'Écrire à Paul') ecrirePaul(); else envoyer(b.textContent); }; }); };

  async function envoyer(t) { t = String(t || '').trim(); if (!t || attente) return; attente = true; puces.innerHTML = '';
    msgs.push({ r: 'u', t: t }); bulle('u', t); ta.value = ''; var p = bulle('a', '', 'p'); p.innerHTML = '<i></i><i></i><i></i>'; gc('question');
    var rep = 'Je n’arrive pas à joindre le serveur. Vérifiez votre connexion, ou écrivez à Paul : contact@frenglais.co.', tr = true;
    try { var r = await fetch(API + '/liste/aide', { method: 'POST', body: JSON.stringify({ messages: msgs.slice(-8), jeton: jeton(), page: location.pathname.split('/').pop() || 'index.html' }) }); var j = await r.json(); if (j && j.reponse) { rep = j.reponse; tr = !!j.transmettre; } } catch (e) {}
    p.remove(); msgs.push({ r: 'a', t: rep, p: tr }); bulle('a', rep); if (tr) boutonPaul(); garder(); attente = false; }

  function ecrirePaul() { if (pan.querySelector('.la-ecrire')) return; gc('paul');
    var co = !!jeton(), z = document.createElement('form'); z.className = 'la-ecrire';
    var der = ''; for (var k = msgs.length - 1; k >= 0; k--) if (msgs[k].r === 'u') { der = msgs[k].t; break; }
    z.innerHTML = (co ? '' : '<input type="email" required maxlength="120" placeholder="Votre e-mail (pour la réponse)" autocomplete="email">') + '<textarea maxlength="1500" placeholder="Votre message pour Paul">' + esc(der) + '</textarea><div class="la-l"><button type="submit">Envoyer à Paul</button><a href="#" class="la-annul">Annuler</a></div><p class="la-mini">Paul vous répond par e-mail dès que possible.</p>';
    form.hidden = true; puces.innerHTML = ''; pan.appendChild(z);
    z.querySelector('.la-annul').onclick = function (e) { e.preventDefault(); z.remove(); form.hidden = false; };
    z.onsubmit = async function (e) { e.preventDefault(); var b = z.querySelector('button'); b.disabled = true; b.textContent = 'Envoi…';
      var em = z.querySelector('input'), j = { ok: false };
      try { j = await (await fetch(API + '/liste/aide-paul', { method: 'POST', body: JSON.stringify({ message: z.querySelector('textarea').value, email: em ? em.value : '', jeton: jeton(), messages: msgs.slice(-6) }) })).json(); } catch (x) {}
      if (j.ok) { z.remove(); form.hidden = false; var t = 'C’est transmis. Paul vous répond par e-mail dès que possible (pensez à regarder les indésirables).'; msgs.push({ r: 'a', t: t }); bulle('a', t); garder(); gc('paul-envoye'); }
      else { b.disabled = false; b.textContent = 'Envoyer à Paul'; z.querySelector('.la-mini').textContent = j.erreur || 'Envoi impossible : écrivez à contact@frenglais.co.'; } }; }

  form.onsubmit = function (e) { e.preventDefault(); envoyer(ta.value); };
  ta.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); envoyer(ta.value); } });
  ta.addEventListener('input', function () { ta.style.setProperty('height', '44px', 'important'); ta.style.setProperty('height', Math.min(110, ta.scrollHeight) + 'px', 'important'); });

  var ouvrir = function () { ouvert = true; dessiner(); poser(0, true); pan.setAttribute('aria-hidden', 'false'); document.documentElement.classList.add('la-ouvert'); tir.classList.add('vu');
    try { localStorage.setItem('frg-aide-vu', '1'); } catch (e) {} gc('ouvert'); setTimeout(function () { if (!mobile()) ta.focus(); }, 380); };
  var fermer = function () { ouvert = false; poser(largeur() + 20, true); pan.setAttribute('aria-hidden', 'true'); document.documentElement.classList.remove('la-ouvert'); };
  pan.querySelector('.la-x').onclick = fermer;
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && ouvert) fermer(); });
  poser(largeur() + 20, false);

  /* l'étirement : on tire le lamantin vers la gauche, le tiroir suit le doigt ; on relâche après un tiers, il s'ouvre */
  var tirer = function (el, depuisOuvert) {
    var x0 = 0, d = 0, actif = false, bouge = false;
    el.addEventListener('pointerdown', function (e) { e.preventDefault(); actif = true; bouge = false; x0 = e.clientX; d = 0; el.setPointerCapture(e.pointerId); if (!depuisOuvert) dessiner(); });
    el.addEventListener('pointermove', function (e) { if (!actif) return; d = e.clientX - x0; if (Math.abs(d) > 6) bouge = true; if (!bouge) return;
      var w = largeur() + 20, x = depuisOuvert ? Math.max(0, Math.min(w, d)) : Math.max(0, Math.min(w, w + d)); poser(x, false); });
    var fin = function () { if (!actif) return; actif = false; var w = largeur();
      if (!bouge) { if (depuisOuvert) return; ouvrir(); return; }
      if (depuisOuvert) { d > w / 3 ? fermer() : ouvrir(); } else { -d > w / 3 ? ouvrir() : fermer(); } };
    el.addEventListener('pointerup', fin); el.addEventListener('pointercancel', fin); el.addEventListener('lostpointercapture', fin); el.addEventListener('dragstart', function (e) { e.preventDefault(); }); };
  tirer(tir, false); tirer(pan.querySelector('.la-poignee'), true);
  window.addEventListener('resize', function () { if (!ouvert) poser(largeur() + 20, false); });
  window.FRGAide = { ouvrir: ouvrir, fermer: fermer };
})();
