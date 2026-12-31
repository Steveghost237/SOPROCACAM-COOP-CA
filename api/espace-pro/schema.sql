-- SOPROCACAM Espace Pro — database schema (MySQL 5.7+/8, utf8mb4)
-- Applied by install.php (idempotent: CREATE TABLE IF NOT EXISTS).

CREATE TABLE IF NOT EXISTS ep_workspaces (
  id CHAR(36) NOT NULL PRIMARY KEY,
  label VARCHAR(120) NOT NULL DEFAULT '',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS ep_access_codes (
  id CHAR(36) NOT NULL PRIMARY KEY,
  workspace_id CHAR(36) NOT NULL,
  label VARCHAR(120) NOT NULL,
  code_hash VARCHAR(255) NOT NULL,
  role ENUM('admin','editeur','lecteur') NOT NULL DEFAULT 'editeur',
  active TINYINT(1) NOT NULL DEFAULT 1,
  expires_at DATETIME NULL,
  last_used_at DATETIME NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_ws (workspace_id),
  CONSTRAINT fk_code_ws FOREIGN KEY (workspace_id) REFERENCES ep_workspaces(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS ep_sessions (
  id CHAR(64) NOT NULL PRIMARY KEY,          -- sha256 hex of the opaque cookie token
  access_code_id CHAR(36) NOT NULL,
  workspace_id CHAR(36) NOT NULL,
  role ENUM('admin','editeur','lecteur') NOT NULL,
  csrf_token CHAR(64) NOT NULL,
  ip VARBINARY(16) NULL,
  user_agent VARCHAR(255) NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  expires_at DATETIME NOT NULL,
  last_seen_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_exp (expires_at),
  INDEX idx_ws (workspace_id),
  CONSTRAINT fk_sess_code FOREIGN KEY (access_code_id) REFERENCES ep_access_codes(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS ep_login_attempts (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  ip VARBINARY(16) NOT NULL,
  attempted_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  success TINYINT(1) NOT NULL DEFAULT 0,
  INDEX idx_ip_time (ip, attempted_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS ep_rows (
  id CHAR(36) NOT NULL PRIMARY KEY,          -- UUID generated client-side (idempotent writes)
  workspace_id CHAR(36) NOT NULL,
  tool ENUM('qualite','achats') NOT NULL,
  sheet VARCHAR(40) NOT NULL,
  data JSON NOT NULL,
  version INT UNSIGNED NOT NULL DEFAULT 1,
  deleted_at DATETIME NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  updated_by VARCHAR(120) NOT NULL DEFAULT '',
  INDEX idx_ws_tool_sheet (workspace_id, tool, sheet, deleted_at),
  CONSTRAINT fk_row_ws FOREIGN KEY (workspace_id) REFERENCES ep_workspaces(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS ep_settings (
  workspace_id CHAR(36) NOT NULL,
  tool ENUM('qualite','achats') NOT NULL,
  data JSON NOT NULL,
  version INT UNSIGNED NOT NULL DEFAULT 1,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  updated_by VARCHAR(120) NOT NULL DEFAULT '',
  PRIMARY KEY (workspace_id, tool),
  CONSTRAINT fk_set_ws FOREIGN KEY (workspace_id) REFERENCES ep_workspaces(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS ep_audit_log (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  workspace_id CHAR(36) NOT NULL,
  actor_label VARCHAR(120) NOT NULL,
  actor_role VARCHAR(20) NOT NULL,
  action ENUM('create','update','delete','restore','settings','login_failed','login','logout') NOT NULL,
  tool VARCHAR(20) NULL,
  sheet VARCHAR(40) NULL,
  row_id CHAR(36) NULL,
  changes JSON NULL,                          -- {field: {from, to}} — sensitive values masked
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_ws_sheet_row (workspace_id, tool, sheet, row_id),
  INDEX idx_ws_time (workspace_id, created_at),
  CONSTRAINT fk_audit_ws FOREIGN KEY (workspace_id) REFERENCES ep_workspaces(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS ep_sequences (
  workspace_id CHAR(36) NOT NULL,
  tool VARCHAR(20) NOT NULL,
  sheet VARCHAR(40) NOT NULL,
  value INT UNSIGNED NOT NULL DEFAULT 0,
  PRIMARY KEY (workspace_id, tool, sheet),
  CONSTRAINT fk_seq_ws FOREIGN KEY (workspace_id) REFERENCES ep_workspaces(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
