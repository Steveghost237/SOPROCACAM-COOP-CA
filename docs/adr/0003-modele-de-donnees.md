# ADR 0003 — Modèle de données : table de lignes générique + validation stricte par schéma

## Statut
Acceptée (2026-12-30)

## Contexte

Deux outils × ~10 feuilles chacun, avec des schémas de colonnes très différents (producteurs, pesées, paiements, avances, fonds pisteurs, ventes, charges, journal, livraisons, coûts…). Le prompt autorise au choix des tables typées par feuille ou une table générique `rows` avec schémas stricts, en justifiant.

## Décision

**Table générique de lignes** + schémas de validation stricts partagés (déclaration unique des feuilles en JSON, consommée par le validateur PHP côté serveur et par l'UI côté client) :

```sql
rows(
  id CHAR(36) PK,              -- UUID attribué par le client à la création (idempotence)
  workspace_id CHAR(36) FK,
  tool ENUM('qualite','achats'),
  sheet VARCHAR(40),           -- 'producteurs','parcelles','pesees'…
  data JSON,                   -- uniquement les champs saisis, jamais les calculés
  version INT,                 -- concurrence optimiste
  deleted_at NULL|DATETIME,    -- suppression douce
  created_at, updated_at,
  updated_by VARCHAR(80),      -- label du code d'accès (audit)
  INDEX(workspace_id, tool, sheet, deleted_at)
)
```

Tables annexes : `workspaces`, `access_codes` (hash argon2id, rôle, expiration), `sessions` (cookie opaque, rotation), `audit_log` (append-only, JSON diff, valeurs sensibles masquées), `settings` (paramètres par workspace et par outil, JSON), `sequences` (numérotation `PE-0001`… atomique par workspace), `login_attempts` (anti force brute).

## Justification

- **Les feuilles sont déjà normalisées par la spécification inventoriée** (`docs/spec/*.json`) : une déclaration de schéma unique engendre validation serveur, validation client, colonnes de la grille, listes déroulantes et modes d'emploi. Des tables typées imposeraient de dupliquer cette déclaration en DDL, en PHP et en JS.
- L'intégrité qui compte est **logique** (code unique dans la feuille, existence du producteur référencé) : elle est vérifiée applicativement, avec requêtes `SELECT … WHERE sheet AND json_extract` sur index JSON quand nécessaire.
- MySQL 5.7+/8 chez IONOS supporte JSON natif suffisamment pour ces requêtes.
- Les recherches/agrégats lourds sont côté client (ADR 0002) : le SQL ne sert qu'à la persistance, la concurrence et l'audit — la table générique y suffit sans N+1.

## Conséquences

- Migration initiale `api/espace-pro/schema.sql` + CLI `cli/install.php` idempotent.
- Unicité des codes métier : vérifiée en transaction (`SELECT … FOR UPDATE` sur la feuille du workspace) — l'unicité stricte SQL est impossible sur JSON portable, donc documentée comme contrainte applicative avec test de concurrence.
- Rétention : `deleted_at` purgeable après 90 jours par tâche cron documentée.
