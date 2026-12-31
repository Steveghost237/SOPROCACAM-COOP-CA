<?php
/**
 * Espace Pro — SOPROCACAM COOP-CA
 * Single entry point. Shows the access-code wall, then the application.
 * All data flows through api/espace-pro/endpoints/* (authentication required).
 */
?><!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Espace Pro — SOPROCACAM COOP-CA</title>
<link rel="stylesheet" href="espace-pro-assets/app.css">
</head>
<body>

<!-- ======================= Access wall ======================= -->
<section id="login-wall" class="login-wall" hidden>
  <form id="login-form" class="login-card" autocomplete="off">
    <img src="images/logo.png" alt="" class="login-logo" onerror="this.style.display='none'">
    <h1>Espace Pro</h1>
    <p class="login-org">SOPROCACAM COOP-CA</p>
    <p class="login-desc">Outils internes : Fiches Qualité &amp; Traçabilité, Achats Bord-Champ.</p>
    <label for="login-code">Code d'accès</label>
    <input id="login-code" name="code" type="password" inputmode="latin"
           autocomplete="off" required autofocus
           placeholder="XXXX-XXXX-XXXX">
    <p id="login-error" class="login-error" role="alert" hidden></p>
    <button type="submit" class="btn btn-primary btn-block" id="login-submit">Entrer</button>
    <p class="login-hint">Accès réservé. Chaque accès est journalisé.</p>
  </form>
</section>

<!-- ======================= Application ======================= -->
<div id="app" hidden>
  <header class="app-header">
    <div class="app-header-inner">
      <span class="app-title">Espace Pro <span class="app-org">— SOPROCACAM COOP-CA</span></span>
      <nav class="app-nav" aria-label="Navigation principale">
        <button class="nav-btn" data-nav="qualite" type="button">Qualité &amp; Traçabilité</button>
        <button class="nav-btn" data-nav="achats" type="button">Achats Bord-Champ</button>
        <button class="nav-btn" data-nav="audit" type="button" id="nav-audit">Journal</button>
        <button class="nav-btn" data-nav="comptes" type="button" id="nav-comptes" hidden>Comptes</button>
      </nav>
      <div class="app-session">
        <span class="mode-switch" role="group" aria-label="Mode de données">
          <button type="button" id="mode-vierge" class="mode-btn">Données réelles</button>
          <button type="button" id="mode-demo" class="mode-btn">Démonstration</button>
        </span>
        <span id="session-label" class="session-label"></span>
        <button type="button" id="btn-logout" class="btn btn-quiet">Quitter</button>
      </div>
    </div>
  </header>

  <div id="demo-banner" class="demo-banner" hidden>
    Mode démonstration — données fictives, rien n'est enregistré.
  </div>
  <div id="save-status" class="save-status" role="status" aria-live="polite"></div>

  <main id="main" class="app-main" tabindex="-1"></main>

  <footer class="app-footer">
    <span>© SOPROCACAM COOP-CA · Usage interne</span>
    <button type="button" id="btn-guide" class="linklike">Guide d'utilisation</button>
  </footer>
</div>

<!-- Modal host -->
<div id="modal-root" hidden></div>

<noscript><p style="padding:2rem;font-family:'Times New Roman',serif">Cette application nécessite JavaScript.</p></noscript>
<script src="espace-pro-assets/calc.js"></script>
<script src="espace-pro-assets/app.js"></script>
</body>
</html>
