/* Fin de module · « Pour aller plus loin » : une vraie citation qui porte le code du module,
   une écoute gratuite (A2-B1) et les mots du module. Données : D.plusloin dans chaque module. */
window.FRGPlus = function (P) {
  if (!P) return '';
  const c = P.citation, e = P.ecoute, m = P.mots || [];
  const bloc = [];
  if (c) bloc.push(`<figure class="pl-citation">
      <blockquote lang="en">« ${c.en} »</blockquote>
      <p class="pl-trad">${c.fr}</p>
      <figcaption>${c.auteur}</figcaption>
      ${c.code ? `<p class="pl-code"><b>Le code :</b> ${c.code}</p>` : ''}
    </figure>`);
  if (e) bloc.push(`<div class="pl-ecoute">
      <p class="pl-titre">À écouter</p>
      <p class="pl-res"><b lang="en">${e.titre}</b><span>${e.source} · ${e.niveau} · gratuit</span></p>
      <p>${e.pourquoi}</p>
      <a class="btn pl-lien" href="${e.url}" target="_blank" rel="noopener">Écouter${e.trans ? ' et lire la transcription' : ''}</a>
    </div>`);
  if (m.length) bloc.push(`<div class="pl-mots">
      <p class="pl-titre">Les mots du module</p>
      <dl>${m.map(([en, fr]) => `<div><dt lang="en">${en}</dt><dd>${fr}</dd></div>`).join('')}</dl>
    </div>`);
  return `<section class="plus-loin-bloc" aria-label="Pour aller plus loin"><h2>Pour aller plus loin</h2>${bloc.join('')}</section>`;
};

/* Début de module · « Au programme » : ce qui va être abordé, une technique d'apprentissage appuyée sur une étude,
   et un livre en anglais où le code du module revient à chaque page. Données : D.intro dans chaque module. */
window.FRGIntro = function (I) {
  if (!I) return '';
  const t = I.technique, l = I.livre;
  return `<section class="intro-bloc" aria-label="Au programme">
    <div class="ib-prog"><p class="pl-titre">Au programme</p><ul>${(I.programme || []).map(x => `<li>${x}</li>`).join('')}</ul></div>
    ${t ? `<div class="ib-tech"><p class="pl-titre">La technique du module</p><p class="ib-nom">${t.nom}</p><p>${t.comment}</p><p class="ib-src">${t.source}</p></div>` : ''}
    ${l ? `<div class="ib-livre"><p class="pl-titre">Le livre pour aller loin</p><p class="ib-nom"><em lang="en">${l.titre}</em></p><p class="ib-src">${l.auteur}, ${l.annee}${l.libre ? ' · domaine public, gratuit en ligne' : ''}</p><p>${l.pourquoi}</p>${l.astuce ? `<p class="ib-astuce">${l.astuce}</p>` : ''}</div>` : ''}
  </section>`;
};
