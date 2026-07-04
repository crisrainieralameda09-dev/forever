/* ===== Configuration ===== */
// The day we became us — November 15, 2022
const RELATIONSHIP_START = new Date('2022-11-15T00:00:00');

const LOVE_LETTER = `My love,

If I could relive my life all over again, I would still choose the path that leads me to you. Out of the billions of people in this world, somehow destiny allowed our hearts to meet, and that will forever be one of the greatest blessings of my life.

Every day we've spent together has become a chapter in the most beautiful story I've ever known. From the smallest conversations to the biggest dreams we've shared, every single moment has found a permanent place inside my heart.

I still remember how everything started. The nervous smiles, the endless chats, the laughter that seemed to make time stop, and the little moments that slowly turned into unforgettable memories. We didn't need grand adventures to make our story beautiful. Even the ordinary days became extraordinary simply because they were spent with you.

Thank you for being my peace during difficult days.

Thank you for believing in me even when I doubted myself.

Thank you for making me smile without even trying.

Thank you for listening to my stories.

Thank you for understanding my silence.

Thank you for loving every version of me.

Sometimes I wonder if you truly know how much you mean to me.

You're the first person I want to tell whenever something good happens.

You're the one I think about before I sleep.

You're the reason random songs suddenly make sense.

You're my favorite notification.

You're my safest place.

You're my home.

Every memory we've made together is like a little treasure I carry everywhere. The late-night conversations that lasted until sunrise, the random jokes that only we understand, the selfies, the video calls, the moments we laughed until our stomachs hurt, the times we comforted each other, and even the challenges we faced—they all became proof that our love continues to grow stronger every single day.

Life isn't perfect.

We aren't perfect.

But somehow, when I'm with you, everything feels exactly the way it's supposed to be.

I love how you make ordinary days feel special.

I love your smile.

I love your laugh.

I love your voice.

I love your kindness.

I love your heart.

I love the way you care.

I love the future we dream about together.

I love every little thing that makes you who you are.

No matter how many years pass, I hope we never stop creating new memories together.

I hope we continue taking silly pictures.

I hope we keep laughing over the smallest things.

I hope we continue supporting each other's dreams.

I hope we always choose each other.

And when life becomes difficult, I hope we remember why we started in the first place—because love like ours is worth fighting for.

If one day our hair turns gray and our faces are filled with wrinkles, I still want to be sitting beside you, holding your hand, smiling because we kept every promise we made.

You are my favorite chapter.

My favorite person.

My greatest blessing.

My forever.

Thank you for staying.

Thank you for loving me.

Thank you for being you.

No matter where life takes us, one thing will never change...

I will always choose you.

Again.

And again.

And again.

For the rest of my life.

❤️ I love you more than words could ever explain.

Forever and Always,

**Your Love ❤️**`;

/* ===== DOM Elements ===== */
const loader = document.getElementById('loader');
const mainContent = document.getElementById('main-content');
const musicBtn = document.getElementById('music-btn');
const bgMusic = document.getElementById('bg-music');
const typingText = document.getElementById('typing-text');
const typingCursor = document.getElementById('typing-cursor');
const skipTypingBtn = document.getElementById('skip-typing');
const openHeartBtn = document.getElementById('open-heart-btn');
const surpriseOverlay = document.getElementById('surprise-overlay');
const cursorHeartsContainer = document.getElementById('cursor-hearts');
const confettiContainer = document.getElementById('confetti-container');

/* ===== Loading Screen ===== */
function initLoader() {
  setTimeout(() => {
    loader.classList.add('fade-out');
    mainContent.classList.remove('hidden');
    mainContent.classList.add('visible');
    setTimeout(() => loader.remove(), 1000);
  }, 2800);
}

/* ===== Starry Night Sky ===== */
function initStars() {
  const canvas = document.getElementById('stars-canvas');
  const ctx = canvas.getContext('2d');
  let stars = [];
  let w, h;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    stars = Array.from({ length: 150 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.5 + 0.5,
      opacity: Math.random(),
      speed: Math.random() * 0.02 + 0.005,
      twinkle: Math.random() * Math.PI * 2
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    stars.forEach(star => {
      star.twinkle += star.speed;
      const alpha = 0.3 + Math.sin(star.twinkle) * 0.3 + 0.2;
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 220, 230, ${alpha})`;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener('resize', resize);
  draw();
}

/* ===== Falling Petals ===== */
function initPetals() {
  const petals = ['🌸', '🌺', '💮', '🌷', '✿'];
  const container = document.getElementById('petals-container');

  function createPetal() {
    const petal = document.createElement('span');
    petal.className = 'petal';
    petal.textContent = petals[Math.floor(Math.random() * petals.length)];
    petal.style.left = Math.random() * 100 + 'vw';
    petal.style.fontSize = (Math.random() * 0.8 + 0.6) + 'rem';
    petal.style.animationDuration = (Math.random() * 8 + 6) + 's';
    petal.style.animationDelay = Math.random() * 2 + 's';
    container.appendChild(petal);
    setTimeout(() => petal.remove(), 14000);
  }

  setInterval(createPetal, 800);
  for (let i = 0; i < 8; i++) setTimeout(createPetal, i * 200);
}

/* ===== Cursor Hearts ===== */
function initCursorHearts() {
  let lastHeart = 0;
  document.addEventListener('mousemove', (e) => {
    const now = Date.now();
    if (now - lastHeart < 80) return;
    lastHeart = now;

    const heart = document.createElement('span');
    heart.className = 'cursor-heart';
    heart.textContent = '❤';
    heart.style.left = (e.clientX + (Math.random() * 20 - 10)) + 'px';
    heart.style.top = (e.clientY + (Math.random() * 20 - 10)) + 'px';
    cursorHeartsContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 1200);
  })
}

/* ===== Music Player ===== */
function initMusic() {
  const label = musicBtn.querySelector('.music-label');
  bgMusic.volume = 0.4;

  function syncButton(playing) {
    musicBtn.classList.toggle('playing', playing);
    label.textContent = playing ? 'Pause Song' : 'Play Our Song';
  }

  bgMusic.addEventListener('error', () => {
    syncButton(false);
    label.textContent = 'Song unavailable';
  });

  bgMusic.addEventListener('play', () => syncButton(true));
  bgMusic.addEventListener('pause', () => syncButton(false));

  musicBtn.addEventListener('click', async () => {
    try {
      if (bgMusic.paused) {
        bgMusic.load();
        await bgMusic.play();
      } else {
        bgMusic.pause();
      }
    } catch {
      syncButton(false);
      label.textContent = 'Tap to play';
    }
  });
}

/* ===== Countdown Timer ===== */
function updateCountdown() {
  const now = new Date();
  const start = RELATIONSHIP_START;

  if (now < start) {
    ['count-years', 'count-months', 'count-days', 'count-hours', 'count-minutes', 'count-seconds'].forEach(id => {
      document.getElementById(id).textContent = '0';
    });
    return;
  }

  let years = now.getFullYear() - start.getFullYear();
  let months = now.getMonth() - start.getMonth();
  let days = now.getDate() - start.getDate();
  let hours = now.getHours() - start.getHours();
  let minutes = now.getMinutes() - start.getMinutes();
  let seconds = now.getSeconds() - start.getSeconds();

  if (seconds < 0) { seconds += 60; minutes--; }
  if (minutes < 0) { minutes += 60; hours--; }
  if (hours < 0) { hours += 24; days--; }
  if (days < 0) {
    months--;
    days += new Date(now.getFullYear(), now.getMonth(), 0).getDate();
  }
  if (months < 0) { months += 12; years--; }

  document.getElementById('count-years').textContent = years;
  document.getElementById('count-months').textContent = months;
  document.getElementById('count-days').textContent = days;
  document.getElementById('count-hours').textContent = hours;
  document.getElementById('count-minutes').textContent = minutes;
  document.getElementById('count-seconds').textContent = seconds;
}

function initCountdown() {
  updateCountdown();
  setInterval(updateCountdown, 1000);
}

/* ===== Typing Animation ===== */
let typingIndex = 0;
let typingInterval = null;
let typingDone = false;

function formatLetter(text) {
  return text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
}

function typeLetter() {
  if (typingIndex < LOVE_LETTER.length) {
    const chunk = LOVE_LETTER.slice(0, typingIndex + 1);
    typingText.innerHTML = formatLetter(chunk);
    typingIndex++;

    const letterSection = document.getElementById('letter');
    const wrapper = letterSection.querySelector('.letter-wrapper');
    if (wrapper.scrollHeight > wrapper.clientHeight + 100) {
      wrapper.scrollTop = wrapper.scrollHeight;
    }
  } else {
    finishTyping();
  }
}

function finishTyping() {
  typingDone = true;
  typingText.innerHTML = formatLetter(LOVE_LETTER);
  typingCursor.classList.add('hidden');
  clearInterval(typingInterval);
  skipTypingBtn.style.display = 'none';
}

function initTyping() {
  typingInterval = setInterval(typeLetter, 25);

  skipTypingBtn.addEventListener('click', () => {
    if (!typingDone) finishTyping();
  })
}

/* ===== Scroll Animations ===== */
function initScrollAnimations() {
  const fadeElements = document.querySelectorAll('.fade-up');
  const timelineItems = document.querySelectorAll('.timeline-item');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    })
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' })

  fadeElements.forEach(el => observer.observe(el))

  timelineItems.forEach((item, i) => {
    item.style.transitionDelay = (i * 0.08) + 's';
    observer.observe(item)
  })

  const letterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !typingDone && typingIndex === 0) {
        initTyping();
        letterObserver.disconnect();
      }
    })
  }, { threshold: 0.3 })

  letterObserver.observe(document.getElementById('letter'))
}

/* ===== Fireworks ===== */
function initFireworks() {
  const canvas = document.getElementById('fireworks-canvas');
  const ctx = canvas.getContext('2d');
  let fireworks = [];
  let particles = [];
  let animating = false;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  resize();
  window.addEventListener('resize', resize);

  class Firework {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = canvas.height;
      this.targetY = Math.random() * canvas.height * 0.5 + 50;
      this.speed = 4 + Math.random() * 3;
      this.hue = Math.random() * 60 + 320;
      this.done = false;
    }

    update() {
      this.y -= this.speed;
      if (this.y <= this.targetY) {
        this.explode();
        this.done = true;
      }
    }

    explode() {
      const count = 60 + Math.floor(Math.random() * 40);
      for (let i = 0; i < count; i++) {
        particles.push(new Particle(this.x, this.y, this.hue));
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
      ctx.fillStyle = `hsl(${this.hue}, 100%, 70%)`;
      ctx.fill();
    }
  }

  class Particle {
    constructor(x, y, hue) {
      this.x = x;
      this.y = y;
      this.hue = hue + Math.random() * 30 - 15;
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 5 + 2;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed;
      this.alpha = 1;
      this.decay = Math.random() * 0.015 + 0.01;
      this.size = Math.random() * 3 + 1;
    }

    update() {
      this.vx *= 0.98;
      this.vy *= 0.98;
      this.vy += 0.05;
      this.x += this.vx;
      this.y += this.vy;
      this.alpha -= this.decay;
    }

    draw() {
      ctx.save();
      ctx.globalAlpha = Math.max(0, this.alpha);
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `hsl(${this.hue}, 100%, 65%)`;
      ctx.fill();
      ctx.restore();
    }
  }

  function animate() {
    if (!animating) return;
    ctx.fillStyle = 'rgba(26, 10, 20, 0.15)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (Math.random() < 0.05) fireworks.push(new Firework());

    fireworks = fireworks.filter(fw => {
      fw.update();
      fw.draw();
      return !fw.done;
    })

    particles = particles.filter(p => {
      p.update();
      p.draw();
      return p.alpha > 0;
    })

    requestAnimationFrame(animate)
  }

  return {
    start() {
      animating = true;
      animate();
      for (let i = 0; i < 5; i++) {
        setTimeout(() => fireworks.push(new Firework()), i * 400)
      }
    },
    stop() {
      animating = false;
    }
  }
}

/* ===== Confetti ===== */
function createConfetti() {
  const colors = ['#ff8fab', '#ffb6c9', '#ffe4ec', '#e8d5f2', '#ffd6c9', '#ffffff'];
  const shapes = ['❤', '✨', '💕', '🌸'];

  function spawn() {
    for (let i = 0; i < 5; i++) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      const useShape = Math.random() > 0.5;
      if (useShape) {
        piece.textContent = shapes[Math.floor(Math.random() * shapes.length)];
        piece.style.fontSize = (Math.random() * 12 + 10) + 'px';
      } else {
        piece.style.width = (Math.random() * 8 + 4) + 'px';
        piece.style.height = (Math.random() * 8 + 4) + 'px';
        piece.style.background = colors[Math.floor(Math.random() * colors.length)];
        piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
        piece.style.display = 'inline-block';
      }
      piece.style.left = Math.random() * 100 + 'vw';
      piece.style.animationDuration = (Math.random() * 3 + 3) + 's';
      confettiContainer.appendChild(piece);
      setTimeout(() => piece.remove(), 6000)
    }
  }

  const interval = setInterval(spawn, 200);
  spawn();
  setTimeout(() => clearInterval(interval), 15000)
}

/* ===== Floating Hearts (Surprise) ===== */
function createSurpriseHearts() {
  const container = surpriseOverlay;

  function spawnHeart() {
    const heart = document.createElement('span');
    heart.textContent = '❤';
    heart.style.cssText = `
      position: fixed;
      font-size: ${Math.random() * 20 + 15}px;
      left: ${Math.random() * 100}vw;
      bottom: -30px;
      opacity: 0.8;
      pointer-events: none;
      z-index: 9003;
      animation: riseHeart ${Math.random() * 4 + 4}s ease-out forwards;
      color: hsl(${320 + Math.random() * 40}, 80%, 70%);
      text-shadow: 0 0 15px rgba(255, 143, 171, 0.8);
    `;
    container.appendChild(heart);
    setTimeout(() => heart.remove(), 8000)
  }

  if (!document.getElementById('rise-heart-style')) {
    const style = document.createElement('style');
    style.id = 'rise-heart-style';
    style.textContent = `
      @keyframes riseHeart {
        0% { transform: translateY(0) scale(1); opacity: 0.8; }
        100% { transform: translateY(-100vh) scale(0.5); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }

  const interval = setInterval(spawnHeart, 300);
  for (let i = 0; i < 10; i++) setTimeout(spawnHeart, i * 150);
  setTimeout(() => clearInterval(interval), 20000)
}

/* ===== Final Surprise ===== */
let fireworksEngine = null;

function initSurprise() {
  fireworksEngine = initFireworks();

  openHeartBtn.addEventListener('click', () => {
    surpriseOverlay.classList.remove('hidden');
    requestAnimationFrame(() => {
      surpriseOverlay.classList.add('show', 'active');
    })

    fireworksEngine.start();
    createConfetti();
    createSurpriseHearts();

    document.body.style.overflow = 'hidden';
  })
}

/* ===== Gallery Hover Sparkle ===== */
function initGalleryEffects() {
  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('mouseenter', () => {
      for (let i = 0; i < 3; i++) {
        const sparkle = document.createElement('span');
        sparkle.textContent = '✨';
        sparkle.style.cssText = `
          position: absolute;
          font-size: 1rem;
          left: ${Math.random() * 80 + 10}%;
          top: ${Math.random() * 80 + 10}%;
          pointer-events: none;
          animation: sparklePop 0.8s ease forwards;
          z-index: 10;
        `;
        item.style.position = 'relative';
        item.appendChild(sparkle);
        setTimeout(() => sparkle.remove(), 800)
      }
    })
  })

  if (!document.getElementById('sparkle-style')) {
    const style = document.createElement('style');
    style.id = 'sparkle-style';
    style.textContent = `
      @keyframes sparklePop {
        0% { transform: scale(0); opacity: 1; }
        50% { transform: scale(1.2); opacity: 1; }
        100% { transform: scale(0) translateY(-20px); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }
}

/* ===== Initialize Everything ===== */
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initStars();
  initPetals();
  initCursorHearts();
  initMusic();
  initCountdown();
  initScrollAnimations();
  initSurprise();
  initGalleryEffects();
})
