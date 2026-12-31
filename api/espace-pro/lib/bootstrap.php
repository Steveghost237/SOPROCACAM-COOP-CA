<?php
/**
 * Shared bootstrap for all Espace Pro endpoints.
 * Loads config, opens PDO, defines response/auth/security helpers.
 * No output besides JSON is ever allowed from endpoints.
 */

declare(strict_types=1);

const EP_COOKIE = 'ep_session';
const EP_SCHEMA_VERSION = 1;

function ep_config(): array {
    static $cfg = null;
    if ($cfg === null) {
        $path = __DIR__ . '/../config.php';
        if (!is_file($path)) {
            ep_json(503, ['error' => 'Service non configuré']);
            exit;
        }
        $cfg = require $path;
    }
    return $cfg;
}

function ep_db(): PDO {
    static $pdo = null;
    if ($pdo === null) {
        $c = ep_config();
        $dsn = "mysql:host={$c['db_host']};dbname={$c['db_name']};charset={$c['db_charset']}";
        $pdo = new PDO($dsn, $c['db_user'], $c['db_pass'], [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ]);
    }
    return $pdo;
}

function ep_json(int $status, $data): void {
    if (!headers_sent()) {
        http_response_code($status);
        header('Content-Type: application/json; charset=utf-8');
        header('Cache-Control: no-store, no-cache, must-revalidate');
        header('X-Content-Type-Options: nosniff');
    }
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
}

function ep_body(): array {
    $raw = file_get_contents('php://input') ?: '';
    if (strlen($raw) > 2 * 1024 * 1024) {
        ep_json(413, ['error' => 'Requête trop volumineuse']);
        exit;
    }
    $data = json_decode($raw, true);
    return is_array($data) ? $data : [];
}

function ep_client_ip_bin(): string {
    $ip = $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
    $packed = @inet_pton($ip);
    return $packed !== false ? $packed : inet_pton('0.0.0.0');
}

/* ---------------------------------------------------------------- session */

function ep_uuid(): string {
    $b = random_bytes(16);
    $b[6] = chr((ord($b[6]) & 0x0f) | 0x40);
    $b[8] = chr((ord($b[8]) & 0x3f) | 0x80);
    return vsprintf('%s%s-%s-%s-%s-%s%s%s', str_split(bin2hex($b), 4));
}

function ep_hash_token(string $token): string {
    return hash('sha256', $token);
}

/**
 * Validate the session cookie. Returns the session row or null.
 * Sliding expiration: extends expiry on activity.
 */
function ep_session(): ?array {
    $token = $_COOKIE[EP_COOKIE] ?? '';
    if (!is_string($token) || strlen($token) < 40 || !ctype_xdigit($token)) {
        return null;
    }
    $pdo = ep_db();
    $stmt = $pdo->prepare('SELECT * FROM ep_sessions WHERE id = ? LIMIT 1');
    $stmt->execute([ep_hash_token($token)]);
    $sess = $stmt->fetch();
    if (!$sess) return null;
    if (strtotime($sess['expires_at']) < time()) {
        $pdo->prepare('DELETE FROM ep_sessions WHERE id = ?')->execute([$sess['id']]);
        return null;
    }
    // Verify the access code is still active and not expired
    $stmt = $pdo->prepare('SELECT active, expires_at FROM ep_access_codes WHERE id = ?');
    $stmt->execute([$sess['access_code_id']]);
    $code = $stmt->fetch();
    if (!$code || !$code['active']) return null;
    if ($code['expires_at'] && strtotime($code['expires_at']) < time()) return null;

    // Sliding renewal (at most every minute to limit writes)
    if (strtotime($sess['last_seen_at']) < time() - 60) {
        $hours = (int)(ep_config()['session_hours'] ?? 8);
        $newExp = date('Y-m-d H:i:s', time() + $hours * 3600);
        $now = date('Y-m-d H:i:s');
        $pdo->prepare('UPDATE ep_sessions SET expires_at = ?, last_seen_at = ? WHERE id = ?')
            ->execute([$newExp, $now, $sess['id']]);
        $sess['expires_at'] = $newExp;
    }
    return $sess;
}

/** Require a valid session or answer 401 and exit. */
function ep_require_auth(): array {
    $sess = ep_session();
    if (!$sess) {
        ep_json(401, ['error' => 'Authentification requise']);
        exit;
    }
    return $sess;
}

/** Require role editeur or admin for write operations. */
function ep_require_writer(array $sess): void {
    if ($sess['role'] === 'lecteur') {
        ep_json(403, ['error' => 'Compte en lecture seule']);
        exit;
    }
}

/** CSRF: mutating endpoints must send X-CSRF-Token matching the session. */
function ep_require_csrf(array $sess): void {
    $h = $_SERVER['HTTP_X_CSRF_TOKEN'] ?? '';
    if (!is_string($h) || !hash_equals($sess['csrf_token'], $h)) {
        ep_json(403, ['error' => 'Jeton de sécurité invalide']);
        exit;
    }
}

function ep_set_session_cookie(string $token, int $expiresTs): void {
    $secure = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off');
    setcookie(EP_COOKIE, $token, [
        'expires' => $expiresTs,
        'path' => '/',
        'secure' => $secure,
        'httponly' => true,
        'samesite' => 'Lax',
    ]);
}

function ep_clear_session_cookie(): void {
    $secure = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off');
    setcookie(EP_COOKIE, '', [
        'expires' => time() - 3600,
        'path' => '/',
        'secure' => $secure,
        'httponly' => true,
        'samesite' => 'Lax',
    ]);
}

/* ------------------------------------------------------------------ audit */

const EP_SENSITIVE_FIELDS = ['telephone', 'n_cni', 'n_piece', 'n_carte_piece', 'phone'];

function ep_mask_value(string $field, $value) {
    if (!in_array($field, EP_SENSITIVE_FIELDS, true) || !is_string($value)) {
        return $value;
    }
    $len = strlen($value);
    if ($len <= 3) return '***';
    return substr($value, 0, 5) . str_repeat('*', max(2, $len - 7)) . substr($value, -2);
}

function ep_audit(array $sess, string $action, ?string $tool, ?string $sheet, ?string $rowId, ?array $changes): void {
    if ($changes !== null) {
        foreach ($changes as $f => $ch) {
            if (is_array($ch)) {
                if (array_key_exists('from', $ch)) $changes[$f]['from'] = ep_mask_value($f, $ch['from']);
                if (array_key_exists('to', $ch)) $changes[$f]['to'] = ep_mask_value($f, $ch['to']);
            }
        }
    }
    ep_db()->prepare(
        'INSERT INTO ep_audit_log (workspace_id, actor_label, actor_role, action, tool, sheet, row_id, changes, created_at)
         VALUES (?,?,?,?,?,?,?,?,?)'
    )->execute([
        $sess['workspace_id'],
        $sess['actor_label'] ?? '',
        $sess['role'],
        $action,
        $tool,
        $sheet,
        $rowId,
        $changes !== null ? json_encode($changes, JSON_UNESCAPED_UNICODE) : null,
        date('Y-m-d H:i:s'),
    ]);
}
