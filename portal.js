<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>BloodLink Portal - Home</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <header class="topbar">
    <div class="brand">BloodLink Portal</div>
    <nav class="nav">
      <a href="home.html" class="active">Home</a>
      <a href="portal.html">Portal</a>
      <a href="about.html">About</a>
    </nav>
    <div class="user-actions">
      <span id="user-email" class="muted"></span>
    </div>
  </header>

  <main class="container">
    <section class="hero container">
      <div>
        <p class="eyebrow">Community Blood Donation</p>
        <h1>Stay ready to give life</h1>
        <p class="muted">Sign up, keep your profile current, and mark yourself active when you can donate this week.</p>
        <div class="hero-actions">
          <a class="primary" href="portal.html">Go to portal</a>
          <a class="ghost" href="about.html">Learn more</a>
        </div>
      </div>
      <div class="hero-card">
        <div class="stat-tile">
          <div class="label">Quick update</div>
          <div class="value">7-day active switch</div>
          <p class="muted small">Tap "I am an active donor" to be counted for a week.</p>
        </div>
        <div class="stat-tile">
          <div class="label">Admin view</div>
          <div class="value">All donors, filters</div>
          <p class="muted small">See who's ready by blood group and status.</p>
        </div>
      </div>
    </section>

    <section class="info-grid container" style="margin-top: 24px;">
      <article class="info-card">
        <h3>🩸 Free Registration</h3>
        <p class="muted">Create your account in seconds with just an email and password. No hidden fees or charges.</p>
      </article>
      <article class="info-card">
        <h3>📊 Smart Profile</h3>
        <p class="muted">Auto-calculated BMI, health tracking, and allergy records help match you with safe donation opportunities.</p>
      </article>
      <article class="info-card">
        <h3>⚡ Real-time Updates</h3>
        <p class="muted">Instantly notify coordinators when you're ready to donate. Your status updates in real-time across the system.</p>
      </article>
      <article class="info-card">
        <h3>🔒 Secure & Private</h3>
        <p class="muted">Your data is encrypted and stored securely. Only verified admins can view donor information.</p>
      </article>
      <article class="info-card">
        <h3>🎯 Easy Matching</h3>
        <p class="muted">Admins can filter by blood group, location, and availability to find the right donor quickly.</p>
      </article>
      <article class="info-card">
        <h3>💪 Make Impact</h3>
        <p class="muted">Track your donation readiness and be part of a community saving lives every week.</p>
      </article>
    </section>
  </main>

  <footer class="footer">
    <span class="muted">BloodLink • Community blood donation portal</span>
  </footer>
  <script src="config.js"></script>
</body>
</html>
