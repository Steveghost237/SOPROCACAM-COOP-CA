<?php
/**
 * session.php — returns the current session profile (or 401).
 * Also delivers the sheet schemas so the client never needs them unauthenticated.
 */

declare(strict_types=1);

require_once __DIR__ . '/../lib/bootstrap.php';

$sess = ep_require_auth();

$stmt = ep_db()->prepare('SELECT label FROM ep_access_codes WHERE id = ?');
$stmt->execute([$sess['access_code_id']]);
$label = $stmt->fetchColumn() ?: '';

$schemas = json_decode(file_get_contents(__DIR__ . '/../lib/schemas.json'), true);

ep_json(200, [
    'ok' => true,
    'role' => $sess['role'],
    'label' => $label,
    'csrf' => $sess['csrf_token'],
    'expires_at' => $sess['expires_at'],
    'schemas' => $schemas,
]);
