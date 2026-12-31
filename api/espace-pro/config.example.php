<?php
/**
 * SOPROCACAM Espace Pro — configuration template.
 * Copy this file to config.php ON THE SERVER (never commit config.php)
 * and fill in the IONOS MySQL credentials shown in the IONOS panel.
 */
return [
    // MySQL — visible in IONOS panel > Hébergement > Bases de données
    'db_host' => 'localhost',        // e.g. db123456789.hosting-data.io
    'db_name' => 'dbsXXXXXXX',
    'db_user' => 'dbuXXXXXXX',
    'db_pass' => 'CHANGE_ME',
    'db_charset' => 'utf8mb4',

    // First-run bootstrap: plaintext code used ONCE by install.php to create
    // the first admin access code. Never committed, delete after install.
    'bootstrap_code' => '',

    // Set to true only while running install.php, then back to false.
    'allow_install' => false,

    // Session lifetime in hours (sliding, renewed on activity)
    'session_hours' => 8,

    // Anti brute-force: max attempts per window
    'login_max_attempts' => 5,
    'login_window_minutes' => 15,
];
