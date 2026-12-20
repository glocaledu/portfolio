const themeToggle = document.querySelector('#theme-toggle');
const root = document.documentElement;

// 상태 → 화면에 반영하는 함수
const applyTheme = (theme) => {
  root.setAttribute('data-theme', theme);
  themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
  localStorage.setItem('theme', theme);
};

// 시작할 때: 저장된 값이 있으면 그걸로
applyTheme(localStorage.getItem('theme') || 'light');

// 이벤트 → 상태 변경
themeToggle.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(next);
});
const hamburger = document.querySelector('#hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

// 메뉴 누르면 닫기
navLinks.forEach((link) => {
  link.addEventListener('click', () => navMenu.classList.remove('active'));
});
const header = document.querySelector('.header');
const scrollTopBtn = document.querySelector('#scroll-top');

const NAV_THRESHOLD = 60;   // README에 적을 기준값
const TOP_THRESHOLD = 300;

window.addEventListener('scroll', () => {
  const { scrollY } = window;   // 구조분해 할당
  header.classList.toggle('scrolled', scrollY > NAV_THRESHOLD);
  scrollTopBtn.classList.toggle('show', scrollY > TOP_THRESHOLD);
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

const OBSERVER_THRESHOLD = 0.2; // README에 적을 기준값

const observer = new IntersectionObserver((entries) => {
  entries.forEach(({ isIntersecting, target }) => {
    if (isIntersecting) {
      target.classList.add('visible');
      observer.unobserve(target); // 한 번만 실행
    }
  });
}, { threshold: OBSERVER_THRESHOLD });

document.querySelectorAll('.fade-in').forEach((el) => observer.observe(el));