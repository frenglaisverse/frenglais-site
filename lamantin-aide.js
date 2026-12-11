/* Manatee, l'aide : un tiroir qu'on étire depuis le bord droit de l'écran (site et espace élève).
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
    '.la-tir .la-poche{position:absolute;inset:0 0 0 auto;width:54px;border-radius:32px 0 0 32px;background:linear-gradient(180deg,#2E519A,#1D3267);box-shadow:-6px 8px 24px -10px rgba(8,14,34,.7),inset 1px 1px 0 rgba(255,255,255,.25);transition:width .25s}' +
    '.la-tir img{-webkit-user-drag:none;user-select:none;pointer-events:none;position:absolute;left:7px;top:9px;width:46px;height:46px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 2px rgba(255,255,255,.55);transition:transform .3s}' +
    '.la-tir:hover .la-poche{width:60px}.la-tir img,.la-tete img{transform:scaleX(-1)}.la-tir:hover img{transform:scaleX(-1) translateX(4px) rotate(6deg)}' +
    '.la-tir .la-pastille{position:absolute;left:2px;top:2px;width:14px;height:14px;border-radius:50%;background:#F0766F;box-shadow:0 0 0 2px #0D1429;animation:laBip 2.4s ease-in-out infinite}' +
    '@keyframes laBip{0%,100%{transform:scale(1)}50%{transform:scale(1.18)}}' +
    '.la-tir.vu .la-pastille{display:none}.la-ouvert .la-tir{opacity:0;pointer-events:none}' +
    '.la-pan{position:fixed;right:0;top:50%;z-index:2147483001;width:min(' + L + 'px,94vw);height:min(600px,82vh);transform:translate(100%,-50%);display:flex;flex-direction:column;border-radius:22px 0 0 22px;' +
    'background:#0D1429;color:#EEF2FB;box-shadow:-24px 0 60px -20px rgba(0,0,0,.65),inset 1px 0 0 rgba(255,255,255,.12);font:15px/1.5 var(--f-txt,-apple-system,system-ui,sans-serif);overflow:hidden}' +
    '.la-pan.anime{transition:transform .38s cubic-bezier(.22,1,.36,1)}' +
    '.la-poignee{position:absolute;left:0;top:0;bottom:0;width:18px;cursor:grab;touch-action:none}.la-poignee::after{content:"";position:absolute;left:7px;top:50%;width:4px;height:44px;margin-top:-22px;border-radius:4px;background:rgba(255,255,255,.28)}' +
    '.la-tete{display:flex;align-items:center;gap:12px;padding:16px 16px 12px 26px;border-bottom:1px solid rgba(255,255,255,.09)}.la-tete img{width:40px;height:40px;border-radius:50%;object-fit:cover}' +
    '.la-tete b{display:block;font-size:15.5px}.la-tete span{font-size:12.5px;color:rgba(238,242,251,.62)}.la-x{margin-left:auto;width:34px;height:34px;border-radius:50%;border:0;background:rgba(255,255,255,.08);color:#fff;font-size:18px;cursor:pointer}' +
    '.la-fil{flex:1;overflow-y:auto;padding:16px 16px 8px 26px;display:flex;flex-direction:column;gap:10px;overscroll-behavior:contain}' +
    '.la-m{max-width:88%;padding:10px 13px;border-radius:16px;font-size:14.5px;line-height:1.5;word-wrap:break-word}.la-m a{color:#9CB8FF}' +
    '.la-m.a{align-self:flex-start;background:rgba(255,255,255,.07);border-bottom-left-radius:5px}.la-m.u{align-self:flex-end;background:linear-gradient(180deg,#375BA9,#254485);border-bottom-right-radius:5px}' +
    '.la-m.p{opacity:.65}.la-m.p i{display:inline-block;width:6px;height:6px;margin:0 2px;border-radius:50%;background:#fff;animation:laP 1s infinite}.la-m.p i:nth-child(2){animation-delay:.15s}.la-m.p i:nth-child(3){animation-delay:.3s}' +
    '@keyframes laP{0%,100%{opacity:.25}50%{opacity:1}}' +
    '.la-puces{display:flex;flex-wrap:wrap;gap:7px;padding:2px 16px 10px 26px}.la-puces button{font:13px inherit;font-family:inherit;padding:7px 11px;border-radius:999px;border:1px solid rgba(255,255,255,.16);background:transparent;color:#DCE5FA;cursor:pointer}.la-puces button:hover{border-color:#9CB8FF}.la-puces button.la-sec{border-style:dashed;color:#9FB0D4}' +
    '.la-packs{display:flex;flex-wrap:wrap;gap:6px;margin:2px 0 6px;align-self:flex-start;max-width:92%}.la-packs a{font:600 13px inherit;font-family:inherit;padding:8px 12px;border-radius:999px;background:#fff;color:#1C49A5;border:1.5px solid #1C49A5;text-decoration:none}.la-packs a.la-cmp{background:#1C49A5;color:#fff}.la-packs a:hover{filter:brightness(1.08)}' +
    '.la-paul{margin:2px 0 4px;align-self:flex-start;font:600 13.5px inherit;font-family:inherit;padding:9px 14px;border-radius:999px;border:0;background:#F0766F;color:#fff;cursor:pointer}' +
    '.la-pan form{margin:0}.la-pan textarea,.la-pan input{min-height:0!important;box-sizing:border-box;width:auto}.la-form{display:flex!important;flex-direction:row!important;align-items:flex-end;gap:8px;padding:12px 14px 14px 26px;border-top:1px solid rgba(255,255,255,.09)}.la-form textarea{flex:1;min-width:0;resize:none;height:44px!important;max-height:110px;padding:11px 13px;border-radius:14px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.05);color:#fff;font:15px inherit;font-family:inherit}' +
    '.la-form button{flex:none;width:44px;height:44px;border-radius:50%;border:0;background:#2E519A;color:#fff;cursor:pointer;font-size:18px}.la-form button:disabled{opacity:.4}' +
    '.la-ecrire{display:flex;flex-direction:column;gap:8px;padding:12px 14px 14px 26px;border-top:1px solid rgba(255,255,255,.09)}.la-ecrire input,.la-ecrire textarea{padding:10px 12px;border-radius:12px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.05);color:#fff;font:14.5px inherit;font-family:inherit}' +
    '.la-ecrire textarea{height:84px;resize:vertical}.la-ecrire .la-l{display:flex;gap:10px;align-items:center}.la-ecrire button{font:600 14px inherit;font-family:inherit;padding:10px 16px;border-radius:999px;border:0;background:#F0766F;color:#fff;cursor:pointer}.la-ecrire a{color:rgba(238,242,251,.6);font-size:13px}' +
    '.la-mini{margin:0;font-size:11.5px;color:rgba(238,242,251,.5)}' +
    '@media (max-width:720px){.la-tir{top:auto;bottom:calc(84px + env(safe-area-inset-bottom,0px));transform:none}.la-pan{top:auto;bottom:0;height:min(640px,86vh);border-radius:22px 22px 0 0;width:100vw;transform:translateX(100%)}}' +
    '@media (prefers-reduced-motion:reduce){.la-pan.anime{transition:none}.la-tir .la-pastille{animation:none}}' +
    '.la-bulle{position:fixed;right:76px;top:calc(50% - 22px);z-index:2147483001;max-width:240px;padding:11px 16px;border-radius:18px 18px 4px 18px;border:0;background:#fff;color:#101A32;font:600 14.5px/1.35 -apple-system,Segoe UI,Helvetica,Arial,sans-serif;box-shadow:0 14px 34px -12px rgba(8,14,34,.55);cursor:pointer;opacity:0;transform:translateX(12px);transition:opacity .35s,transform .35s}.la-bulle.on{opacity:1;transform:none}' +
    '@media (max-width:720px){.la-bulle{top:auto;bottom:calc(150px + env(safe-area-inset-bottom,0px));right:16px}}' +
    '@media print{.la-tir,.la-pan,.la-bulle{display:none}}';
  document.head.appendChild(css);

  var img = 'lamantin-aide.webp?v=1';
  var tir = document.createElement('button'); tir.type = 'button'; tir.className = 'la-tir'; tir.setAttribute('aria-label', 'Ouvrir l’aide de Manatee');
  tir.innerHTML = '<span class="la-poche"></span><img src="' + img + '" alt="" width="46" height="46" draggable="false"><span class="la-pastille" aria-hidden="true"></span>';
  try { if (localStorage.getItem('frg-aide-vu')) tir.classList.add('vu'); } catch (e) {}
  var pan = document.createElement('aside'); pan.className = 'la-pan'; pan.setAttribute('aria-label', 'Aide Frenglais'); pan.setAttribute('aria-hidden', 'true');
  pan.innerHTML = '<div class="la-poignee" aria-hidden="true"></div><div class="la-tete"><img src="' + img + '" alt="" width="40" height="40"><div><b>Manatee · aide</b><span>Accès, paiement, formation</span></div><button type="button" class="la-x" aria-label="Fermer">×</button></div>' +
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

  var salut = function () { return 'Hello ! Moi, c’est Manatee. Choisissez un thème, je vous guide pas à pas. Vous pouvez aussi écrire votre question directement.'; };
  var garder = function () { try { sessionStorage.setItem('frg-aide', JSON.stringify(msgs.slice(-20))); } catch (e) {} };
  /* quand Manatee parle d'une formule : bouton vers sa page dédiée, et vers la page qui compare les trois */
  var PACKS = [[/int[ée]gral/i, 'Voir L’Intégral', 'paiement.html?formule=integral'], [/signature/i, 'Voir Signature', 'paiement.html?formule=signature'], [/boardroom|formation d.équipe|vos équipes|votre équipe/i, 'Boardroom : devis', 'index.html#devis']];
  var boutonsPacks = function (t) { var l = PACKS.filter(function (x) { return x[0].test(t); }); if (!l.length && !/formule|pack|lequel choisir|laquelle choisir/i.test(t)) return;
    var z = document.createElement('div'); z.className = 'la-packs';
    z.innerHTML = l.map(function (x) { return '<a href="' + x[2] + '">' + esc(x[1]) + '</a>'; }).join('') + '<a class="la-cmp" href="comparer.html">Comparer les 3 formules</a>';
    z.addEventListener('click', function (e) { var a = e.target.closest('a'); if (a) gc('pack-' + a.getAttribute('href').replace(/[^a-z]/g, '').slice(0, 20)); });
    fil.appendChild(z); fil.scrollTop = fil.scrollHeight; };
  var bulle = function (r, t, cls) { var d = document.createElement('div'); d.className = 'la-m ' + r + (cls ? ' ' + cls : ''); d.innerHTML = r === 'a' ? lien(t) : esc(t); fil.appendChild(d); if (r === 'a' && t && cls !== 'p') boutonsPacks(t); fil.scrollTop = fil.scrollHeight;
    if (r === 'a' && d.offsetHeight > fil.clientHeight - 60) fil.scrollTop += d.getBoundingClientRect().top - fil.getBoundingClientRect().top - 54; return d; };
  var boutonPaul = function () { var b = document.createElement('button'); b.type = 'button'; b.className = 'la-paul'; b.textContent = 'Transmettre à Paul'; b.onclick = ecrirePaul; fil.appendChild(b); fil.scrollTop = fil.scrollHeight; };
  /* le tunnel : du général au précis. Thèmes classés du plus probable au moins probable selon la page et la connexion.
     Une feuille porte soit une réponse prête (r : instantanée, sans IA), soit ia:1 (la question part à Manatee côté serveur). */
  var F = function (t, r) { return { t: t, r: r }; }, Q = function (t) { return { t: t, ia: 1 }; }, T = function (t, q, s) { return { t: t, q: q, s: s }; };
  var SON = F('Je n’entends rien', 'Le plus souvent, c’est un réglage de l’appareil :\n1. Ordinateur : vérifiez le volume et la sortie choisie (Mac : Réglages Système › Son › Sortie ; Windows : icône haut-parleur en bas à droite › bon périphérique). Des écouteurs Bluetooth restés connectés captent souvent le son.\n2. Navigateur : l’onglet est peut-être coupé (clic droit sur l’onglet › Réactiver le son).\n3. Téléphone : montez le volume, coupez le mode silencieux (interrupteur sur le côté de l’iPhone), puis touchez une fois l’écran pour lancer l’audio.\n4. Rechargez la page.'),
      MICRO = F('Mon micro ne marche pas', '1. Quand le navigateur demande l’accès au micro, choisissez Autoriser. Sinon : cadenas à gauche de l’adresse › Micro › Autoriser, puis rechargez.\n2. Ordinateur : Mac : Réglages Système › Confidentialité et sécurité › Micro › cochez votre navigateur. Windows : Paramètres › Confidentialité › Microphone › autorisez les applications. Vérifiez aussi le micro choisi en entrée.\n3. Zoom, Teams ou un autre onglet peuvent occuper le micro : fermez-les.\nVos enregistrements restent sur votre appareil.'),
      VIDEO = F('La vidéo ne se lance pas', '1. Rechargez la page et vérifiez votre connexion (un autre site s’ouvre-t-il ?).\n2. Mettez à jour votre navigateur (Chrome, Safari, Firefox ou Edge récent).\n3. Désactivez un moment le bloqueur de publicité ou le mode économie de données.\n4. Sur téléphone, passez du Wi-Fi à la 4G (ou l’inverse) pour tester.'),
      LENT = F('La page est lente ou mal affichée', '1. Rechargez la page.\n2. Fermez les autres onglets et applications lourdes.\n3. Mettez à jour votre navigateur ; essayez-en un autre pour comparer.\n4. Videz le cache si l’affichage reste figé (Mac : Cmd + Maj + R ; Windows : Ctrl + F5).'),
      RECU = F('Je n’ai pas reçu mes accès', 'L’e-mail part dans la minute qui suit le paiement :\n1. Regardez dans les courriers indésirables, et l’onglet Promotions sur Gmail.\n2. Cherchez « Frenglais » ou contact@frenglais.co dans votre boîte.\n3. Vérifiez l’adresse saisie au paiement (une faute de frappe arrive vite).\nToujours rien après 15 minutes : transmettez à Paul, il vous renvoie tout.'),
      CODE = F('Identifiant ou code refusé', '1. L’identifiant commence par une majuscule (par exemple Manatee34).\n2. Le code s’écrit avec ses tirets : FRG-XXXX-XXXX.\n3. Le plus sûr : copier-coller depuis l’e-mail, sans espace avant ni après.\n4. Le correcteur automatique du téléphone change parfois une lettre : vérifiez avant de valider.'),
      DEUX = F('« Déjà utilisé sur deux appareils »', 'Vos accès valent pour deux appareils, par exemple un ordinateur et un téléphone. Un nouveau téléphone ou un navigateur réinitialisé compte comme un nouvel appareil : transmettez à Paul, il libère l’ancien.'),
      SESSION = F('« Session terminée » ou déconnecté', '1. Rechargez la page et reconnectez-vous.\n2. La navigation privée efface la connexion à chaque fermeture : utilisez une fenêtre normale.\n3. Un nettoyeur de cookies peut avoir le même effet : ajoutez frenglais.co à ses exceptions.'),
      PERDU = F('J’ai perdu mon code', 'Retrouvez d’abord l’e-mail d’accès (cherchez « Frenglais » dans votre boîte, indésirables compris). Introuvable : transmettez à Paul, il vous le renvoie.'),
      BLOQUE = F('Un module reste verrouillé', 'Un module s’ouvre quand deux conditions sont réunies :\n1. Le précédent est validé à 90 % ou plus : refaire les étapes manquées suffit souvent.\n2. Sa date est arrivée : 4 modules la première semaine, puis 2 par semaine. La date s’affiche sur sa tuile, dans votre parcours.\nSi les deux sont remplies et qu’il reste fermé, rechargez la page.'),
      PROCHAIN = F('Quand s’ouvre le prochain ?', 'La date s’affiche sur la tuile du module, dans votre parcours. Le rythme : 4 modules à la première connexion, puis 2 chaque semaine, à condition d’avoir validé le précédent à 90 %.'),
      PROGRES = Q('Ma progression a disparu'),
      IA = F('Manatee IA ne corrige plus', '1. Avec L’Intégral : 3 relectures par jour dans l’atelier (le compteur repart chaque jour) et 15 dans les modules.\n2. Sinon, réessayez dans quelques minutes : il est parfois très demandé.\n3. Vérifiez que vous êtes bien connecté à l’espace élève.'),
      REFUSE = F('Mon paiement est refusé', '1. Validez le paiement dans l’application de votre banque ou avec le code reçu par SMS : c’est la cause la plus fréquente.\n2. Vérifiez le plafond de la carte (paiement en ligne souvent limité).\n3. Essayez une autre carte, Apple Pay ou Google Pay.\nRien n’est prélevé tant que le paiement n’est pas validé.'),
      DOUBLE = F('Débité deux fois', 'Une simple réservation bancaire peut apparaître puis disparaître sous quelques jours. Si deux paiements sont bien passés, transmettez à Paul avec la date : il rembourse le doublon.'),
      TROIS = F('Le paiement en 3 fois', 'Sans frais : le premier tiers est prélevé à l’achat, puis un tiers chaque mois, automatiquement, pendant deux mois. Si une mensualité échoue, de nouvelles tentatives sont faites ; mettez la carte à jour via le lien reçu de Stripe par e-mail.'),
      GARANTIE = F('La garantie de 30 jours', 'Remboursement intégral par e-mail à contact@frenglais.co dans les 30 jours suivant l’achat, tant que vous n’avez pas validé plus de 4 modules.'),
      FACTURE = F('Ma facture', 'Elle est dans l’e-mail d’accès (lien vers la facture et le reçu). Pour une facture au nom d’une entreprise ou une correction de nom ou d’adresse, transmettez à Paul.'),
      SUSP = F('Accès suspendu', 'Une mensualité du paiement en 3 fois n’est pas passée. Mettez votre carte à jour via le lien reçu de Stripe par e-mail : l’accès se rouvre dès le paiement. Pas de lien reçu : transmettez à Paul.'),
      PARRAIN = F('Le parrainage', 'Votre code est dans votre espace élève. Votre filleul a 30 € de remise sur L’Intégral (50 € sur Signature) ; vous êtes remboursé de 20 € (40 € pour Signature) sur votre carte, 15 jours après son inscription, ou après sa 3e mensualité s’il paie en 3 fois.'),
      LIVRE = F('Mon livre numérique', 'Il est dans votre espace élève, carte « Votre livre » : touchez « Télécharger mon livre ». Sur iPhone, ouvrez ensuite le fichier avec Livres ; sur ordinateur, il est dans vos Téléchargements.'),
      CPF = F('CPF, OPCO, entreprise', 'Frenglais n’est pas certifié Qualiopi : ni CPF ni OPCO. Une entreprise peut en revanche payer directement, avec une facture à son nom. Pour une équipe : la formule Boardroom, sur devis (rubrique Devis).'),
      CADEAU = F('Offrir la formation', 'Cochez « C’est un cadeau » au paiement : vous recevez un bon à imprimer avec un code, à activer sur frenglais.co/cadeau dans les 12 mois. L’accès démarre à l’activation.'),
      CODECAD = F('Mon code cadeau est refusé', '1. Il a la forme CADEAU-XXXX-XXXX : copiez-collez-le sans espace.\n2. Un bon déjà activé a envoyé les accès à l’adresse saisie à l’activation : regardez dans cette boîte, indésirables compris.\n3. Un bon est valable 12 mois.'),
      NIVEAU = F('Résultat du test non reçu', 'Le niveau n’est envoyé que par e-mail, dans la minute. Regardez dans les courriers indésirables et l’onglet Promotions, et vérifiez l’adresse saisie. Rien après 15 minutes : transmettez à Paul.'),
      APPEL = { t: 'Poser ma question à Paul', appel: 1 },
      CHOIX = T('Quelle formule pour moi ?', 'Qu’est-ce qui vous ressemble le plus ?', [
        Q('J’ai des bases mais je bloque à l’oral'), Q('Je débute, ou presque'), Q('C’est pour mon travail'), CPF,
        F('Je ne connais pas mon niveau', 'Le test de niveau gratuit, de A1 à C2, prend 5 minutes, sans inscription : frenglais.co/test-niveau.html. Le résultat arrive par e-mail.'),
        Q('L’Intégral ou Signature ?'), APPEL]),
      PRIX = T('Prix et paiement', 'Sur quel point ?', [TROIS, GARANTIE, Q('Combien coûte chaque formule ?'), CPF, CADEAU]),
      FONCTION = T('Comment ça marche', 'Qu’aimeriez-vous savoir ?', [
        F('Combien de temps par jour ?', 'Un à deux modules par semaine, de 45 minutes à 1 heure chacun, quand vous voulez, plus une minute par jour. Aucun rendez-vous imposé, accès à vie.'),
        Q('C’est quoi la Courbe des Temps ?'), Q('Que fait Manatee IA ?'),
        F('Essayer avant d’acheter', 'Oui : l’introduction de 10 minutes est offerte, sans inscription (frenglais.co/introduction.html), et le test de niveau est gratuit (frenglais.co/test-niveau.html).')]),
      TECH = T('Son, micro ou vidéo', 'Qu’est-ce qui ne marche pas ?', [SON, MICRO, VIDEO, LENT]),
      CONNEXION = T('Connexion et accès', 'Que se passe-t-il ?', [RECU, CODE, SESSION, DEUX, PERDU]),
      MODULES = T('Un module ou ma progression', 'Plutôt :', [BLOQUE, PROCHAIN, PROGRES]),
      COMPTE = T('Paiement, facture, livre, parrainage', 'Sur quel point ?', [FACTURE, LIVRE, PARRAIN, SUSP, GARANTIE]);
  var RACINE = function () { return { racine: 1, s: jeton() ? [TECH, MODULES, IA, CONNEXION, COMPTE]
    : page === 'espace-eleve.html' ? [CONNEXION, TECH, T('Je n’ai pas encore de formation', 'Que voulez-vous savoir ?', [CHOIX, PRIX, FONCTION])]
    : page === 'paiement-merci.html' ? [RECU, CODE, FACTURE, LIVRE, TROIS]
    : /^paiement/.test(page) ? [REFUSE, TROIS, GARANTIE, T('Facture ou entreprise', 'Plutôt :', [FACTURE, CPF]), CADEAU, PARRAIN, DOUBLE]
    : page === 'cadeau.html' ? [CODECAD, RECU, CADEAU]
    : page === 'test-niveau.html' ? [NIVEAU, T('Et après le test ?', 'Qu’aimeriez-vous savoir ?', [CHOIX, PRIX, FONCTION]), LENT]
    : [CHOIX, PRIX, FONCTION, CADEAU, TECH] }; };
  var noeud = null, AUTRES = 'Autres questions';
  var montrerPuces = function (n, apres) { noeud = n;
    var l = apres ? ['C’est réglé, merci', 'Toujours bloqué', AUTRES] : n.s.map(function (x) { return x.t; }).concat(n.racine ? ['Écrire à Paul'] : [AUTRES]);
    puces.innerHTML = l.map(function (t) { return '<button type="button"' + (t === AUTRES || t === 'Écrire à Paul' ? ' class="la-sec"' : '') + '>' + esc(t) + '</button>'; }).join('');
    puces.querySelectorAll('button').forEach(function (b, i) { b.onclick = function () { choisir(apres ? b.textContent : (n.s[i] || b.textContent)); }; }); };
  var dire = function (r, t, p) { msgs.push({ r: r, t: t, p: p }); bulle(r, t); garder(); };
  function choisir(x) {
    if (x === 'Écrire à Paul') return ecrirePaul();
    if (x === AUTRES) { dire('a', 'Sur quoi d’autre puis-je vous aider ?'); return montrerPuces(RACINE()); }
    if (x === 'C’est réglé, merci') { dire('u', x); dire('a', 'Parfait. Bonne suite avec la Courbe !'); gc('regle'); return montrerPuces(RACINE()); }
    if (x === 'Toujours bloqué') { dire('u', x); dire('a', 'Dites-moi ce que vous voyez exactement : l’appareil, le navigateur et le message affiché. Je cherche avec vous, ou transmettez directement à Paul.', true); boutonPaul(); puces.innerHTML = ''; gc('bloque'); if (!mobile()) ta.focus(); return; }
    gc('t-' + x.t.slice(0, 30));
    if (x.appel) { dire('u', x.t); dire('a', 'Laissez votre e-mail, et si vous le souhaitez votre numéro et vos disponibilités. Selon ses disponibilités, Paul vous propose un court échange ; sinon, il vous répond par e-mail.'); return ecrirePaul('Bonjour Paul, j’aimerais échanger avec vous avant de m’inscrire.\nMon numéro (facultatif) : \nMes disponibilités : '); }
    if (x.ia) return envoyer(x.t);
    dire('u', x.t);
    if (x.s) { dire('a', x.q); return montrerPuces(x); }
    dire('a', x.r); montrerPuces(x, true); }
  var dessiner = function () { fil.innerHTML = ''; bulle('a', salut()); msgs.forEach(function (m) { bulle(m.r, m.t); if (m.p) boutonPaul(); });
    if (!attente && !pan.querySelector('.la-ecrire')) montrerPuces(msgs.length && noeud ? noeud : RACINE()); };

  async function envoyer(t) { t = String(t || '').trim(); if (!t || attente) return; attente = true; puces.innerHTML = '';
    msgs.push({ r: 'u', t: t }); bulle('u', t); ta.value = ''; var p = bulle('a', '', 'p'); p.innerHTML = '<i></i><i></i><i></i>'; gc('question');
    var rep = 'Je n’arrive pas à joindre le serveur. Vérifiez votre connexion, ou écrivez à Paul : contact@frenglais.co.', tr = true;
    var vu = null;
    try { var r = await fetch(API + '/liste/aide', { method: 'POST', body: JSON.stringify({ flux: true, messages: msgs.slice(-8), jeton: jeton(), page: location.pathname.split('/').pop() || 'index.html' }) });
      if ((r.headers.get('content-type') || '').indexOf('event-stream') > -1 && r.body && r.body.getReader) {
        /* réponse en flux : les mots s'affichent à mesure qu'ils arrivent */
        var rd = r.body.getReader(), dec = new TextDecoder(), buf = '', brut = '';
        for (;;) { var lu = await rd.read(); if (lu.done) break; buf += dec.decode(lu.value, { stream: true }); var i;
          while ((i = buf.indexOf('\n')) >= 0) { var l = buf.slice(0, i).trim(); buf = buf.slice(i + 1); if (l.indexOf('data:') !== 0) continue; var d = l.slice(5).trim(); if (d === '[DONE]') continue;
            try { var o = JSON.parse(d); brut += (o.response != null ? o.response : (o.choices && o.choices[0] && o.choices[0].delta && o.choices[0].delta.content) || ''); } catch (x) {} }
          var vis = propre(brut, true).t; if (vis) { if (!vu) { p.remove(); vu = bulle('a', ''); } vu.innerHTML = lien(vis); fil.scrollTop = fil.scrollHeight; } }
        var f = propre(brut, false); if (f.t) { rep = f.t; tr = f.tr; }
      } else { var j = await r.json(); if (j && j.reponse) { rep = j.reponse; tr = !!j.transmettre; } } } catch (e) {}
    if (vu) vu.remove(); p.remove(); msgs.push({ r: 'a', t: rep, p: tr }); bulle('a', rep); if (tr) boutonPaul(); garder(); attente = false; if (!tr) montrerPuces(noeud, true); else puces.innerHTML = ''; }
  /* même nettoyage que le serveur : la balise [PAUL] ne s'affiche jamais, même à moitié écrite */
  function propre(t, enCours) { var tr = /\[PAUL\]/.test(t), r = String(t).replace(/<think>[\s\S]*?<\/think>/g, '').replace(/\(\s*\[PAUL\]\s*\)/g, '').replace(/\[PAUL\]/g, '').replace(/\(\s*\)/g, '').replace(/\*\*/g, '');
    if (enCours) r = r.replace(/\[[A-Z]{0,4}$/, '').replace(/<think>[\s\S]*$/, '');
    r = r.replace(/[ \t]+([.,])/g, '$1').replace(/[ \t\u00a0\u202f]*([;:!?])(?=\s|$)/g, '\u202f$1').replace(/[ \t]{2,}/g, ' ');
    if (!enCours) { r = r.trim().replace(/[,;:\u202f]+\s*\.?\s*$/, ''); if (r && !/[.!?…»)\]]$/.test(r)) r += '.'; if (/contactez|écrivez à Paul|écrire à Paul|contact@frenglais|transmet/i.test(r)) tr = true; }
    return { t: r.trim(), tr: tr }; }

  function ecrirePaul(modele) { if (pan.querySelector('.la-ecrire')) return; gc(typeof modele === 'string' ? 'appel' : 'paul');
    var co = !!jeton(), z = document.createElement('form'); z.className = 'la-ecrire';
    var der = typeof modele === 'string' ? modele : ''; if (!der) for (var k = msgs.length - 1; k >= 0; k--) if (msgs[k].r === 'u') { der = msgs[k].t; break; }
    z.innerHTML = (co ? '' : '<input type="email" required maxlength="120" placeholder="Votre e-mail (pour la réponse)" autocomplete="email">') + '<textarea maxlength="1500" placeholder="Votre message pour Paul">' + esc(der) + '</textarea><div class="la-l"><button type="submit">Envoyer à Paul</button><a href="#" class="la-annul">Annuler</a></div><p class="la-mini">Paul vous répond par e-mail dès que possible.</p>';
    form.hidden = true; puces.innerHTML = ''; pan.appendChild(z);
    z.querySelector('.la-annul').onclick = function (e) { e.preventDefault(); z.remove(); form.hidden = false; montrerPuces(RACINE()); };
    z.onsubmit = async function (e) { e.preventDefault(); var b = z.querySelector('button'); b.disabled = true; b.textContent = 'Envoi…';
      var em = z.querySelector('input'), j = { ok: false };
      try { j = await (await fetch(API + '/liste/aide-paul', { method: 'POST', body: JSON.stringify({ message: z.querySelector('textarea').value, email: em ? em.value : '', jeton: jeton(), messages: msgs.slice(-6) }) })).json(); } catch (x) {}
      if (j.ok) { z.remove(); form.hidden = false; var t = 'C’est transmis. Paul vous répond par e-mail dès que possible (pensez à regarder les indésirables).'; msgs.push({ r: 'a', t: t }); bulle('a', t); garder(); gc('paul-envoye'); }
      else { b.disabled = false; b.textContent = 'Envoyer à Paul'; z.querySelector('.la-mini').textContent = j.erreur || 'Envoi impossible : écrivez à contact@frenglais.co.'; } }; }

  form.onsubmit = function (e) { e.preventDefault(); envoyer(ta.value); };
  ta.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); envoyer(ta.value); } });
  ta.addEventListener('input', function () { ta.style.setProperty('height', '44px', 'important'); ta.style.setProperty('height', Math.min(110, ta.scrollHeight) + 'px', 'important'); });

  /* page de paiement : après 40 secondes sans rien toucher, une bulle propose de l'aide (une fois par visite) */
  if (page === 'paiement.html') { var calme = Date.now(), bulleVue = false; try { bulleVue = sessionStorage.getItem('frg-aide-bulle') === '1'; } catch (e) {}
    ['input', 'click', 'keydown', 'scroll', 'touchstart'].forEach(function (ev) { addEventListener(ev, function () { calme = Date.now(); }, { passive: true }); });
    var bul = document.createElement('button'); bul.type = 'button'; bul.className = 'la-bulle'; bul.textContent = 'Une question avant de vous lancer ?';
    bul.onclick = function () { bul.remove(); ouvrir(); };
    var veille = setInterval(function () { if (bulleVue || ouvert) { clearInterval(veille); return; } if (Date.now() - calme < 40000 || document.hidden) return;
      bulleVue = true; clearInterval(veille); try { sessionStorage.setItem('frg-aide-bulle', '1'); } catch (e) {} if (typeof montrer === 'function') montrer();
      document.body.appendChild(bul); requestAnimationFrame(function () { bul.classList.add('on'); }); setTimeout(function () { bul.classList.remove('on'); setTimeout(function () { bul.remove(); }, 400); }, 14000); }, 2000); }
  var ouvrir = function () { ouvert = true; dessiner(); poser(0, true); pan.setAttribute('aria-hidden', 'false'); document.documentElement.classList.add('la-ouvert'); tir.classList.add('vu');

    try { localStorage.setItem('frg-aide-vu', '1'); } catch (e) {} gc('ouvert'); setTimeout(function () { if (!mobile()) ta.focus(); }, 380); };
  var fermer = function () { ouvert = false; poser(largeur() + 20, true); pan.setAttribute('aria-hidden', 'true'); document.documentElement.classList.remove('la-ouvert'); };
  pan.querySelector('.la-x').onclick = fermer;
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && ouvert) fermer(); });
  poser(largeur() + 20, false);

  /* l'étirement : on tire Manatee IA vers la gauche, le tiroir suit le doigt ; on relâche après un tiers, il s'ouvre */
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
