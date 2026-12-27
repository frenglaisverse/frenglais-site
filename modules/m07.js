window.MOD = {
  n: 7, arc: 2, titre: 'T+1, l\'éléphant dans la pièce',
  objectif: 'À la fin de ce module, vous saurez parler de vos projets, faire une promesse et prendre une décision, en choisissant entre will et going to.',
  rappel: [
    ['<em>When I arrived, he ___.</em>', ['had left', 'has left', 'leaves'], 0, 'Module 6.'],
    ['<em>I ___ never ___ to Tokyo.</em>', ['have / been', 'did / go', 'am / going'], 0, 'Module 5 : un bilan de vie.'],
    ['<em>She ___ right now.</em>', ['works', 'is working', 'worked'], 1, 'Module 4.']
  ],
  choc: {
    visuel: 'clignotant',
    titre: 'Le futur n\'existe pas.',
    enigme: 'L\'anglais n\'a pas de terminaison du futur, rien qui ressemble à notre « -ra ». Comment parle-t-il de demain, alors ?',
    reponse: 'Il en parle depuis T0, en regardant devant lui. <b>Will</b> est un verbe au présent : la décision se prend maintenant. <b>Going to</b> ressemble à un clignotant déjà allumé : c\'est prévu, et ça se voit.'
  },
  cartes: [
    ['T+1 se dit depuis T0', 'Will et be going to sont des outils du présent tournés vers l\'avant.', '<em>I <b>will</b> call you. · I\'m <b>going to</b> call you.</em>'],
    ['WILL = le coup de volant', 'Pour une décision prise sur le moment, une promesse ou une prédiction. Will + verbe nu, quel que soit le sujet.', '<em>The phone is ringing. I\'ll get it! · I will help you.</em>'],
    ['GOING TO = le clignotant', 'Pour un projet déjà décidé, ou quand on voit les signes arriver. Be porte le code.', '<em>We\'re going to open a new shop in May. · Look at the sky, it\'s going to rain.</em>'],
    ['Jamais de -s, jamais de to', 'Will ne prend ni -s ni to : will + verbe nu.', '<em>She will come. (pas : she wills come, will to come)</em>'],
    ['Le futur proche du planning', 'Pour un rendez-vous déjà fixé, l\'anglais filme la scène : be + -ing.', '<em>I\'m meeting the client tomorrow at 10.</em>'],
    ['Will a aussi un code -ed', 'Will + -ed donne would. Going to recule de la même façon : was going to. Nous y reviendrons au module 23.', '<em>I was going to call you, but I forgot.</em>']
  ],
  controle: [
    ['<em>— It\'s cold in here. — I ___ close the window.</em>', ['\'ll', '\'m going to', 'close'], 0, 'Carte 2 : décision sur le moment.'],
    ['<em>We ___ renovate the lobby next year. It\'s in the budget.</em>', ['will', 'are going to', 'renovate'], 1, 'Carte 3 : déjà décidé.'],
    ['<em>She will ___ tomorrow.</em>', ['comes', 'to come', 'come'], 2, 'Carte 4 : will + verbe nu.']
  ],
  vitre: {
    type: 'choix', titre: 'Clignotant ou coup de volant ?', consigne: 'Choisissez entre will et going to.',
    items: [
      { avant: '— The printer is broken. — OK, I', options: ['\'ll call', '\'m going to call'], bon: 0, apres: 'the technician.', code: 'will', note: 'Décision prise à l\'instant.' },
      { avant: 'I bought the tickets. We', options: ['are going to visit', 'will visit'], bon: 0, apres: 'London in June.', code: 'be + going to', note: 'Les billets sont achetés : c\'est prévu.' },
      { avant: 'Don\'t worry, I', options: ['will send', 'am going to sending'], bon: 0, apres: 'it today. I promise.', code: 'will', note: 'Une promesse.' },
      { avant: 'Look at those clouds. It', options: ['is going to rain', 'will raining'], bon: 0, apres: '.', code: 'be + -s + going to', note: 'On voit le signe.' },
      { avant: 'I', options: ['am meeting', 'meet'], bon: 0, apres: 'the director tomorrow at 9.', code: 'be + -ing', note: 'Un rendez-vous fixé : on filme.' }
    ]
  },
  ecoute: {
    intro: 'Lundi matin, Paul laisse un message vocal à Kate avec le programme de la semaine et une urgence.',
    lignes: [
      ['Paul', "Hi Kate, Paul here. Quick update: this week {we're going to prepare|be + going to} the spring event."],
      ['Paul', "{I'm meeting|be + -s + -ing} the caterer on Tuesday, and {I'm going to visit|be + going to} the venue on Thursday."],
      ['Paul', "Oh, and a client {has just written|have + -s + -en}. He wants a quote today."],
      ['Paul', "No worries, {I'll do|will} it right after the meeting."],
      ['Paul', "Can you call him to confirm? Thanks! {I'll send|will} you the quote by six."]
    ],
    q: [
      ['Qui rencontre le traiteur mardi ?', ['Kate', 'Paul', 'Le client'], 1],
      ['Quelle nouvelle annonce Paul ?', ['Un client demande un devis', 'Le lieu ferme', 'Paul annule'], 0],
      ['Paul fera le devis…', ['demain', 'après la réunion', 'jeudi'], 1]
    ]
  },
  franc: "On vous a appris que l'anglais avait un futur. Il n'en a pas : il n'a que deux temps, -s et -ed. Will est un modal, comme can, qui exprime une probabilité d'environ 90 %. Vu sous cet angle, parler de demain devient beaucoup plus simple.",
  mecanisme: ["Pourquoi vous écrivez « she will comes »", "Le français a une vraie terminaison du futur, « -ra ». Par réflexe, vous cherchez à marquer le verbe, et vous ajoutez un -s ou un to. En anglais, le futur ne touche pas au verbe : will fait tout le travail et le verbe reste nu.", "<em>Elle viendra → She will come.</em>"],
  racine: ["D'où vient will ?", "Du vieil anglais <em>willan</em> : vouloir. « I will go », c'était d'abord « je veux aller ». D'où son sens de décision prise maintenant, et de promesse.", "<em>willan (vouloir) → will</em>"],
  nobody: ["Will ou going to ?", "Dans beaucoup de phrases, les deux formes passent : « It will rain » et « It's going to rain » seront compris de la même façon. La différence compte surtout pour une décision prise sur le moment, où l'on dit will.", "<em>It will rain. · It's going to rain. → on vous comprend.</em>"],
  placer: [["I will call you tomorrow.", "T+1", "will", "Will : T+1."], ["They are going to open a shop.", "T+1", "be + going to", "Going to : le projet est déjà décidé."], ["She had left before the end.", "T-2", "have + -ed + -en", "Had + -en : T-2."]],
  catch: ["Will n'aime ni le -s ni le to", "Après will, le verbe reste nu, sans exception.", "<em><s>She will comes.</s> <s>She will to come.</s> → She will come.</em>"],
  machine: {"sujets": ["I", "She", "They"], "verbe": ["call", "calls", "called", "called", "calling"], "comp": {"pro": "the client", "hotel": "the guest", "luxe": "the client", "tour": "the group", "immo": "the buyer"}, "frc": {"pro": "le client", "hotel": "le client", "luxe": "la cliente", "tour": "le groupe", "immo": "l'acheteur"}, "cibles": [{"fr": "J'appellerai {c} demain.", "etat": {"sujet": "I", "modal": "will"}, "ok": "Will, puis le verbe nu."}, {"fr": "Elle appellera {c}.", "etat": {"sujet": "She", "modal": "will"}, "ok": "Pas de -s après will, même avec she."}, {"fr": "Ils n'appelleront pas {c}.", "etat": {"sujet": "They", "modal": "will", "forme": "neg"}, "ok": "Will not, souvent dit won't."}, {"fr": "Est-ce qu'elle appellera {c} ?", "etat": {"sujet": "She", "modal": "will", "forme": "q"}, "ok": "Will passe devant."}, {"fr": "Elle sera en train d'appeler {c}. (demain à 10 h)", "etat": {"sujet": "She", "modal": "will", "be": true}, "ok": "Will + be + -ing : en cours, mais à T+1.", "indice": "En cours, demain : la brique be + -ing se pose sur will."}]},
  code: [
    {"t": "traduire", "fr": "Je vous rappelle demain, promis.", "bon": ["I'll call you back tomorrow, I promise", "I will call you back tomorrow, I promise", "I'll call you back tomorrow", "I will call you back tomorrow", "I'll call you tomorrow, I promise", "I'll call you tomorrow"], "code": "will", "faux": ["be + going to", "-s"], "ok": "Une promesse prise maintenant : will.", "indice": "Une décision du moment, une promesse : will."},
    {"t": "traduire", "fr": "Nous allons ouvrir un deuxième bureau.", "bon": ["We are going to open a second office", "We're going to open a second office"], "code": "be + going to", "faux": ["will", "be + -s + -ing"], "ok": "Le projet est déjà décidé : going to.", "indice": "Le clignotant est déjà mis."},
    { t: 'trou', avant: 'I\'m hungry. I think I', apres: 'a sandwich. (have)', bon: ['\'ll have', 'will have'], ex: 'Décision sur le moment : will.' },
    { t: 'trou', avant: 'They', apres: 'married in June. It\'s all organized. (get)', bon: ['are going to get', '\'re going to get', 'are getting'], ex: 'C\'est prévu : going to (ou be + -ing).' },
    { t: 'qcm', q: 'She ___ the report tomorrow.', ch: ['will finish', 'will finishes', 'will to finish'], b: 0, ex: 'Will + verbe nu.' },
    { t: 'qcm', q: 'I was going to call you, but…', ch: ['…I forgot.', '…I will forget.', '…I forget.'], b: 0, ex: 'Was going to : un projet passé qui ne s\'est pas fait.' },
    { t: 'erreur', mots: ['He', 'will', 'arrives', 'at', 'noon.'], faux: 2, bon: 'arrive', ex: 'Après will, le verbe reste nu.' },
    { t: 'ordre', blocs: ['We', 'are going to', 'hire', 'two new people.'], ex: 'Qui ? Going to ? Fait quoi ?' },
    { t: 'trou', avant: 'Don\'t worry, I', apres: 'anybody. (not / tell)', bon: ['won\'t tell', 'will not tell'], ex: 'Une promesse négative : won\'t.' }
  ],
  version: {
    titre: 'Vos projets.', min: 4,
    consigne: 'Écrivez 4 à 6 phrases : un projet déjà décidé (going to), un rendez-vous fixé (be + -ing), une promesse (will) et une prédiction sur votre métier.',
    exemple: 'Next month, I am going to visit a new hotel in Nice. On Friday, I am meeting my manager. I will finish this training. I think tourism will grow next year.',
    relance: 'Your plans! Parlez-moi de vos projets, avec will et going to.'
  },
  lamantin: {
    role: 'votre responsable, lors d\'un entretien annuel',
    questions: ['Hi {prenom}. What are you going to do next year?', 'What will you change in your work?', 'Are you meeting any important clients soon?', 'What do you think will happen in your sector?', 'What will you do this weekend?']
  },
  fluidite: 'Présentez votre plan pour le mois prochain. Une première fois en 90 secondes, puis en 60, puis en 45.',
  intro: {"programme": ["T+1 : will pour la décision et la promesse, going to pour le projet déjà prévu.", "Le présent en -ing pour un rendez-vous fixé.", "Parler de vos projets professionnels sans hésiter."], "technique": {"nom": "Le « si… alors » (intention de mise en œuvre)", "comment": "Écrivez votre plan en anglais : <em>When I finish lunch, I will do ten minutes of English.</em> Un plan précis, lié à un moment, augmente nettement les chances de passer à l'acte. Et c'est du will.", "source": "Gollwitzer, <em>American Psychologist</em>, 1999."}, "livre": {"titre": "Atomic Habits", "auteur": "James Clear", "annee": "2018", "pourquoi": "Un livre sur les petites habitudes, écrit comme une promesse au lecteur : will, going to et les projections (<em>if you…, you'll…</em>) à chaque chapitre.", "astuce": "Notez trois phrases en will qui décrivent ce que vous allez changer."}},
  plusloin: {"citation": {"en": "I<b>'ll</b> be back.", "fr": "« Je reviendrai. »", "auteur": "Arnold Schwarzenegger dans <em>The Terminator</em>, 1984", "code": "<em>'ll</em> = will. T+1 : une décision, une promesse, dite au moment où on la prend."}, "ecoute": {"titre": "Changing a meeting time", "source": "British Council", "niveau": "A2", "url": "https://learnenglish.britishcouncil.org/free-resources/listening/a2/changing-meeting-time", "trans": 1, "pourquoi": "Deux collègues déplacent une réunion. À la fin : <em>I'll send an email to everyone.</em> Le will de la décision prise sur le moment."}, "mots": [["a caterer", "un traiteur"], ["the venue", "le lieu de l'événement"], ["a quote", "un devis (pas une citation)"], ["to confirm", "confirmer"], ["an event", "un événement"], ["right after", "juste après"], ["by six", "avant 18 h, au plus tard à 18 h"], ["to promise", "promettre"]]},
  retenir: 'On parle du futur depuis T0. <b>Will</b> sert à la décision du moment et à la promesse, <b>going to</b> au projet déjà engagé, comme un clignotant allumé.',
  suite: 'Module 8 · Les modaux'
};

/* ---------- parcours adaptatif ---------- */
(function(M){
  [ 'L\'imprimante vient de tomber en panne : la décision se prend maintenant.', 'Les billets sont achetés : c\'est déjà prévu.', 'I promise : une promesse.', 'Les nuages : on voit le signe.', 'Un rendez-vous fixé dans l\'agenda.' ].forEach((a, i) => { if (M.vitre.items[i]) M.vitre.items[i].aide = a; });
  [ 'La décision se prend à l\'instant.', 'C\'est dans le budget : déjà décidé.', 'Après will, le verbe reste…' ].forEach((a, i) => { if (M.controle[i]) M.controle[i][4] = a; });
  M.nuances = [
    ['Will pour proposer, should pour demander', 'I\'ll carry that for you est une offre. Should I open the window? demande l\'avis de l\'autre. Shall I… ? existe encore, surtout dans l\'hôtellerie et le luxe, mais il reste rare et très formel ; inutile de le chercher.', '<em>I\'ll help you. · <b>Should</b> I call a taxi?</em>'],
    ['Après when et if, pas de will', 'Dans une phrase avec when, if ou as soon as, la partie « quand » reste à T0, même si elle parle de demain.', '<em>I\'ll call you <b>when</b> I <b>arrive</b>. (pas : when I will arrive)</em>'],
    ['Won\'t : le refus', 'Won\'t peut aussi exprimer un refus, même de la part d\'une machine.', '<em>The car <b>won\'t</b> start. · He won\'t listen.</em>'],
    ['Will be + -ing : le futur en cours', 'Pour dire ce qui sera en train de se passer à un moment de demain.', '<em>This time tomorrow, I\'<b>ll be flying</b> to Miami.</em>'],
    ['Will have + -en : le bilan du futur', 'Pour ce qui sera déjà fait à un moment de l\'avenir.', '<em>By Friday, we\'<b>ll have finished</b> the project.</em>']
  ];
  M.expert = { "titre": "T+1, terrain glissant.", "items": [ [ "<em>I'll call you as soon as I ___ at the hotel.</em>", [ "will arrive", "arrive", "am going to arrive" ], 1, "Après as soon as, when, if : T0, même pour demain." ], [ "<em>— These bags are heavy. — ___ I help you?</em>", [ "Can", "Will", "Am going to" ], 0, "Can I… ? : on propose son aide en demandant. (Shall I… ? existe, surtout dans l\'hôtellerie, mais il est devenu rare.)" ], [ "<em>By the end of the year, we ___ 500 clients.</em>", [ "will train", "are training", "will have trained" ], 2, "By the end of : ce qui sera déjà fait. Will have + -en." ], [ "<em>This time next week, I ___ on a beach.</em>", [ "will lie", "will be lying", "am lying" ], 1, "En cours à un moment de demain : will be + -ing." ], [ "<em>My laptop ___ turn on. I've tried everything.</em>", [ "won't", "doesn't going to", "will not to" ], 0, "Won't : le refus, même pour une machine." ], [ "<em>She's pregnant. She ___ have a baby in March.</em>", [ "will", "shall", "is going to" ], 2, "Le signe est là, c'est prévu : going to." ] ] };
})(window.MOD);

/* ---------- lecture ---------- */
window.MOD.lecture = {
 "titre": "Le programme de la semaine.",
 "tete": "De : Kate · Objet : Next week's conference",
 "texte": "Hi all,\n\nHere{'s|be + -s} the plan.\n\nOn Monday, we{'re meeting|be + -s + -ing} the caterer at 10. On Tuesday, Paul {is going to visit|be + going to} the venue and check the screens. The guests {will arrive|will} on Thursday morning, and I{'ll send|will} you the final list tomorrow.\n\nDon't worry about the weather: the forecast {says|-s} it{'s going to be|be + going to} sunny all week.\n\nIf there{'s|be + -s} a problem, I{'ll call|will} you right away.\n\nKate",
 "q": [
  [
   "Que se passe-t-il lundi ?",
   [
    "La visite du lieu",
    "Un rendez-vous avec le traiteur",
    "L'arrivée des invités"
   ],
   1,
   "« On Monday, we're meeting the caterer »"
  ],
  [
   "Quand les invités arrivent-ils ?",
   [
    "Mardi",
    "Demain",
    "Jeudi matin"
   ],
   2,
   "« The guests will arrive on Thursday morning »"
  ],
  [
   "<em>it's going to be sunny</em> : pourquoi going to ?",
   [
    "On a un signe : la météo l'annonce",
    "Une décision prise à l'instant",
    "Une promesse"
   ],
   0,
   "Going to : le clignotant, on voit les signes."
  ]
 ]
};
