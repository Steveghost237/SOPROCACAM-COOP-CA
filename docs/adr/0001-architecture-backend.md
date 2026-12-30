# ADR 0001 — Backend PHP + MySQL sur l'hébergement IONOS existant

## Statut
Acceptée (2026-12-30)

## Contexte

Le dépôt est un **site statique** (HTML/CSS/JS sans build, sans `package.json`) déjà en production :

- déployé par SFTP sur l'hébergement mutualisé **IONOS** (`/public`, workflow `.github/workflows/deploy-ionos.yml`) ;
- l'hébergement IONOS exécute déjà du **PHP** (`mail-handler.php` en production) ;
- le contrat IONOS « Hébergement Web Plus » inclut **100 bases MySQL** (vérifié dans le panneau : « Bases de données — 0 de 100 utilisé(s) ») ;
- le site est aussi mirroiré en statique sur Vercel (sans backend possible côté base de données sans service externe).

Le cahier des charges exige : vérification du code d'accès 100 % serveur, persistance multi-utilisateur, concurrence optimiste, journal d'audit — impossible en pur statique.

## Options étudiées

| Option | Avantages | Inconvénients |
|---|---|---|
| **A — PHP + MySQL sur IONOS** (existant) | Aucun nouveau service ni coût ; déployé par le pipeline SFTP existant ; données hébergées chez le même prestataire que le site ; PHP 8 (argon2id natif, PDO, sessions) | Pas de partage de code JS entre client et serveur (voir ADR 0002) |
| B — Vercel serverless + Postgres hébergé (Neon/Supabase) | TypeScript partout | Nouveau service externe payant, données personnelles chez un tiers supplémentaire, deux infrastructures à maintenir, domaine actuellement servi par IONOS |
| C — Réécriture Next.js | Stack moderne | Interdit par le prompt (« n'impose pas une nouvelle stack » sauf dépôt vide) ; l'hébergement mutualisé IONOS ne sait pas exécuter Node.js en persistant |

## Décision

**Option A — PHP 8 + MySQL (PDO) sur IONOS.**

- API REST autonome sous `api/espace-pro/`, isolée du reste du site, préfixée et versionnée.
- Front en **JavaScript vanilla (modules ES)** sous `espace-pro/`, sans framework ni build, cohérent avec le site existant.
- Déploiement inchangé : le workflow SFTP existant pousse `api/` et `espace-pro/` comme le reste.
- Le miroir Vercel reste un simple site statique : les routes API n'y fonctionnent pas, ce qui est documenté (le domaine de production `www.soprocacam.com` est servi par IONOS).

## Conséquences

- Aucun secret dans le dépôt : `api/espace-pro/config.php` est généré hors dépôt ; `.env.example` documente les variables (`DB_HOST`, `DB_NAME`, `DB_USER`, `DB_PASS`, `SOPROCACAM_BOOTSTRAP_CODE`…). Sur IONOS, la configuration est injectée via un fichier hors racine web ou les variables d'environnement du vhost.
- Les tests golden et outillage (inventaire, seeds) tournent en Python/Node en local et en CI, jamais sur le serveur.
