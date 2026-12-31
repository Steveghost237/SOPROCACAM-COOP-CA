<?php
/**
 * rows.php — CRUD for sheet rows.
 * GET    ?tool&sheet           → list rows (non-deleted)
 * POST   {tool,sheet,data}     → create (client-generated UUID in data._id optional)
 * PUT    {id,tool,sheet,data,version} → update with optimistic locking
 * DELETE {id,tool,sheet,version}      → soft delete
 * POST   {action:'restore',id,tool,sheet} → restore
 * All mutations require editeur/admin role and CSRF header.
 */

declare(strict_types=1);

require_once __DIR__ . '/../lib/bootstrap.php';
require_once __DIR__ . '/../lib/validate.php';

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$sess = ep_require_auth();
$ws = $sess['workspace_id'];
$pdo = ep_db();

function row_public(array $r): array {
    return [
        'id' => $r['id'],
        'data' => json_decode($r['data'], true),
        'version' => (int)$r['version'],
        'updated_at' => $r['updated_at'],
        'updated_by' => $r['updated_by'],
        'deleted_at' => $r['deleted_at'],
    ];
}

if ($method === 'GET') {
    $tool = $_GET['tool'] ?? '';
    $sheet = $_GET['sheet'] ?? '';
    if (!ep_sheet_def($tool, $sheet)) {
        ep_json(400, ['error' => 'Feuille inconnue']);
        exit;
    }
    $stmt = $pdo->prepare(
        'SELECT * FROM ep_rows WHERE workspace_id = ? AND tool = ? AND sheet = ? AND deleted_at IS NULL ORDER BY created_at ASC'
    );
    $stmt->execute([$ws, $tool, $sheet]);
    $rows = array_map('row_public', $stmt->fetchAll());
    ep_json(200, ['ok' => true, 'rows' => $rows]);
    exit;
}

if (in_array($method, ['POST', 'PUT', 'DELETE'], true)) {
    ep_require_csrf($sess);
    ep_require_writer($sess);
}

$body = ep_body();
$tool = (string)($body['tool'] ?? '');
$sheet = (string)($body['sheet'] ?? '');
$def = ep_sheet_def($tool, $sheet);
if (!$def) {
    ep_json(400, ['error' => 'Feuille inconnue']);
    exit;
}
$settings = ep_settings_data($ws, $tool);
$actorLabel = $pdo->prepare('SELECT label FROM ep_access_codes WHERE id = ?');
$actorLabel->execute([$sess['access_code_id']]);
$sess['actor_label'] = (string)$actorLabel->fetchColumn();

if ($method === 'POST' && ($body['action'] ?? '') === 'restore') {
    $id = (string)($body['id'] ?? '');
    $stmt = $pdo->prepare('SELECT * FROM ep_rows WHERE id = ? AND workspace_id = ? AND tool = ? AND sheet = ?');
    $stmt->execute([$id, $ws, $tool, $sheet]);
    $row = $stmt->fetch();
    if (!$row || !$row['deleted_at']) {
        ep_json(404, ['error' => 'Ligne introuvable']);
        exit;
    }
    $pdo->prepare('UPDATE ep_rows SET deleted_at = NULL, version = version + 1, updated_by = ? WHERE id = ?')
        ->execute([$sess['actor_label'], $id]);
    ep_audit($sess, 'restore', $tool, $sheet, $id, null);
    ep_json(200, ['ok' => true]);
    exit;
}

if ($method === 'POST') {
    $input = is_array($body['data'] ?? null) ? $body['data'] : [];
    [$clean, $errors] = ep_validate_row($tool, $sheet, $input, $settings);
    if (!$errors) $errors = ep_check_unique($ws, $tool, $sheet, $clean, null);
    if (!$errors) $errors = ep_check_refs($ws, $tool, $sheet, $clean);
    if ($errors) {
        ep_json(422, ['error' => 'Validation échouée', 'fields' => $errors]);
        exit;
    }

    // Server-assigned sequence number when the sheet has one
    if (!empty($def['sequence'])) {
        $clean['numero'] = ep_next_sequence($ws, $tool, $sheet, $def['sequence']['prefix'], (int)$def['sequence']['pad']);
    }

    $id = ep_uuid();
    $now = date('Y-m-d H:i:s');
    $pdo->prepare(
        'INSERT INTO ep_rows (id, workspace_id, tool, sheet, data, version, created_at, updated_at, updated_by)
         VALUES (?,?,?,?,?,1,?,?,?)'
    )->execute([$id, $ws, $tool, $sheet, json_encode($clean, JSON_UNESCAPED_UNICODE), $now, $now, $sess['actor_label']]);

    ep_audit($sess, 'create', $tool, $sheet, $id, ['*' => ['to' => '(création)']]);
    ep_json(201, ['ok' => true, 'id' => $id, 'numero' => $clean['numero'] ?? null, 'data' => $clean]);
    exit;
}

if ($method === 'PUT') {
    $id = (string)($body['id'] ?? '');
    $version = (int)($body['version'] ?? 0);
    $stmt = $pdo->prepare('SELECT * FROM ep_rows WHERE id = ? AND workspace_id = ? AND tool = ? AND sheet = ? AND deleted_at IS NULL');
    $stmt->execute([$id, $ws, $tool, $sheet]);
    $row = $stmt->fetch();
    if (!$row) {
        ep_json(404, ['error' => 'Ligne introuvable']);
        exit;
    }
    if ((int)$row['version'] !== $version) {
        ep_json(409, ['error' => 'Cette ligne a été modifiée par quelqu’un d’autre. Rechargez.']);
        exit;
    }
    $old = json_decode($row['data'], true);
    $input = is_array($body['data'] ?? null) ? $body['data'] : [];
    // Merge: full object expected, but never trust computed/server fields
    $merged = array_merge($old, $input);
    [$clean, $errors] = ep_validate_row($tool, $sheet, $merged, $settings);
    if (!$errors) $errors = ep_check_unique($ws, $tool, $sheet, $clean, $id);
    if (!$errors) $errors = ep_check_refs($ws, $tool, $sheet, $clean);
    if ($errors) {
        ep_json(422, ['error' => 'Validation échouée', 'fields' => $errors]);
        exit;
    }
    // Preserve server-assigned sequence
    if (!empty($def['sequence']) && isset($old['numero'])) {
        $clean['numero'] = $old['numero'];
    }

    $changes = [];
    foreach ($clean as $k => $v) {
        $prev = $old[$k] ?? null;
        if ($prev !== $v) $changes[$k] = ['from' => $prev, 'to' => $v];
    }

    $pdo->prepare('UPDATE ep_rows SET data = ?, version = version + 1, updated_by = ? WHERE id = ? AND version = ?')
        ->execute([json_encode($clean, JSON_UNESCAPED_UNICODE), $sess['actor_label'], $id, $version]);

    ep_audit($sess, 'update', $tool, $sheet, $id, $changes ?: null);
    ep_json(200, ['ok' => true, 'data' => $clean]);
    exit;
}

if ($method === 'DELETE') {
    $id = (string)($body['id'] ?? '');
    $version = (int)($body['version'] ?? 0);
    $stmt = $pdo->prepare('SELECT * FROM ep_rows WHERE id = ? AND workspace_id = ? AND tool = ? AND sheet = ? AND deleted_at IS NULL');
    $stmt->execute([$id, $ws, $tool, $sheet]);
    $row = $stmt->fetch();
    if (!$row) {
        ep_json(404, ['error' => 'Ligne introuvable']);
        exit;
    }
    if ((int)$row['version'] !== $version) {
        ep_json(409, ['error' => 'Cette ligne a été modifiée par quelqu’un d’autre. Rechargez.']);
        exit;
    }
    $now = date('Y-m-d H:i:s');
    $pdo->prepare('UPDATE ep_rows SET deleted_at = ?, version = version + 1, updated_by = ? WHERE id = ?')
        ->execute([$now, $sess['actor_label'], $id]);
    ep_audit($sess, 'delete', $tool, $sheet, $id, null);
    ep_json(200, ['ok' => true]);
    exit;
}

ep_json(405, ['error' => 'Méthode non autorisée']);
