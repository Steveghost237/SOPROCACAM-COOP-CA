<?php
/**
 * audit.php — audit log consultation.
 * GET ?tool&sheet&row_id&limit&before_id → newest first, cursor pagination.
 * Admin sees everything; editeur/lecteur see the log too (transparency) but
 * sensitive values are already masked at write time.
 */

declare(strict_types=1);

require_once __DIR__ . '/../lib/bootstrap.php';

$sess = ep_require_auth();
$pdo = ep_db();
$ws = $sess['workspace_id'];

$tool = $_GET['tool'] ?? null;
$sheet = $_GET['sheet'] ?? null;
$rowId = $_GET['row_id'] ?? null;
$limit = min(200, max(1, (int)($_GET['limit'] ?? 50)));
$beforeId = (int)($_GET['before_id'] ?? 0);

$sql = 'SELECT id, actor_label, actor_role, action, tool, sheet, row_id, changes, created_at
        FROM ep_audit_log WHERE workspace_id = ?';
$params = [$ws];
if ($tool) { $sql .= ' AND tool = ?'; $params[] = $tool; }
if ($sheet) { $sql .= ' AND sheet = ?'; $params[] = $sheet; }
if ($rowId) { $sql .= ' AND row_id = ?'; $params[] = $rowId; }
if ($beforeId > 0) { $sql .= ' AND id < ?'; $params[] = $beforeId; }
$sql .= ' ORDER BY id DESC LIMIT ?';
$params[] = $limit;

$stmt = $pdo->prepare($sql);
$stmt->execute($params);
$entries = [];
foreach ($stmt as $r) {
    $r['changes'] = $r['changes'] ? json_decode($r['changes'], true) : null;
    $entries[] = $r;
}
ep_json(200, ['ok' => true, 'entries' => $entries]);
