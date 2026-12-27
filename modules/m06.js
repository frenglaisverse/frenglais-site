window.MOD = {
  n: 6, arc: 1, titre: 'T-2, le passé dans le passé', exp: [{ x: 'effort2', ou: 'courbe' }],
  objectif: 'À la fin de ce module, vous saurez raconter deux événements passés dans le bon ordre, sans perdre votre interlocuteur.',
  rappel: [
    ['<em>I ___ the report. Here it is.</em>', ['have finished', 'am finishing', 'finish'], 0, 'Module 5 : le résultat est là.'],
    ['<em>She ___ when I arrived.</em>', ['was cooking', 'is cooking', 'cooks'], 0, 'Module 4 : le décor à T-1.'],
    ['<em>Did you ___ him?</em>', ['saw', 'see', 'seen'], 1, 'Module 3 : did porte le code.']
  ],
  choc: {
    visuel: 'retro',
    titre: 'Le rétroviseur dans le rétroviseur.',
    enigme: 'Vous racontez déjà quelque chose au passé (T-1). Comment parler de ce qui s\'était passé encore avant, sans tout mélanger ?',
    reponse: 'On se place à T-1 et on jette un œil dans le rétroviseur : <b>had + -en</b>. <em>When I arrived, the client had left.</em> Pour reprendre l\'image du module 5, le ciment était déjà sec quand vous êtes arrivé.'
  },
  cartes: [
    ['T-2 = avant T-1', 'Quand on raconte au passé, had + -en marque ce qui s\'est passé encore avant.', '<em>When I arrived, the meeting <b>had started</b>.</em>'],
    ['HAD = have + -ed', 'C\'est la brique du module 5, reculée d\'un cran : have devient had, quel que soit le sujet.', '<em>I had · she had · they had + finished</em>'],
    ['Deux actions, un ordre', 'Quand deux actions se suivent, la plus ancienne prend had + -en et la plus récente prend -ed.', '<em>She <b>had sent</b> the email before I <b>called</b>.</em>'],
    ['Les mots qui aident', 'When, before, after, already et by the time aident à montrer l\'ordre.', '<em>By the time we arrived, the shop had closed.</em>'],
    ['Pas toujours obligatoire', 'Quand before ou after rendent l\'ordre évident, -ed suffit souvent. Had + -en devient utile dès qu\'il faut lever le doute.', '<em>After he left, I closed the office. (clair sans had)</em>']
  ],
  controle: [
    ['<em>When I got to the station, the train ___.</em>', ['left', 'had left', 'has left'], 1, 'Carte 3 : le train est parti avant que j\'arrive.'],
    ['<em>had</em> =', ['have + -ed', 'have + -s', 'have + -en'], 0, 'Carte 2.'],
    ['Dans <em>She had called before I arrived</em>, quelle action vient en premier ?', ['L\'appel', 'Mon arrivée', 'En même temps'], 0, 'Carte 3 : had + -en = la plus ancienne.']
  ],
  vitre: {
    type: 'choix', titre: 'Laquelle vient en premier ?', consigne: 'Choisissez la bonne forme. L\'action la plus ancienne prend had + -en.',
    items: [
      { avant: 'When the guest came down, the taxi', options: ['had already left', 'already leaves'], bon: 0, apres: '.', code: 'have + -ed + -en', note: 'Le taxi est parti avant.' },
      { avant: 'I', options: ['had never seen', 'never see'], bon: 0, apres: 'snow before I moved to Canada.', code: 'have + -ed + -en', note: 'Avant le déménagement.' },
      { avant: 'She was tired because she', options: ['had worked', 'works'], bon: 0, apres: 'all night.', code: 'have + -ed + -en', note: 'Le travail vient avant la fatigue.' },
      { avant: 'After they', options: ['had signed', 'signing'], bon: 0, apres: 'the contract, we celebrated.', code: 'have + -ed + -en', note: 'D\'abord la signature.' },
      { avant: 'By the time {prenom} called, I', options: ['had finished', 'finish'], bon: 0, apres: 'the report.', code: 'have + -ed + -en', note: 'By the time : déjà fini à ce moment-là.' }
    ]
  },
  ecoute: {
    intro: 'Eric raconte à un collègue, dans un message vocal, une journée où tout s\'est enchaîné.',
    lignes: [
      ['Eric', "Hey Jon, it's Eric. Monday {was|be + -ed} crazy. When I {arrived|-ed}, the boss {had already called|have + -ed + -en} twice."],
      ['Eric', "Why? A client {had cancelled|have + -ed + -en} his booking during the night, and nobody {had seen|have + -ed + -en} the message."],
      ['Eric', "So what {did|do + -ed} I do? I {called|-ed} him."],
      ['Eric', "Turns out he {had found|have + -ed + -en} a cheaper offer."],
      ['Eric', "So I {offered|-ed} him a discount… and he {came|come + -ed} back. Not bad, huh?"]
    ],
    q: [
      ['Qu\'avait fait le patron quand Eric est arrivé ?', ['Il avait appelé deux fois', 'Il était parti', 'Il avait annulé'], 0],
      ['Pourquoi le client avait-il annulé ?', ['Il était malade', 'Il avait trouvé moins cher', 'Il n\'avait pas reçu de message'], 1],
      ['Comment l\'histoire se termine ?', ['Le client revient', 'Le client part', 'Le patron se fâche'], 0]
    ]
  },
  mecanisme: ["Pourquoi le plus-que-parfait vous échappe", "À l'oral, le français s'en passe volontiers : on raconte dans l'ordre et tout le monde suit. L'anglais, dès qu'on raconte dans le désordre, a besoin de had pour remettre les événements à leur place, sinon l'auditeur ne sait plus ce qui est arrivé en premier.", "<em>When I arrived, the client left. (il part à mon arrivée) · … had left. (il était déjà parti)</em>"],
  franc: "Le plus-que-parfait traîne une réputation de temps « compliqué », réservé aux bons élèves. Il s'agit pourtant de la brique du module 5, simplement reculée d'un cran. Si vous avez compris have + -en, vous avez déjà compris had + -en.",
  placer: [["When I arrived, the meeting had started.", "T-2", "have + -ed + -en", "Had + -en : avant un autre passé."], ["He has lost his keys.", "T-1", "have + -s + -en", "Has + -en : T-1, tourné vers maintenant."], ["I work from home on Fridays.", "T0", "-s invisible", "Une habitude : T0."]],
  catch: ["Pas de T-2 sans T-1", "Had + -en n'a de sens que s'il existe un autre moment passé pour lui servir de repère. Sans ce repère, on reste à -ed.", "<em><s>I had visited Rome.</s> (seul) → I visited Rome.</em>"],
  machine: {"sujets": ["I", "She", "They"], "verbe": ["call", "calls", "called", "called", "calling"], "comp": {"pro": "the client", "hotel": "the guest", "luxe": "the client", "tour": "the group", "immo": "the buyer"}, "frc": {"pro": "le client", "hotel": "le client", "luxe": "la cliente", "tour": "le groupe", "immo": "l'acheteur"}, "cibles": [{"fr": "Elle avait appelé {c}. (avant la réunion)", "etat": {"sujet": "She", "t": "ed", "have": true}, "ok": "Had + -en : un passé avant un autre passé."}, {"fr": "J'avais appelé {c}. (avant votre arrivée)", "etat": {"sujet": "I", "t": "ed", "have": true}, "ok": "Had : have + -ed."}, {"fr": "Ils n'avaient pas appelé {c}.", "etat": {"sujet": "They", "t": "ed", "have": true, "forme": "neg"}}, {"fr": "Elle a appelé {c}. (c'est fait)", "etat": {"sujet": "She", "have": true}, "ok": "On remonte d'un cran : has.", "indice": "Un résultat, maintenant."}, {"fr": "Elle a appelé {c} hier.", "etat": {"sujet": "She", "t": "ed"}, "ok": "Une date : -ed. Vous avez parcouru toute la ligne."}]},
  code: [
    {"t": "traduire", "fr": "Quand je suis arrivé, le client était déjà parti.", "bon": ["When I arrived, the client had already left", "When I arrived the client had already left", "When I arrived, the customer had already left", "When I arrived the customer had already left"], "code": "have + -ed + -en", "faux": ["have + -s + -en", "-ed"], "ok": "Il est parti avant que vous arriviez : T-2.", "indice": "Qu'est-ce qui s'est passé en premier ?"},
    {"t": "traduire", "fr": "Elle n'avait jamais vu Paris.", "bon": ["She had never seen Paris"], "code": "have + -ed + -en", "faux": ["have + -s + -en", "-ed"], "ok": "Never se glisse entre had et seen.", "indice": "Jamais, avant un autre moment du passé : had + -en."},
    { t: 'trou', avant: 'When we arrived, the film', apres: '. (start)', bon: ['had started', 'had already started'], ex: 'Le film a commencé avant : had + -en.' },
    { t: 'trou', avant: 'She', apres: 'the email before the meeting. (send)', bon: ['had sent', 'sent'], ex: 'Had sent (send + -en) marque l\'ordre. Avec before, sent tout seul passe aussi.' },
    { t: 'qcm', q: 'I didn\'t recognize him. He ___ a lot.', ch: ['had changed', 'changes', 'is changing'], b: 0, ex: 'Il avait changé avant que je le voie.' },
    { t: 'qcm', q: 'They ___ dinner when we got home.', ch: ['had already eaten', 'already eat', 'have eaten'], b: 0, ex: 'Le dîner vient avant notre retour.' },
    { t: 'erreur', mots: ['When', 'I', 'called,', 'she', 'has', 'left.'], faux: 4, bon: 'had', ex: 'On raconte au passé : have recule en had.' },
    { t: 'ordre', blocs: ['By the time', 'the police arrived,', 'the thief', 'had escaped.'], ex: 'Le repère, puis l\'action la plus récente, puis la plus ancienne.' },
    { t: 'trou', avant: 'I was nervous. I', apres: 'in public before. (never / speak)', bon: ['had never spoken'], ex: 'Never + had + spoken (speak + -en).' }
  ],
  version: {
    titre: 'Une journée où tout s\'est enchaîné.', min: 4,
    consigne: 'En 4 à 6 phrases, racontez une journée de travail compliquée, avec au moins deux had + -en pour ce qui s\'était passé avant.',
    exemple: 'Last Friday was difficult. When I arrived, my colleague had already left. The client had changed the date of the event. I called him and we found a solution.',
    relance: 'Tell me : une journée où tout s\'est enchaîné. Je check vos had + -en.'
  },
  lamantin: {
    role: 'un collègue qui veut tout savoir',
    questions: ['Hey {prenom}, I heard something happened last week. What happened?', 'What had happened before you arrived?', 'Had anyone warned you?', 'What did you do then?', 'How did it end?']
  },
  fluidite: 'Racontez une anecdote de travail en commençant par la fin, puis remontez le fil. Une première fois en 90 secondes, puis en 60, puis en 45.',
  intro: {"programme": ["T-2 : le passé avant le passé, avec had + -en.", "Remettre deux événements passés dans l'ordre.", "Les mots qui l'annoncent : already, before, by the time."], "technique": {"nom": "L'entrelacement", "comment": "Ne révisez pas T-2 seul : mélangez des phrases au T-1, au T-2 et au have + -en, et choisissez le temps à chaque fois. Choisir est ce qui fixe la différence.", "source": "Rohrer et Taylor, <em>Instructional Science</em>, 2007 : les exercices mélangés font mieux retenir que les exercices groupés."}, "livre": {"titre": "The Great Gatsby", "auteur": "F. Scott Fitzgerald", "annee": "1925", "libre": true, "pourquoi": "Le narrateur raconte un été, et sans cesse le passé de Gatsby avant cet été : had + -en partout dans les retours en arrière. Court, beau, et gratuit.", "astuce": "Chapitre 4 ou 6 : chaque had + -en vous ramène plus loin dans le passé."}},
  plusloin: {"citation": {"en": "… and <b>had lived</b> nearly twenty-one years in the world with very little to distress or vex her.", "fr": "« … et avait vécu près de vingt et un ans sans presque rien qui pût la chagriner ou la contrarier. »", "auteur": "Jane Austen, <em>Emma</em>, 1815 (première phrase du roman)", "code": "<em>had lived</em> = have + -ed + -en. Le passé avant le passé : quand l'histoire commence, Emma a déjà vécu vingt et un ans sans souci."}, "ecoute": {"titre": "Learning to cook", "source": "BBC Learning English", "niveau": "intermédiaire", "url": "https://www.bbc.co.uk/learningenglish/features/learning-english-grammar/251202", "trans": 1, "pourquoi": "Deux présentateurs racontent comment ils ont appris à cuisiner, et Georgie explique had + -en avec <em>previously</em>, <em>already</em>, <em>once before</em>. Transcription et exercices offerts."}, "mots": [["to cancel", "annuler"], ["a booking", "une réservation"], ["an offer", "une offre"], ["a discount", "une remise"], ["cheaper", "moins cher"], ["It turns out…", "Il s'avère que…"], ["crazy", "dingue, très chargé"], ["nobody", "personne"]]},
  retenir: '<b>had + -en</b> regarde depuis T-1 vers T-2. C\'est la brique have + -en, reculée d\'un cran.',
  suite: 'Module 7 · T+1, l\'éléphant dans la pièce'
};

/* ---------- parcours adaptatif ---------- */
(function(M){
  [ 'Le taxi est parti avant ou après que le client descende ?', 'Jamais vu la neige… avant quel moment ?', 'Qu\'est-ce qui vient en premier : le travail ou la fatigue ?', 'D\'abord la signature, ensuite la fête.', 'By the time : à ce moment-là, c\'était déjà fait.' ].forEach((a, i) => { if (M.vitre.items[i]) M.vitre.items[i].aide = a; });
  [ 'Le train est parti avant que j\'arrive.', 'Have, reculé d\'un cran à T-1.', 'Had + -en marque l\'action la plus ancienne.' ].forEach((a, i) => { if (M.controle[i]) M.controle[i][4] = a; });
  M.nuances = [
    ['Had had : pas une faute', 'Had had existe bel et bien : had pour T-2, puis had, la forme en -en de have. Ça sonne étrange, mais c\'est parfaitement correct.', '<em>She <b>had had</b> a long day before the meeting.</em>'],
    ['Had been + -ing : la durée avant un autre passé', 'Pour une activité qui durait jusqu\'à un moment du passé, on pose be + -ing sur had + -en.', '<em>I <b>had been waiting</b> for an hour when the bus arrived.</em>'],
    ['When change le sens', 'When I arrived, she left : elle part au moment où j\'arrive. When I arrived, she had left : elle était déjà partie. Il suffit d\'un mot pour changer toute la scène.', '<em>When I arrived, she <b>left</b>. ≠ When I arrived, she <b>had left</b>.</em>'],
    ['Le regret en T-2', 'Pour dire ce qu\'on aurait aimé, l\'anglais recule d\'un cran : I wish + had + -en.', '<em>I wish I <b>had</b> known. (j\'aurais aimé savoir)</em>'],
    ['Au discours rapporté', 'Quand on rapporte ce que quelqu\'un a dit, son T-1 recule souvent en T-2.', '<em>« I lost my keys. » → She said she <b>had lost</b> her keys.</em>']
  ];
  M.expert = { "titre": "T-2, terrain glissant.", "items": [ [ "<em>When I got to the party, Sarah ___. I didn't see her at all.</em>", [ "had left", "left", "has left" ], 0, "Elle était déjà partie avant mon arrivée : had + -en." ], [ "<em>I ___ for two hours when the doctor finally called me.</em>", [ "have been waiting", "was waited", "had been waiting" ], 2, "Une durée jusqu'à un moment du passé : had been + -ing." ], [ "<em>She told me she ___ the email the day before.</em>", [ "has sent", "had sent", "sends" ], 1, "Discours rapporté : son T-1 recule en T-2." ], [ "<em>I wish I ___ about the meeting. Nobody told me!</em>", [ "had known", "knew", "have known" ], 0, "Un regret sur le passé : wish + had + -en." ], [ "Quelle phrase dit que le film avait commencé AVANT notre arrivée ?", [ "When we arrived, the film started.", "When we arrived, the film has started.", "When we arrived, the film had started." ], 2, "Had started : le film tournait déjà." ], [ "<em>By the end of the day, we ___ forty guests.</em>", [ "have checked in yesterday", "had checked in", "check in" ], 1, "By the end of : un bilan arrêté à un moment du passé." ] ] };
})(window.MOD);

/* ---------- lecture ---------- */
window.MOD.lecture = {
 "titre": "Une histoire de la réception.",
 "tete": "De : Eric · Objet : A story from the front desk",
 "texte": "Hi Jon,\n\nYou {wanted|-ed} a good story for the newsletter. Here{'s|be + -s} one.\n\nLast summer, a family {arrived|-ed} at 2 am. Their flight {had been delayed|have + -ed + -en}, and the airline {had lost|have + -ed + -en} their luggage. They {had booked|have + -ed + -en} a sea-view room, but by mistake the hotel {had given|have + -ed + -en} it to another guest.\n\nOur night manager {stayed|-ed} calm. He {found|-ed invisible} them a suite, {made|-ed invisible} hot chocolate for the kids and {called|-ed} the airport. By the time the family {woke up|-ed invisible}, their bags {had arrived|have + -ed + -en}.\n\nBest,\nEric",
 "q": [
  [
   "Pourquoi la famille est-elle arrivée si tard ?",
   [
    "Leur vol avait été retardé",
    "Ils s'étaient perdus",
    "Ils avaient raté le train"
   ],
   0,
   "« Their flight had been delayed »"
  ],
  [
   "Qu'est-ce que l'hôtel avait fait par erreur ?",
   [
    "Perdu leurs bagages",
    "Donné leur chambre à un autre client",
    "Annulé leur réservation"
   ],
   1,
   "« the hotel had given it to another guest »"
  ],
  [
   "« By the time the family woke up, their bags had arrived » : qu'est-ce qui vient en premier ?",
   [
    "Le réveil de la famille",
    "Les deux en même temps",
    "L'arrivée des bagages"
   ],
   2,
   "Had arrived : T-2, avant le réveil."
  ]
 ]
};
