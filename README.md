<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Shakil Khan - Software Developer Portfolio">
  <title>Shakil Khan | Software Developer</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>

<header class="navbar">
  <a href="#home" class="logo">SK<span>.</span></a>

  <button class="menu-btn" id="menuBtn" aria-label="মেনু খুলুন">☰</button>

  <nav id="navMenu">
    <a href="#home">হোম</a>
    <a href="#about">পরিচিতি</a>
    <a href="#skills">দক্ষতা</a>
    <a href="#projects">প্রজেক্ট</a>
    <a href="#contact">যোগাযোগ</a>
  </nav>
</header>

<main>
<section class="hero" id="home">
  <div class="hero-content reveal">
    <p class="welcome">স্বাগতম আমার পোর্টফোলিওতে</p>

    <h1>আমি <span>Shakil Khan</span></h1>

    <h2>আমি একজন <span id="typing"></span></h2>

    <p class="description">
      প্রযুক্তি, কোডিং এবং নতুন সফটওয়্যার তৈরির
      মাধ্যমে বাস্তব সমস্যার সমাধান করতে চাই।
    </p>

    <div class="hero-buttons">
      <a href="#projects" class="btn">আমার প্রজেক্ট</a>
      <a href="#contact" class="btn secondary">যোগাযোগ</a>
    </div>
  </div>

  <div class="hero-card reveal">
    <div class="avatar">SK</div>
    <h3>Shakil Khan</h3>
    <p>Software Developer</p>
    <span class="status">● Learning & Building</span>
  </div>
</section>

<section id="about" class="section reveal">
  <p class="tag">ABOUT ME</p>
  <h2>আমার সম্পর্কে</h2>
  <p class="section-text">
    আমি Shakil Khan। আমি ওয়েব ডেভেলপমেন্ট,
    সফটওয়্যার তৈরি এবং প্রযুক্তি শেখার প্রতি
    আগ্রহী। প্রতিনিয়ত নতুন দক্ষতা অর্জন করছি।
  </p>
</section>

<section id="skills" class="section reveal">
  <p class="tag">MY SKILLS</p>
  <h2>আমার দক্ষতা</h2>

  <div class="skills-grid">
    <div class="skill">HTML <span>শিখছি</span></div>
    <div class="skill">CSS <span>শিখছি</span></div>
    <div class="skill">JavaScript <span>শিখছি</span></div>
    <div class="skill">Python <span>শিখছি</span></div>
  </div>
</section>

<section id="projects" class="section reveal">
  <p class="tag">MY WORK</p>
  <h2>আমার প্রজেক্ট</h2>

  <div class="projects-grid">
    <article class="project">
      <span>01 / WEB DESIGN</span>
      <h3>Personal Portfolio</h3>
      <p>নিজের পরিচিতি ও কাজ প্রদর্শনের ওয়েবসাইট।</p>
    </article>

    <article class="project">
      <span>02 / APPLICATION</span>
      <h3>Web Application</h3>
      <p>আধুনিক ওয়েব অ্যাপ্লিকেশন তৈরির প্রজেক্ট।</p>
    </article>

    <article class="project">
      <span>03 / PROGRAMMING</span>
      <h3>Python Projects</h3>
      <p>Python দিয়ে ছোট ছোট প্রোগ্রাম তৈরি।</p>
    </article>
  </div>
</section>

<section id="contact" class="section reveal">
  <p class="tag">CONTACT</p>
  <h2>আমার সাথে যোগাযোগ করুন</h2>
  <p class="section-text">
    নতুন কোনো প্রজেক্ট বা কাজের বিষয়ে কথা বলতে পারেন।
  </p>
  <a class="btn" href="mailto:your@email.com">ইমেইল করুন</a>
</section>
</main>

<footer>
  <p>© 2026 Shakil Khan | All Rights Reserved.</p>
</footer>

<button id="topBtn" aria-label="উপরে যান">↑</button>

<script src="script.js"></script>
</body>
</html>
