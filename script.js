/* =========================================
   COUNTDOWN  →  Main Vivah: 30 April 2026
   ========================================= */
(function countdown() {
  const target = new Date('2026-04-30T20:00:00+05:30').getTime();

  function pad(n) { return String(n).padStart(2, '0'); }

  function tick() {
    const now  = Date.now();
    const diff = target - now;

    if (diff <= 0) {
      document.getElementById('cd-days').textContent  = '00';
      document.getElementById('cd-hours').textContent = '00';
      document.getElementById('cd-mins').textContent  = '00';
      document.getElementById('cd-secs').textContent  = '00';
      return;
    }

    const days  = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins  = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const secs  = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById('cd-days').textContent  = pad(days);
    document.getElementById('cd-hours').textContent = pad(hours);
    document.getElementById('cd-mins').textContent  = pad(mins);
    document.getElementById('cd-secs').textContent  = pad(secs);
  }

  tick();
  setInterval(tick, 1000);
})();

/* =========================================
   SCROLL FADE-IN  (lightweight IntersectionObserver)
   ========================================= */
(function initAOS() {
  const els = document.querySelectorAll('[data-aos]');
  if (!els.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // stagger siblings in the same grid — 220ms between each card
          const grid = entry.target.closest('.events-grid');
          const delay = grid
            ? Array.from(grid.children).indexOf(entry.target) * 220
            : 0;

          setTimeout(() => {
            entry.target.classList.add('visible');
          }, delay);

          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );

  els.forEach(el => observer.observe(el));
})();

/* =========================================
   BACKGROUND MUSIC
   ========================================= */
(function initMusic() {
  const audio = document.getElementById('bgMusic');
  const btn   = document.getElementById('musicBtn');
  if (!audio || !btn) return;

  let started = false;

  function startMusic() {
    if (started) return;
    started = true;
    audio.volume = 0.45;
    audio.play().then(() => {
      btn.classList.add('playing');
    }).catch(() => {
      // Browser blocked autoplay — retry on first interaction
      started = false;
    });
  }

  // Try immediately on page load
  window.addEventListener('load', startMusic);

  // Fallback: start on first user interaction if autoplay was blocked
  ['click', 'touchend', 'keydown'].forEach(evt =>
    document.addEventListener(evt, startMusic, { once: true, passive: true })
  );

  // Mute / unmute button
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!started) {
      startMusic();
      return;
    }
    audio.muted = !audio.muted;
    btn.textContent = audio.muted ? '🔇' : '🎵';
    btn.classList.toggle('playing', !audio.muted);
  });

  // Pause music when couple video plays, resume when it ends/pauses
  const video = document.getElementById('coupleVideo');
  if (video) {
    video.addEventListener('play', () => {
      if (!audio.paused) {
        audio.pause();
        video._pausedMusic = true;
      }
    });
    video.addEventListener('pause', () => {
      if (video._pausedMusic) {
        video._pausedMusic = false;
        audio.play().then(() => {
          btn.classList.add('playing');
        }).catch(() => {});
      }
    });
    video.addEventListener('ended', () => {
      if (video._pausedMusic) {
        video._pausedMusic = false;
        audio.play().then(() => {
          btn.classList.add('playing');
        }).catch(() => {});
      }
    });
  }
})();
