<?php
/**
 * login.php — access code authentication with anti brute-force.
 * POST {code: string}
 * Constant-time-ish behavior: same response shape whatever the failure.
 */

declare(strict_types=1);

require_once __DIR__ . '/../lib/bootstrap.php';

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
    ep_json(405, ['error' => 'Méthode non autorisée']);
    exit;
}

$cfg = ep_config();
$pdo = ep_db();
$ip = ep_client_ip_bin();
$maxAttempts = (int)($cfg['login_max_attempts'] ?? 5);
$windowMin = (int)($cfg['login_window_minutes'] ?? 15);

// Count recent failed attempts from this IP
$stmt = $pdo->prepare(
    'SELECT COUNT(*) AS n FROM ep_login_attempts WHERE ip = ? AND success = 0 AND attempted_at > DATE_SUB(NOW(), INTERVAL ? MINUTE)'
);
$stmt->execute([$ip, $windowMin]);
$failures = (int)$stmt->fetch()['n'];

if ($failures >= $maxAttempts) {
    ep_json(429, ['error' => 'Trop de tentatives. Réessayez dans quelques minutes.']);
    exit;
}

$body = ep_body();
$code = $body['code'] ?? '';
$code = is_string($code) ? trim($code) : '';

$fail = function (string $msg) use ($pdo, $ip): void {
    $pdo->prepare('INSERT INTO ep_login_attempts (ip, success) VALUES (?, 0)')->execute([$ip]);
    ep_json(401, ['error' => $msg]);
    exit;
};

if ($code === '' || strlen($code) > 100) {
    $fail('Code d’accès incorrect');
}

// Fetch all active non-expired codes — small set, verify hash in PHP
$codes = $pdo->query(
    'SELECT c.id, c.workspace_id, c.label, c.code_hash, c.role, c.expires_at
     FROM ep_access_codes c WHERE c.active = 1'
)->fetchAll();

$matched = null;
foreach ($codes as $c) {
    if ($c['expires_at'] && strtotime($c['expires_at']) < time()) continue;
    if (password_verify($code, $c['code_hash'])) {
        $matched = $c;
        break;
    }
}

if (!$matched) {
    $fail('Code d’accès incorrect');
}

// Success: create session
$pdo->prepare('INSERT INTO ep_login_attempts (ip, success) VALUES (?, 1)')->execute([$ip]);
$token = bin2hex(random_bytes(32));
$csrf = bin2hex(random_bytes(32));
$hours = (int)($cfg['session_hours'] ?? 8);
$expiresTs = time() + $hours * 3600;
$now = date('Y-m-d H:i:s');
$exp = date('Y-m-d H:i:s', $expiresTs);

$pdo->prepare(
    'INSERT INTO ep_sessions (id, access_code_id, workspace_id, role, csrf_token, ip, user_agent, created_at, expires_at, last_seen_at)
     VALUES (?,?,?,?,?,?,?,?,?,?)'
)->execute([
    ep_hash_token($token),
    $matched['id'],
    $matched['workspace_id'],
    $matched['role'],
    $csrf,
    $ip,
    substr((string)($_SERVER['HTTP_USER_AGENT'] ?? ''), 0, 250),
    $now,
    $exp,
    $now,
]);

$pdo->prepare('UPDATE ep_access_codes SET last_used_at = ? WHERE id = ?')->execute([$now, $matched['id']]);

// Prune expired sessions occasionally
if (random_int(1, 20) === 1) {
    $pdo->exec('DELETE FROM ep_sessions WHERE expires_at < NOW()');
    $pdo->exec('DELETE FROM ep_login_attempts WHERE attempted_at < DATE_SUB(NOW(), INTERVAL 1 DAY)');
}

ep_set_session_cookie($token, $expiresTs);

ep_json(200, [
    'ok' => true,
    'role' => $matched['role'],
    'label' => $matched['label'],
    'csrf' => $csrf,
    'expires_at' => $exp,
]);
