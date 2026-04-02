/* Client-side template-based code generator.
   Detects keywords in the prompt and returns matching HTML/CSS/JS templates.
*/

interface GeneratedCode {
  html: string;
  css: string;
  js: string;
}

type TemplateKey =
  | "portfolio"
  | "ecommerce"
  | "blog"
  | "landing"
  | "restaurant"
  | "dashboard"
  | "registration"
  | "calculator"
  | "quiz"
  | "todo"
  | "login"
  | "contact"
  | "pricing"
  | "faq"
  | "countdown"
  | "event"
  | "generic";

function detectTemplate(prompt: string): TemplateKey {
  const p = prompt.toLowerCase();
  if (/portfolio|designer|developer|cv|resume|freelan/.test(p))
    return "portfolio";
  if (/ecommerce|shop|store|product|cart|buy|sell|market/.test(p))
    return "ecommerce";
  if (/blog|article|post|news|magazine|journal/.test(p)) return "blog";
  if (/landing|saas|startup|launch|hero|cta|app/.test(p)) return "landing";
  if (/restaurant|food|menu|caf[ée]|dinner|eat|cuisine|chef/.test(p))
    return "restaurant";
  if (/dashboard|analytics|admin|chart|metric|stat/.test(p)) return "dashboard";
  if (/registration|signup|sign.?up|create.?account/.test(p))
    return "registration";
  if (/calculator|calc\b|arithmetic/.test(p)) return "calculator";
  if (/\bquiz\b|survey|poll|questionnaire/.test(p)) return "quiz";
  if (/\btodo\b|to.?do|task.?list|checklist/.test(p)) return "todo";
  if (/\blogin\b|sign.?in|signin\b|authenticate/.test(p)) return "login";
  if (/contact.?form|get.?in.?touch|reach.?us/.test(p)) return "contact";
  if (/pricing|plans|subscription|tiers/.test(p)) return "pricing";
  if (/\bfaq\b|frequently.?asked/.test(p)) return "faq";
  if (/countdown|coming.?soon/.test(p)) return "countdown";
  if (/\bevent\b|conference|webinar|meetup/.test(p)) return "event";
  return "generic";
}

const templates: Record<TemplateKey, GeneratedCode> = {
  portfolio: {
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Alex Rivera — UX Designer &amp; Developer</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <header class="header">
    <nav class="nav">
      <div class="nav__logo">AR</div>
      <ul class="nav__links">
        <li><a href="#about">About</a></li>
        <li><a href="#work">Work</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  </header>

  <section class="hero" id="about">
    <div class="hero__content">
      <span class="hero__tag">Available for hire</span>
      <h1 class="hero__title">Hi, I'm <span class="accent">Alex Rivera</span></h1>
      <p class="hero__sub">UX Designer &amp; Frontend Developer crafting beautiful digital experiences</p>
      <div class="hero__cta">
        <a href="#work" class="btn btn--primary">View My Work</a>
        <a href="#contact" class="btn btn--outline">Get In Touch</a>
      </div>
    </div>
    <div class="hero__avatar">
      <div class="avatar-ring"></div>
    </div>
  </section>

  <section class="section" id="work">
    <h2 class="section__title">Selected Work</h2>
    <div class="grid grid--3">
      <div class="card">
        <div class="card__thumb card__thumb--1"></div>
        <h3>FinTrack Dashboard</h3>
        <p>Redesigned the core analytics experience, improving user retention by 40%.</p>
        <span class="tag">UX Design</span>
      </div>
      <div class="card">
        <div class="card__thumb card__thumb--2"></div>
        <h3>Bloom Mobile App</h3>
        <p>End-to-end product design for a wellness tracking iOS &amp; Android app.</p>
        <span class="tag">Product Design</span>
      </div>
      <div class="card">
        <div class="card__thumb card__thumb--3"></div>
        <h3>Nova E-Commerce</h3>
        <p>Complete frontend rebuild resulting in 60% faster page load times.</p>
        <span class="tag">Frontend Dev</span>
      </div>
    </div>
  </section>

  <section class="section" id="skills">
    <h2 class="section__title">Skills</h2>
    <div class="skills">
      <div class="skill"><span>Figma</span><div class="bar"><div style="width:95%"></div></div></div>
      <div class="skill"><span>React</span><div class="bar"><div style="width:85%"></div></div></div>
      <div class="skill"><span>TypeScript</span><div class="bar"><div style="width:80%"></div></div></div>
      <div class="skill"><span>CSS/Tailwind</span><div class="bar"><div style="width:90%"></div></div></div>
    </div>
  </section>

  <section class="section section--dark" id="contact">
    <h2 class="section__title">Let's Work Together</h2>
    <p class="section__sub">Have a project in mind? I'd love to hear about it.</p>
    <form class="form">
      <div class="form__row">
        <input type="text" placeholder="Your Name" />
        <input type="email" placeholder="Your Email" />
      </div>
      <textarea placeholder="Tell me about your project..."></textarea>
      <button type="submit" class="btn btn--primary">Send Message</button>
    </form>
  </section>

  <script src="script.js"></script>
</body>
</html>`,
    css: `*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
:root {
  --bg: #0d1117;
  --surface: #161b22;
  --border: #30363d;
  --text: #e6edf3;
  --muted: #7d8590;
  --accent: #58a6ff;
  --accent-alt: #79c0ff;
}
body { font-family: system-ui, sans-serif; background: var(--bg); color: var(--text); line-height: 1.6; }
a { color: var(--accent); text-decoration: none; }

.header { position: sticky; top: 0; background: rgba(13,17,23,0.9); backdrop-filter: blur(10px); border-bottom: 1px solid var(--border); z-index: 100; }
.nav { max-width: 1100px; margin: auto; padding: 1rem 2rem; display: flex; align-items: center; justify-content: space-between; }
.nav__logo { font-size: 1.4rem; font-weight: 700; color: var(--accent); }
.nav__links { list-style: none; display: flex; gap: 2rem; }
.nav__links a { color: var(--muted); font-size: .9rem; transition: color .2s; }
.nav__links a:hover { color: var(--text); }

.hero { max-width: 1100px; margin: auto; padding: 6rem 2rem 4rem; display: flex; align-items: center; gap: 4rem; }
.hero__content { flex: 1; }
.hero__tag { display: inline-block; background: #1c3549; color: var(--accent); font-size: .8rem; padding: .25rem .75rem; border-radius: 100px; margin-bottom: 1.5rem; border: 1px solid var(--accent)/30; }
.hero__title { font-size: clamp(2rem, 5vw, 3.5rem); font-weight: 800; line-height: 1.1; margin-bottom: 1rem; }
.accent { color: var(--accent); }
.hero__sub { color: var(--muted); font-size: 1.15rem; margin-bottom: 2rem; max-width: 480px; }
.hero__cta { display: flex; gap: 1rem; flex-wrap: wrap; }
.hero__avatar { width: 280px; height: 280px; position: relative; flex-shrink: 0; }
.avatar-ring { width: 100%; height: 100%; border-radius: 50%; background: linear-gradient(135deg, var(--accent) 0%, #8b5cf6 100%); opacity: .3; }

.btn { display: inline-flex; align-items: center; gap: .5rem; padding: .65rem 1.5rem; border-radius: .5rem; font-size: .9rem; font-weight: 600; cursor: pointer; transition: all .2s; border: none; }
.btn--primary { background: var(--accent); color: #0d1117; }
.btn--primary:hover { background: var(--accent-alt); }
.btn--outline { background: transparent; color: var(--text); border: 1px solid var(--border); }
.btn--outline:hover { background: var(--surface); }

.section { max-width: 1100px; margin: auto; padding: 5rem 2rem; }
.section--dark { background: var(--surface); border-radius: 1rem; margin: 2rem; padding: 4rem 3rem; }
.section__title { font-size: 1.8rem; font-weight: 700; margin-bottom: 2rem; }
.section__sub { color: var(--muted); margin-bottom: 2rem; }

.grid { display: grid; gap: 1.5rem; }
.grid--3 { grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); }
.card { background: var(--surface); border: 1px solid var(--border); border-radius: .75rem; overflow: hidden; }
.card__thumb { height: 160px; }
.card__thumb--1 { background: linear-gradient(135deg, #1a3a5c, #0e4d8a); }
.card__thumb--2 { background: linear-gradient(135deg, #2d1a4a, #6b21a8); }
.card__thumb--3 { background: linear-gradient(135deg, #1a3a2d, #065f46); }
.card h3 { padding: 1.25rem 1.25rem .5rem; font-size: 1rem; }
.card p { padding: 0 1.25rem 1rem; font-size: .875rem; color: var(--muted); }
.tag { margin: 0 1.25rem 1.25rem; display: inline-block; background: rgba(88,166,255,.1); color: var(--accent); font-size: .75rem; padding: .2rem .65rem; border-radius: 100px; }

.skills { display: flex; flex-direction: column; gap: 1.25rem; max-width: 600px; }
.skill { display: flex; align-items: center; gap: 1rem; }
.skill span { width: 120px; font-size: .9rem; }
.bar { flex: 1; height: 6px; background: var(--surface); border-radius: 3px; overflow: hidden; }
.bar div { height: 100%; background: linear-gradient(90deg, var(--accent), #8b5cf6); border-radius: 3px; }

.form { display: flex; flex-direction: column; gap: 1rem; max-width: 600px; }
.form__row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
.form input, .form textarea { background: var(--bg); border: 1px solid var(--border); color: var(--text); padding: .75rem 1rem; border-radius: .5rem; font-size: .9rem; font-family: inherit; }
.form textarea { min-height: 120px; resize: vertical; }
.form input:focus, .form textarea:focus { outline: none; border-color: var(--accent); }

@media (max-width: 768px) {
  .hero { flex-direction: column; padding-top: 3rem; }
  .hero__avatar { width: 160px; height: 160px; }
  .form__row { grid-template-columns: 1fr; }
}`,
    js: `// Portfolio interactions
document.addEventListener('DOMContentLoaded', () => {
  // Smooth scrolling for nav links
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Form submission
  const form = document.querySelector('.form');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      alert('Message sent! I\'ll get back to you soon.');
      form.reset();
    });
  }

  // Animate skill bars on scroll
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.style.opacity = '1';
    });
  }, { threshold: 0.2 });
  document.querySelectorAll('.card, .skill').forEach(el => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.5s ease';
    observer.observe(el);
  });
});`,
  },

  ecommerce: {
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Luminos — Handmade Jewelry</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <header class="header">
    <div class="header__inner">
      <div class="logo">✦ Luminos</div>
      <nav class="nav">
        <a href="#">Collections</a>
        <a href="#">About</a>
        <a href="#">Lookbook</a>
        <a href="#">Care</a>
      </nav>
      <div class="header__actions">
        <button class="icon-btn" aria-label="Search">&#128269;</button>
        <button class="icon-btn cart-btn" aria-label="Cart">&#128722; <span class="cart-count">0</span></button>
      </div>
    </div>
  </header>

  <section class="hero">
    <div class="hero__text">
      <h1>Wear Something <em>Extraordinary</em></h1>
      <p>Handcrafted jewelry made with ethically sourced gemstones and recycled metals.</p>
      <a href="#" class="btn">Shop Collection</a>
    </div>
  </section>

  <section class="section">
    <h2 class="section__title">New Arrivals</h2>
    <div class="products">
      <div class="product" data-id="1">
        <div class="product__img product__img--1">
          <button class="wishlist">&#9825;</button>
        </div>
        <div class="product__info">
          <h3>Aurora Ring</h3>
          <div class="product__meta"><span class="price">$89</span><span class="rating">★★★★★</span></div>
          <button class="btn btn--sm add-to-cart" data-name="Aurora Ring" data-price="89">Add to Cart</button>
        </div>
      </div>
      <div class="product" data-id="2">
        <div class="product__img product__img--2">
          <button class="wishlist">&#9825;</button>
        </div>
        <div class="product__info">
          <h3>Celestial Necklace</h3>
          <div class="product__meta"><span class="price">$145</span><span class="rating">★★★★☆</span></div>
          <button class="btn btn--sm add-to-cart" data-name="Celestial Necklace" data-price="145">Add to Cart</button>
        </div>
      </div>
      <div class="product" data-id="3">
        <div class="product__img product__img--3">
          <button class="wishlist">&#9825;</button>
        </div>
        <div class="product__info">
          <h3>Moonstone Earrings</h3>
          <div class="product__meta"><span class="price">$67</span><span class="rating">★★★★★</span></div>
          <button class="btn btn--sm add-to-cart" data-name="Moonstone Earrings" data-price="67">Add to Cart</button>
        </div>
      </div>
      <div class="product" data-id="4">
        <div class="product__img product__img--4">
          <button class="wishlist">&#9825;</button>
        </div>
        <div class="product__info">
          <h3>Gold Bangle Set</h3>
          <div class="product__meta"><span class="price">$112</span><span class="rating">★★★★☆</span></div>
          <button class="btn btn--sm add-to-cart" data-name="Gold Bangle Set" data-price="112">Add to Cart</button>
        </div>
      </div>
    </div>
  </section>

  <section class="banner">
    <h2>Free shipping on orders over $150</h2>
    <p>Worldwide delivery · 30-day returns · Ethically made</p>
  </section>

  <script src="script.js"></script>
</body>
</html>`,
    css: `*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
:root { --bg: #fdf8f3; --text: #1a1209; --muted: #7a6652; --accent: #c9860a; --surface: #fff9f0; --border: #e8d9c5; }
body { font-family: Georgia, serif; background: var(--bg); color: var(--text); }

.header { position: sticky; top: 0; background: var(--bg); border-bottom: 1px solid var(--border); z-index: 100; }
.header__inner { max-width: 1200px; margin: auto; padding: .9rem 2rem; display: flex; align-items: center; gap: 2rem; }
.logo { font-size: 1.3rem; font-weight: 600; letter-spacing: .05em; color: var(--accent); flex: 1; }
.nav { display: flex; gap: 2rem; }
.nav a { color: var(--muted); font-size: .875rem; text-decoration: none; transition: color .2s; }
.nav a:hover { color: var(--text); }
.header__actions { display: flex; gap: .75rem; margin-left: auto; }
.icon-btn { background: none; border: none; cursor: pointer; font-size: 1.1rem; color: var(--text); position: relative; }
.cart-count { position: absolute; top: -8px; right: -8px; background: var(--accent); color: #fff; font-size: .65rem; width: 16px; height: 16px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-family: sans-serif; }

.hero { min-height: 500px; background: linear-gradient(135deg, #2d1a0e 0%, #5c3317 100%); display: flex; align-items: center; padding: 4rem 2rem; }
.hero__text { max-width: 560px; margin: auto; text-align: center; }
.hero__text h1 { font-size: clamp(2rem, 5vw, 3rem); color: #fdf8f3; margin-bottom: 1rem; line-height: 1.2; }
.hero__text em { color: var(--accent); font-style: normal; }
.hero__text p { color: #c4a882; font-size: 1.05rem; margin-bottom: 2rem; }

.btn { display: inline-block; background: var(--accent); color: #fff; padding: .7rem 1.75rem; border-radius: .35rem; font-size: .9rem; font-family: sans-serif; border: none; cursor: pointer; text-decoration: none; transition: background .2s; }
.btn:hover { background: #a66e05; }
.btn--sm { padding: .5rem 1rem; font-size: .8rem; width: 100%; text-align: center; }

.section { max-width: 1200px; margin: auto; padding: 4rem 2rem; }
.section__title { font-size: 1.6rem; margin-bottom: 2rem; }

.products { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 2rem; }
.product { background: var(--surface); border: 1px solid var(--border); border-radius: .75rem; overflow: hidden; }
.product__img { height: 240px; position: relative; }
.product__img--1 { background: linear-gradient(135deg, #c9860a22, #c9860a55); }
.product__img--2 { background: linear-gradient(135deg, #1a2d4a, #2a4a7f); }
.product__img--3 { background: linear-gradient(135deg, #2a1a3a, #6b21a8); }
.product__img--4 { background: linear-gradient(135deg, #3a2a10, #a66e05); }
.wishlist { position: absolute; top: 12px; right: 12px; background: #fff; border: none; width: 32px; height: 32px; border-radius: 50%; cursor: pointer; font-size: 1rem; }
.product__info { padding: 1.25rem; }
.product__info h3 { font-size: 1rem; margin-bottom: .5rem; }
.product__meta { display: flex; justify-content: space-between; align-items: center; margin-bottom: .75rem; }
.price { font-weight: 700; color: var(--accent); font-family: sans-serif; }
.rating { font-size: .8rem; color: #d97706; }

.banner { background: var(--text); color: #fdf8f3; text-align: center; padding: 3rem 2rem; }
.banner h2 { font-size: 1.4rem; margin-bottom: .5rem; }
.banner p { color: #c4a882; font-size: .9rem; }`,
    js: `// E-commerce cart logic
let cart = [];
document.addEventListener('DOMContentLoaded', () => {
  const countEl = document.querySelector('.cart-count');
  document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', () => {
      cart.push({ name: btn.dataset.name, price: Number(btn.dataset.price) });
      countEl.textContent = cart.length;
      btn.textContent = 'Added ✓';
      btn.style.background = '#16a34a';
      setTimeout(() => { btn.textContent = 'Add to Cart'; btn.style.background = ''; }, 1500);
    });
  });
  document.querySelectorAll('.wishlist').forEach(btn => {
    btn.addEventListener('click', () => { btn.textContent = btn.textContent === '♡' ? '♥' : '♡'; });
  });
});`,
  },

  blog: {
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Thoughtful — A Design &amp; Tech Blog</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <header class="header">
    <div class="inner">
      <a href="#" class="logo">Thoughtful</a>
      <nav>
        <a href="#">Design</a><a href="#">Technology</a><a href="#">Culture</a><a href="#">About</a>
      </nav>
      <button class="subscribe-btn">Subscribe</button>
    </div>
  </header>
  <main>
    <article class="hero-post">
      <div class="hero-post__img"></div>
      <div class="hero-post__body">
        <span class="tag tag--design">Design Systems</span>
        <h1><a href="#">Why Your Design System is Failing (And How to Fix It)</a></h1>
        <p>After auditing over 50 design systems at scale, I've found that the biggest failure point isn't the components—it's the culture around them.</p>
        <div class="meta">
          <img class="avatar" src="" alt="" />
          <div>
            <span class="author">Sarah Chen</span>
            <span class="date">March 28, 2026 · 8 min read</span>
          </div>
        </div>
      </div>
    </article>
    <div class="posts-grid">
      <article class="post-card">
        <div class="post-card__img post-card__img--2"></div>
        <div class="post-card__body">
          <span class="tag tag--tech">AI Tools</span>
          <h2><a href="#">Using AI as a Creative Collaborator, Not a Replacement</a></h2>
          <p>The best designers I know use AI to amplify their thinking, not substitute it.</p>
          <span class="date">Mar 20 · 5 min</span>
        </div>
      </article>
      <article class="post-card">
        <div class="post-card__img post-card__img--3"></div>
        <div class="post-card__body">
          <span class="tag tag--culture">Culture</span>
          <h2><a href="#">The 4-Day Work Week: One Year Later</a></h2>
          <p>Our team tried a compressed schedule. Here's what we learned about productivity and wellbeing.</p>
          <span class="date">Mar 14 · 6 min</span>
        </div>
      </article>
      <article class="post-card">
        <div class="post-card__img post-card__img--4"></div>
        <div class="post-card__body">
          <span class="tag tag--design">Typography</span>
          <h2><a href="#">Variable Fonts Are Ready. Is Your Stack?</a></h2>
          <p>A deep dive into implementing variable fonts for performance and expressiveness.</p>
          <span class="date">Mar 6 · 7 min</span>
        </div>
      </article>
    </div>
  </main>
  <script src="script.js"></script>
</body>
</html>`,
    css: `*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
:root { --bg: #fffef7; --text: #1c1c1e; --muted: #6e6e73; --accent: #0071e3; --border: #e0e0e0; }
body { font-family: 'Georgia', serif; background: var(--bg); color: var(--text); }
a { color: inherit; text-decoration: none; }
.header { border-bottom: 1px solid var(--border); padding: .9rem 0; position: sticky; top: 0; background: var(--bg); z-index: 100; }
.header .inner { max-width: 1100px; margin: auto; padding: 0 2rem; display: flex; align-items: center; gap: 2rem; }
.logo { font-size: 1.3rem; font-style: italic; font-weight: 700; flex: 1; }
.header nav { display: flex; gap: 1.5rem; }
.header nav a { font-family: system-ui, sans-serif; font-size: .85rem; color: var(--muted); transition: color .2s; }
.header nav a:hover { color: var(--text); }
.subscribe-btn { background: var(--text); color: var(--bg); border: none; padding: .5rem 1.2rem; border-radius: 100px; font-family: system-ui, sans-serif; font-size: .8rem; cursor: pointer; }
.hero-post { max-width: 1100px; margin: 3rem auto; padding: 0 2rem; display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; align-items: center; }
.hero-post__img { height: 360px; background: linear-gradient(135deg, #1a2d5a, #3b5998); border-radius: .75rem; }
.hero-post__body .tag { margin-bottom: 1rem; display: inline-block; }
.hero-post__body h1 { font-size: clamp(1.4rem, 3vw, 2rem); line-height: 1.25; margin-bottom: 1rem; }
.hero-post__body h1 a:hover { color: var(--accent); }
.hero-post__body p { color: var(--muted); font-size: 1rem; margin-bottom: 1.5rem; }
.meta { display: flex; align-items: center; gap: .75rem; }
.avatar { width: 40px; height: 40px; border-radius: 50%; background: #3b5998; }
.author { display: block; font-size: .875rem; font-weight: 600; font-family: system-ui; }
.date { display: block; font-size: .8rem; color: var(--muted); font-family: system-ui; }
.tag { font-family: system-ui; font-size: .7rem; font-weight: 600; padding: .2rem .65rem; border-radius: 100px; text-transform: uppercase; letter-spacing: .05em; }
.tag--design { background: #dbeafe; color: #1d4ed8; }
.tag--tech { background: #dcfce7; color: #166534; }
.tag--culture { background: #fce7f3; color: #9d174d; }
.posts-grid { max-width: 1100px; margin: 2rem auto 4rem; padding: 0 2rem; display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 2rem; }
.post-card { border: 1px solid var(--border); border-radius: .75rem; overflow: hidden; }
.post-card__img { height: 200px; }
.post-card__img--2 { background: linear-gradient(135deg, #064e3b, #059669); }
.post-card__img--3 { background: linear-gradient(135deg, #451a03, #b45309); }
.post-card__img--4 { background: linear-gradient(135deg, #2e1065, #7c3aed); }
.post-card__body { padding: 1.25rem; }
.post-card__body .tag { margin-bottom: .75rem; }
.post-card__body h2 { font-size: 1.05rem; line-height: 1.3; margin-bottom: .5rem; }
.post-card__body h2 a:hover { color: var(--accent); }
.post-card__body p { font-size: .875rem; color: var(--muted); margin-bottom: .75rem; }
@media (max-width: 768px) { .hero-post { grid-template-columns: 1fr; } }`,
    js: `document.querySelector('.subscribe-btn')?.addEventListener('click', () => {
  const email = prompt('Enter your email for updates:');
  if (email) alert('Thanks for subscribing, ' + email + '!');
});`,
  },

  landing: {
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Nexus — Ship Faster, Scale Smarter</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <header class="header">
    <div class="inner">
      <div class="logo">⬡ Nexus</div>
      <nav><a href="#features">Features</a><a href="#pricing">Pricing</a><a href="#">Docs</a></nav>
      <div class="header-cta">
        <a href="#" class="btn-ghost">Log In</a>
        <a href="#" class="btn">Start Free Trial</a>
      </div>
    </div>
  </header>
  <section class="hero">
    <div class="badge">Now in Public Beta</div>
    <h1>Deploy in seconds.<br /><span>Scale to millions.</span></h1>
    <p>Nexus is the developer platform that makes backend infrastructure feel like writing a todo app. No ops team required.</p>
    <div class="hero-actions">
      <a href="#" class="btn btn--lg">Get Started Free</a>
      <a href="#" class="btn-ghost btn--lg">View Docs →</a>
    </div>
    <div class="hero-code"><pre><code>$ npm install @nexus/cli
$ nexus deploy
✓ Deployed to production in 4.2s</code></pre></div>
  </section>
  <section class="features" id="features">
    <h2>Everything you need to ship</h2>
    <div class="feature-grid">
      <div class="feature">
        <div class="feature__icon">⚡</div>
        <h3>Zero-config deploys</h3>
        <p>Push to git and watch your app go live. No YAML, no Dockerfiles, no headaches.</p>
      </div>
      <div class="feature">
        <div class="feature__icon">🔒</div>
        <h3>Built-in security</h3>
        <p>SSL, DDoS protection, secrets management — all included by default.</p>
      </div>
      <div class="feature">
        <div class="feature__icon">📊</div>
        <h3>Real-time metrics</h3>
        <p>Latency, throughput, error rates. Know what's happening at every layer.</p>
      </div>
      <div class="feature">
        <div class="feature__icon">🌍</div>
        <h3>Global edge network</h3>
        <p>50+ PoPs worldwide. Your users get sub-50ms responses anywhere on Earth.</p>
      </div>
    </div>
  </section>
  <section class="cta-band">
    <h2>Start building today</h2>
    <p>No credit card required. Free tier forever.</p>
    <form class="cta-form">
      <input type="email" placeholder="Enter your work email" />
      <button type="submit" class="btn">Get Early Access</button>
    </form>
  </section>
  <script src="script.js"></script>
</body>
</html>`,
    css: `*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
:root { --bg: #06090f; --surface: #0d1117; --border: #21262d; --text: #e6edf3; --muted: #8b949e; --primary: #4493f8; --primary-dark: #1f6feb; }
body { font-family: system-ui, sans-serif; background: var(--bg); color: var(--text); }
a { text-decoration: none; }
.header { border-bottom: 1px solid var(--border); padding: .85rem 0; position: sticky; top: 0; background: rgba(6,9,15,.85); backdrop-filter: blur(8px); z-index: 100; }
.header .inner { max-width: 1100px; margin: auto; padding: 0 2rem; display: flex; align-items: center; gap: 2rem; }
.logo { font-size: 1.1rem; font-weight: 700; color: var(--primary); flex: 1; }
.header nav { display: flex; gap: 1.5rem; }
.header nav a { font-size: .875rem; color: var(--muted); transition: color .2s; }
.header nav a:hover { color: var(--text); }
.header-cta { display: flex; gap: .75rem; margin-left: auto; align-items: center; }
.btn { display: inline-flex; background: var(--primary); color: #fff; padding: .55rem 1.25rem; border-radius: .4rem; font-size: .875rem; font-weight: 600; border: none; cursor: pointer; transition: background .2s; }
.btn:hover { background: var(--primary-dark); }
.btn--lg { padding: .75rem 1.75rem; font-size: 1rem; }
.btn-ghost { color: var(--muted); font-size: .875rem; transition: color .2s; background: none; border: none; cursor: pointer; }
.btn-ghost:hover { color: var(--text); }
.hero { max-width: 800px; margin: auto; text-align: center; padding: 6rem 2rem 4rem; }
.badge { display: inline-block; background: rgba(68,147,248,.15); color: var(--primary); border: 1px solid rgba(68,147,248,.3); font-size: .75rem; padding: .3rem .85rem; border-radius: 100px; margin-bottom: 1.5rem; font-weight: 600; }
.hero h1 { font-size: clamp(2.2rem, 6vw, 4rem); font-weight: 800; line-height: 1.1; margin-bottom: 1.25rem; }
.hero h1 span { color: var(--primary); }
.hero p { color: var(--muted); font-size: 1.15rem; max-width: 560px; margin: 0 auto 2rem; }
.hero-actions { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; margin-bottom: 3rem; }
.hero-code { background: var(--surface); border: 1px solid var(--border); border-radius: .65rem; padding: 1.25rem 1.75rem; text-align: left; display: inline-block; }
.hero-code pre { font-family: monospace; font-size: .85rem; color: var(--muted); white-space: pre; }
.hero-code code { color: var(--text); }
.features { max-width: 1100px; margin: 4rem auto; padding: 0 2rem; }
.features h2 { text-align: center; font-size: 1.8rem; margin-bottom: 3rem; }
.feature-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 1.5rem; }
.feature { background: var(--surface); border: 1px solid var(--border); border-radius: .75rem; padding: 1.75rem; }
.feature__icon { font-size: 2rem; margin-bottom: 1rem; }
.feature h3 { font-size: 1rem; margin-bottom: .5rem; }
.feature p { font-size: .875rem; color: var(--muted); }
.cta-band { background: var(--surface); border-top: 1px solid var(--border); text-align: center; padding: 5rem 2rem; }
.cta-band h2 { font-size: 1.8rem; margin-bottom: .75rem; }
.cta-band p { color: var(--muted); margin-bottom: 2rem; }
.cta-form { display: flex; gap: .75rem; justify-content: center; flex-wrap: wrap; }
.cta-form input { background: var(--bg); border: 1px solid var(--border); color: var(--text); padding: .65rem 1.25rem; border-radius: .4rem; font-size: .9rem; width: 280px; }
.cta-form input:focus { outline: none; border-color: var(--primary); }`,
    js: `document.querySelector('.cta-form')?.addEventListener('submit', e => {
  e.preventDefault();
  const email = e.target.querySelector('input').value;
  if (email) { alert('You are on the list! We will reach out to ' + email + ' soon.'); e.target.reset(); }
});`,
  },

  restaurant: {
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Ember &amp; Oak — Modern American Cuisine</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <header class="header">
    <div class="inner">
      <div class="logo">Ember &amp; Oak</div>
      <nav><a href="#menu">Menu</a><a href="#about">Our Story</a><a href="#">Events</a></nav>
      <a href="#reserve" class="btn">Reserve a Table</a>
    </div>
  </header>
  <section class="hero">
    <div class="hero__overlay">
      <span class="hero__tag">Est. 2019 · Chicago, IL</span>
      <h1>Where Fire Meets Flavor</h1>
      <p>Wood-fired cooking, seasonal ingredients, and an atmosphere you will never forget.</p>
      <div class="hero-btns">
        <a href="#menu" class="btn">Explore Menu</a>
        <a href="#reserve" class="btn btn--outline">Book a Table</a>
      </div>
    </div>
  </section>
  <section class="section" id="menu">
    <h2 class="section__title">Tonight's Menu</h2>
    <div class="menu-tabs">
      <button class="tab tab--active" data-tab="starters">Starters</button>
      <button class="tab" data-tab="mains">Mains</button>
      <button class="tab" data-tab="desserts">Desserts</button>
    </div>
    <div class="menu-items" id="starters">
      <div class="menu-item"><div><h3>Burrata &amp; Heirloom Tomato</h3><p>Fresh burrata, summer tomatoes, aged balsamic, micro basil</p></div><span class="price">$18</span></div>
      <div class="menu-item"><div><h3>Wood-Smoked Beef Tartare</h3><p>Hand-chopped sirloin, quail egg, capers, sourdough crisps</p></div><span class="price">$22</span></div>
      <div class="menu-item"><div><h3>Roasted Beet Salad</h3><p>Golden beets, whipped goat cheese, candied walnuts, citrus</p></div><span class="price">$16</span></div>
    </div>
    <div class="menu-items hidden" id="mains">
      <div class="menu-item"><div><h3>42-Day Dry-Aged Ribeye</h3><p>12oz prime ribeye, compound butter, hand-cut fries, au jus</p></div><span class="price">$68</span></div>
      <div class="menu-item"><div><h3>Whole Roasted Cauliflower</h3><p>Chermoula, golden raisin, marcona almonds, harissa yogurt</p></div><span class="price">$32</span></div>
    </div>
    <div class="menu-items hidden" id="desserts">
      <div class="menu-item"><div><h3>Smoked Chocolate Tart</h3><p>65% Valrhona ganache, sea salt, crème anglaise</p></div><span class="price">$14</span></div>
      <div class="menu-item"><div><h3>Stone Fruit Crumble</h3><p>Seasonal stone fruit, oat crumble, vanilla ice cream</p></div><span class="price">$12</span></div>
    </div>
  </section>
  <section class="reserve" id="reserve">
    <div class="reserve__inner">
      <h2>Make a Reservation</h2>
      <form class="reserve-form">
        <input type="text" placeholder="Full Name" />
        <input type="email" placeholder="Email" />
        <input type="date" />
        <select><option>2 guests</option><option>4 guests</option><option>6+ guests</option></select>
        <button type="submit" class="btn btn--full">Request Reservation</button>
      </form>
    </div>
  </section>
  <script src="script.js"></script>
</body>
</html>`,
    css: `*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
:root { --bg: #0e0a07; --surface: #1a1209; --text: #f5ede4; --muted: #9e8878; --accent: #e8a04a; --border: #2e2118; }
body { font-family: Georgia, serif; background: var(--bg); color: var(--text); }
.header { position: sticky; top: 0; background: rgba(14,10,7,.9); backdrop-filter: blur(8px); border-bottom: 1px solid var(--border); z-index: 100; }
.header .inner { max-width: 1100px; margin: auto; padding: .9rem 2rem; display: flex; align-items: center; gap: 2rem; }
.logo { font-size: 1.25rem; font-style: italic; color: var(--accent); flex: 1; }
.header nav { display: flex; gap: 2rem; }
.header nav a { color: var(--muted); font-family: system-ui; font-size: .85rem; text-decoration: none; transition: color .2s; }
.header nav a:hover { color: var(--text); }
.btn { display: inline-flex; background: var(--accent); color: var(--bg); padding: .6rem 1.4rem; border-radius: .35rem; font-family: system-ui; font-size: .875rem; font-weight: 600; border: none; cursor: pointer; text-decoration: none; transition: background .2s; }
.btn:hover { background: #d08e3a; }
.btn--outline { background: transparent; color: var(--text); border: 1px solid rgba(255,255,255,.25); }
.btn--outline:hover { background: rgba(255,255,255,.08); }
.btn--full { width: 100%; justify-content: center; padding: .75rem; }
.hero { min-height: 70vh; background: linear-gradient(to bottom, rgba(14,10,7,.3) 0%, rgba(14,10,7,.85) 100%), linear-gradient(135deg, #3d2010 0%, #1a0e06 100%); display: flex; align-items: center; justify-content: center; text-align: center; padding: 4rem 2rem; }
.hero__overlay { max-width: 600px; }
.hero__tag { font-family: system-ui; font-size: .75rem; letter-spacing: .12em; color: var(--muted); text-transform: uppercase; display: block; margin-bottom: 1.5rem; }
.hero h1 { font-size: clamp(2.5rem, 7vw, 4.5rem); font-weight: 400; margin-bottom: 1rem; }
.hero p { color: var(--muted); font-size: 1.1rem; margin-bottom: 2rem; }
.hero-btns { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; }
.section { max-width: 900px; margin: 4rem auto; padding: 0 2rem; }
.section__title { font-size: 1.7rem; font-weight: 400; margin-bottom: 2rem; text-align: center; }
.menu-tabs { display: flex; gap: .5rem; margin-bottom: 2rem; justify-content: center; }
.tab { background: none; border: 1px solid var(--border); color: var(--muted); padding: .5rem 1.5rem; border-radius: 100px; font-family: system-ui; font-size: .875rem; cursor: pointer; transition: all .2s; }
.tab--active, .tab:hover { background: var(--accent); border-color: var(--accent); color: var(--bg); }
.menu-items { display: flex; flex-direction: column; gap: 0; }
.menu-item { display: flex; justify-content: space-between; align-items: start; padding: 1.25rem 0; border-bottom: 1px solid var(--border); gap: 2rem; }
.menu-item h3 { font-size: 1rem; margin-bottom: .35rem; }
.menu-item p { color: var(--muted); font-size: .85rem; }
.price { color: var(--accent); font-family: system-ui; font-weight: 600; white-space: nowrap; }
.hidden { display: none; }
.reserve { background: var(--surface); border-top: 1px solid var(--border); padding: 4rem 2rem; }
.reserve__inner { max-width: 500px; margin: auto; text-align: center; }
.reserve__inner h2 { font-size: 1.7rem; font-weight: 400; margin-bottom: 2rem; }
.reserve-form { display: flex; flex-direction: column; gap: 1rem; text-align: left; }
.reserve-form input, .reserve-form select { background: var(--bg); border: 1px solid var(--border); color: var(--text); padding: .75rem 1rem; border-radius: .35rem; font-family: system-ui; font-size: .9rem; }
.reserve-form input:focus, .reserve-form select:focus { outline: none; border-color: var(--accent); }`,
    js: `document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('tab--active'));
    document.querySelectorAll('.menu-items').forEach(m => m.classList.add('hidden'));
    tab.classList.add('tab--active');
    document.getElementById(tab.dataset.tab)?.classList.remove('hidden');
  });
});
document.querySelector('.reserve-form')?.addEventListener('submit', e => {
  e.preventDefault();
  alert('Reservation request sent! We will confirm by email within 24 hours.');
  e.target.reset();
});`,
  },

  dashboard: {
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Pulse — Analytics Dashboard</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body class="dashboard">
  <aside class="sidebar">
    <div class="sidebar__logo">⬡ Pulse</div>
    <nav class="sidebar__nav">
      <a class="nav-item nav-item--active" href="#">📊 Overview</a>
      <a class="nav-item" href="#">📈 Analytics</a>
      <a class="nav-item" href="#">👥 Audience</a>
      <a class="nav-item" href="#">💬 Engagement</a>
      <a class="nav-item" href="#">⚙️ Settings</a>
    </nav>
  </aside>
  <div class="main">
    <header class="topbar">
      <h1 class="topbar__title">Overview</h1>
      <div class="topbar__actions">
        <select class="period-select"><option>Last 7 days</option><option>Last 30 days</option><option>Last 90 days</option></select>
        <button class="btn">Export</button>
      </div>
    </header>
    <div class="content">
      <div class="stats-grid">
        <div class="stat-card">
          <span class="stat-card__label">Total Users</span>
          <span class="stat-card__value" id="users">0</span>
          <span class="stat-card__change stat-card__change--up">▲ 12.5%</span>
        </div>
        <div class="stat-card">
          <span class="stat-card__label">Page Views</span>
          <span class="stat-card__value" id="views">0</span>
          <span class="stat-card__change stat-card__change--up">▲ 8.2%</span>
        </div>
        <div class="stat-card">
          <span class="stat-card__label">Conversion Rate</span>
          <span class="stat-card__value" id="conv">0%</span>
          <span class="stat-card__change stat-card__change--down">▼ 1.1%</span>
        </div>
        <div class="stat-card">
          <span class="stat-card__label">Avg. Session</span>
          <span class="stat-card__value" id="session">0s</span>
          <span class="stat-card__change stat-card__change--up">▲ 5.4%</span>
        </div>
      </div>
      <div class="charts-grid">
        <div class="chart-card">
          <h3>Traffic Overview</h3>
          <div class="bar-chart" id="barChart"></div>
        </div>
        <div class="chart-card">
          <h3>Top Pages</h3>
          <table class="pages-table">
            <thead><tr><th>Page</th><th>Views</th><th>Bounce</th></tr></thead>
            <tbody id="pagesTable"></tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
  <script src="script.js"></script>
</body>
</html>`,
    css: `*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
:root { --bg: #0f1117; --surface: #1a1d24; --border: #2a2d36; --text: #e4e6ea; --muted: #6c7080; --primary: #4f8ef7; --green: #22c55e; --red: #ef4444; }
body.dashboard { font-family: system-ui, sans-serif; background: var(--bg); color: var(--text); display: flex; min-height: 100vh; }
.sidebar { width: 220px; min-height: 100vh; background: var(--surface); border-right: 1px solid var(--border); padding: 1.5rem 1rem; flex-shrink: 0; }
.sidebar__logo { font-size: 1.1rem; font-weight: 700; color: var(--primary); margin-bottom: 2rem; padding: 0 .75rem; }
.sidebar__nav { display: flex; flex-direction: column; gap: .25rem; }
.nav-item { display: flex; align-items: center; gap: .75rem; padding: .6rem .75rem; border-radius: .4rem; color: var(--muted); font-size: .875rem; text-decoration: none; transition: all .2s; }
.nav-item:hover { background: var(--border); color: var(--text); }
.nav-item--active { background: rgba(79,142,247,.15); color: var(--primary); }
.main { flex: 1; display: flex; flex-direction: column; overflow: hidden; }
.topbar { display: flex; align-items: center; justify-content: space-between; padding: 1.25rem 2rem; border-bottom: 1px solid var(--border); }
.topbar__title { font-size: 1.25rem; font-weight: 600; }
.topbar__actions { display: flex; gap: .75rem; align-items: center; }
.period-select { background: var(--surface); border: 1px solid var(--border); color: var(--text); padding: .45rem .75rem; border-radius: .35rem; font-size: .8rem; }
.btn { background: var(--primary); color: #fff; border: none; padding: .45rem 1rem; border-radius: .35rem; font-size: .8rem; cursor: pointer; }
.content { padding: 2rem; overflow-y: auto; flex: 1; }
.stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; margin-bottom: 1.5rem; }
.stat-card { background: var(--surface); border: 1px solid var(--border); border-radius: .6rem; padding: 1.25rem; }
.stat-card__label { display: block; font-size: .75rem; color: var(--muted); margin-bottom: .5rem; text-transform: uppercase; letter-spacing: .05em; }
.stat-card__value { display: block; font-size: 1.8rem; font-weight: 700; margin-bottom: .35rem; }
.stat-card__change { font-size: .75rem; font-weight: 600; }
.stat-card__change--up { color: var(--green); }
.stat-card__change--down { color: var(--red); }
.charts-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 1rem; }
.chart-card { background: var(--surface); border: 1px solid var(--border); border-radius: .6rem; padding: 1.25rem; }
.chart-card h3 { font-size: .9rem; margin-bottom: 1rem; color: var(--muted); }
.bar-chart { display: flex; align-items: flex-end; gap: 8px; height: 160px; }
.bar-chart .bar { flex: 1; background: var(--primary); border-radius: 3px 3px 0 0; opacity: .85; transition: opacity .2s; }
.bar-chart .bar:hover { opacity: 1; }
.pages-table { width: 100%; border-collapse: collapse; font-size: .8rem; }
.pages-table th { text-align: left; padding: .5rem .75rem; color: var(--muted); font-weight: 500; border-bottom: 1px solid var(--border); }
.pages-table td { padding: .6rem .75rem; border-bottom: 1px solid var(--border); }
.pages-table tr:last-child td { border: none; }
@media (max-width: 900px) { .stats-grid { grid-template-columns: 1fr 1fr; } .charts-grid { grid-template-columns: 1fr; } .sidebar { display: none; } }`,
    js: `document.addEventListener('DOMContentLoaded', () => {
  // Animate counters
  const counters = [
    { el: document.getElementById('users'), target: 47832, suffix: '' },
    { el: document.getElementById('views'), target: 284956, suffix: '' },
    { el: document.getElementById('conv'), target: 3.68, suffix: '%', decimals: 2 },
    { el: document.getElementById('session'), target: 4.2, suffix: 'm', decimals: 1 },
  ];
  counters.forEach(({ el, target, suffix, decimals = 0 }) => {
    if (!el) return;
    let start = 0;
    const step = target / 50;
    const timer = setInterval(() => {
      start = Math.min(start + step, target);
      el.textContent = start.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + suffix;
      if (start >= target) clearInterval(timer);
    }, 30);
  });

  // Generate bar chart
  const chart = document.getElementById('barChart');
  if (chart) {
    const data = [45,72,38,91,65,84,73,95,67,82,71,88,79,93,61];
    const max = Math.max(...data);
    data.forEach(v => {
      const bar = document.createElement('div');
      bar.className = 'bar';
      bar.style.height = (v / max * 100) + '%';
      bar.title = v + 'k visits';
      chart.appendChild(bar);
    });
  }

  // Pages table
  const tbody = document.getElementById('pagesTable');
  if (tbody) {
    const pages = [['/ (Home)','42,183','28%'],['/ blog','18,492','41%'],['/pricing','12,847','35%'],['/docs','9,201','52%'],['/signup','7,634','18%']];
    pages.forEach(([page,views,bounce]) => {
      tbody.innerHTML += '<tr><td>' + page + '</td><td>' + views + '</td><td>' + bounce + '</td></tr>';
    });
  }
});`,
  },

  generic: {
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>My Website</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <header class="header">
    <nav class="nav">
      <div class="logo">MyBrand</div>
      <ul>
        <li><a href="#features">Features</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
      <a href="#" class="btn">Get Started</a>
    </nav>
  </header>

  <section class="hero">
    <h1>Build Something <span>Amazing</span></h1>
    <p>A clean, modern starting point for your next web project.</p>
    <div class="hero-actions">
      <a href="#" class="btn btn--lg">Get Started Free</a>
      <a href="#features" class="btn-link">Learn More →</a>
    </div>
  </section>

  <section class="features" id="features">
    <h2>Why Choose Us</h2>
    <div class="feature-row">
      <div class="feature-card"><div class="feature-icon">🚀</div><h3>Fast</h3><p>Blazing fast performance with optimized code and minimal dependencies.</p></div>
      <div class="feature-card"><div class="feature-icon">🎨</div><h3>Beautiful</h3><p>Clean, modern design that looks great on any device or screen size.</p></div>
      <div class="feature-card"><div class="feature-icon">🔧</div><h3>Flexible</h3><p>Easily customizable to match your brand and unique requirements.</p></div>
    </div>
  </section>

  <section class="cta" id="contact">
    <h2>Ready to Get Started?</h2>
    <p>Join thousands of happy users today.</p>
    <form class="cta-form">
      <input type="email" placeholder="Enter your email" />
      <button type="submit" class="btn">Join Now</button>
    </form>
  </section>

  <footer class="footer">
    <p>&copy; 2026 MyBrand. All rights reserved.</p>
  </footer>

  <script src="script.js"></script>
</body>
</html>`,
    css: `*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
:root { --bg: #ffffff; --text: #111827; --muted: #6b7280; --primary: #4f46e5; --primary-dark: #4338ca; --surface: #f9fafb; --border: #e5e7eb; }
body { font-family: system-ui, sans-serif; background: var(--bg); color: var(--text); }
a { text-decoration: none; color: inherit; }
.header { border-bottom: 1px solid var(--border); position: sticky; top: 0; background: rgba(255,255,255,.9); backdrop-filter: blur(8px); z-index: 100; }
.nav { max-width: 1100px; margin: auto; padding: .9rem 2rem; display: flex; align-items: center; gap: 2rem; }
.logo { font-size: 1.2rem; font-weight: 700; color: var(--primary); flex: 1; }
.nav ul { list-style: none; display: flex; gap: 2rem; }
.nav ul a { color: var(--muted); font-size: .875rem; transition: color .2s; }
.nav ul a:hover { color: var(--text); }
.btn { display: inline-flex; background: var(--primary); color: #fff; padding: .6rem 1.4rem; border-radius: .5rem; font-size: .875rem; font-weight: 600; border: none; cursor: pointer; transition: background .2s; }
.btn:hover { background: var(--primary-dark); }
.btn--lg { padding: .8rem 1.8rem; font-size: 1rem; }
.btn-link { color: var(--muted); font-size: 1rem; }
.btn-link:hover { color: var(--text); }
.hero { max-width: 800px; margin: auto; text-align: center; padding: 6rem 2rem 4rem; }
.hero h1 { font-size: clamp(2rem, 6vw, 3.5rem); font-weight: 800; line-height: 1.1; margin-bottom: 1rem; }
.hero h1 span { color: var(--primary); }
.hero p { color: var(--muted); font-size: 1.1rem; margin-bottom: 2rem; }
.hero-actions { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; align-items: center; }
.features { max-width: 1100px; margin: auto; padding: 5rem 2rem; text-align: center; }
.features h2 { font-size: 1.8rem; margin-bottom: 3rem; }
.feature-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1.5rem; }
.feature-card { background: var(--surface); border: 1px solid var(--border); border-radius: .75rem; padding: 2rem; }
.feature-icon { font-size: 2rem; margin-bottom: 1rem; }
.feature-card h3 { font-size: 1rem; margin-bottom: .5rem; }
.feature-card p { color: var(--muted); font-size: .875rem; }
.cta { background: var(--primary); color: #fff; text-align: center; padding: 5rem 2rem; }
.cta h2 { font-size: 1.8rem; margin-bottom: .75rem; }
.cta p { opacity: .85; margin-bottom: 2rem; }
.cta-form { display: flex; gap: .75rem; justify-content: center; flex-wrap: wrap; }
.cta-form input { background: rgba(255,255,255,.15); border: 1px solid rgba(255,255,255,.3); color: #fff; padding: .65rem 1.25rem; border-radius: .5rem; font-size: .9rem; width: 260px; }
.cta-form input::placeholder { color: rgba(255,255,255,.6); }
.cta .btn { background: #fff; color: var(--primary); }
.cta .btn:hover { background: #f0f0f0; }
.footer { border-top: 1px solid var(--border); text-align: center; padding: 2rem; color: var(--muted); font-size: .875rem; }`,
    js: `document.querySelector('.cta-form')?.addEventListener('submit', e => {
  e.preventDefault();
  const email = e.target.querySelector('input').value;
  if (email) { alert('Welcome aboard! Check ' + email + ' for next steps.'); e.target.reset(); }
});
// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
  });
});`,
  },

  registration: {
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Create Account</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <div class="page">
    <div class="card">
      <div class="card-header">
        <h1>Create Account</h1>
        <p>Join us today — it's free</p>
      </div>
      <form id="regForm" novalidate>
        <div class="form-group">
          <label>Full Name</label>
          <input type="text" id="name" placeholder="Jane Doe" />
          <span class="error" id="nameErr"></span>
        </div>
        <div class="form-group">
          <label>Email Address</label>
          <input type="email" id="email" placeholder="jane@example.com" />
          <span class="error" id="emailErr"></span>
        </div>
        <div class="form-group">
          <label>Password</label>
          <div class="input-wrap">
            <input type="password" id="pw" placeholder="At least 8 characters" />
            <button type="button" class="toggle-pw" data-target="pw">👁</button>
          </div>
          <span class="error" id="pwErr"></span>
        </div>
        <div class="form-group">
          <label>Confirm Password</label>
          <div class="input-wrap">
            <input type="password" id="pw2" placeholder="Re-enter password" />
            <button type="button" class="toggle-pw" data-target="pw2">👁</button>
          </div>
          <span class="error" id="pw2Err"></span>
        </div>
        <div class="form-group">
          <label>Phone (optional)</label>
          <input type="tel" id="phone" placeholder="+1 555 000 0000" />
        </div>
        <button type="submit" class="btn-submit">Create Account</button>
        <p class="login-link">Already have an account? <a href="#">Sign in</a></p>
      </form>
      <div class="success" id="success" style="display:none">
        <span>🎉</span>
        <h2>Account Created!</h2>
        <p>Welcome aboard. Check your email to verify your account.</p>
      </div>
    </div>
  </div>
  <script src="script.js"><\/script>
</body>
</html>`,
    css: `*{box-sizing:border-box;margin:0;padding:0}
body{font-family:system-ui,sans-serif;background:linear-gradient(135deg,#667eea 0%,#764ba2 100%);min-height:100vh;display:flex;align-items:center;justify-content:center;padding:20px}
.page{width:100%;max-width:440px}
.card{background:#fff;border-radius:16px;padding:40px;box-shadow:0 20px 60px rgba(0,0,0,.2)}
.card-header{text-align:center;margin-bottom:32px}
.card-header h1{font-size:1.75rem;font-weight:700;color:#1a1a2e;margin-bottom:8px}
.card-header p{color:#6b7280;font-size:.95rem}
.form-group{margin-bottom:18px}
label{display:block;font-size:.875rem;font-weight:600;color:#374151;margin-bottom:6px}
input{width:100%;padding:10px 14px;border:1.5px solid #e5e7eb;border-radius:8px;font-size:.95rem;transition:.2s;outline:none}
input:focus{border-color:#667eea;box-shadow:0 0 0 3px rgba(102,126,234,.15)}
.input-wrap{position:relative}
.input-wrap input{padding-right:44px}
.toggle-pw{position:absolute;right:12px;top:50%;transform:translateY(-50%);background:none;border:none;cursor:pointer;font-size:1rem;color:#9ca3af}
.error{display:block;color:#ef4444;font-size:.8rem;margin-top:4px;min-height:16px}
.btn-submit{width:100%;padding:12px;background:linear-gradient(135deg,#667eea,#764ba2);color:#fff;border:none;border-radius:8px;font-size:1rem;font-weight:700;cursor:pointer;margin-top:8px;transition:.2s}
.btn-submit:hover{opacity:.9;transform:translateY(-1px)}
.login-link{text-align:center;margin-top:16px;font-size:.875rem;color:#6b7280}
.login-link a{color:#667eea;font-weight:600;text-decoration:none}
.success{text-align:center;padding:20px}
.success span{font-size:3rem;display:block;margin-bottom:16px}
.success h2{font-size:1.5rem;color:#1a1a2e;margin-bottom:8px}
.success p{color:#6b7280}`,
    js: `document.querySelectorAll('.toggle-pw').forEach(btn => {
  btn.addEventListener('click', () => {
    const inp = document.getElementById(btn.dataset.target);
    inp.type = inp.type === 'password' ? 'text' : 'password';
    btn.textContent = inp.type === 'password' ? '👁' : '🙈';
  });
});
document.getElementById('regForm').addEventListener('submit', e => {
  e.preventDefault();
  let ok = true;
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const pw = document.getElementById('pw').value;
  const pw2 = document.getElementById('pw2').value;
  document.getElementById('nameErr').textContent = '';
  document.getElementById('emailErr').textContent = '';
  document.getElementById('pwErr').textContent = '';
  document.getElementById('pw2Err').textContent = '';
  if (!name) { document.getElementById('nameErr').textContent = 'Name is required'; ok = false; }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { document.getElementById('emailErr').textContent = 'Valid email required'; ok = false; }
  if (pw.length < 8) { document.getElementById('pwErr').textContent = 'At least 8 characters'; ok = false; }
  if (pw !== pw2) { document.getElementById('pw2Err').textContent = 'Passwords do not match'; ok = false; }
  if (ok) {
    document.getElementById('regForm').style.display = 'none';
    document.getElementById('success').style.display = 'block';
  }
});`,
  },

  calculator: {
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Calculator</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <div class="wrap">
    <div class="calc">
      <div class="display">
        <div class="prev-op" id="prevOp"></div>
        <div class="current" id="current">0</div>
      </div>
      <div class="buttons">
        <button class="btn span-2 clear" id="clearBtn">C</button>
        <button class="btn del" id="delBtn">⌫</button>
        <button class="btn op" data-op="/">÷</button>
        <button class="btn num" data-num="7">7</button>
        <button class="btn num" data-num="8">8</button>
        <button class="btn num" data-num="9">9</button>
        <button class="btn op" data-op="*">×</button>
        <button class="btn num" data-num="4">4</button>
        <button class="btn num" data-num="5">5</button>
        <button class="btn num" data-num="6">6</button>
        <button class="btn op" data-op="-">−</button>
        <button class="btn num" data-num="1">1</button>
        <button class="btn num" data-num="2">2</button>
        <button class="btn num" data-num="3">3</button>
        <button class="btn op" data-op="+">+</button>
        <button class="btn num span-2" data-num="0">0</button>
        <button class="btn dot" id="dotBtn">.</button>
        <button class="btn eq" id="eqBtn">=</button>
      </div>
    </div>
  </div>
  <script src="script.js"><\/script>
</body>
</html>`,
    css: `*{box-sizing:border-box;margin:0;padding:0}
body{background:#1a1a2e;min-height:100vh;display:flex;align-items:center;justify-content:center;font-family:system-ui,sans-serif}
.wrap{padding:20px}
.calc{background:#16213e;border-radius:24px;padding:24px;box-shadow:0 25px 80px rgba(0,0,0,.5);width:320px}
.display{background:#0f3460;border-radius:16px;padding:20px 24px 16px;margin-bottom:20px;text-align:right;min-height:90px;display:flex;flex-direction:column;justify-content:flex-end}
.prev-op{font-size:.85rem;color:#7c8db5;min-height:22px;word-break:break-all}
.current{font-size:2.5rem;font-weight:700;color:#e2e8f0;word-break:break-all;line-height:1.2}
.buttons{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
.btn{padding:18px 0;border:none;border-radius:12px;font-size:1.1rem;font-weight:600;cursor:pointer;transition:.15s;user-select:none}
.btn:active{transform:scale(.94)}
.span-2{grid-column:span 2}
.num{background:#1a1a2e;color:#e2e8f0}
.num:hover{background:#252547}
.op{background:#e94560;color:#fff}
.op:hover{background:#c73652}
.clear{background:#f97316;color:#fff}
.clear:hover{background:#ea6c0a}
.del{background:#334155;color:#e2e8f0}
.del:hover{background:#475569}
.dot{background:#1a1a2e;color:#e2e8f0}
.dot:hover{background:#252547}
.eq{background:linear-gradient(135deg,#667eea,#764ba2);color:#fff}
.eq:hover{opacity:.9}`,
    js: `let current = '0', prev = '', op = '', justCalc = false;
const cur = document.getElementById('current');
const prevEl = document.getElementById('prevOp');
const update = () => { cur.textContent = current; prevEl.textContent = prev; };
document.querySelectorAll('.num').forEach(b => b.addEventListener('click', () => {
  if (justCalc) { current = ''; justCalc = false; }
  if (current === '0') current = b.dataset.num;
  else if (current.length < 15) current += b.dataset.num;
  update();
}));
document.getElementById('dotBtn').addEventListener('click', () => {
  if (justCalc) { current = '0'; justCalc = false; }
  if (!current.includes('.')) current += '.';
  update();
});
document.querySelectorAll('.op').forEach(b => b.addEventListener('click', () => {
  if (op && !justCalc) calculate();
  prev = current + ' ' + b.textContent;
  op = b.dataset.op;
  current = '';
  justCalc = false;
  update();
}));
function calculate() {
  const a = parseFloat(prev), b = parseFloat(current);
  if (isNaN(a) || isNaN(b)) return;
  let r;
  if (op === '+') r = a + b;
  else if (op === '-') r = a - b;
  else if (op === '*') r = a * b;
  else if (op === '/') r = b === 0 ? 'Error' : a / b;
  prev = ''; op = ''; justCalc = true;
  current = String(typeof r === 'number' ? parseFloat(r.toFixed(10)) : r);
  update();
}
document.getElementById('eqBtn').addEventListener('click', calculate);
document.getElementById('clearBtn').addEventListener('click', () => { current = '0'; prev = ''; op = ''; justCalc = false; update(); });
document.getElementById('delBtn').addEventListener('click', () => {
  current = current.length > 1 ? current.slice(0, -1) : '0'; update();
});
document.addEventListener('keydown', e => {
  if ('0123456789'.includes(e.key)) document.querySelector('[data-num="'+e.key+'"]')?.click();
  else if (e.key === '+') document.querySelector('[data-op="+"]')?.click();
  else if (e.key === '-') document.querySelector('[data-op="-"]')?.click();
  else if (e.key === '*') document.querySelector('[data-op="*"]')?.click();
  else if (e.key === '/') { e.preventDefault(); document.querySelector('[data-op="/"]')?.click(); }
  else if (e.key === 'Enter' || e.key === '=') document.getElementById('eqBtn')?.click();
  else if (e.key === 'Backspace') document.getElementById('delBtn')?.click();
  else if (e.key === 'Escape') document.getElementById('clearBtn')?.click();
  else if (e.key === '.') document.getElementById('dotBtn')?.click();
});`,
  },

  quiz: {
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Quiz App</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <div class="page">
    <div class="quiz-card" id="quizCard">
      <div class="progress-wrap">
        <div class="progress-bar"><div class="progress-fill" id="progressFill"></div></div>
        <span class="progress-text" id="progressText">1 / 5</span>
      </div>
      <h2 class="question" id="question"></h2>
      <div class="options" id="options"></div>
      <button class="btn-next" id="nextBtn" disabled>Next →</button>
    </div>
    <div class="result-card" id="resultCard" style="display:none">
      <div class="score-ring" id="scoreRing"></div>
      <h2 id="resultTitle"></h2>
      <p id="resultMsg"></p>
      <button class="btn-next" id="restartBtn">Try Again</button>
    </div>
  </div>
  <script src="script.js"><\/script>
</body>
</html>`,
    css: `*{box-sizing:border-box;margin:0;padding:0}
body{font-family:system-ui,sans-serif;background:linear-gradient(135deg,#0f2027,#203a43,#2c5364);min-height:100vh;display:flex;align-items:center;justify-content:center;padding:20px}
.page{width:100%;max-width:540px}
.quiz-card,.result-card{background:#fff;border-radius:20px;padding:36px;box-shadow:0 20px 60px rgba(0,0,0,.3)}
.progress-wrap{display:flex;align-items:center;gap:12px;margin-bottom:28px}
.progress-bar{flex:1;height:8px;background:#e5e7eb;border-radius:99px;overflow:hidden}
.progress-fill{height:100%;background:linear-gradient(90deg,#667eea,#764ba2);border-radius:99px;transition:.4s}
.progress-text{font-size:.85rem;font-weight:600;color:#6b7280;white-space:nowrap}
.question{font-size:1.25rem;font-weight:700;color:#1f2937;margin-bottom:24px;line-height:1.5}
.options{display:flex;flex-direction:column;gap:10px;margin-bottom:24px}
.option{padding:14px 18px;border:2px solid #e5e7eb;border-radius:12px;cursor:pointer;font-size:.95rem;color:#374151;transition:.2s;text-align:left;background:#fff}
.option:hover:not(.selected):not(.correct):not(.wrong){border-color:#667eea;background:#f5f3ff}
.option.selected{border-color:#667eea;background:#ede9fe;color:#4338ca}
.option.correct{border-color:#22c55e;background:#f0fdf4;color:#15803d}
.option.wrong{border-color:#ef4444;background:#fef2f2;color:#b91c1c}
.btn-next{width:100%;padding:13px;background:linear-gradient(135deg,#667eea,#764ba2);color:#fff;border:none;border-radius:10px;font-size:1rem;font-weight:700;cursor:pointer;transition:.2s}
.btn-next:disabled{opacity:.4;cursor:not-allowed}
.btn-next:not(:disabled):hover{opacity:.9;transform:translateY(-1px)}
.result-card{text-align:center}
.score-ring{width:120px;height:120px;border-radius:50%;border:8px solid #667eea;display:flex;align-items:center;justify-content:center;font-size:2rem;font-weight:800;color:#667eea;margin:0 auto 24px}
#resultTitle{font-size:1.6rem;font-weight:800;color:#1f2937;margin-bottom:10px}
#resultMsg{color:#6b7280;margin-bottom:28px;font-size:1rem}`,
    js: `const questions = [
  {q:'What does HTML stand for?',opts:['HyperText Markup Language','High-Tech Modern Language','HyperText Management Link','Hyper Transfer Markup Language'],ans:0},
  {q:'Which CSS property controls text size?',opts:['text-size','font-size','text-weight','letter-size'],ans:1},
  {q:'Which of these is a JavaScript data type?',opts:['integer','character','undefined','decimal'],ans:2},
  {q:'What does CSS stand for?',opts:['Computer Style Sheets','Creative Style System','Cascading Style Sheets','Colorful Style Sheets'],ans:2},
  {q:'Which tag creates a hyperlink in HTML?',opts:['<link>','<href>','<url>','<a>'],ans:3},
];
let idx = 0, score = 0, answered = false;
const qEl = document.getElementById('question');
const optsEl = document.getElementById('options');
const nextBtn = document.getElementById('nextBtn');
const fillEl = document.getElementById('progressFill');
const progEl = document.getElementById('progressText');
function render() {
  answered = false;
  nextBtn.disabled = true;
  const q = questions[idx];
  qEl.textContent = q.q;
  progEl.textContent = (idx+1) + ' / ' + questions.length;
  fillEl.style.width = ((idx+1)/questions.length*100) + '%';
  optsEl.innerHTML = '';
  q.opts.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option'; btn.textContent = opt;
    btn.addEventListener('click', () => {
      if (answered) return;
      answered = true; nextBtn.disabled = false;
      document.querySelectorAll('.option').forEach(b => b.disabled = true);
      btn.classList.add('selected');
      if (i === q.ans) { score++; btn.classList.add('correct'); }
      else { btn.classList.add('wrong'); document.querySelectorAll('.option')[q.ans].classList.add('correct'); }
    });
    optsEl.appendChild(btn);
  });
}
nextBtn.addEventListener('click', () => {
  idx++;
  if (idx < questions.length) render();
  else showResult();
});
function showResult() {
  document.getElementById('quizCard').style.display = 'none';
  const rc = document.getElementById('resultCard'); rc.style.display = 'block';
  document.getElementById('scoreRing').textContent = score + '/' + questions.length;
  const pct = (score/questions.length)*100;
  document.getElementById('resultTitle').textContent = pct>=80?'Excellent! 🎉':pct>=60?'Good Job! 👍':'Keep Practicing 📚';
  document.getElementById('resultMsg').textContent = 'You scored '+score+' out of '+questions.length+' questions correctly.';
}
document.getElementById('restartBtn').addEventListener('click', () => {
  idx = 0; score = 0;
  document.getElementById('quizCard').style.display = 'block';
  document.getElementById('resultCard').style.display = 'none';
  render();
});
render();`,
  },

  todo: {
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>To-Do List</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <div class="app">
    <h1>My Tasks</h1>
    <div class="add-row">
      <input type="text" id="taskInput" placeholder="Add a new task…" />
      <button id="addBtn">+</button>
    </div>
    <div class="filters">
      <button class="filter active" data-filter="all">All</button>
      <button class="filter" data-filter="active">Active</button>
      <button class="filter" data-filter="done">Done</button>
    </div>
    <ul id="taskList"></ul>
    <div class="footer">
      <span id="counter">0 tasks remaining</span>
      <button id="clearDone">Clear done</button>
    </div>
  </div>
  <script src="script.js"><\/script>
</body>
</html>`,
    css: `*{box-sizing:border-box;margin:0;padding:0}
body{font-family:system-ui,sans-serif;background:#f3f4f6;min-height:100vh;display:flex;align-items:flex-start;justify-content:center;padding:40px 20px}
.app{background:#fff;width:100%;max-width:520px;border-radius:20px;padding:32px;box-shadow:0 8px 40px rgba(0,0,0,.1)}
h1{font-size:1.75rem;font-weight:800;color:#1f2937;margin-bottom:24px}
.add-row{display:flex;gap:10px;margin-bottom:20px}
.add-row input{flex:1;padding:12px 16px;border:2px solid #e5e7eb;border-radius:12px;font-size:1rem;outline:none;transition:.2s}
.add-row input:focus{border-color:#667eea}
#addBtn{padding:12px 20px;background:#667eea;color:#fff;border:none;border-radius:12px;font-size:1.4rem;font-weight:700;cursor:pointer;transition:.2s}
#addBtn:hover{background:#5563d8}
.filters{display:flex;gap:8px;margin-bottom:20px}
.filter{padding:7px 16px;border:2px solid #e5e7eb;border-radius:99px;font-size:.875rem;font-weight:600;cursor:pointer;background:#fff;color:#6b7280;transition:.2s}
.filter.active{background:#667eea;border-color:#667eea;color:#fff}
#taskList{list-style:none;display:flex;flex-direction:column;gap:8px}
.task{display:flex;align-items:center;gap:12px;padding:14px 16px;background:#f9fafb;border-radius:12px;transition:.2s}
.task:hover{background:#f3f4f6}
.task input[type=checkbox]{width:18px;height:18px;accent-color:#667eea;cursor:pointer;flex-shrink:0}
.task span{flex:1;font-size:.95rem;color:#374151;word-break:break-word}
.task.done span{text-decoration:line-through;color:#9ca3af}
.task .del{background:none;border:none;color:#d1d5db;font-size:1.2rem;cursor:pointer;padding:0;line-height:1;transition:.2s}
.task .del:hover{color:#ef4444}
.footer{display:flex;justify-content:space-between;align-items:center;margin-top:20px;padding-top:16px;border-top:1px solid #e5e7eb}
#counter{font-size:.875rem;color:#6b7280}
#clearDone{background:none;border:none;font-size:.875rem;color:#667eea;cursor:pointer;font-weight:600}
#clearDone:hover{text-decoration:underline}`,
    js: `let tasks = JSON.parse(localStorage.getItem('tasks')||'[]');
let filter = 'all';
function save() { localStorage.setItem('tasks', JSON.stringify(tasks)); }
function render() {
  const list = document.getElementById('taskList');
  const shown = tasks.filter(t => filter==='all'||filter==='active'&&!t.done||filter==='done'&&t.done);
  list.innerHTML = '';
  shown.forEach(t => {
    const li = document.createElement('li'); li.className = 'task' + (t.done?' done':'');
    li.innerHTML = '<input type="checkbox"'+(t.done?' checked':'')+'><span>'+t.text.replace(/</g,'&lt;')+'<\/span><button class="del">×<\/button>';
    li.querySelector('input').addEventListener('change', () => { t.done = !t.done; save(); render(); });
    li.querySelector('.del').addEventListener('click', () => { tasks = tasks.filter(x=>x.id!==t.id); save(); render(); });
    list.appendChild(li);
  });
  const rem = tasks.filter(t=>!t.done).length;
  document.getElementById('counter').textContent = rem + (rem===1?' task':' tasks') + ' remaining';
}
document.getElementById('addBtn').addEventListener('click', () => {
  const v = document.getElementById('taskInput').value.trim();
  if (!v) return;
  tasks.push({id:Date.now(),text:v,done:false});
  document.getElementById('taskInput').value = '';
  save(); render();
});
document.getElementById('taskInput').addEventListener('keydown', e => { if(e.key==='Enter') document.getElementById('addBtn').click(); });
document.querySelectorAll('.filter').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('.filter').forEach(x=>x.classList.remove('active'));
  b.classList.add('active'); filter = b.dataset.filter; render();
}));
document.getElementById('clearDone').addEventListener('click', () => { tasks = tasks.filter(t=>!t.done); save(); render(); });
render();`,
  },

  login: {
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Sign In</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <div class="page">
    <div class="card">
      <div class="logo">✦</div>
      <h1>Welcome back</h1>
      <p class="sub">Sign in to your account</p>
      <form id="loginForm" novalidate>
        <div class="form-group">
          <label>Email</label>
          <input type="email" id="email" placeholder="you@example.com" autocomplete="email" />
          <span class="error" id="emailErr"></span>
        </div>
        <div class="form-group">
          <label>Password</label>
          <div class="input-wrap">
            <input type="password" id="pw" placeholder="Your password" autocomplete="current-password" />
            <button type="button" id="togglePw">👁</button>
          </div>
          <span class="error" id="pwErr"></span>
        </div>
        <div class="row-check">
          <label class="check"><input type="checkbox" /> Remember me</label>
          <button type="button" class="link" id="forgotBtn">Forgot password?</button>
        </div>
        <button type="submit" class="btn-submit">Sign In</button>
      </form>
      <p class="signup-link">Don't have an account? <a href="#">Sign up</a></p>
    </div>
  </div>
  <script src="script.js"><\/script>
</body>
</html>`,
    css: `*{box-sizing:border-box;margin:0;padding:0}
body{font-family:system-ui,sans-serif;background:linear-gradient(135deg,#1a1a2e 0%,#16213e 50%,#0f3460 100%);min-height:100vh;display:flex;align-items:center;justify-content:center;padding:20px}
.page{width:100%;max-width:400px}
.card{background:rgba(255,255,255,.05);backdrop-filter:blur(20px);border:1px solid rgba(255,255,255,.1);border-radius:24px;padding:44px 40px;box-shadow:0 25px 80px rgba(0,0,0,.4);text-align:center}
.logo{font-size:2.5rem;margin-bottom:16px;color:#818cf8}
h1{font-size:1.75rem;font-weight:800;color:#f1f5f9;margin-bottom:6px}
.sub{color:#94a3b8;margin-bottom:32px;font-size:.95rem}
.form-group{text-align:left;margin-bottom:18px}
label{display:block;font-size:.875rem;font-weight:600;color:#cbd5e1;margin-bottom:6px}
input{width:100%;padding:11px 14px;background:rgba(255,255,255,.07);border:1.5px solid rgba(255,255,255,.1);border-radius:10px;font-size:.95rem;color:#f1f5f9;outline:none;transition:.2s}
input::placeholder{color:#475569}
input:focus{border-color:#818cf8;background:rgba(129,140,248,.07)}
.input-wrap{position:relative}
.input-wrap input{padding-right:44px}
.input-wrap button{position:absolute;right:12px;top:50%;transform:translateY(-50%);background:none;border:none;color:#94a3b8;cursor:pointer;font-size:1rem}
.error{display:block;color:#f87171;font-size:.8rem;margin-top:4px;min-height:16px}
.row-check{display:flex;justify-content:space-between;align-items:center;margin-bottom:24px}
.check{display:flex;align-items:center;gap:7px;font-size:.875rem;color:#94a3b8;cursor:pointer}
.check input{width:auto;accent-color:#818cf8}
.link{background:none;border:none;color:#818cf8;font-size:.875rem;cursor:pointer;font-weight:600}
.link:hover{text-decoration:underline}
.btn-submit{width:100%;padding:13px;background:linear-gradient(135deg,#667eea,#764ba2);color:#fff;border:none;border-radius:10px;font-size:1rem;font-weight:700;cursor:pointer;transition:.2s}
.btn-submit:hover{opacity:.9;transform:translateY(-1px)}
.signup-link{margin-top:24px;font-size:.875rem;color:#94a3b8}
.signup-link a{color:#818cf8;font-weight:600;text-decoration:none}`,
    js: `document.getElementById('togglePw').addEventListener('click', () => {
  const pw = document.getElementById('pw');
  const btn = document.getElementById('togglePw');
  pw.type = pw.type === 'password' ? 'text' : 'password';
  btn.textContent = pw.type === 'password' ? '👁' : '🙈';
});
document.getElementById('forgotBtn').addEventListener('click', () => {
  const email = document.getElementById('email').value.trim();
  if (email) alert('Password reset link sent to ' + email);
  else alert('Please enter your email first');
});
document.getElementById('loginForm').addEventListener('submit', e => {
  e.preventDefault();
  let ok = true;
  const email = document.getElementById('email').value.trim();
  const pw = document.getElementById('pw').value;
  document.getElementById('emailErr').textContent = '';
  document.getElementById('pwErr').textContent = '';
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { document.getElementById('emailErr').textContent = 'Valid email required'; ok = false; }
  if (!pw) { document.getElementById('pwErr').textContent = 'Password is required'; ok = false; }
  if (ok) alert('Signed in as ' + email + '!');
});`,
  },

  contact: {
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Contact Us</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <div class="page">
    <div class="header">
      <h1>Get In Touch</h1>
      <p>We'd love to hear from you. Send us a message!</p>
    </div>
    <div class="layout">
      <div class="info-col">
        <div class="info-card">
          <span class="icon">📧</span>
          <h3>Email</h3>
          <p>hello@company.com</p>
        </div>
        <div class="info-card">
          <span class="icon">📞</span>
          <h3>Phone</h3>
          <p>+1 (555) 000-0000</p>
        </div>
        <div class="info-card">
          <span class="icon">📍</span>
          <h3>Location</h3>
          <p>123 Main St, San Francisco, CA</p>
        </div>
        <div class="socials">
          <a href="#" class="social">Twitter</a>
          <a href="#" class="social">LinkedIn</a>
          <a href="#" class="social">GitHub</a>
        </div>
      </div>
      <div class="form-col">
        <form id="contactForm">
          <div class="row-2">
            <div class="form-group"><label>Name</label><input type="text" id="cName" placeholder="Jane Doe" /></div>
            <div class="form-group"><label>Email</label><input type="email" id="cEmail" placeholder="jane@example.com" /></div>
          </div>
          <div class="form-group"><label>Subject</label><input type="text" id="cSubject" placeholder="How can we help?" /></div>
          <div class="form-group"><label>Message</label><textarea id="cMsg" rows="5" placeholder="Tell us more…"></textarea></div>
          <button type="submit" class="btn-send">Send Message</button>
          <div class="toast" id="toast" style="display:none">✅ Message sent! We'll reply within 24h.</div>
        </form>
      </div>
    </div>
  </div>
  <script src="script.js"><\/script>
</body>
</html>`,
    css: `*{box-sizing:border-box;margin:0;padding:0}
body{font-family:system-ui,sans-serif;background:#f8fafc;min-height:100vh;padding:60px 20px}
.page{max-width:960px;margin:0 auto}
.header{text-align:center;margin-bottom:48px}
.header h1{font-size:2.5rem;font-weight:800;color:#1e293b}
.header p{color:#64748b;font-size:1.1rem;margin-top:10px}
.layout{display:grid;grid-template-columns:1fr 2fr;gap:40px}
@media(max-width:680px){.layout{grid-template-columns:1fr}.row-2{grid-template-columns:1fr!important}}
.info-col{display:flex;flex-direction:column;gap:16px}
.info-card{background:#fff;border-radius:16px;padding:20px;box-shadow:0 2px 12px rgba(0,0,0,.07);display:flex;flex-direction:column;align-items:flex-start}
.icon{font-size:1.5rem;margin-bottom:8px}
.info-card h3{font-size:.9rem;font-weight:700;color:#1e293b;margin-bottom:4px}
.info-card p{font-size:.875rem;color:#64748b}
.socials{display:flex;gap:10px;flex-wrap:wrap;margin-top:4px}
.social{background:#667eea;color:#fff;padding:8px 16px;border-radius:99px;font-size:.8rem;font-weight:600;text-decoration:none;transition:.2s}
.social:hover{background:#5563d8}
.form-col{background:#fff;border-radius:20px;padding:36px;box-shadow:0 4px 24px rgba(0,0,0,.08)}
.row-2{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.form-group{margin-bottom:18px}
label{display:block;font-size:.875rem;font-weight:600;color:#374151;margin-bottom:6px}
input,textarea{width:100%;padding:11px 14px;border:1.5px solid #e5e7eb;border-radius:10px;font-size:.95rem;font-family:inherit;outline:none;resize:vertical;transition:.2s}
input:focus,textarea:focus{border-color:#667eea;box-shadow:0 0 0 3px rgba(102,126,234,.12)}
.btn-send{width:100%;padding:13px;background:linear-gradient(135deg,#667eea,#764ba2);color:#fff;border:none;border-radius:10px;font-size:1rem;font-weight:700;cursor:pointer;transition:.2s}
.btn-send:hover{opacity:.9}
.toast{margin-top:16px;padding:12px 18px;background:#f0fdf4;border:1px solid #bbf7d0;border-radius:8px;color:#15803d;font-size:.9rem;font-weight:600}`,
    js: `document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('cName').value.trim();
  const email = document.getElementById('cEmail').value.trim();
  const msg = document.getElementById('cMsg').value.trim();
  if (!name || !email || !msg) { alert('Please fill in all required fields'); return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { alert('Please enter a valid email address'); return; }
  const toast = document.getElementById('toast');
  toast.style.display = 'block';
  document.getElementById('contactForm').querySelector('button[type=submit]').disabled = true;
  setTimeout(() => { toast.style.display = 'none'; e.target.reset(); e.target.querySelector('button[type=submit]').disabled = false; }, 5000);
});`,
  },

  pricing: {
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Pricing</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <div class="page">
    <div class="header">
      <h1>Simple, Transparent Pricing</h1>
      <p>Choose the plan that works best for you</p>
      <div class="toggle-wrap">
        <span id="label-m" class="tl active">Monthly</span>
        <label class="toggle"><input type="checkbox" id="annualToggle" /><span class="slider"></span></label>
        <span id="label-a" class="tl">Annual <em class="badge">Save 20%</em></span>
      </div>
    </div>
    <div class="plans">
      <div class="plan">
        <h2>Free</h2>
        <div class="price"><span class="amount" data-m="0" data-a="0">$0</span><span class="period">/mo</span></div>
        <p class="desc">Perfect for individuals just getting started.</p>
        <ul>
          <li class="yes">5 projects</li><li class="yes">1 GB storage</li><li class="yes">Community support</li>
          <li class="no">Analytics</li><li class="no">API access</li><li class="no">Custom domain</li>
        </ul>
        <button class="btn-plan outline">Get Started Free</button>
      </div>
      <div class="plan featured">
        <span class="badge-pop">Most Popular</span>
        <h2>Pro</h2>
        <div class="price"><span class="amount" data-m="19" data-a="15">$19</span><span class="period">/mo</span></div>
        <p class="desc">For growing teams that need more power.</p>
        <ul>
          <li class="yes">Unlimited projects</li><li class="yes">50 GB storage</li><li class="yes">Priority support</li>
          <li class="yes">Advanced analytics</li><li class="yes">Full API access</li><li class="no">Custom domain</li>
        </ul>
        <button class="btn-plan primary">Start Pro Trial</button>
      </div>
      <div class="plan">
        <h2>Enterprise</h2>
        <div class="price"><span class="amount" data-m="79" data-a="63">$79</span><span class="period">/mo</span></div>
        <p class="desc">For large organizations with advanced needs.</p>
        <ul>
          <li class="yes">Unlimited projects</li><li class="yes">Unlimited storage</li><li class="yes">24/7 dedicated support</li>
          <li class="yes">Advanced analytics</li><li class="yes">Full API access</li><li class="yes">Custom domain</li>
        </ul>
        <button class="btn-plan outline">Contact Sales</button>
      </div>
    </div>
  </div>
  <script src="script.js"><\/script>
</body>
</html>`,
    css: `*{box-sizing:border-box;margin:0;padding:0}
body{font-family:system-ui,sans-serif;background:#f8fafc;min-height:100vh;padding:60px 20px}
.page{max-width:1000px;margin:0 auto}
.header{text-align:center;margin-bottom:48px}
h1{font-size:2.5rem;font-weight:800;color:#1e293b}
.header p{color:#64748b;font-size:1.1rem;margin:12px 0 24px}
.toggle-wrap{display:flex;align-items:center;justify-content:center;gap:14px}
.tl{font-size:.95rem;color:#64748b;font-weight:600}
.tl.active{color:#1e293b}
.badge{background:#dbeafe;color:#1d4ed8;padding:2px 8px;border-radius:99px;font-size:.75rem;font-style:normal;margin-left:6px}
.toggle{position:relative;display:inline-block;width:44px;height:24px}
.toggle input{opacity:0;width:0;height:0}
.slider{position:absolute;inset:0;background:#e2e8f0;border-radius:99px;transition:.3s;cursor:pointer}
.slider:before{content:'';position:absolute;height:18px;width:18px;left:3px;top:3px;background:#fff;border-radius:50%;transition:.3s;box-shadow:0 1px 4px rgba(0,0,0,.2)}
input:checked+.slider{background:#667eea}
input:checked+.slider:before{transform:translateX(20px)}
.plans{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
@media(max-width:700px){.plans{grid-template-columns:1fr}}
.plan{background:#fff;border-radius:20px;padding:36px 28px;border:2px solid #e2e8f0;position:relative;transition:.3s}
.plan.featured{border-color:#667eea;transform:scale(1.03);box-shadow:0 12px 40px rgba(102,126,234,.2)}
.badge-pop{position:absolute;top:-14px;left:50%;transform:translateX(-50%);background:#667eea;color:#fff;padding:4px 16px;border-radius:99px;font-size:.8rem;font-weight:700;white-space:nowrap}
.plan h2{font-size:1.25rem;font-weight:700;color:#1e293b;margin-bottom:16px}
.price{display:flex;align-items:baseline;gap:4px;margin-bottom:12px}
.amount{font-size:2.5rem;font-weight:800;color:#1e293b}
.period{color:#94a3b8;font-size:.9rem}
.desc{color:#64748b;font-size:.875rem;margin-bottom:24px;line-height:1.5}
ul{list-style:none;margin-bottom:28px;display:flex;flex-direction:column;gap:10px}
li{font-size:.9rem;padding-left:24px;position:relative}
li.yes::before{content:'✓';position:absolute;left:0;color:#22c55e;font-weight:700}
li.no::before{content:'✕';position:absolute;left:0;color:#e2e8f0}
li.no{color:#cbd5e1}
.btn-plan{width:100%;padding:13px;border-radius:10px;font-size:.95rem;font-weight:700;cursor:pointer;transition:.2s}
.btn-plan.primary{background:linear-gradient(135deg,#667eea,#764ba2);color:#fff;border:none}
.btn-plan.primary:hover{opacity:.9}
.btn-plan.outline{background:#fff;border:2px solid #667eea;color:#667eea}
.btn-plan.outline:hover{background:#f5f3ff}`,
    js: `document.getElementById('annualToggle').addEventListener('change', function() {
  const isAnnual = this.checked;
  document.getElementById('label-m').classList.toggle('active', !isAnnual);
  document.getElementById('label-a').classList.toggle('active', isAnnual);
  document.querySelectorAll('.amount').forEach(el => {
    const val = isAnnual ? el.dataset.a : el.dataset.m;
    el.textContent = val > 0 ? '$' + val : '$0';
  });
});
document.querySelectorAll('.btn-plan').forEach(btn => btn.addEventListener('click', () => alert('Thanks for your interest! Sign up coming soon.')));`,
  },

  faq: {
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>FAQ</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <div class="page">
    <div class="header">
      <h1>Frequently Asked Questions</h1>
      <p>Find answers to the most common questions</p>
      <input type="text" id="search" placeholder="🔍 Search questions…" />
    </div>
    <div class="cats">
      <button class="cat active" data-cat="all">All</button>
      <button class="cat" data-cat="general">General</button>
      <button class="cat" data-cat="billing">Billing</button>
      <button class="cat" data-cat="technical">Technical</button>
    </div>
    <div class="faq-list" id="faqList"></div>
  </div>
  <script src="script.js"><\/script>
</body>
</html>`,
    css: `*{box-sizing:border-box;margin:0;padding:0}
body{font-family:system-ui,sans-serif;background:#f8fafc;min-height:100vh;padding:60px 20px}
.page{max-width:760px;margin:0 auto}
.header{text-align:center;margin-bottom:40px}
h1{font-size:2.25rem;font-weight:800;color:#1e293b}
.header p{color:#64748b;margin:10px 0 24px}
#search{width:100%;max-width:440px;padding:13px 18px;border:2px solid #e2e8f0;border-radius:12px;font-size:1rem;outline:none;transition:.2s}
#search:focus{border-color:#667eea}
.cats{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:32px}
.cat{padding:8px 18px;border:2px solid #e2e8f0;border-radius:99px;font-size:.875rem;font-weight:600;background:#fff;color:#64748b;cursor:pointer;transition:.2s}
.cat.active,.cat:hover{background:#667eea;border-color:#667eea;color:#fff}
.faq-list{display:flex;flex-direction:column;gap:12px}
.faq-item{background:#fff;border-radius:14px;border:1.5px solid #e2e8f0;overflow:hidden;transition:.2s}
.faq-item.hidden{display:none}
.faq-q{width:100%;text-align:left;padding:18px 22px;background:none;border:none;font-size:1rem;font-weight:600;color:#1e293b;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:12px}
.faq-q:hover{background:#f8fafc}
.faq-q .arrow{flex-shrink:0;font-size:1.1rem;transition:.3s;color:#667eea}
.faq-item.open .arrow{transform:rotate(180deg)}
.faq-a{max-height:0;overflow:hidden;transition:.35s ease}
.faq-item.open .faq-a{max-height:500px}
.faq-a-inner{padding:0 22px 18px;color:#64748b;line-height:1.7;font-size:.95rem}`,
    js: `const faqs = [
  {cat:'general',q:'What is this service?',a:'We provide a platform to build and deploy websites quickly without writing code. Simply drag, drop, and publish.'},
  {cat:'general',q:'Do I need coding experience?',a:'No! Our platform is designed for everyone. You can create professional websites without any programming knowledge.'},
  {cat:'general',q:'Can I use my own domain name?',a:'Yes, on paid plans you can connect any custom domain. We provide free subdomains on the free tier.'},
  {cat:'billing',q:'How does billing work?',a:'We bill monthly or annually. Annual plans save 20%. You can cancel or downgrade at any time from your account settings.'},
  {cat:'billing',q:'Is there a free trial?',a:'Yes! Pro plan includes a 14-day free trial with no credit card required. Explore all features risk-free.'},
  {cat:'billing',q:'What payment methods do you accept?',a:'We accept all major credit cards (Visa, Mastercard, Amex), PayPal, and bank transfers for annual enterprise plans.'},
  {cat:'technical',q:'How do I export my website?',a:'Go to Settings > Export and download a ZIP file with your complete HTML, CSS, and JavaScript files.'},
  {cat:'technical',q:'Can I embed custom code?',a:'Yes! You can add custom HTML, CSS, and JavaScript snippets in the Advanced section of any element or page settings.'},
  {cat:'technical',q:'Is SSL/HTTPS included?',a:'All websites on our platform are automatically served over HTTPS with a free SSL certificate included.'},
  {cat:'technical',q:'How fast will my website load?',a:'Our CDN delivers your site from servers worldwide, ensuring fast load times for visitors everywhere.'},
];
let activeCat = 'all', search = '';
function render() {
  const list = document.getElementById('faqList');
  list.innerHTML = '';
  faqs.forEach((f, i) => {
    const show = (activeCat === 'all' || f.cat === activeCat) && (f.q.toLowerCase().includes(search)||f.a.toLowerCase().includes(search));
    const div = document.createElement('div'); div.className = 'faq-item' + (show?'':' hidden');
    div.dataset.idx = i;
    div.innerHTML = '<button class="faq-q"><span>'+f.q+'<\/span><span class="arrow">▼<\/span><\/button><div class="faq-a"><div class="faq-a-inner">'+f.a+'<\/div><\/div>';
    div.querySelector('.faq-q').addEventListener('click', () => div.classList.toggle('open'));
    list.appendChild(div);
  });
}
document.querySelectorAll('.cat').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('.cat').forEach(x=>x.classList.remove('active'));
  b.classList.add('active'); activeCat = b.dataset.cat; render();
}));
document.getElementById('search').addEventListener('input', e => { search = e.target.value.toLowerCase(); render(); });
render();`,
  },

  countdown: {
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Coming Soon</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <div class="page">
    <div class="logo">🚀</div>
    <h1>Something Amazing<br/>is Coming Soon</h1>
    <p>We're working hard on something incredible. Be the first to know when we launch.</p>
    <div class="countdown" id="countdown">
      <div class="unit"><div class="num" id="days">00</div><div class="label">Days</div></div>
      <div class="sep">:</div>
      <div class="unit"><div class="num" id="hours">00</div><div class="label">Hours</div></div>
      <div class="sep">:</div>
      <div class="unit"><div class="num" id="mins">00</div><div class="label">Minutes</div></div>
      <div class="sep">:</div>
      <div class="unit"><div class="num" id="secs">00</div><div class="label">Seconds</div></div>
    </div>
    <form id="notifyForm" class="notify-form">
      <input type="email" placeholder="Enter your email address" id="notifyEmail" />
      <button type="submit">Notify Me</button>
    </form>
    <p id="notifyMsg" style="display:none;" class="notify-msg">🎉 You're on the list! We'll email you at launch.</p>
    <div class="socials">
      <a href="#">Twitter</a><a href="#">Instagram</a><a href="#">LinkedIn</a>
    </div>
  </div>
  <script src="script.js"><\/script>
</body>
</html>`,
    css: `*{box-sizing:border-box;margin:0;padding:0}
body{font-family:system-ui,sans-serif;background:linear-gradient(135deg,#0f0c29,#302b63,#24243e);min-height:100vh;display:flex;align-items:center;justify-content:center;padding:40px 20px;color:#fff;text-align:center}
.page{max-width:620px;width:100%}
.logo{font-size:3.5rem;margin-bottom:24px;animation:float 3s ease-in-out infinite}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
h1{font-size:2.75rem;font-weight:800;line-height:1.2;margin-bottom:16px;background:linear-gradient(135deg,#e0c3fc,#8ec5fc);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.page > p{color:#94a3b8;font-size:1.05rem;line-height:1.6;max-width:480px;margin:0 auto 44px}
.countdown{display:flex;align-items:center;justify-content:center;gap:8px;margin-bottom:48px}
.unit{min-width:80px}
.num{font-size:3.5rem;font-weight:900;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.1);border-radius:16px;padding:12px 0;line-height:1;font-variant-numeric:tabular-nums}
.label{font-size:.7rem;letter-spacing:.12em;text-transform:uppercase;color:#94a3b8;margin-top:8px}
.sep{font-size:2.5rem;font-weight:700;color:#667eea;padding-bottom:24px}
.notify-form{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;max-width:480px;margin:0 auto 16px}
.notify-form input{flex:1;min-width:200px;padding:13px 18px;background:rgba(255,255,255,.07);border:1.5px solid rgba(255,255,255,.15);border-radius:12px;font-size:.95rem;color:#fff;outline:none}
.notify-form input::placeholder{color:#64748b}
.notify-form input:focus{border-color:#818cf8}
.notify-form button{padding:13px 28px;background:linear-gradient(135deg,#667eea,#764ba2);color:#fff;border:none;border-radius:12px;font-size:.95rem;font-weight:700;cursor:pointer;white-space:nowrap;transition:.2s}
.notify-form button:hover{opacity:.9}
.notify-msg{color:#86efac;font-size:.95rem;margin-bottom:16px}
.socials{display:flex;gap:20px;justify-content:center;margin-top:32px}
.socials a{color:#94a3b8;text-decoration:none;font-size:.875rem;font-weight:600;transition:.2s}
.socials a:hover{color:#fff}`,
    js: `const target = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
function pad(n) { return String(n).padStart(2, '0'); }
function tick() {
  const diff = target - Date.now();
  if (diff <= 0) {
    document.getElementById('countdown').innerHTML = '<div style="font-size:2rem;font-weight:800">We\\'re Live! 🎉<\/div>';
    return;
  }
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  document.getElementById('days').textContent = pad(d);
  document.getElementById('hours').textContent = pad(h);
  document.getElementById('mins').textContent = pad(m);
  document.getElementById('secs').textContent = pad(s);
}
setInterval(tick, 1000);
tick();
document.getElementById('notifyForm').addEventListener('submit', e => {
  e.preventDefault();
  const email = document.getElementById('notifyEmail').value.trim();
  if (!email) { alert('Please enter your email'); return; }
  document.getElementById('notifyForm').style.display = 'none';
  document.getElementById('notifyMsg').style.display = 'block';
});`,
  },

  event: {
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>TechConf 2026</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <header class="hero">
    <nav><span class="brand">TechConf</span><a href="#rsvp" class="nav-btn">Register Now</a></nav>
    <div class="hero-content">
      <span class="event-tag">April 15–17, 2026 • San Francisco, CA</span>
      <h1>TechConf 2026</h1>
      <p>Three days of inspiring talks, hands-on workshops, and networking with the world's best technologists.</p>
      <div class="hero-cta"><a href="#rsvp" class="btn-primary">Register Now</a><a href="#schedule" class="btn-outline">View Schedule</a></div>
      <div class="countdown-strip" id="heroCount"></div>
    </div>
  </header>

  <section class="section" id="schedule">
    <h2>Event Schedule</h2>
    <div class="schedule-list">
      <div class="day"><h3>Day 1 — April 15</h3>
        <div class="slot"><span class="time">09:00</span><div><strong>Keynote: The Future of AI</strong><p>Opening keynote exploring AI trends</p></div></div>
        <div class="slot"><span class="time">11:00</span><div><strong>Workshop: Prompt Engineering</strong><p>Hands-on session with LLMs</p></div></div>
        <div class="slot"><span class="time">14:00</span><div><strong>Panel: Open Source in 2026</strong><p>Industry leaders discuss OSS</p></div></div>
      </div>
      <div class="day"><h3>Day 2 — April 16</h3>
        <div class="slot"><span class="time">10:00</span><div><strong>WebAssembly Deep Dive</strong><p>Performance on the web</p></div></div>
        <div class="slot"><span class="time">13:00</span><div><strong>Networking Lunch</strong><p>Connect with 500+ engineers</p></div></div>
        <div class="slot"><span class="time">15:00</span><div><strong>Hackathon Kickoff</strong><p>24-hour build challenge</p></div></div>
      </div>
    </div>
  </section>

  <section class="section speakers-section">
    <h2>Speakers</h2>
    <div class="speakers">
      <div class="speaker"><div class="avatar" style="background:linear-gradient(135deg,#667eea,#764ba2)">SL</div><h3>Sarah Lin</h3><p>VP Engineering, Google</p></div>
      <div class="speaker"><div class="avatar" style="background:linear-gradient(135deg,#f093fb,#f5576c)">MK</div><h3>Marcus Kim</h3><p>Creator, Node.js</p></div>
      <div class="speaker"><div class="avatar" style="background:linear-gradient(135deg,#4facfe,#00f2fe)">AP</div><h3>Aria Patel</h3><p>CTO, OpenAI</p></div>
      <div class="speaker"><div class="avatar" style="background:linear-gradient(135deg,#43e97b,#38f9d7)">JR</div><h3>Jake Rivera</h3><p>Founder, Vercel</p></div>
    </div>
  </section>

  <section class="section rsvp-section" id="rsvp">
    <h2>Reserve Your Spot</h2>
    <p class="rsvp-sub">Seats are limited. Register today to secure your place.</p>
    <form id="rsvpForm" class="rsvp-form">
      <div class="row-2">
        <div class="fg"><label>Full Name</label><input type="text" id="rName" placeholder="Jane Doe" /></div>
        <div class="fg"><label>Email</label><input type="email" id="rEmail" placeholder="jane@example.com" /></div>
      </div>
      <div class="row-2">
        <div class="fg"><label>Company</label><input type="text" id="rComp" placeholder="Your company" /></div>
        <div class="fg"><label>Ticket Type</label>
          <select id="rTicket"><option>General Admission ($299)</option><option>VIP ($599)</option><option>Workshop Pass ($149)</option></select>
        </div>
      </div>
      <button type="submit" class="btn-primary full">Complete Registration</button>
      <p class="success-msg" id="rsvpSuccess" style="display:none">🎉 You're registered! Check your email for confirmation.</p>
    </form>
  </section>

  <footer><p>© 2026 TechConf. All rights reserved.</p></footer>
  <script src="script.js"><\/script>
</body>
</html>`,
    css: `*{box-sizing:border-box;margin:0;padding:0}
body{font-family:system-ui,sans-serif;background:#fff;color:#1e293b}
.hero{background:linear-gradient(135deg,#0f0c29 0%,#302b63 60%,#24243e 100%);color:#fff;padding-bottom:80px}
nav{display:flex;justify-content:space-between;align-items:center;padding:24px 40px;max-width:1100px;margin:0 auto}
.brand{font-size:1.3rem;font-weight:800;background:linear-gradient(90deg,#e0c3fc,#8ec5fc);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.nav-btn{padding:9px 22px;background:rgba(255,255,255,.1);color:#fff;border:1.5px solid rgba(255,255,255,.2);border-radius:99px;font-size:.875rem;font-weight:600;text-decoration:none;transition:.2s}
.nav-btn:hover{background:rgba(255,255,255,.2)}
.hero-content{text-align:center;max-width:700px;margin:0 auto;padding:60px 20px 0}
.event-tag{display:inline-block;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);padding:6px 18px;border-radius:99px;font-size:.85rem;color:#cbd5e1;margin-bottom:24px}
h1{font-size:3.5rem;font-weight:900;line-height:1.1;margin-bottom:18px;background:linear-gradient(135deg,#e0c3fc,#8ec5fc);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.hero-content > p{color:#94a3b8;font-size:1.1rem;line-height:1.6;margin-bottom:36px}
.hero-cta{display:flex;gap:14px;justify-content:center;flex-wrap:wrap;margin-bottom:40px}
.btn-primary{padding:13px 30px;background:linear-gradient(135deg,#667eea,#764ba2);color:#fff;border:none;border-radius:12px;font-size:1rem;font-weight:700;cursor:pointer;text-decoration:none;transition:.2s;display:inline-block}
.btn-primary:hover{opacity:.9}
.btn-primary.full{width:100%;text-align:center}
.btn-outline{padding:13px 30px;background:rgba(255,255,255,.08);color:#e2e8f0;border:1.5px solid rgba(255,255,255,.2);border-radius:12px;font-size:1rem;font-weight:700;text-decoration:none;transition:.2s}
.btn-outline:hover{background:rgba(255,255,255,.15)}
.countdown-strip{display:flex;gap:20px;justify-content:center;flex-wrap:wrap}
.cd-unit{text-align:center}
.cd-num{font-size:2rem;font-weight:800;color:#e0c3fc}
.cd-lbl{font-size:.7rem;letter-spacing:.1em;text-transform:uppercase;color:#64748b}
.section{padding:80px 40px;max-width:1000px;margin:0 auto}
.section h2{font-size:2rem;font-weight:800;color:#1e293b;margin-bottom:40px;text-align:center}
.schedule-list{display:grid;grid-template-columns:1fr 1fr;gap:32px}
@media(max-width:640px){.schedule-list,.row-2{grid-template-columns:1fr!important}}
.day h3{font-size:1rem;font-weight:700;color:#667eea;margin-bottom:20px;padding-bottom:12px;border-bottom:2px solid #e2e8f0}
.slot{display:flex;gap:16px;margin-bottom:20px}
.time{font-size:.8rem;font-weight:700;color:#94a3b8;min-width:44px;padding-top:2px}
.slot strong{font-size:.95rem;color:#1e293b;display:block;margin-bottom:4px}
.slot p{font-size:.85rem;color:#64748b}
.speakers-section{background:#f8fafc;max-width:100%;padding:80px 40px}
.speakers{display:flex;gap:28px;flex-wrap:wrap;justify-content:center;max-width:800px;margin:0 auto}
.speaker{text-align:center;width:160px}
.avatar{width:80px;height:80px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.3rem;font-weight:800;color:#fff;margin:0 auto 14px}
.speaker h3{font-size:.95rem;font-weight:700;color:#1e293b;margin-bottom:4px}
.speaker p{font-size:.8rem;color:#64748b}
.rsvp-section{background:#f8fafc;max-width:100%;padding:80px 40px}
.rsvp-sub{color:#64748b;text-align:center;margin:-24px auto 40px;max-width:500px}
.rsvp-form{max-width:640px;margin:0 auto;background:#fff;padding:36px;border-radius:20px;box-shadow:0 4px 24px rgba(0,0,0,.08)}
.row-2{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:0}
.fg{margin-bottom:18px}
label{display:block;font-size:.875rem;font-weight:600;color:#374151;margin-bottom:6px}
input,select{width:100%;padding:11px 14px;border:1.5px solid #e5e7eb;border-radius:10px;font-size:.95rem;font-family:inherit;outline:none;transition:.2s;background:#fff}
input:focus,select:focus{border-color:#667eea;box-shadow:0 0 0 3px rgba(102,126,234,.1)}
.success-msg{text-align:center;color:#15803d;font-size:.95rem;font-weight:600;margin-top:16px;background:#f0fdf4;padding:14px;border-radius:8px}
footer{text-align:center;padding:40px;color:#94a3b8;font-size:.875rem;background:#0f1117}`,
    js: `// Countdown to event
const eventDate = new Date('2026-04-15T09:00:00');
function updateCountdown() {
  const diff = eventDate - Date.now();
  if (diff < 0) { document.getElementById('heroCount').innerHTML = '<span style="color:#86efac">Event is live!</span>'; return; }
  const d = Math.floor(diff/86400000), h = Math.floor((diff%86400000)/3600000);
  const m = Math.floor((diff%3600000)/60000), s = Math.floor((diff%60000)/1000);
  const p = n => String(n).padStart(2,'0');
  document.getElementById('heroCount').innerHTML =
    '<div class="cd-unit"><div class="cd-num">'+p(d)+'<\/div><div class="cd-lbl">Days<\/div><\/div>'+
    '<div class="cd-unit"><div class="cd-num">'+p(h)+'<\/div><div class="cd-lbl">Hours<\/div><\/div>'+
    '<div class="cd-unit"><div class="cd-num">'+p(m)+'<\/div><div class="cd-lbl">Mins<\/div><\/div>'+
    '<div class="cd-unit"><div class="cd-num">'+p(s)+'<\/div><div class="cd-lbl">Secs<\/div><\/div>';
}
setInterval(updateCountdown, 1000);
updateCountdown();

// RSVP form
document.getElementById('rsvpForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('rName').value.trim();
  const email = document.getElementById('rEmail').value.trim();
  if (!name || !email) { alert('Please fill in all required fields'); return; }
  document.getElementById('rsvpForm').querySelector('button').style.display = 'none';
  document.getElementById('rsvpSuccess').style.display = 'block';
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if (t) { e.preventDefault(); t.scrollIntoView({behavior:'smooth'}); }
  });
});`,
  },
};

export function generateCodeFromPrompt(prompt: string): GeneratedCode {
  const key = detectTemplate(prompt);
  return templates[key];
}
