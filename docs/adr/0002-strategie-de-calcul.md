# ADR 0002 — Stratégie de calcul : moteur unique JavaScript côté client, serveur sans calcul

## Statut
Acceptée (2026-12-30)

## Contexte

Le prompt impose : « Les calculs ne sont jamais saisis, jamais stockés […] recalculés par des fonctions pures partagées (même code côté client et côté serveur) » et propose deux approches : réimplémentation en TypeScript pur (recommandée) ou moteur de formules embarqué.

L'ADR 0001 retient PHP + MySQL (pas de runtime JavaScript côté serveur). Deux faits clés orientent la décision :

1. **Le jeu de données tient en mémoire navigateur.** Capacité maximale exigée : ~5 000 pesées, 1 000 livraisons, 600 parcelles, 300 producteurs par workspace, soit moins de 2 Mo de JSON. C'est exactement le modèle de fonctionnement… du classeur Excel d'origine (tout est recalculé en mémoire).
2. **Les calculs forment un graphe interconnecté** : les agrégats (ex. `PRODUCTEURS.kg_livrés`) filtrent sur des colonnes elles-mêmes calculées (`PESEES.contrôle = "OK"`). Les reproduire en SQL imposerait une seconde implémentation — précisément ce que le prompt interdit.

## Décision

**Une seule implémentation des règles, en JavaScript pur (module ES sans dépendance), utilisée :**

- par le navigateur (affichage réactif, tableaux de bord, décisions à l'entrée, marges, alertes) ;
- par les tests golden exécutés en Node.js en CI contre les classeurs DEMO ;
- par les scripts de génération de seeds et d'export CSV/XLSX (Node ou navigateur).

**Le serveur PHP ne calcule jamais rien** : il stocke et restitue uniquement les champs saisis, après validation de types, plages et clés logiques. Il n'a donc aucune implémentation à diverger — l'objectif du prompt (zéro duplication) est atteint autrement qu'avec le partage client/serveur, puisqu'il n'existe qu'une seule implémentation au total.

Conséquences architecturales :

- Chargement initial complet du workspace + synchronisation incrémentale ensuite (`version` par ligne). Pagination/virtualisation purement visuelle, pas de calcul serveur.
- Le mode hors ligne et la file d'attente IndexedDB sont grandement simplifiés (l'application est entièrement fonctionnelle hors ligne en lecture/calcul).
- Export `.xlsx` : le fichier **VIERGE sert de modèle** ; seules les cellules de saisie sont remplies, les formules du classeur sont conservées et recalculées par Excel/LibreOffice à l'ouverture — aucune réimplémentation côté export.
- Un marqueur ⚙ dans l'interface reprend la convention du classeur (bleu = saisie, noir = calcul).

## Alternatives rejetées

- **Moteur de formules embarqué** (ex. HyperFormula) : licence à vérifier, 22 000 formules dont certaines spécifiques Excel (HYPERLINK, TEXT avec formats français, chaînes `Refus*` en COUNTIF), fidélité non garantie, poids > 500 ko.
- **Duplication PHP + JS** : interdite en pratique par le prompt (risque de divergence).
