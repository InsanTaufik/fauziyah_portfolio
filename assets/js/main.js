const progressBar = document.getElementById('scroll-progress');
window.addEventListener('scroll', () => {
  const total = document.documentElement.scrollHeight - window.innerHeight;
  const progress = (window.scrollY / total) * 100;
  progressBar.style.width = progress + '%';
});

const toggle = document.getElementById('darkToggle');
const html = document.documentElement;
const savedTheme = localStorage.getItem('theme');
const initialTheme = savedTheme || 'dark';
html.setAttribute('data-theme', initialTheme);
toggle.textContent = initialTheme === 'dark' ? '☀️' : '🌙';

toggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  toggle.textContent = next === 'dark' ? '☀️' : '🌙';
  localStorage.setItem('theme', next);
});

const profilePhoto = document.getElementById('profilePhoto');
const profilePhotoFallback = document.getElementById('profilePhotoFallback');
if (profilePhoto && profilePhotoFallback) {
  profilePhoto.addEventListener('error', () => {
    profilePhoto.hidden = true;
    profilePhotoFallback.hidden = false;
  });
}

const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});
mobileMenu.querySelectorAll('a').forEach((a) => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
        });
      }
    });
  },
  { threshold: 0.3, rootMargin: '-60px 0px -40% 0px' }
);
sections.forEach((s) => observer.observe(s));

const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
);
revealEls.forEach((el) => revealObserver.observe(el));

document.querySelectorAll('#home .reveal').forEach((el, i) => {
  setTimeout(() => el.classList.add('visible'), i * 120);
});
