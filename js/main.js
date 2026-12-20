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