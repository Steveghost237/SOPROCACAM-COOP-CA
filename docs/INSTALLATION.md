# Installation — Espace Pro sur l'hébergement IONOS

Guide unique, à suivre dans l'ordre. Compter 20 minutes.

## 1. Créer la base MySQL chez IONOS

1. Panneau IONOS → **Hébergement** → contrat « Hébergement Web Plus » → **Bases de données MySQL**.
2. **Créer une base** (MariaDB/MySQL). Noter exactement :
   - le nom d'hôte (ex. `db123456789.hosting-data.io` — **pas** `localhost` en général chez IONOS) ;
   - le nom de la base (`dbsXXXXXXX`) ;
   - l'utilisateur (`dbuXXXXXXX`) ;
   - le mot de passe choisi.

## 2. Créer config.php sur le serveur

Le fichier `api/espace-pro/config.php` **n'est jamais commité** (il est dans `.gitignore` via `.env*` non — vérifier : ajouter `config.php` si besoin). Il faut le créer **directement sur le serveur** :

1. Copier le contenu de `api/espace-pro/config.example.php`.
2. Sur le poste local, créer `api/espace-pro/config.php` avec :
   - les identifiants MySQL de l'étape 1 ;
   - `'allow_install' => true` (temporairement) ;
   - `'bootstrap_code' => 'un-code-temporaire-fort'` — choisir un code long (ex. 16 caractères), il ne servira qu'une fois ;
   - `'session_hours' => 8`.
3. Téléverser ce fichier via l'explorateur Webspace IONOS (ou SFTP) dans `/public/api/espace-pro/config.php`. **Ne jamais le commiter dans git.**

> Important : le déploiement GitHub Actions copie `./*` vers `/public/`. Comme `config.php` n'est pas dans git, le déploiement ne l'écrase pas — il reste en place sur le serveur.

## 3. Déployer le code

Pousser sur `main` : le workflow `.github/workflows/deploy-ionos.yml` copie tout dans `/public/`. Vérifier que l'action est verte.

## 4. Exécuter l'installation (une seule fois)

Ouvrir dans le navigateur :

```
https://www.soprocacam.com/api/espace-pro/endpoints/install.php
```

Réponse attendue :

```json
{"ok":true,"statements_applied":7,"workspace_id":"...","admin_code_created":true,...}
```

Si `admin_code_created` est `true` : le premier code administrateur est **`bootstrap_code`** tel que saisi dans config.php.

## 5. Sécuriser après installation

1. Éditer `config.php` sur le serveur : `'allow_install' => false` et `'bootstrap_code' => ''`.
2. Se connecter sur `https://www.soprocacam.com/espace-pro.php` avec le bootstrap code.
3. Aller dans **Comptes** → créer un code administrateur personnel nommé, noter le code généré.
4. Se reconnecter avec ce nouveau code, puis **désactiver** le compte « Administrateur principal » initial (ou régénérer son code).
5. Créer les comptes Éditeur/Lecteur pour l'équipe.

## 6. Première mise en service

1. Dans chaque outil → **Paramètres** : compléter l'identité, les seuils, les prix, les listes (zones, pisteurs, produits…). **Les menus déroulants restent vides tant que les listes ne sont pas remplies** — c'est volontaire.
2. Basculer en **mode Démonstration** pour former l'équipe sans risque.
3. Revenir en **Données réelles** pour la production.

## 7. Vérifications post-installation

- [ ] Connexion avec un mauvais code → refusé ; 5 échecs → blocage temporaire (anti force brute).
- [ ] Un compte Lecteur ne voit aucun bouton d'ajout/modification.
- [ ] Créer une pesée réelle : le numéro PE-0001 est attribué automatiquement.
- [ ] Journal : la création apparaît avec le nom du compte.
- [ ] Reçu : impression en 2 exemplaires au format A4.
- [ ] Mode démonstration : aucune écriture (le bandeau orange est visible).

## Dépannage

| Symptôme | Cause probable | Action |
|---|---|---|
| « Service non configuré » (503) | `config.php` absent ou mal placé | vérifier `/public/api/espace-pro/config.php` |
| « Installation désactivée » | `allow_install` false | le passer à true le temps de l'install |
| Erreur de connexion SQL | mauvais hôte MySQL | chez IONOS l'hôte n'est pas `localhost`, reprendre la valeur exacte du panneau |
| Page blanche PHP | erreur de syntaxe lors d'une modification manuelle | restaurer les fichiers depuis git |
| « Trop de tentatives » | anti force brute (5/15 min) | attendre 15 minutes |
