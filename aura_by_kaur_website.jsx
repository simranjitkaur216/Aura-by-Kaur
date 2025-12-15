<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Aura by Kaur | Jewellery with Meaning</title>
  <style>
    /* Astrology-aligned color palette */
    :root {
      --ivory: #F7F4EF;
      --soft-gold: #C9A24D;
      --deep-blue: #1F2A38;
      --text-dark: #2E2E2E;
      --text-soft: #6B6B6B;
    }

    body {
      margin: 0;
      font-family: 'Helvetica Neue', Arial, sans-serif;
      background: var(--ivory);
      color: var(--text-dark);
    }

    header {
      text-align: center;
      padding: 80px 20px;
    }

    header h1 {
      font-weight: 300;
      font-size: 42px;
      margin-bottom: 10px;
      color: var(--deep-blue);
    }

    header p {
      max-width: 600px;
      margin: auto;
      color: var(--text-soft);
      font-size: 18px;
    }

    .button {
      display: inline-block;
      margin-top: 30px;
      padding: 14px 32px;
      background: var(--soft-gold);
      color: white;
      text-decoration: none;
      border-radius: 30px;
      font-size: 16px;
    }

    section {
      padding: 70px 20px;
      max-width: 1100px;
      margin: auto;
    }

    .products {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 30px;
    }

    .card {
      background: white;
      border-radius: 20px;
      padding: 25px;
      text-align: center;
      box-shadow: 0 5px 20px rgba(0,0,0,0.05);
    }

    .card img {
      width: 100%;
      height: 200px;
      object-fit: cover;
      border-radius: 15px;
      margin-bottom: 15px;
    }

    .card h3 {
      font-weight: 400;
      margin-bottom: 10px;
      color: var(--deep-blue);
    }

    footer {
      background: var(--deep-blue);
      color: #E8E3D9;
      text-align: center;
      padding: 30px 20px;
      font-size: 14px;
    }
  </style>
</head>
<body>

  <header>
    <h1>Aura by Kaur</h1>
    <p>Jewellery designed with intention, elegance, and protection. Minimal pieces that protect your aura and elevate your everyday.</p>
    <a class="button" href="https://instagram.com" target="_blank">Shop via Instagram</a>
  </header>

  <section>
    <h2 style="text-align:center; font-weight:300; margin-bottom:40px;">The Aura Edit</h2>
    <div class="products">
      <div class="card">
        <img src="https://via.placeholder.com/400x300" alt="Evil Eye Bracelet">
        <h3>Evil Eye Bracelet</h3>
        <p>Symbol of protection and calm luxury.</p>
      </div>
      <div class="card">
        <img src="https://via.placeholder.com/400x300" alt="Gold Necklace">
        <h3>Minimal Gold Necklace</h3>
        <p>Designed to glow with your aura.</p>
      </div>
      <div class="card">
        <img src="https://via.placeholder.com/400x300" alt="Stone Ring">
        <h3>Sacred Stone Ring</h3>
        <p>Meaningful jewellery for everyday grace.</p>
      </div>
    </div>
  </section>

  <section style="background:white;">
    <h2 style="font-weight:300;">Our Story</h2>
    <p style="max-width:700px; color:var(--text-soft);">
      Aura by Kaur was created to offer jewellery that feels personal, calming, and protective. Each piece is thoughtfully selected to support your energy and bring quiet confidence to your journey.
    </p>
  </section>

  <footer>
    © 2025 Aura by Kaur · Belgium<br />
    Jewellery with Meaning
  </footer>

</body>
</html>
