// El Cielo te Espera - Scripts

// Mobile menu toggle
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      toggle.textContent = navLinks.classList.contains('open') ? '✕' : '☰';
    });

    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        toggle.textContent = '☰';
      });
    });
  }

  // Header scroll effect
  const header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  // Smooth reveal on scroll (simple)
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.book-card, .contact-card, .author-grid, .charity-content').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
});

// Misión, Visión y Valores: abre uno y cierra los demás
document.addEventListener('DOMContentLoaded', () => {
  const buttons = document.querySelectorAll('.mvv-btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') !== 'true';
      buttons.forEach(b => {
        const show = b === btn && open;
        b.setAttribute('aria-expanded', show);
        document.getElementById(b.getAttribute('aria-controls')).hidden = !show;
      });
    });
  });
});

// Reproductor de audio.mp3
document.addEventListener('DOMContentLoaded', () => {
  const player = document.querySelector('.audio-player');
  if (!player) return;
  const audio = player.querySelector('audio');
  const btn = player.querySelector('.audio-btn');
  const bar = player.querySelector('.audio-bar');
  const time = player.querySelector('.audio-time');
  const fmt = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  const refresh = () => {
    if (!isFinite(audio.duration)) return;
    bar.value = (audio.currentTime / audio.duration) * 100;
    time.textContent = fmt(audio.currentTime) + ' / ' + fmt(audio.duration);
  };
  const state = () => {
    player.classList.toggle('playing', !audio.paused);
    btn.setAttribute('aria-label', audio.paused ? 'Reproducir música de fondo' : 'Pausar música de fondo');
  };

  btn.addEventListener('click', () => {
    if (audio.paused) {
      audio.play().catch(() => { if (audio.error) time.textContent = 'Música no disponible'; });
    } else {
      audio.pause();
    }
  });
  bar.addEventListener('input', () => {
    if (isFinite(audio.duration)) audio.currentTime = (bar.value / 100) * audio.duration;
  });
  ['play', 'pause', 'ended'].forEach(e => audio.addEventListener(e, state));
  ['loadedmetadata', 'timeupdate'].forEach(e => audio.addEventListener(e, refresh));
  refresh();
});

// Videos de YouTube en una ventana, sin salir de la página
document.addEventListener('DOMContentLoaded', () => {
  const modal = document.querySelector('.video-modal');
  // Abriendo el archivo con doble clic, YouTube no permite el reproductor: ahí queda el enlace normal
  if (!modal || !modal.showModal || location.protocol === 'file:') return;
  const frame = modal.querySelector('.video-frame');
  const link = modal.querySelector('.video-yt');

  document.querySelectorAll('[data-video]').forEach(card => {
    card.addEventListener('click', e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      const audio = document.querySelector('.audio-player audio');
      if (audio) audio.pause();
      const iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube-nocookie.com/embed/' + card.dataset.video + '?autoplay=1&rel=0';
      iframe.title = card.querySelector('.video-title').textContent;
      iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      iframe.allowFullscreen = true;
      frame.replaceChildren(iframe);
      link.href = card.href;
      modal.showModal();
    });
  });
  modal.querySelector('.video-close').addEventListener('click', () => modal.close());
  modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });
  modal.addEventListener('close', () => frame.replaceChildren());
});
