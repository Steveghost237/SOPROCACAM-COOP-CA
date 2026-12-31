<?php
/**
 * Server-side validation driven by schemas.json.
 * The server strips computed fields, enforces types, required-ness,
 * list membership, uniqueness and referential integrity.
 */

declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';

function ep_schemas(): array {
    static $s = null;
    if ($s === null) {
        $s = json_decode(file_get_contents(__DIR__ . '/schemas.json'), true);
    }
    return $s;
}

function ep_sheet_def(string $tool, string $sheet): ?array {
    $s = ep_schemas();
    return $s[$tool]['sheets'][$sheet] ?? null;
}

/** Load settings lists for a workspace/tool; empty structure if never saved. */
function ep_settings_data(string $wsId, string $tool): array {
    $stmt = ep_db()->prepare('SELECT data FROM ep_settings WHERE workspace_id = ? AND tool = ?');
    $stmt->execute([$wsId, $tool]);
    $row = $stmt->fetch();
    if (!$row) return [];
    $d = json_decode($row['data'], true);
    return is_array($d) ? $d : [];
}

/** Resolve a list reference: static array or named list from settings. */
function ep_list_values($listRef, array $settings): array {
    if (is_array($listRef)) return $listRef;
    if (is_string($listRef)) {
        $lists = $settings['lists'] ?? [];
        $vals = $lists[$listRef] ?? [];
        return is_array($vals) ? array_values(array_filter($vals, fn($v) => $v !== null && $v !== '')) : [];
    }
    return [];
}

/**
 * Validate and normalize submitted row data.
 * Returns [cleanData, errors]. Clean data contains ONLY input fields.
 */
function ep_validate_row(string $tool, string $sheet, array $input, array $settings, bool $partial = false): array {
    $def = ep_sheet_def($tool, $sheet);
    if (!$def) return [[], ['sheet' => 'Feuille inconnue']];

    $errors = [];
    $clean = [];
    foreach ($def['fields'] as $f) {
        if (empty($f['input'])) continue; // computed/server fields never accepted
        $key = $f['key'];
        $present = array_key_exists($key, $input);
        if ($partial && !$present) continue;

        $v = $present ? $input[$key] : null;
        if ($v === '' ) $v = null;

        $required = !empty($f['required']);
        if (!$required && !empty($f['required_when']) && !$partial) {
            $dep = $input[$f['required_when']] ?? null;
            if ($dep !== null && $dep !== '' && (float)$dep > 0) $required = true;
        }

        if ($v === null) {
            if ($required) $errors[$key] = 'Champ obligatoire';
            $clean[$key] = null;
            continue;
        }

        switch ($f['type']) {
            case 'text':
                if (!is_string($v)) { $errors[$key] = 'Texte attendu'; break; }
                if (strlen($v) > 500) { $errors[$key] = 'Texte trop long (500 max)'; break; }
                $clean[$key] = trim($v);
                break;
            case 'number':
            case 'percent':
                if (!is_numeric($v)) { $errors[$key] = 'Nombre attendu'; break; }
                $v = (float)$v;
                if (isset($f['min']) && $v < $f['min']) { $errors[$key] = 'Valeur trop petite'; break; }
                if (isset($f['max']) && $v > $f['max']) { $errors[$key] = 'Valeur trop grande'; break; }
                $clean[$key] = $v;
                break;
            case 'integer':
                if (!is_numeric($v) || (float)$v != round((float)$v)) { $errors[$key] = 'Nombre entier attendu'; break; }
                $v = (int)round((float)$v);
                if (isset($f['min']) && $v < $f['min']) { $errors[$key] = 'Valeur trop petite'; break; }
                if (isset($f['max']) && $v > $f['max']) { $errors[$key] = 'Valeur trop grande'; break; }
                $clean[$key] = $v;
                break;
            case 'date':
                if (!is_string($v) || !preg_match('/^\d{4}-\d{2}-\d{2}$/', $v)) {
                    $errors[$key] = 'Date attendue';
                    break;
                }
                [$y, $m, $d] = array_map('intval', explode('-', $v));
                if (!checkdate($m, $d, $y)) { $errors[$key] = 'Date invalide'; break; }
                if ($y < 2000 || $y > 2100) { $errors[$key] = 'Année hors limites (2000–2100)'; break; }
                $clean[$key] = $v;
                break;
            case 'yesno':
                if (!in_array($v, ['Oui', 'Non'], true)) { $errors[$key] = 'Oui ou Non attendu'; break; }
                $clean[$key] = $v;
                break;
            case 'select':
                $allowed = ep_list_values($f['list'] ?? [], $settings);
                if (!in_array($v, $allowed, true)) {
                    // In demo-less vierge mode lists start empty: reject with guidance
                    $errors[$key] = 'Valeur hors liste';
                    break;
                }
                $clean[$key] = $v;
                break;
            default:
                $clean[$key] = $v;
        }
    }
    return [$clean, $errors];
}

/** Check unique fields within sheet (excluding optionally one row id). */
function ep_check_unique(string $wsId, string $tool, string $sheet, array $clean, ?string $excludeId): array {
    $def = ep_sheet_def($tool, $sheet);
    $errors = [];
    foreach ($def['fields'] as $f) {
        if (empty($f['unique']) || empty($f['input'])) continue;
        $v = $clean[$f['key']] ?? null;
        if ($v === null || $v === '') continue;
        $stmt = ep_db()->prepare(
            "SELECT id, JSON_UNQUOTE(JSON_EXTRACT(data, ?)) AS val FROM ep_rows
             WHERE workspace_id = ? AND tool = ? AND sheet = ? AND deleted_at IS NULL"
        );
        $stmt->execute(['$.' . $f['key'], $wsId, $tool, $sheet]);
        foreach ($stmt as $row) {
            if ($excludeId && $row['id'] === $excludeId) continue;
            if (strcasecmp((string)$row['val'], (string)$v) === 0) {
                $errors[$f['key']] = 'Ce code existe déjà';
                break;
            }
        }
    }
    return $errors;
}

/** Check referential integrity for ref fields. */
function ep_check_refs(string $wsId, string $tool, array $sheet, array $clean): array {
    $def = ep_sheet_def($tool, $sheet);
    $errors = [];
    foreach ($def['fields'] as $f) {
        if (empty($f['input']) || empty($f['ref'])) continue;
        $v = $clean[$f['key']] ?? null;
        if ($v === null || $v === '') continue;
        $ref = $f['ref'];
        $stmt = ep_db()->prepare(
            "SELECT COUNT(*) AS n FROM ep_rows
             WHERE workspace_id = ? AND tool = ? AND sheet = ? AND deleted_at IS NULL
               AND JSON_UNQUOTE(JSON_EXTRACT(data, ?)) = ?"
        );
        $stmt->execute([$wsId, $tool, $ref['sheet'], '$.' . $ref['key'], (string)$v]);
        if ((int)$stmt->fetch()['n'] === 0) {
            $errors[$f['key']] = empty($f['optional_ref']) ? 'Référence introuvable' : 'Référence introuvable';
        }
    }
    return $errors;
}

/** Atomically allocate the next sequence number for a sheet. */
function ep_next_sequence(string $wsId, string $tool, string $sheet, string $prefix, int $pad): string {
    $pdo = ep_db();
    $pdo->beginTransaction();
    try {
        $stmt = $pdo->prepare(
            'INSERT INTO ep_sequences (workspace_id, tool, sheet, value) VALUES (?,?,?,1)
             ON DUPLICATE KEY UPDATE value = value + 1'
        );
        // The increment above pre-increments on dup; fetch within transaction with locking read
        $stmt->execute([$wsId, $tool, $sheet]);
        $lock = $pdo->prepare('SELECT value FROM ep_sequences WHERE workspace_id = ? AND tool = ? AND sheet = ? FOR UPDATE');
        $lock->execute([$wsId, $tool, $sheet]);
        $n = (int)$lock->fetch()['value'];
        $pdo->commit();
        return $prefix . str_pad((string)$n, $pad, '0', STR_PAD_LEFT);
    } catch (Throwable $e) {
        $pdo->rollBack();
        throw $e;
    }
}
