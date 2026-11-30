window.MOD = {
  n: 5, arc: 1, titre: 'HAVE + -EN', exp: [{ x: 'effort', ou: 'courbe' }],
  objectif: 'À la fin de ce module, vous dites ce que vous avez déjà fait, et vous savez quand dire <em>I did</em> et quand dire <em>I have done</em>.',
  rappel: [
    ['<em>Right now, she ___ a client.</em>', ['calls', 'is calling', 'called'], 1, 'Module 4 : right now, on filme.'],
    ['<em>Yesterday, I ___ to the bank.</em>', ['go', 'went', 'have gone'], 1, 'Module 3 : yesterday, T-1, code invisible.'],
    ['Avec <em>he</em>, à T0 :', ['pas de code', '-s', '-ed'], 1, 'Module 2.']
  ],
  choc: {
    visuel: 'ciment',
    titre: 'L\'empreinte dans le ciment frais.',
    enigme: 'Quelqu\'un a marché dans le ciment ce matin. Le pas est fini depuis longtemps. Pourquoi en parle-t-on encore maintenant ?',
    reponse: 'Parce que l\'empreinte est encore là. <b>have + -en</b>, c\'est ça : une action passée dont on voit le résultat à T0. <em>I have lost my keys</em> : je ne les ai toujours pas.'
  },
  cartes: [
    ['HAVE + -EN = un pont de T-1 vers T0', 'L\'action a eu lieu avant, mais on parle de son résultat maintenant. Have porte le code (have, has).', '<em>I <b>have</b> finish<b>ed</b> the report. (il est prêt)</em>'],
    ['Le -en', 'Pour les verbes réguliers, la forme en -en ressemble au -ed. Pour les autres, c\'est souvent -en, ou un code invisible.', '<em>work → worked · take → taken · see → seen · go → gone</em>'],
    ['Avec une date, on revient à -ed', 'Dès que le moment est précis et fini (yesterday, in 2020, last week), c\'est T-1.', '<em>I <b>have seen</b> this film. · I <b>saw</b> it last week.</em>'],
    ['Le bilan', 'Ever, never, already, yet, just : ils parlent d\'une vie ou d\'une période qui n\'est pas finie.', '<em>Have you ever been to London? · I\'ve already called him.</em>'],
    ['Nier et questionner', 'Have fait le travail : haven\'t, hasn\'t ; have ou has devant le sujet.', '<em>She hasn\'t replied yet. · Has the client arrived?</em>'],
    ['has = have + -s', 'Avec he, she, it, have prend son -s : has. Le code de T0 ne disparaît jamais.', '<em>{prenom} <b>has</b> worked here for two years.</em>']
  ],
  controle: [
    ['<em>I ___ him yesterday.</em>', ['have seen', 'saw', 'see'], 1, 'Carte 3 : yesterday, moment précis et fini, donc -ed.'],
    ['<em>She ___ the contract. It\'s on your desk.</em>', ['has signed', 'signs', 'is signing'], 0, 'Carte 1 : le résultat est là, maintenant.'],
    ['<em>Have you ever ___ to New York?</em>', ['went', 'been', 'go'], 1, 'Carte 4 : been = be + -en.']
  ],
  vitre: {
    type: 'choix', titre: 'Avec ou sans date ?', consigne: 'Choisissez. Le repère de temps décide.',
    items: [
      { avant: 'I', options: ['have lost', 'lost'], bon: 0, apres: 'my badge. I can\'t get in!', code: 'have + -en', note: 'Le résultat est là : pas de badge.' },
      { avant: 'I', options: ['have lost', 'lost'], bon: 1, apres: 'my badge last Monday.', code: '-ed', note: 'Last Monday : une date, T-1.' },
      { avant: 'She', options: ['has never been', 'never was'], bon: 0, apres: 'to Japan.', code: 'have + -s + -en', note: 'Never : un bilan de vie.' },
      { avant: 'We', options: ['opened', 'have opened'], bon: 0, apres: 'the new office in 2021.', code: '-ed', note: 'In 2021 : une date.' },
      { avant: '', options: ['Have you finished', 'Did you finished'], bon: 0, apres: 'the presentation yet?', code: 'have + -en', note: 'Yet : on parle du résultat maintenant.' },
      { avant: 'The client', options: ['has just arrived', 'just arrives'], bon: 0, apres: '.', code: 'have + -s + -en', note: 'Just : il vient juste d\'arriver, il est là.' }
    ]
  },
  ecoute: {
    intro: 'Fin de mois : Leo laisse un message vocal à sa responsable pour faire le point.',
    lignes: [
      ['Leo', "Hi Claire, Leo here, with the end-of-month update. So, what {have we done|have + -en} this month?"],
      ['Leo', "Well, {we've signed|have + -en} three new contracts, and {I've finished|have + -en} the website."],
      ['Leo', "{Has|have + -s} Emma sent the invoices? Not yet. She {started|-ed} on Monday, but she {hasn't finished|have + -s + -en}."],
      ['Leo', "And the new client from Boston? I {met|meet + -ed} him last Tuesday."],
      ['Leo', "And guess what: {he's already booked|have + -s + -en} a second visit. {Have you seen|have + -en} his email?"]
    ],
    q: [
      ['Combien de contrats ont été signés ?', ['Deux', 'Trois', 'Cinq'], 1],
      ['Emma a-t-elle envoyé les factures ?', ['Oui', 'Pas encore', 'Elle a oublié'], 1],
      ['Quand Leo a-t-il rencontré le client de Boston ?', ['Mardi dernier', 'Ce matin', 'Jamais'], 0]
    ]
  },
  franc: "On vous a présenté le « present perfect » comme un temps à part, avec ses listes d'exceptions. Ce n'est pas un temps : c'est une brique, have + -en, posée à T-1 et tournée vers maintenant. Il n'y a toujours que deux temps.",
  mecanisme: ["Pourquoi « I have seen him yesterday » revient", "« J'ai vu » sert à tout en français : hier, ce matin, depuis toujours. L'anglais coupe en deux : daté et fini, c'est -ed ; résultat visible maintenant, c'est have + -en. Ce n'est pas la forme qui décide, c'est le moment.", "<em>J'ai perdu mes clés hier → I lost. · J'ai perdu mes clés (je les cherche) → I have lost.</em>"],
  nobody: ["I did ou I have done ?", "Aux États-Unis, on entend souvent « Did you eat yet? » là où un Britannique dirait « Have you eaten yet? ». Les deux sont compris. Visez juste, mais ne bloquez pas dessus.", "<em>Did you eat yet? (US) · Have you eaten yet? (UK)</em>"],
  placer: [["I have already sent the invoice.", "T-1", "have + -en", "Have + -en vit à T-1, tourné vers maintenant : c'est le résultat qui compte."], ["We are preparing the room.", "T0", "be + -s + -ing", "En cours, maintenant."], ["She called me yesterday.", "T-1", "-ed", "Yesterday : -ed, sans have."]],
  catch: ["Since ou for", "Since + un point de départ, for + une durée. « Depuis trois ans » ne se dit jamais avec since.", "<em><s>since three years</s> → for three years · since 2021</em>"],
  machine: {"sujets": ["I", "She", "They"], "verbe": ["call", "calls", "called", "called", "calling"], "comp": {"pro": "the client", "hotel": "the guest", "luxe": "the client", "tour": "the group", "immo": "the buyer"}, "frc": {"pro": "le client", "hotel": "le client", "luxe": "la cliente", "tour": "le groupe", "immo": "l'acheteur"}, "cibles": [{"fr": "J'ai appelé {c}. (c'est fait)", "etat": {"sujet": "I", "have": true}, "ok": "Le résultat compte : have + -en."}, {"fr": "Elle a appelé {c}. (c'est fait)", "etat": {"sujet": "She", "have": true}, "ok": "Has = have + -s."}, {"fr": "Elle a appelé {c} hier.", "etat": {"sujet": "She", "t": "ed"}, "ok": "Une date : on revient au -ed, sans have.", "indice": "Hier : une date précise et finie."}, {"fr": "Ils n'ont pas appelé {c}. (toujours pas)", "etat": {"sujet": "They", "have": true, "forme": "neg"}, "ok": "Have porte le temps, not le suit."}, {"fr": "Est-ce qu'elle a appelé {c} ? (c'est fait ?)", "etat": {"sujet": "She", "have": true, "forme": "q"}, "ok": "Has passe devant : pas de do."}]},
  code: [
    {"t": "traduire", "fr": "J'ai déjà envoyé le devis.", "bon": ["I have already sent the quote", "I've already sent the quote", "I have already sent the estimate", "I've already sent the estimate"], "code": "have + -en", "faux": ["-ed", "be + -s + -en"], "ok": "Déjà, pas de date : on regarde le résultat.", "indice": "Pas de date, un résultat : have + -en."},
    {"t": "traduire", "fr": "Elle n'a pas encore répondu.", "bon": ["She hasn't replied yet", "She has not replied yet", "She hasn't answered yet", "She has not answered yet"], "code": "have + -s + -en ; not", "faux": ["do + -ed ; not", "-ed"], "ok": "Has porte le -s, not le suit, replied reste au -en.", "indice": "Pas encore : have + -en, et yet à la fin."},
    { t: 'trou', avant: 'I', apres: 'the email. You can check it. (already / send)', bon: ['have already sent', '\'ve already sent', 'already sent'], ex: 'Already : have + -en (sent = send + -en).' },
    { t: 'trou', avant: 'He', apres: 'here since January. (work)', bon: ['has worked', 'has been working'], ex: 'He : has + -en.' },
    { t: 'qcm', q: 'We ___ the meeting last Friday.', ch: ['have had', 'had', 'have'], b: 1, ex: 'Last Friday : une date, T-1.' },
    { t: 'qcm', q: '___ you ever worked abroad?', ch: ['Did', 'Have', 'Are'], b: 1, ex: 'Ever : un bilan, have + -en.' },
    { t: 'qcm', q: 'Quelle phrase est juste ?', ch: ['I have seen him yesterday.', 'I saw him yesterday.', 'I have see him yesterday.'], b: 1, ex: 'Avec une date (yesterday), on revient à -ed : saw = see + -ed.' },
    { t: 'erreur', mots: ['She', 'have', 'finished', 'the', 'report.'], faux: 1, bon: 'has', ex: 'She : have prend son -s.' },
    { t: 'ordre', blocs: ['The client', 'hasn\'t', 'paid', 'yet.'], ex: 'Qui ? Have + not ? Quoi ? Yet à la fin.' },
    { t: 'trou', avant: 'They', apres: 'to Rome three times. (be)', bon: ['have been', '\'ve been'], ex: 'Un bilan : have + been.' }
  ],
  version: {
    titre: 'Votre bilan.', min: 4,
    consigne: 'En 4 à 6 phrases : ce que vous avez déjà fait dans votre carrière (have + -en), une chose que vous n\'avez jamais faite, et une chose précise faite à une date (-ed).',
    exemple: 'I have worked in hotels for ten years. I have met people from all over the world. I have never worked in Asia. In 2019, I moved to Monaco.',
    relance: 'Votre bilan, please : ce que vous avez déjà fait, et ce que vous n\'avez jamais fait. I\'m listening.'
  },
  lamantin: {
    role: 'un recruteur bienveillant',
    questions: ['Hello {prenom}. What have you done in your career so far?', 'Have you ever worked with foreign clients?', 'When did you start your current job?', 'What have you learned this year?', 'Is there something you have never done but want to try?']
  },
  fluidite: 'Faites le bilan de votre année à voix haute : ce que vous avez déjà fait, ce qui reste à faire. 90 secondes, puis 60, puis 45.',
  retenir: 'have + -en vit à T-1, comme -ed, mais tourné vers maintenant : on regarde le résultat. Dès qu\'il y a une date précise, on revient à -ed.',
  suite: 'Module 6 · T-2, le passé dans le passé'
};

/* ---------- parcours adaptatif ---------- */
(function(M){
  [ 'Le résultat est-il visible maintenant ?', 'Last Monday : une date précise. Have ou pas ?', 'Never : un bilan de toute une vie.', 'In 2021 : une date.', 'Yet : on regarde le résultat maintenant. Et did ne va jamais avec un -ed.', 'Just : ça vient d\'arriver, il est là.' ].forEach((a, i) => { if (M.vitre.items[i]) M.vitre.items[i].aide = a; });
  [ 'Yesterday : une date précise et finie.', 'Le contrat est sur le bureau : le résultat est là.', 'Ever : un bilan. Have + quelle forme de be ?' ].forEach((a, i) => { if (M.controle[i]) M.controle[i][4] = a; });
  M.nuances = [
    ['Been ou gone ?', 'Has been = il y est allé et il est revenu. Has gone = il est parti et il n\'est pas encore revenu.', '<em>She <b>has been</b> to Rome. (elle connaît) · She <b>has gone</b> to Rome. (elle y est en ce moment)</em>'],
    ['Have been + -ing : la durée qui laisse des traces', 'Pour une activité qui dure jusqu\'à maintenant, on pose be + -ing sur have + -en. On insiste sur la durée, pas sur le résultat.', '<em>I\'ve <b>been working</b> on this file all morning. (et je suis fatigué)</em>'],
    ['This morning : ça dépend de l\'heure', 'S\'il est encore le matin, c\'est une période en cours : have + -en. Si c\'est l\'après-midi, le matin est fini : -ed.', '<em>(à 10 h) I\'ve had three coffees this morning. · (à 16 h) I had three coffees this morning.</em>'],
    ['It\'s the first time + have + -en', 'Après « it\'s the first time », l\'anglais met have + -en, là où le français met le présent.', '<em>It\'s the first time I\'ve <b>been</b> to New York. (c\'est la première fois que je viens)</em>'],
    ['Already, yet, still : la place compte', 'Already avant le verbe en -en, yet à la fin d\'une question ou d\'une négation, still avant haven\'t pour l\'impatience.', '<em>I\'ve already paid. · Have you paid yet? · He still hasn\'t paid!</em>']
  ];
  M.expert = { "titre": "HAVE + -EN, terrain glissant.", "items": [ [ "<em>— Where's Tom? — He ___ to the airport. He'll be back tonight.</em>", [ "has been", "went yesterday", "has gone" ], 2, "Gone : il est parti et n'est pas revenu. Been voudrait dire qu'il est déjà de retour." ], [ "<em>I ___ here since 2019, and I still love it.</em>", [ "work", "have worked", "worked" ], 1, "Since + une action qui dure jusqu'à maintenant : have + -en. « I work here since » est le calque du français." ], [ "<em>It's the first time I ___ sushi.</em>", [ "have eaten", "eat", "ate" ], 0, "It's the first time + have + -en." ], [ "<em>She looks exhausted. She ___ all day.</em>", [ "works", "had worked", "has been working" ], 2, "Une activité longue jusqu'à maintenant, qui laisse des traces : have been + -ing." ], [ "<em>When ___ you ___ your current job?</em>", [ "have / started", "did / start", "have / start" ], 1, "When demande une date : T-1 simple, did + verbe nu." ], [ "<em>I ___ my keys. Can you help me look for them?</em>", [ "have lost", "lost", "had lost" ], 0, "Je les cherche encore : le résultat est là, have + -en." ] ] };
})(window.MOD);

/* ---------- lecture ---------- */
window.MOD.lecture = {
 "titre": "Le bilan du mois.",
 "tete": "De : Claire · Objet : What a month!",
 "texte": "Hi everyone,\n\nWhat a month! We{'ve signed|have + -s + -en} four new contracts and we{'ve hired|have + -s + -en} two new people.\n\nMarc {has already finished|have + -s + -en} the new website, but we {haven't launched|have + -s + -en ; not} it yet: we{'re still waiting|be + -s + -ing} for the photos. Emma {has just come|have + -s + -en} back from Boston, where she {met|-ed invisible} three potential clients last week.\n\nOh, and {has anyone tried|have + -s + -en ; ?} the new coffee machine? It {arrived|-ed} yesterday!\n\nCheers,\nClaire",
 "q": [
  [
   "Pourquoi le site n'est-il pas encore en ligne ?",
   [
    "Marc ne l'a pas fini",
    "Les clients ne l'ont pas validé",
    "On attend encore les photos"
   ],
   2,
   "« we're still waiting for the photos »"
  ],
  [
   "Quand Emma a-t-elle rencontré les clients ?",
   [
    "La semaine dernière",
    "Aujourd'hui",
    "Pas encore"
   ],
   0,
   "« last week »"
  ],
  [
   "Pourquoi <em>met</em> et pas <em>has met</em> ?",
   [
    "Met est irrégulier",
    "Last week est un moment précis et fini",
    "C'est une question"
   ],
   1,
   "Avec une date précise, on revient à -ed."
  ]
 ]
};
