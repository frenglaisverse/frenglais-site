window.MOD = {
  n: 8, arc: 2, titre: 'Les modaux',
  objectif: 'À la fin de ce module, vous saurez nuancer ce que vous dites, du certain à l\'obligatoire en passant par le probable, le possible et le conseillé, et vous saurez combien de chances donne chaque mot.',
  rappel: [
    ['<em>The phone is ringing. I ___ get it.</em>', ['will', 'am going to', 'get'], 0, 'Module 7 : décision du moment.'],
    ['<em>When I arrived, they ___.</em>', ['had left', 'leave', 'have left'], 0, 'Module 6.'],
    ['<em>He ___ in Paris.</em>', ['live', 'lives', 'living'], 1, 'Module 2.']
  ],
  choc: {
    visuel: 'barre',
    titre: '« I might come to your meeting. »',
    enigme: 'Vous dites cette phrase à votre responsable pour rester poli. Il comprend tout autre chose. Quoi ?',
    reponse: '<b>Might</b> représente environ 30 % de chances : votre responsable entend « probablement pas ». Les modaux ne servent pas à être poli, ils donnent un pourcentage. Si le pourcentage n\'est pas le bon, le message ne passe pas.'
  },
  cartes: [
    ['Les modaux restent en suspens', 'Un modal ne pose pas l\'action sur la Courbe : il la tient au-dessus, envisagée mais pas encore réalisée. C\'est pour cette raison qu\'il ne prend aucun code. Vous l\'avez croisé au module 1 ; cette fois, on démonte le moteur.', '<svg viewBox="0 0 560 210" role="img" aria-label="Les modaux restent en suspens au-dessus de la Courbe" style="width:100%;max-width:520px;display:block;margin:6px auto 10px;color:currentColor"><path d="M30 160 C150 150 300 168 420 156 S520 158 535 156" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M522 147 L537 156 L522 166" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><g stroke-width="3" stroke-linecap="round"><line x1="150" y1="148" x2="150" y2="170" stroke="#E5484D"/><line x1="245" y1="148" x2="245" y2="170" stroke="currentColor"/><line x1="340" y1="148" x2="340" y2="170" stroke="currentColor"/><line x1="435" y1="146" x2="435" y2="168" stroke="#E5484D"/></g><g font-family="ui-monospace,Menlo,monospace" font-size="15" text-anchor="middle" fill="currentColor"><text x="150" y="196" fill="#E5484D">T-2</text><text x="245" y="196">T-1</text><text x="340" y="196">T0</text><text x="435" y="196" fill="#E5484D">T+1</text></g><g stroke="currentColor" stroke-width="1.4" stroke-dasharray="3 5" opacity=".55"><line x1="120" y1="58" x2="120" y2="120"/><line x1="215" y1="40" x2="215" y2="120"/><line x1="310" y1="58" x2="310" y2="120"/><line x1="405" y1="40" x2="405" y2="120"/><line x1="490" y1="58" x2="490" y2="120"/></g><g font-family="inherit" font-size="19" font-weight="700" text-anchor="middle"><text x="120" y="50" fill="#F2C14E">can</text><text x="215" y="32" fill="#F2C14E">may</text><text x="310" y="50" fill="#F2C14E">must</text><text x="405" y="32" fill="#F2C14E">will</text><text x="490" y="50" fill="#F2C14E">need</text></g><g font-size="13" fill="currentColor" opacity=".8" text-anchor="middle"><text x="300" y="138">en suspens : l\'action n\'a pas encore touché la ligne</text></g></svg><em>I <b>can</b> swim. (une capacité, pas une baignade) · You <b>must</b> sign. (la signature n\'a pas encore eu lieu)</em>'],
    ['Les modaux sont des pourcentages', 'Chaque modal indique la chance qu\'une chose arrive. Les chiffres sont une image pour retenir, pas une règle de grammaire.', '<em>can\'t 0 % · might 30 % · could 40 % · may 50 % · should 70 % · will 90 % · must 95 %</em>'],
    ['Pas conjugué, pas validé', 'Un modal ne prend jamais de -s ni de to, et le verbe qui le suit reste nu.', '<em>She can speak. (pas : she cans, can to speak)</em>'],
    ['Must : deux usages', 'Il exprime soit l\'obligation (« il faut »), soit une déduction presque certaine, autour de 95 %.', '<em>You must wear a badge. · He must be tired, he worked all night.</em>'],
    ['Must ou have to', 'Avec must, l\'obligation vient de vous ; avec have to, elle vient de l\'extérieur. À la forme négative, don\'t have to veut dire « pas obligé » et mustn\'t veut dire « interdit ».', '<em>I have to work on Saturday. · You don\'t have to come. · You mustn\'t smoke here.</em>'],
    ['Should = le conseil', 'Environ 70 % : ce qui devrait se passer, ou ce qu\'on recommande.', '<em>You should call the client today.</em>'],
    ['Need : le besoin', 'Need se conjugue le plus souvent comme un verbe ordinaire (need to + verbe). Il ne devient modal qu\'à la forme négative : needn\'t, « pas besoin », comme don\'t have to.', '<em>I <b>need to</b> call him. · You <b>needn\'t</b> come. = You <b>don\'t need to</b> come. · Do I <b>need to</b> sign?</em>'],
    ['Shall : réservé au service', 'Shall est devenu rare et très formel. Il survit surtout là où l\'on sert un client, à l\'hôtel, au restaurant ou dans le luxe. Ailleurs, pour proposer, dites <em>Should I… ?</em> ou <em>Let\'s…</em>, et pour le futur, will.', '<em>Shall I take your coat, madam? (à l\'hôtel) · Should I open the window? · Let\'s start.</em>'],
    ['Can, could : la capacité', 'Can veut dire « je sais » ou « je peux maintenant ». Could, c\'est can + -ed : au passé, ou pour être plus poli. Même logique, par curiosité : should = shall + -ed, et would = will + -ed.', '<em>I can speak Italian. · Could you repeat, please?</em>']
  ],
  controle: [
    ['Combien de chances donne <em>might</em> ?', ['Environ 30 %', 'Environ 90 %', '0 %'], 0, 'Carte 1.'],
    ['<em>She ___ speak four languages.</em>', ['cans', 'can', 'can to'], 1, 'Carte 2 : jamais de -s, jamais de to.'],
    ['<em>You ___ come if you don\'t want to.</em>', ['mustn\'t', 'don\'t have to', 'can\'t'], 1, 'Carte 4 : pas obligé.']
  ],
  vitre: {
    type: 'modaux', titre: 'Faites monter la barre.', consigne: 'Pour chaque phrase, choisissez le modal qui correspond à la chance visée. La barre affiche son pourcentage.',
    modaux: [['can\'t', 0], ['might', 30], ['could', 40], ['may', 50], ['should', 70], ['will', 90], ['must', 95]],
    items: [
      { cible: '30 %', avant: 'I', bon: 'might', apres: 'come to the dinner, but I\'m not sure.', code: '30 %', note: 'Might : possible, sans plus.' },
      { cible: '90 %', avant: 'The delivery', bon: 'will', apres: 'arrive tomorrow.', code: '90 %', note: 'Will : quasi certain.' },
      { cible: '0 %', avant: 'That', bon: 'can\'t', apres: 'be true. I saw him this morning.', code: '0 %', note: 'Can\'t : impossible.' },
      { cible: '70 %', avant: 'You', bon: 'should', apres: 'call him before noon.', code: '70 %', note: 'Should : le conseil, ce qui devrait arriver.' },
      { cible: '95 %', avant: 'She hasn\'t slept. She', bon: 'must', apres: 'be exhausted.', code: '95 %', note: 'Must : la déduction presque sûre.' },
      { cible: '50 %', avant: 'It', bon: 'may', apres: 'rain this afternoon.', code: '50 %', note: 'May : une chance sur deux.' }
    ]
  },
  ecoute: {
    intro: 'Ben laisse un message vocal à Lily pour fixer un rendez-vous, alors que rien n\'est sûr.',
    lignes: [
      ['Ben', "Hi Lily, Ben here. Can we meet on Thursday? The client {might|30 %} come too."],
      ['Ben', "I know you {have to|obligation} see the director at ten, so we {should|70 %} meet in the afternoon."],
      ['Ben', "Two o'clock {could|40 %} work, right? Text me."],
      ['Ben', "{I'll|90 %} book the room. And this time, I {mustn't|interdit} forget the contract!"],
      ['Ben', "Don't worry, it {must|95 %} be on my desk somewhere."]
    ],
    q: [
      ['Le client viendra-t-il jeudi ?', ['Sûrement', 'Peut-être, sans plus', 'Non'], 1],
      ['Pourquoi pas le matin ?', ['Lily doit voir le directeur', 'La salle est prise', 'Ben est absent'], 0],
      ['Qui réserve la salle ?', ['Ben', 'Lily', 'Le client'], 0]
    ]
  },
  franc: "La plupart des francophones répondent « maybe » à tout. Du coup, tout sonne pareil, ni vraiment sûr ni vraiment prudent. Les modaux sont ce réglage fin qu'on ne vous a jamais vraiment donné.",
  mecanisme: ["Pourquoi tout devient « maybe »", "En français, pouvoir et devoir font presque tout le travail, et le conditionnel ajoute la nuance. L'anglais répartit ce travail sur plusieurs mots, chacun avec son pourcentage. Quand on ne les a pas, on se rabat sur maybe, et tout finit par sonner pareil.", "<em>Il doit être fatigué → He must be tired. · Il doit partir → He has to leave.</em>"],
  racine: ["Might est aussi un nom", "<em>Might</em> veut aussi dire la force, la puissance. Les modaux viennent de vieux verbes qui disaient le pouvoir, la permission, l'obligation. Ils ont perdu leurs terminaisons en route : c'est pour ça qu'ils ne prennent jamais de -s.", "<em>with all my might : de toutes mes forces</em>"],
  placer: [["You should book early.", "T0", "should", "Should parle depuis maintenant : un conseil, en suspens au-dessus de T0."], ["It might rain tomorrow.", "T+1", "may + -ed", "Tomorrow : T+1, avec 30 % de chances."], ["We met in 2019.", "T-1", "meet + -ed", "Met = meet + -ed."]],
  catch: ["Jamais de to après un modal", "Un modal se suffit à lui-même : ni -s, ni to.", "<em><s>I must to go.</s> → I must go.</em>"],
  machine: {"sujets": ["I", "She", "They"], "verbe": ["call", "calls", "called", "called", "calling"], "comp": {"pro": "the client", "hotel": "the guest", "luxe": "the client", "tour": "the group", "immo": "the buyer"}, "frc": {"pro": "le client", "hotel": "le client", "luxe": "la cliente", "tour": "le groupe", "immo": "l'acheteur"}, "cibles": [{"fr": "Je peux appeler {c}.", "etat": {"sujet": "I", "modal": "can"}, "ok": "Can, puis le verbe nu."}, {"fr": "Elle devrait appeler {c}.", "etat": {"sujet": "She", "modal": "should"}, "ok": "Should : un conseil, environ 70 %.", "indice": "Un conseil : should."}, {"fr": "Il se peut qu'ils appellent {c}. (une chance sur deux)", "etat": {"sujet": "They", "modal": "may"}, "ok": "May : environ 50 %."}, {"fr": "Elle doit appeler {c}.", "etat": {"sujet": "She", "modal": "must"}, "ok": "Must : l'obligation."}, {"fr": "Ils pourraient appeler {c}. (peu probable)", "etat": {"sujet": "They", "modal": "may", "t": "ed"}, "ok": "Might = may + -ed : environ 30 %."}]},
  code: [
    {"t": "traduire", "fr": "Vous devriez réserver tôt.", "bon": ["You should book early", "You should book in advance", "You should reserve early"], "code": "should", "faux": ["must", "will + -ed"], "ok": "Should : un conseil, environ 70 %.", "indice": "Un conseil, pas une obligation."},
    {"t": "traduire", "fr": "Il se peut qu'elle vienne.", "bon": ["She may come", "She might come"], "code": "may", "faux": ["will", "must"], "ok": "May : une chance sur deux. Jamais de -s, jamais de to.", "indice": "Ni certain, ni exclu."},
    { t: 'qcm', q: '<em>I ___ help you</em> (je le ferai, c\'est sûr).', ch: ['might', 'will', 'should'], b: 1, ex: 'Sûr : will, 90 %.' },
    { t: 'qcm', q: '<em>I ___ help you</em> (je devrais, c\'est conseillé).', ch: ['should', 'must', 'can\'t'], b: 0, ex: 'Le conseil : should.' },
    { t: 'qcm', q: '<em>I ___ help you</em> (c\'est impossible).', ch: ['may', 'can\'t', 'could'], b: 1, ex: 'Impossible : can\'t.' },
    { t: 'trou', avant: 'Employees', apres: 'wear a badge. It\'s the rule. (obligation, la règle)', bon: ['have to', 'must'], ex: 'Une règle : have to (ou must).' },
    { t: 'erreur', mots: ['She', 'cans', 'drive', 'a', 'bus.'], faux: 1, bon: 'can', ex: 'Pas conjugué, pas validé : jamais de -s sur un modal.' },
    { t: 'erreur', mots: ['You', 'must', 'to', 'sign', 'here.'], faux: 2, bon: '', ok: 'Exact : <em>You must sign here.</em> Jamais de to après un modal.', ex: 'Cherchez le mot en trop après le modal.' },
    { t: 'ordre', blocs: ['Could you', 'send me', 'the file,', 'please?'], ex: 'Could, puis le sujet : une demande polie.' },
    { t: 'trou', avant: 'He isn\'t answering. He', apres: 'be in a meeting. (déduction, 95 %)', bon: ['must'], ex: 'Déduction presque sûre : must.' },
    { t: 'qcm', q: '<em>You ___ bring anything. We have everything.</em> (pas besoin)', ch: ['needn\'t', 'mustn\'t', 'can\'t'], b: 0, ex: 'Pas besoin : needn\'t. Mustn\'t voudrait dire « interdit ».' },
    { t: 'trou', avant: 'I', apres: 'call the bank before Friday. (j\'en ai besoin)', bon: ['need to', 'have to'], ex: 'Need to + verbe : le besoin, au quotidien.' }
  ],
  version: {
    titre: 'Sûr, possible, impossible.', min: 4,
    consigne: 'Écrivez 4 à 6 phrases sur votre année : une chose sûre (will), une chose possible (might ou may), un conseil que vous vous donnez (should) et une obligation (have to).',
    exemple: 'This year, I will improve my English. I might change jobs. I should take more holidays. I have to finish a big project in June.',
    relance: 'What is sure, possible or obligatoire for you cette année ? Show me your modals.'
  },
  lamantin: {
    role: 'un nouveau collègue qui demande conseil',
    questions: ['Hi {prenom}! It\'s my first week. What should I do first?', 'What do I have to wear?', 'Can I leave early on Fridays?', 'Do you think the boss might give me a day off next month?', 'What mustn\'t I forget?']
  },
  fluidite: 'Donnez trois conseils à un nouveau collègue, avec should, have to et mustn\'t. Une première fois en 90 secondes, puis en 60, puis en 45.',
  intro: {"programme": ["Les modaux : can, could, should, must, might, have to.", "Nuancer de la certitude au simple possible.", "Pas de to, pas de -s : la règle commune à tous les modaux."], "technique": {"nom": "L'effet de génération", "comment": "Inventez vos propres phrases avec chaque modal, sur votre travail, au lieu de lire celles des autres. Ce qu'on fabrique soi-même se retient mieux que ce qu'on lit.", "source": "Slamecka et Graf, <em>Journal of Experimental Psychology</em>, 1978."}, "livre": {"titre": "How to Win Friends and Influence People", "auteur": "Dale Carnegie", "annee": "1936", "pourquoi": "Le classique des relations humaines, tout en conseils : should, must, can, don't, à chaque page.", "astuce": "Relevez cinq conseils et classez-les : obligation, conseil ou possibilité."}},
  plusloin: {"citation": {"en": "Ask not what your country <b>can</b> do for you – ask what you <b>can</b> do for your country.", "fr": "« Ne demandez pas ce que votre pays peut faire pour vous, demandez ce que vous pouvez faire pour votre pays. »", "auteur": "John F. Kennedy, discours d'investiture, 20 janvier 1961", "code": "<em>can</em> : un modal. Pas de to, pas de -s, le verbe suit tel quel (<em>can do</em>)."}, "ecoute": {"titre": "Making a decision", "source": "British Council", "niveau": "B1", "url": "https://learnenglish.britishcouncil.org/free-resources/listening/b1/making-decision", "trans": 1, "pourquoi": "Une équipe fixe le calendrier d'un projet : <em>I think we should first be clear… then we can discuss… we need to be flexible.</em>"}, "mots": [["to book the room", "réserver la salle"], ["to text someone", "envoyer un SMS à quelqu'un"], ["a badge", "un badge"], ["to wear", "porter (un vêtement, un badge)"], ["to sign", "signer"], ["might", "peut-être (environ 30 %)"], ["have to", "être obligé de"], ["mustn't", "interdit de"]]},
  retenir: 'Un modal tient l\'action en suspens, au-dessus de la Courbe, et donne un pourcentage : <b>can\'t 0 · might 30 · may 50 · should 70 · will 90 · must 95</b>. Needn\'t veut dire « pas besoin ». Jamais de -s, jamais de to : un modal ne se conjugue pas.',
  suite: 'Module 9 · Empiler les briques'
};

/* ---------- parcours adaptatif ---------- */
(function(M){
  [ 'Moins d\'une chance sur deux.', '', '' ].forEach((a, i) => { if (M.controle[i]) M.controle[i][4] = a; });
  M.controle[1][4] = 'Un modal ne prend jamais de -s ni de to.'; M.controle[2][4] = 'Pas obligé, ce n\'est pas interdit.';
  M.nuances = [
    ['Mustn\'t ≠ don\'t have to', 'Mustn\'t veut dire « interdit », don\'t have to « pas obligé ». La confusion peut coûter cher.', '<em>You <b>mustn\'t</b> park here. (interdit) · You <b>don\'t have to</b> come. (libre à vous)</em>'],
    ['Could have + -en : ce qui aurait pu', 'Un modal suivi de have + -en regarde vers le passé : ce qui était possible, conseillé ou presque certain.', '<em>You <b>could have</b> called! · He <b>must have</b> forgotten. · I <b>should have</b> left earlier.</em>'],
    ['Be able to : quand can ne suffit pas', 'Can n\'a ni futur ni forme en have + -en. Be able to prend alors le relais.', '<em>I\'ll <b>be able to</b> help you tomorrow. · I\'ve never been able to swim.</em>'],
    ['May pour la permission, en version polie', 'May I…? est plus formel que Can I…?, parfait à l\'hôtel, en boutique ou face à un client.', '<em><b>May</b> I take your coat? · <b>May</b> I help you?</em>'],
    ['Ought to = should, en plus solennel', 'Il a le même sens que should, en plus rare à l\'oral. Utile à reconnaître à l\'écrit.', '<em>You <b>ought to</b> apologize.</em>']
  ];
  M.expert = { "titre": "Les modaux, terrain glissant.", "items": [ [ "<em>Visitors ___ smoke inside the building. It's forbidden.</em>", [ "don't have to", "might not", "mustn't" ], 2, "Interdit : mustn't. Don't have to voudrait dire « pas obligé »." ], [ "<em>He didn't answer my call. He ___ asleep.</em>", [ "must be", "must have been", "should have" ], 1, "Une déduction sur le passé : must have + -en." ], [ "<em>I ___ you earlier. I'm sorry.</em>", [ "should have called", "should call", "must call" ], 0, "Un regret : should have + -en." ], [ "<em>Next year, I hope I ___ speak English fluently.</em>", [ "can", "could", "will be able to" ], 2, "Can n'a pas de futur : will be able to." ], [ "<em>___ I take your coat, madam?</em>", [ "Must", "May", "Should" ], 1, "May I… ? : la permission, version polie." ], [ "<em>We ___ hurry. The meeting doesn't start until 10.</em>", [ "don't have to", "mustn't", "can't" ], 0, "Pas d'urgence : don't have to." ] ] };
})(window.MOD);

/* ---------- lecture ---------- */
window.MOD.lecture = {
 "titre": "Le règlement de l'immeuble.",
 "tete": "De : Reception · Objet : Welcome to the building",
 "texte": "Dear visitor,\n\nA few rules before your visit.\n\nAll visitors {must sign|must} in at reception. You {don't have to|do + -s ; not} wear your badge in the café, but you {mustn't enter|must ; not} the offices without it.\n\nYou {can park|can} in the underground car park, but it {might be|may + -ed} full after 9 am. If you{'re coming|be + -s + -ing} for a meeting, you {should arrive|should} ten minutes early. The lifts {may be|may} slow at lunchtime.\n\nKind regards,\nThe reception team",
 "q": [
  [
   "Le badge dans le café, c'est…",
   [
    "Interdit",
    "Obligatoire",
    "Pas obligatoire"
   ],
   2,
   "« You don't have to wear your badge in the café » : pas obligé."
  ],
  [
   "Que conseille-t-on pour une réunion ?",
   [
    "Arriver dix minutes en avance",
    "Se garer au sous-sol",
    "Éviter les ascenseurs"
   ],
   0,
   "« you should arrive ten minutes early »"
  ],
  [
   "<em>it might be full</em> : combien de chances ?",
   [
    "Environ 95 %",
    "Environ 30 %",
    "0 %"
   ],
   1,
   "Might : possible, sans plus."
  ]
 ]
};
