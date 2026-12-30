# Plan en jalons — Espace Qualité & Achats SOPROCACAM

> Nom choisi pour la page : **« Espace Pro »** (`/espace-pro/`).
> Justification : court, professionnel, compréhensible par les agents de terrain comme par la Direction, sans jargon (« qualité », « achats » sont les deux outils *dans* l'espace). Nom, slug et icône centralisés dans `espace-pro/config.js` (`SPACE_CONFIG`) — renommage en une ligne.

## Hypothèses documentées

1. Le backend PHP/MySQL tourne sur l'hébergement IONOS existant (ADR 0001) ; le domaine `www.soprocacam.com` y est servi. Le miroir Vercel reste statique.
2. Le serveur ne calcule rien : moteur de calcul unique en JavaScript (ADR 0002).
3. Table de lignes générique + schémas stricts (ADR 0003).
4. Le logo utilisé est `images/logo.png` déjà présent dans le dépôt (le fichier `logo_soprocacam.png` mentionné dans le prompt n'était pas joint ; vérifier qu'il s'agit du même visuel — **à valider par la Direction**).
5. Les fichiers DEMO servent d'oracle de test via leurs valeurs en cache (`data_only=True`).
6. MySQL IONOS : encodage `utf8mb4`, pas d'accès distant — l'installation se fait par un script PHP web protégé ou par CLI SFTP si disponible.

## Jalons

| Jalon | Contenu | État |
|---|---|---|
| J1 | Reconnaissance dépôt, inventaires `docs/spec/`, ADR 0001-0003, ce plan | ✅ fait |
| J2 | Schéma SQL, API auth (codes hachés argon2id, sessions HttpOnly, anti force brute, CSRF), CLI de gestion des codes, squelette page + écran de saisie du code | en cours |
| J3 | Schémas de feuilles extraits des classeurs, moteur de calcul Outil A + tests golden, grille d'édition, sauvegarde automatique (debounce, file IndexedDB, versions, soft delete) | à faire |
| J4 | Mode Démo Outil A (seeds générés depuis le classeur DEMO, IndexedDB, bandeau), mode d'emploi Outil A en Markdown, visite guidée, info-bulles | à faire |
| J5 | Outil B complet (mêmes étapes), reçu producteur imprimable 2 exemplaires | à faire |
| J6 | Tableaux de bord des deux outils, journal d'audit consultable, impressions/PDF, accessibilité axe, test de charge 5 000 lignes | à faire |
| J7 (P2) | Export/import Excel (modèle VIERGE, formules conservées), export CSV, PWA hors ligne complet | à faire |

## Critères de sortie de J2 (jalon en cours)

- Sans code valide : aucune donnée ni guide servi (UI + API, tests `401`).
- Codes stockés en argon2id, jamais en clair ; 5 essais / 15 min / IP ; cookie `HttpOnly; Secure; SameSite=Lax` ; CSRF token sur mutations.
- CLI `cli/code-create.php`, `cli/code-disable.php`, `cli/code-delete.php` + bootstrap `SOPROCACAM_BOOTSTRAP_CODE`.
- Rôles `editeur` / `lecteur` ; workspaces isolés (test cross-workspace).
