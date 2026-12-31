<?php
/**
 * settings.php — per-tool settings (identity, thresholds, lists).
 * GET ?tool        → settings object (or empty structure with defaults)
 * PUT {tool,data,version} → save (editeur/admin), optimistic locking
 */

declare(strict_types=1);

require_once __DIR__ . '/../lib/bootstrap.php';
require_once __DIR__ . '/../lib/validate.php';

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$sess = ep_require_auth();
$ws = $sess['workspace_id'];
$pdo = ep_db();

$defaults = [
    'qualite' => [
        'identity' => [
            'structure' => '', 'responsable' => '', 'ville' => '', 'adresse' => '',
            'telephone' => '', 'email' => '', 'site' => '', 'niu' => '', 'rccm' => '',
            'campagne' => '', 'monnaie' => 'FCFA',
        ],
        'thresholds' => [
            'score_qualifie' => 0.75, 'score_a_completer' => 0.5,
            'humidite_cacao' => 7.5, 'humidite_cafe' => 12.5, 'marge_min' => 0.1,
        ],
        'prix_reference' => ['Cacao' => null, 'Café Robusta' => null, 'Café Arabica' => null],
        'lists' => [
            'cultures' => ['Cacao', 'Café Robusta', 'Café Arabica'],
            'zones' => [],
            'statuts_fonciers' => ['Propriétaire', 'Héritage familial', 'Location', 'Métayage', 'Autre'],
            'activites' => ['Désherbage', 'Taille', 'Fertilisation', 'Traitement phytosanitaire', 'Récolte', 'Écabossage', 'Fermentation', 'Séchage', 'Visite / conseil agent', 'Autre'],
            'unites' => ['kg', 'L', 'sac', 'g', 'jour'],
            'grades' => ['Grade I', 'Grade II', 'Hors standard'],
            'categories_couts' => ['Transport', 'Sacs et emballages', "Main-d'œuvre", 'Fermentation / séchage', 'Taxes et frais', 'Autres'],
            'certifications' => ['Aucune', 'Rainforest Alliance', 'UTZ', 'Bio', 'Fairtrade', 'Autre'],
        ],
    ],
    'achats' => [
        'identity' => [
            'structure' => '', 'responsable' => '', 'ville' => '', 'telephone' => '',
            'rccm' => '', 'exercice' => null, 'monnaie' => 'FCFA',
            'agrement' => '', 'nif' => '', 'mention_recu' => '',
        ],
        'objectifs' => [
            'objectif_achat_kg' => null, 'plafond_avance' => null,
            'seuil_reste_pisteur' => null, 'taux_tva' => null,
        ],
        'prix_plancher' => [],
        'lists' => [
            'produits' => [],
            'pisteurs' => [],
            'motifs_avance' => ['Intrants (engrais, produits)', 'Scolarité / rentrée', 'Santé / urgence', 'Préfinancement de récolte', 'Dépannage'],
            'categories_charges' => ['Sacs & emballages', 'Transport & portage', "Main-d'œuvre (journaliers)", 'Carburant groupe électrogène', 'Frais de transaction Mobile Money', "Crédit d'appel & data", 'Magasin & loyer', 'Taxes & patente', 'Entretien (bascule, bâches)', 'Pertes & freinte', 'Autres'],
            'moyens_paiement' => [['nom' => 'Espèces', 'type' => 'Espèces'], ['nom' => 'Orange Money', 'type' => 'Mobile Money'], ['nom' => 'MTN MoMo', 'type' => 'Mobile Money']],
        ],
    ],
];

if ($method === 'GET') {
    $tool = $_GET['tool'] ?? '';
    if (!isset($defaults[$tool])) {
        ep_json(400, ['error' => 'Outil inconnu']);
        exit;
    }
    $stmt = $pdo->prepare('SELECT data, version, updated_at, updated_by FROM ep_settings WHERE workspace_id = ? AND tool = ?');
    $stmt->execute([$ws, $tool]);
    $row = $stmt->fetch();
    if (!$row) {
        ep_json(200, ['ok' => true, 'data' => $defaults[$tool], 'version' => 0]);
        exit;
    }
    $data = json_decode($row['data'], true);
    // Merge over defaults so new keys appear on older saves
    $merged = array_replace_recursive($defaults[$tool], is_array($data) ? $data : []);
    ep_json(200, ['ok' => true, 'data' => $merged, 'version' => (int)$row['version'], 'updated_at' => $row['updated_at'], 'updated_by' => $row['updated_by']]);
    exit;
}

if ($method === 'PUT') {
    ep_require_csrf($sess);
    ep_require_writer($sess);
    $body = ep_body();
    $tool = (string)($body['tool'] ?? '');
    if (!isset($defaults[$tool])) {
        ep_json(400, ['error' => 'Outil inconnu']);
        exit;
    }
    $data = $body['data'] ?? null;
    $version = (int)($body['version'] ?? 0);
    if (!is_array($data)) {
        ep_json(422, ['error' => 'Données invalides']);
        exit;
    }

    // Size and shape guards
    $json = json_encode($data, JSON_UNESCAPED_UNICODE);
    if (strlen($json) > 200000) {
        ep_json(422, ['error' => 'Paramètres trop volumineux']);
        exit;
    }

    $stmt = $pdo->prepare('SELECT version FROM ep_settings WHERE workspace_id = ? AND tool = ?');
    $stmt->execute([$ws, $tool]);
    $existing = $stmt->fetch();
    if ($existing && (int)$existing['version'] !== $version) {
        ep_json(409, ['error' => 'Les paramètres ont été modifiés par quelqu’un d’autre. Rechargez.']);
        exit;
    }

    $label = $pdo->prepare('SELECT label FROM ep_access_codes WHERE id = ?');
    $label->execute([$sess['access_code_id']]);
    $sess['actor_label'] = (string)$label->fetchColumn();

    if ($existing) {
        $pdo->prepare('UPDATE ep_settings SET data = ?, version = version + 1, updated_by = ? WHERE workspace_id = ? AND tool = ?')
            ->execute([$json, $sess['actor_label'], $ws, $tool]);
    } else {
        $pdo->prepare('INSERT INTO ep_settings (workspace_id, tool, data, version, updated_by) VALUES (?,?,?,1,?)')
            ->execute([$ws, $tool, $json, $sess['actor_label']]);
    }
    ep_audit($sess, 'settings', $tool, null, null, null);
    ep_json(200, ['ok' => true]);
    exit;
}

ep_json(405, ['error' => 'Méthode non autorisée']);
