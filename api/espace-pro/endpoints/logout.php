<?php
/** logout.php — destroy the current session. */

declare(strict_types=1);

require_once __DIR__ . '/../lib/bootstrap.php';

$sess = ep_session();
if ($sess) {
    ep_db()->prepare('DELETE FROM ep_sessions WHERE id = ?')->execute([$sess['id']]);
    ep_audit($sess, 'logout', null, null, null, null);
}
ep_clear_session_cookie();
ep_json(200, ['ok' => true]);
