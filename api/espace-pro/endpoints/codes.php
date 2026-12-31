<?php
/**
 * codes.php — access code management (admin only).
 * GET    → list codes (never hashes)
 * POST   {label, role, expires_at?} → create; returns the plaintext code ONCE
 * PUT    {id, label?, role?, active?, expires_at?} → update
 * POST {action:'reset', id} → regenerate code, returns plaintext ONCE
 */

declare(strict_types=1);

require_once __DIR__ . '/../lib/bootstrap.php';

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$sess = ep_require_auth();
$pdo = ep_db();
$ws = $sess['workspace_id'];

if ($sess['role'] !== 'admin') {
    ep_json(403, ['error' => 'Réservé aux administrateurs']);
    exit;
}
if (in_array($method, ['POST', 'PUT'], true)) {
    ep_require_csrf($sess);
}

/** Generate a human-friendly code: groups of 4 chars, no ambiguous chars. */
function ep_generate_code(): string {
    $alphabet = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
    $groups = [];
    for ($g = 0; $g < 3; $g++) {
        $s = '';
        for ($i = 0; $i < 4; $i++) $s .= $alphabet[random_int(0, strlen($alphabet) - 1)];
        $groups[] = $s;
    }
    return implode('-', $groups);
}

if ($method === 'GET') {
    $stmt = $pdo->prepare(
        'SELECT id, label, role, active, expires_at, last_used_at, created_at FROM ep_access_codes WHERE workspace_id = ? ORDER BY created_at ASC'
    );
    $stmt->execute([$ws]);
    ep_json(200, ['ok' => true, 'codes' => $stmt->fetchAll()]);
    exit;
}

$body = ep_body();

if ($method === 'POST' && ($body['action'] ?? '') === 'reset') {
    $id = (string)($body['id'] ?? '');
    $stmt = $pdo->prepare('SELECT id FROM ep_access_codes WHERE id = ? AND workspace_id = ?');
    $stmt->execute([$id, $ws]);
    if (!$stmt->fetch()) {
        ep_json(404, ['error' => 'Code introuvable']);
        exit;
    }
    $plain = ep_generate_code();
    $pdo->prepare('UPDATE ep_access_codes SET code_hash = ? WHERE id = ?')
        ->execute([password_hash($plain, PASSWORD_ARGON2ID), $id]);
    // Invalidate existing sessions of that code
    $pdo->prepare('DELETE FROM ep_sessions WHERE access_code_id = ?')->execute([$id]);
    ep_json(200, ['ok' => true, 'code' => $plain]);
    exit;
}

if ($method === 'POST') {
    $label = trim((string)($body['label'] ?? ''));
    $role = (string)($body['role'] ?? 'editeur');
    $expiresAt = trim((string)($body['expires_at'] ?? '')) ?: null;
    if ($label === '' || strlen($label) > 120) {
        ep_json(422, ['error' => 'Nom du compte requis (120 caractères max)']);
        exit;
    }
    if (!in_array($role, ['admin', 'editeur', 'lecteur'], true)) {
        ep_json(422, ['error' => 'Rôle invalide']);
        exit;
    }
    if ($expiresAt !== null && !preg_match('/^\d{4}-\d{2}-\d{2}$/', $expiresAt)) {
        ep_json(422, ['error' => 'Date d’expiration invalide']);
        exit;
    }
    $plain = ep_generate_code();
    $id = ep_uuid();
    $pdo->prepare('INSERT INTO ep_access_codes (id, workspace_id, label, code_hash, role, expires_at) VALUES (?,?,?,?,?,?)')
        ->execute([$id, $ws, $label, password_hash($plain, PASSWORD_ARGON2ID), $role, $expiresAt]);
    ep_json(201, ['ok' => true, 'id' => $id, 'code' => $plain]);
    exit;
}

if ($method === 'PUT') {
    $id = (string)($body['id'] ?? '');
    $stmt = $pdo->prepare('SELECT * FROM ep_access_codes WHERE id = ? AND workspace_id = ?');
    $stmt->execute([$id, $ws]);
    $code = $stmt->fetch();
    if (!$code) {
        ep_json(404, ['error' => 'Code introuvable']);
        exit;
    }
    $label = array_key_exists('label', $body) ? trim((string)$body['label']) : $code['label'];
    $role = array_key_exists('role', $body) ? (string)$body['role'] : $code['role'];
    $active = array_key_exists('active', $body) ? (int)(bool)$body['active'] : (int)$code['active'];
    $expiresAt = array_key_exists('expires_at', $body) ? (trim((string)$body['expires_at']) ?: null) : $code['expires_at'];

    if ($label === '' || strlen($label) > 120 || !in_array($role, ['admin', 'editeur', 'lecteur'], true)) {
        ep_json(422, ['error' => 'Données invalides']);
        exit;
    }
    // Never allow demoting/deactivating the last active admin
    if ($code['role'] === 'admin' && ($role !== 'admin' || !$active)) {
        $q = $pdo->prepare("SELECT COUNT(*) FROM ep_access_codes WHERE workspace_id = ? AND role = 'admin' AND active = 1");
        $q->execute([$ws]);
        $admins = (int)$q->fetchColumn();
        if ($admins <= 1) {
            ep_json(422, ['error' => 'Impossible : c’est le dernier compte administrateur actif']);
            exit;
        }
    }
    $pdo->prepare('UPDATE ep_access_codes SET label = ?, role = ?, active = ?, expires_at = ? WHERE id = ?')
        ->execute([$label, $role, $active, $expiresAt, $id]);
    if (!$active) {
        $pdo->prepare('DELETE FROM ep_sessions WHERE access_code_id = ?')->execute([$id]);
    }
    ep_json(200, ['ok' => true]);
    exit;
}

ep_json(405, ['error' => 'Méthode non autorisée']);
