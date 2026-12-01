# Coupe-feu du site

- `verif.py` : contrôle de chaque page en téléphone (375 px) et ordinateur (1280 px) — erreurs JavaScript, fichiers manquants, liens cassés, éléments qui dépassent de l'écran.
- `pre-push` : bloque toute mise en ligne de `main` si le contrôle échoue (`cp outils/pre-push .git/hooks/pre-push` pour l'activer).
- Branche `stable` : dernière version vérifiée **en ligne**. En cas de panne, GitHub › Settings › Pages › Branch : `stable` › Save (retour en 1 minute). Revenir ensuite sur `main`.
- Branche `travail` : brouillons et chantiers non publiés (sauvegarde hors de la session de Claude).
