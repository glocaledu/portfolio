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

// ===== GitHub API =====
const GITHUB_USER = 'glocaledu';
const repoContainer = document.querySelector('#repo-container');

// 1) 상태
const repoState = { status: 'loading', repos: [] };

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
  repoContainer.innerHTML = repos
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