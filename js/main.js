const FORM_ENDPOINT = 'https://formspree.io/f/meakrzje';
const themeToggle = document.querySelector('#theme-toggle');
const root = document.documentElement;

// 상태 → 화면에 반영하는 함수
const applyTheme = (theme) => {
  root.setAttribute('data-theme', theme);
  themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
  localStorage.setItem('theme', theme);
};

// 시작할 때: 저장된 값이 있으면 그걸로
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
applyTheme(localStorage.getItem('theme') || systemTheme);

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

// ===== GitHub API =====
const GITHUB_USER = 'glocaledu';
const repoContainer = document.querySelector('#repo-container');
const filterBar = document.querySelector('#filter-bar');

const renderFilters = () => {
  const { status, repos, filter } = repoState;
  if (status !== 'success') { filterBar.innerHTML = ''; return; }

  const languages = ['All', ...new Set(repos.map(({ language }) => language ?? '기타'))];
  filterBar.innerHTML = languages
    .map((lang) => `<button class="filter-btn ${lang === filter ? 'active' : ''}" data-lang="${lang}">${lang}</button>`)
    .join('');
};

filterBar.addEventListener('click', (event) => {
  const { lang } = event.target.dataset;
  if (lang) setRepoState({ filter: lang });
});

// 1) 상태
const repoState = { status: 'loading', repos: [], filter: 'All' };

// 2) 렌더링: 상태만 보고 화면을 그린다
const renderRepos = () => {
  const { status, repos } = repoState;

  if (status === 'loading') {
    repoContainer.innerHTML = `
      <div class="status-message"><div class="spinner"></div>로딩 중...</div>`;
    return;
  }
  if (status === 'error') {
    repoContainer.innerHTML = `
      <div class="status-message">
        <p>프로젝트를 불러올 수 없습니다.</p>
        <button class="btn btn-primary" id="retry-btn">다시 시도</button>
      </div>`;
    return;
  }
  if (status === 'empty') {
    repoContainer.innerHTML = `<p class="status-message">표시할 프로젝트가 없습니다.</p>`;
    return;
  }

  // success: map으로 데이터 → HTML 카드
   const { filter } = repoState;
  const visibleRepos = filter === 'All'
    ? repos
    : repos.filter(({ language }) => (language ?? '기타') === filter);

  repoContainer.innerHTML = visibleRepos
    .map(({ name, description, language, stargazers_count, html_url }) => `
      <article class="repo-card">
        <h4>${name}</h4>
        <p>${description ?? '설명이 없습니다.'}</p>
        <div class="repo-meta">
          <span>💻 ${language ?? '기타'}</span>
          <span>⭐ ${stargazers_count}</span>
        </div>
        <a href="${html_url}" target="_blank" rel="noopener">저장소 보기 →</a>
      </article>`)
    .join('');
};

// 3) 상태 변경 + 다시 그리기
const setRepoState = (newState) => {
  Object.assign(repoState, newState);
  renderRepos();
  renderFilters();
};

// 4) 비동기 데이터 가져오기
const fetchRepos = async () => {
  setRepoState({ status: 'loading' });
  try {
    const res = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=updated`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`); // 403 레이트리밋도 여기서 에러 처리

    const data = await res.json();
    const repos = data.filter((repo) => !repo.fork); // 포크한 저장소 제외

    setRepoState({ status: repos.length ? 'success' : 'empty', repos });
  } catch (error) {
    console.error(error);
    setRepoState({ status: 'error' });
  }
};

// 재시도 버튼: 나중에 생기는 버튼이라 부모에 이벤트를 건다 (이벤트 위임)
repoContainer.addEventListener('click', (event) => {
  if (event.target.id === 'retry-btn') fetchRepos();
});

fetchRepos();

// ===== Contact Form =====
const form = document.querySelector('#contact-form');
const successMsg = document.querySelector('#form-success');
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 필드별 검사 규칙: 문제가 있으면 에러 문장, 없으면 빈 문자열
const validators = {
  name: (value) => (value.trim() ? '' : '이름을 입력해 주세요.'),
  email: (value) => {
    if (!value.trim()) return '이메일을 입력해 주세요.';
    return EMAIL_REGEX.test(value) ? '' : '올바른 이메일 형식이 아닙니다.';
  },
  message: (value) => (value.trim() ? '' : '메시지를 입력해 주세요.'),
};

// 상태 → 화면: 에러 문장 보여주기/숨기기
const validateField = (field) => {
  const { name, value } = field;
  const error = validators[name](value);
  document.querySelector(`#${name}-error`).textContent = error;
  field.parentElement.classList.toggle('invalid', Boolean(error));
  return !error;
};

// input: 입력할 때마다 실시간 검사
form.addEventListener('input', (event) => {
  validateField(event.target);
  successMsg.textContent = '';
});

// submit: 제출할 때 전체 검사
// submit: 제출할 때 전체 검사 + Formspree로 전송
form.addEventListener('submit', async (event) => {
  event.preventDefault(); // 새로고침(기본 동작) 막기
  const fields = [...form.querySelectorAll('input, textarea')];
  const isValid = fields.map(validateField).every(Boolean);
  if (!isValid) return;

  const submitBtn = form.querySelector('button');
  submitBtn.disabled = true;
  submitBtn.textContent = '보내는 중...';

  try {
    const response = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) throw new Error('전송 실패');

    successMsg.textContent = '메시지가 전송되었습니다. 감사합니다! 🎉';
    form.reset();
  } catch (error) {
    console.error(error);
    successMsg.textContent = '전송에 실패했어요. 잠시 후 다시 시도해 주세요.';
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = '보내기';
  }
});

// ===== Typing Effect =====
const typingEl = document.querySelector('#typing');
const phrases = ['AI로 교육의 문제를 풉니다.', '유학 현장의 경험을 서비스로 만듭니다.', '코디세이에서 웹을 배우는 중입니다.'];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

const type = () => {
  const current = phrases[phraseIndex];
  charIndex += isDeleting ? -1 : 1;
  typingEl.textContent = current.slice(0, charIndex);

  let delay = isDeleting ? 50 : 100;
  if (!isDeleting && charIndex === current.length) { isDeleting = true; delay = 1500; }
  else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    delay = 400;
  }
  setTimeout(type, delay);
};
type();