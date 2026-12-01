# Revue MedGeek — 1 décembre 2026

## Existant inspecté

Application statique sans chaîne de compilation : `index.html`, `app.js`, `styles.css`, `data.js`, `fiches.json`. L'herbier comporte 80 fiches ; la recherche, les voies, les filtres de vigilance, les favoris, mémos, quiz et sources existaient déjà. Les données documentaires n'ont pas été réécrites.

## Changements proposés

- Espace « Outils » avec repères de vigilance et lecture des preuves.
- Calcul de dilution en mL à partir du **volume final**, avec virgule décimale, refus des entrées invalides et bilan huile + support. Aucun pourcentage présélectionné, aucune conversion en gouttes, aucune recommandation individuelle. Une concentration doit être définie indépendamment du calcul.
- Bouton d'impression de la fiche existante ; sources visibles à l'impression et mémo personnel exclu.
- Aucun envoi réseau ni stockage des valeurs du calcul.

## Références réellement vérifiées

Consultation des pages officielles le 1 décembre 2026 :

1. [Anses — Huiles essentielles : risques et précautions](https://www.anses.fr/fr/article/huiles-essentielles-risques-precautions), article du 17 décembre 2024. Source des nouveaux repères de vigilance ; ne constitue pas une posologie.
2. [EMA — Lavandulae aetheroleum](https://www.ema.europa.eu/en/medicines/herbal/lavandulae-aetheroleum), synthèse du HMPC, référence EMA/HMPC/530968/2012. Exemple pédagogique de la distinction entre usage traditionnel et preuve clinique. Les conclusions portent sur les préparations évaluées ; elles ne valident pas tous les flacons commerciaux.

Cette livraison ne constitue pas une revue systématique de toutes les monographies et études déjà présentes. Pas de nouvelle allégation d'efficacité ni de nouvelle dose clinique.

## Vérification

`node --test tests/dilution.test.cjs` : 3 tests, réussis. Essais Chrome : 30 mL à 2 % donne 0,6 mL + 29,4 mL ; recherche « menthe » toujours fonctionnelle. Affichage à 390 px : pas de débordement horizontal constaté. Le dialogue d'impression et un appareil Safari/iPhone réel restent à contrôler.

## Suite proportionnée

Ajouter progressivement une date de prochaine revue par source et des tests de cohérence entre les identifiants de sources et les fiches ; revue humaine des contenus cliniques avant toute nouvelle recommandation. Pas d'ajout d'un « feu vert » automatique de sécurité.

Branche dédiée, aucune fusion ni mise en production autorisée dans cette livraison.
