/* ===== EASTCSO Main JavaScript ===== */

// ---- HERO SLIDESHOW ----
let currentSlide = 0;

function initSlideshow() {
  const slides = document.querySelectorAll('.slide');
  const dotsContainer = document.getElementById('slideDots');
  if (!slides.length) return;

  // Create dots
  if (dotsContainer) {
    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', 'Slide ' + (i + 1));
      dot.addEventListener('click', () => goToSlide(i));
      dotsContainer.appendChild(dot);
    });
  }

  // Auto-play
  setInterval(() => changeSlide(1), 5000);
}

function changeSlide(direction) {
  const slides = document.querySelectorAll('.slide');
  if (!slides.length) return;
  slides[currentSlide].classList.remove('active');
  currentSlide = (currentSlide + direction + slides.length) % slides.length;
  slides[currentSlide].classList.add('active');
  updateDots();
}

function goToSlide(index) {
  const slides = document.querySelectorAll('.slide');
  slides[currentSlide].classList.remove('active');
  currentSlide = index;
  slides[currentSlide].classList.add('active');
  updateDots();
}

function updateDots() {
  document.querySelectorAll('.dot').forEach((d, i) => {
    d.classList.toggle('active', i === currentSlide);
  });
}

// ---- HOMEPAGE PREVIEWS ----
function loadHomePreviews() {
  // Latest Announcements (up to 2)
  const annContainer = document.getElementById('latestAnnouncements');
  if (annContainer) {
    const ann = JSON.parse(localStorage.getItem('eastcso_announcements') || '[]').slice(0, 2);
    if (ann.length) {
      annContainer.innerHTML = ann.map(a => `
        <div class="post-card">
          <div class="post-meta">
            <span class="post-badge announcement">ANNOUNCEMENT</span>
            <span class="post-date">📅 ${a.date}</span>
          </div>
          <h3>${a.title}</h3>
          <p>${a.description.substring(0, 140)}${a.description.length > 140 ? '...' : ''}</p>
        </div>
      `).join('');
    }
  }

  // Upcoming Events (up to 2)
  const evContainer = document.getElementById('upcomingEvents');
  if (evContainer) {
    const ev = JSON.parse(localStorage.getItem('eastcso_events') || '[]').slice(0, 2);
    if (ev.length) {
      evContainer.innerHTML = ev.map(e => `
        <div style="padding:0.7rem 0;border-bottom:1px solid #eee;">
          <strong style="color:var(--blue-dark);font-size:0.9rem;">${e.title}</strong>
          ${e.eventDate ? `<br/><small>📅 ${e.eventDate}</small>` : ''}
          ${e.location ? `<br/><small>📍 ${e.location}</small>` : ''}
        </div>
      `).join('');
    }
  }
}

// ---- INIT ----
document.addEventListener('DOMContentLoaded', () => {
  initSlideshow();
  loadHomePreviews();
});
