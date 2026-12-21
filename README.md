# 박종우 Portfolio

> Codyssey 미션 1-1 | 순수 HTML · CSS · JavaScript로 처음부터 만든 반응형 자기소개 웹사이트

🔗 **배포 URL:** https://glocaledu.github.io/portfolio/
📁 **저장소:** https://github.com/glocaledu/portfolio

---

## 📸 스크린샷

| 데스크톱 | 모바일 | 다크 모드 |
|---|---|---|
| ![데스크톱 화면](./images/screenshot-desktop.jpg) | ![모바일 화면](./images/screenshot-mobile.jpg) | ![다크 모드 화면](./images/screenshot-dark.jpg) |

---

## 🛠 사용 기술

- **HTML5**: 시맨틱 태그 (header, nav, main, section, article, footer)
- **CSS3**: CSS 변수, Flexbox, Grid, 미디어쿼리(모바일 퍼스트), transition, keyframes
- **JavaScript (ES6+)**: DOM 조작, 이벤트, 화살표 함수, 구조분해 할당, 템플릿 리터럴, map / filter / forEach / every, fetch + async/await, Intersection Observer, localStorage
- **배포**: GitHub Pages
- 외부 라이브러리 사용 없음

---

## 📂 폴더 구조

```
portfolio/
├── index.html        # 메인 페이지
├── css/style.css     # 스타일시트
├── js/main.js        # 동작 스크립트 (defer로 연결)
└── images/           # 프로필 사진, 스크린샷
```

---

## ✨ 주요 기능

| 기능 | 설명 |
|---|---|
| 반응형 레이아웃 | 모바일 퍼스트, 브레이크포인트 768px(태블릿) / 1024px(데스크톱) |
| 햄버거 메뉴 | 모바일에서 ☰ 클릭 시 `classList.toggle('active')`로 메뉴 열기/닫기 |
| 부드러운 스크롤 | `scroll-behavior: smooth`로 메뉴 클릭 시 섹션 이동 |
| 네비게이션 스타일 변경 | 스크롤 **60px** 이상에서 헤더 배경색 변경 |
| 맨 위로 버튼 | 스크롤 **300px** 이상에서 표시, 클릭 시 맨 위로 이동 |
| 스크롤 애니메이션 | Intersection Observer, threshold **0.2** (요소가 20% 보이면 등장) |
| 다크 모드 | `data-theme` 속성 + CSS 변수 교체, localStorage에 저장되어 새로고침 후 유지 |
| GitHub API 연동 | 내 저장소 목록을 카드로 렌더링 (포크 저장소 제외) |
| 폼 유효성 검사 | 필수값, 이메일 형식 검사, 필드 아래 에러 메시지, 제출 시 성공 메시지 |

### ⭐ 보너스 기능
| 기능 | 설명 |
|---|---|
| 언어별 필터 | 저장소 언어로 필터 버튼 자동 생성 (`new Set`으로 중복 제거, 언어가 없으면 '기타'), 클릭 시 `filter` 상태 변경 → 해당 언어 카드만 표시 |
| 타이핑 효과 | Hero 문구가 한 글자씩 써지고 지워지며 반복 (`setTimeout`, `charIndex`/`isDeleting` 상태), CSS `::after`로 깜빡이는 커서 |
| 시스템 다크 모드 감지 | 저장된 테마가 없으면 `matchMedia('(prefers-color-scheme: dark)')`로 OS 설정을 따름 (우선순위: localStorage → 시스템 설정 → light) |
| Contact 폼 실제 전송 | Formspree 엔드포인트로 `fetch` POST(`FormData`) 전송, `async/await` + `try/catch/finally`, 보내는 동안 버튼 비활성화로 중복 전송 방지, 성공/실패 메시지 표시 |

### 기준값 정리
| 항목 | 값 |
|---|---|
| 네비게이션 배경 변경 | 60px |
| 맨 위로 버튼 표시 | 300px |
| Intersection Observer threshold | 0.2 |

---

## 🔄 상태 → 렌더링 흐름 (이벤트 → 상태 변경 → 화면 업데이트)

1. **다크 모드**: 버튼 클릭 → `theme` 상태 변경(light/dark) → `data-theme` 속성 변경 → 전체 색상 변경
2. **GitHub API**: 페이지 로드/재시도 클릭 → `status` 상태 변경(loading/success/error/empty) → `renderRepos()`가 Projects 섹션을 다시 그림
3. **폼 검증 + 전송**: 입력/제출 → 필드별 에러 상태 변경 → 에러 메시지 표시/숨김 → 통과 시 Formspree로 전송(버튼 '보내는 중...') → 성공/실패 메시지 표시
4. **언어 필터 (보너스)**: 필터 버튼 클릭 → `filter` 상태 변경(All/JavaScript/…) → `repos.filter()`로 보여줄 카드 계산 → `renderRepos()`가 카드 목록을, `renderFilters()`가 선택된 버튼을 다시 그림

### API 상태별 UI
- **로딩**: 스피너 + "로딩 중..."
- **성공**: 저장소 카드 목록 (Grid `auto-fit` + `minmax`)
- **에러**: "프로젝트를 불러올 수 없습니다" + [다시 시도] 버튼 (403 레이트 리밋 포함)
- **빈 상태**: "표시할 프로젝트가 없습니다"

---

## 💡 배운 점

- div 대신 시맨틱 태그를 쓰면 구조가 의미를 갖게 되어 접근성과 검색에 유리하다.
- 한 줄 배치는 Flexbox, 가로세로 바둑판 배치는 Grid가 알맞다.
- 화면을 직접 고치지 않고 **상태만 바꾸고 render 함수가 그리게** 하면 코드가 단순해진다. 이것이 React의 상태-렌더링 개념의 기초다.
- body 코드를 붙여 넣다가 head가 지워져 CSS와 JS가 연결되지 않았던 문제를 DevTools 콘솔로 진단해 해결했다. 콘솔의 확장 프로그램 오류(Grammarly 등)는 내 코드와 무관하다는 것도 배웠다.
- 배포 후 404는 GitHub Pages 설정을, 배포에 기능이 빠진 문제는 `git status` / `git log`로 push 누락을 확인해 해결했다.
- 에러 상태는 DevTools Network의 Offline으로, 로딩 상태는 3G 스로틀링으로 직접 재현해 테스트했다.

---

## ▶️ 실행 방법

1. 저장소를 클론합니다. `git clone https://github.com/glocaledu/portfolio.git`
2. VS Code로 열고 Live Server로 `index.html`을 실행합니다.

> GitHub API는 인증 없이 시간당 60회 제한이 있어, 짧은 시간에 반복 새로고침하면 에러 상태가 표시될 수 있습니다.

---

© 2026 박종우
