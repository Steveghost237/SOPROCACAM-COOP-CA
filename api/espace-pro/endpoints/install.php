<?php
/**
 * install.php — idempotent schema setup + first admin code creation.
 * Requires 'allow_install' => true and a one-time 'bootstrap_code' in config.php.
 * After running once, set allow_install back to false and remove bootstrap_code.
 */

declare(strict_types=1);

require_once __DIR__ . '/../lib/bootstrap.php';

$cfg = ep_config();
if (empty($cfg['allow_install'])) {
    ep_json(403, ['error' => 'Installation désactivée (allow_install=false)']);
    exit;
}

// Apply schema
$sql = file_get_contents(__DIR__ . '/../schema.sql');
$pdo = ep_db();
$applied = 0;
foreach (array_filter(array_map('trim', explode(';', $sql))) as $stmt) {
    if ($stmt === '') continue;
    $pdo->exec($stmt);
    $applied++;
}

// Create default workspace if none
$wsId = $pdo->query('SELECT id FROM ep_workspaces LIMIT 1')->fetchColumn();
if (!$wsId) {
    $wsId = ep_uuid();
    $pdo->prepare('INSERT INTO ep_workspaces (id, label) VALUES (?, ?)')
        ->execute([$wsId, 'SOPROCACAM COOP-CA']);
}

// Create first admin code from bootstrap_code, if provided and no admin exists yet
$created = false;
$hasAdmin = (int)$pdo->query("SELECT COUNT(*) FROM ep_access_codes WHERE role = 'admin'")->fetchColumn() > 0;
if (!$hasAdmin && !empty($cfg['bootstrap_code'])) {
    $hash = password_hash($cfg['bootstrap_code'], PASSWORD_ARGON2ID);
    $pdo->prepare('INSERT INTO ep_access_codes (id, workspace_id, label, code_hash, role) VALUES (?,?,?,?,?)')
        ->execute([ep_uuid(), $wsId, 'Administrateur principal', $hash, 'admin']);
    $created = true;
}

ep_json(200, [
    'ok' => true,
    'statements_applied' => $applied,
    'workspace_id' => $wsId,
    'admin_code_created' => $created,
    'next_step' => 'Remettre allow_install à false et vider bootstrap_code dans config.php',
]);
