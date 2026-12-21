# 미션 1-1 학습노트: 나를 소개하는 웹페이지 처음부터 만들기

> Codyssey 미션 1-1 · 작성: 박종우 · 배포: https://glocaledu.github.io/portfolio/

## 이 노트 한눈에 보기

0~9단계와 보너스 4가지까지 모두 끝내고 https://glocaledu.github.io/portfolio/ 에 배포했어요. 저장소와 배포 준비, 집의 뼈대(HTML), 낮/밤 모드, 메뉴, 스크롤 효과, 등장 애니메이션, GitHub API 프로젝트 카드, 연락처 폼, 큰 화면 마무리, README까지 순서대로 담았어요.

이 미션을 한 문장으로 말하면 이래요. **"도구(라이브러리) 없이 HTML, CSS, JavaScript 세 가지만으로 나를 소개하는 집을 짓고, 인터넷 주소(GitHub Pages)에 걸어두는 것"⁠**이에요.

세 가지 재료를 집 짓기에 비유하면 쉬워요.

| 재료 | 집에 비유하면 | 이 미션에서 하는 일 |
| --- | --- | --- |
| HTML | 기둥과 벽, 방 이름표 | 머리말(header), 본문(main), 섹션, 꼬리말(footer)로 구조 만들기 |
| CSS | 페인트, 가구 배치 | 색, 글꼴, Flexbox/Grid 배치, 다크 모드 색, 반응형 |
| JavaScript | 전기 스위치, 센서 | 버튼 누르면 메뉴 열기, 스크롤 감지, 테마 저장, API로 데이터 가져오기 |

### 이 노트 읽는 법

- 각 단계는 **비유 → 왜 중요한지 → 코드와 한 줄씩 설명 → 평가자에게 설명할 포인트** 순서예요.
- 인용 상자(왼쪽에 줄이 있는 칸)의 "평가자에게 설명할 포인트"만 읽어도 동료 평가 때 말할 내용이 정리돼요.
- 코드는 실제로 쓴 코드의 핵심만 줄였어요. 실제 파일과 이름이 조금 다르면 실제 파일이 기준이에요.

### 과제 목표와 이 노트의 연결표

| 과제 목표 | 어디서 했나 | 상태 |
| --- | --- | --- |
| 시맨틱 태그를 쓰고 그 이유를 설명하기 | 1단계 | 완료 |
| Flexbox와 Grid의 차이 설명하기 | 3단계(Flexbox 내비게이션), 6단계(Grid 카드) | 완료 |
| querySelector + addEventListener 흐름 | 2, 3, 4, 6, 7단계 | 완료 |
| 화살표 함수, 구조 분해, map/filter | 4, 5단계(구조 분해), 6단계(map, filter), 7단계(map, every) | 완료 |
| fetch + async/await, 로딩/성공/실패/빈 상태 | 6단계 | 완료 |
| 이벤트 → 상태 → DOM 업데이트 흐름 | 2단계(테마), 6단계(API 상태), 보너스(필터), 핵심 개념 정리 | 완료 |
| 폼 검사 (input, submit, preventDefault) | 7단계 | 완료 |
| 반응형 (모바일 우선, 미디어 쿼리) | 3단계(768px), 8단계(1024px) | 완료 |
| GitHub Pages 배포와 README | 0, 8, 9단계 | 완료 |

## 0단계: 공사 준비하기 (저장소, 개발 환경, 배포, Codyssey 연동)

집을 짓기 전에 땅(저장소)을 사고, 작업실(WSL과 VS Code)을 차리고, 집 주소(GitHub Pages)를 받아 두는 단계예요.

**왜 중요할까요?** 코드를 아무리 잘 짜도 저장하고, 기록하고, 다른 사람이 볼 수 있는 곳에 올리지 못하면 평가를 받을 수 없어요. Git은 "게임 세이브 파일", GitHub는 "세이브 파일을 맡겨 두는 클라우드 금고"라고 생각하면 돼요.

### 순서대로 한 일

1. **GitHub 저장소 만들기**: 이름 `glocaledu/portfolio`, Public(누구나 볼 수 있음), README 추가, MIT 라이선스 선택. 키 방식은 SHA-1로 생성했어요.
2. **WSL Ubuntu에서 내려받기(clone)**: 처음에는 주소에 `.com`을 빠뜨려서 실패했어요. 주소 한 글자만 틀려도 컴퓨터는 "그런 집 없어요"라고 답해요.
3. **폴더 구조 만들기**: 아래처럼 파일을 나눠 담았어요. 방을 용도별로 나누는 것과 같아요.
4. **VS Code + Live Server**: Ritwick Dey의 Live Server를 WSL 쪽에 설치했어요. 저장하면 브라우저가 자동으로 새로고침돼요. 주소 `http://127.0.0.1:5500`은 직접 열었어요.
5. **첫 커밋과 push**: 메시지 `chore: 프로젝트 기본 구조 세팅`으로 저장하고 GitHub에 올렸어요.
6. **GitHub Pages 켜기**: Settings → Pages → 브랜치 `main`, 폴더 `/(root)` 선택. 주소는 <https://glocaledu.github.io/portfolio/> 예요.
7. **Codyssey 연동**: GitHub App을 연결해서 상태가 "연동됨"이 됐어요.
8. **웹훅(Webhook) 설정**: 저장소 Settings → Webhooks에 Codyssey가 준 Payload URL과 Secret을 넣고, content type은 `application/json`, 이벤트는 Pushes와 Issue comments만 골랐어요.

```text
portfolio/
├── index.html      ← 집의 뼈대 (현관)
├── css/
│   └── style.css   ← 인테리어
├── js/
│   └── main.js     ← 전기 배선과 스위치
└── images/         ← 사진 보관함
```

- `images/` 같은 빈 폴더는 Git이 기록하지 않아요. Git은 "파일"을 기록하는 도구라서, 안에 사진을 하나라도 넣어야 GitHub에 올라가요.
- 웹훅은 "초인종"이에요. 내가 push할 때마다 GitHub가 Codyssey의 초인종을 눌러서 "새 코드가 왔어요!"라고 알려 줘요. Secret은 그 초인종이 진짜 GitHub인지 확인하는 비밀번호예요.
- 웹훅 상태에 "확인됨"과 함께 "이름을 아직 모르는 저장소"라고 나왔는데, 처음 ping(시험 초인종)만 받은 상태라 정상이에요. 첫 push가 들어가면 이름을 알게 돼요.

> **평가자에게 설명할 포인트**
>
> - 파일을 HTML(구조), CSS(꾸밈), JS(동작)로 나눈 이유: 역할이 섞이지 않아야 고치기 쉽고 찾기 쉬워요. 이것을 "관심사의 분리"라고 해요.
> - 배포 주소: https://glocaledu.github.io/portfolio/ . main 브랜치에 push하면 자동으로 사이트가 갱신돼요.
> - Live Server로 저장할 때마다 바로 확인하며 개발했어요.
> - 웹훅 이벤트를 Pushes와 Issue comments만 고른 이유: Codyssey가 필요한 알림만 받도록 해서 불필요한 신호를 줄였어요.

## 1단계: 시맨틱 HTML로 집의 뼈대 세우기

시맨틱(semantic)은 "의미가 있는"이라는 뜻이에요. 모든 방에 "방"이라고만 써 붙이지 않고 "현관", "거실", "부엌"처럼 이름표를 붙이는 것과 같아요.

**왜 중요할까요?** `<div>`만 쓰면 사람 눈에는 똑같아 보여도, 화면을 읽어 주는 프로그램(스크린 리더)이나 검색 엔진은 어디가 메뉴이고 어디가 본문인지 알 수 없어요. 이름표가 있으면 시각장애인도 "메뉴로 바로 가기"를 할 수 있고, 검색 엔진도 내용을 더 잘 이해해요. 다른 개발자가 코드를 읽을 때도 훨씬 빨리 이해해요.

### 페이지 구조

```text
header (머리말: 항상 위에 있는 간판)
└── nav (길 안내판)
    ├── 로고 링크 → #hero
    ├── ul.nav-menu (메뉴 4개: #about #skills #projects #contact)
    ├── button#theme-toggle (낮/밤 스위치)
    └── button#hamburger (모바일 메뉴 버튼)
main (본문: 페이지마다 하나뿐인 주인공)
├── section#hero     (첫인사)
├── section#about    (자기소개)
├── section#skills   (기술)
├── section#projects (프로젝트)
└── section#contact  (연락처)
footer (꼬리말: 저작권 등)
```

### head 부분 코드

```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>박종우 | 포트폴리오</title>
  <link rel="stylesheet" href="./css/style.css">
  <script src="./js/main.js" defer></script>
</head>
```

- `lang="ko"`: "이 페이지는 한국어예요"라고 알려 줘요. 스크린 리더가 한국어 발음으로 읽어요.
- `meta charset="UTF-8"`: 한글이 깨지지 않게 하는 글자표예요.
- `meta viewport`: 휴대폰에서 화면을 억지로 축소하지 말고 기기 너비에 맞추라는 뜻이에요. 반응형의 출발점이에요.
- `link rel="stylesheet"`: 인테리어 설계도(CSS)를 연결해요.
- `script ... defer`: JS를 미리 받아 두되, **HTML을 다 읽은 뒤에** 실행하라는 뜻이에요. 그래야 JS가 버튼을 찾을 때 버튼이 이미 존재해요.

### nav 부분 코드

```html
<header class="header">
  <nav class="nav">
    <a href="#hero" class="logo">JW</a>
    <ul class="nav-menu">
      <li><a href="#about" class="nav-link">About</a></li>
      <li><a href="#skills" class="nav-link">Skills</a></li>
      <li><a href="#projects" class="nav-link">Projects</a></li>
      <li><a href="#contact" class="nav-link">Contact</a></li>
    </ul>
    <button id="theme-toggle" aria-label="다크 모드 전환">🌙</button>
    <button id="hamburger" aria-label="메뉴 열기">☰</button>
  </nav>
</header>
```

- `href="#about"`: 같은 페이지 안에서 `id="about"`인 곳으로 순간이동하는 링크예요.
- `ul`과 `li`: 메뉴는 "목록"이라서 목록 태그로 감쌌어요.
- `button`: 눌러서 무언가를 하는 것은 `div`가 아니라 `button`을 써요. 키보드 Tab과 Enter로도 누를 수 있어요.
- `aria-label`: 버튼에 그림(🌙, ☰)만 있으면 스크린 리더가 뭐라고 읽을지 몰라요. 그래서 "다크 모드 전환"처럼 말로 된 이름을 붙여 줬어요.

> **평가자에게 설명할 포인트**
>
> - header, nav, main, section, article, footer를 쓴 이유는 **접근성(스크린 리더), 검색 엔진 최적화(SEO), 코드 가독성** 세 가지예요.
> - main은 페이지에 하나만 두었고, 각 section에 id를 줘서 메뉴 링크와 연결했어요.
> - 아이콘만 있는 버튼에는 aria-label을 달았어요.
> - script에 defer를 붙여서 HTML이 다 만들어진 다음 JS가 실행되도록 했어요.

## 2단계: 다크 모드 (CSS 변수 + localStorage)

다크 모드는 방의 전등 스위치와 같아요. 스위치(버튼)를 누르면 방 전체의 색이 한꺼번에 바뀌고, 다음에 들어와도 마지막으로 켜 둔 상태를 기억해요.

**왜 중요할까요?** 색을 여기저기 직접 적으면, 바꿀 때 수십 군데를 고쳐야 해요. CSS 변수는 "물감 통"이에요. 모든 벽이 “1번 통의 색을 써”라고 되어 있으면, 통 안의 물감만 바꿔도 모든 벽 색이 한꺼번에 바뀌어요.

### CSS 코드

```css
:root {
  --bg: #ffffff;
  --text: #222222;
  --primary: #4f46e5;
}

[data-theme="dark"] {
  --bg: #121212;
  --text: #eeeeee;
  --primary: #818cf8;
}

html { scroll-behavior: smooth; }

body {
  background: var(--bg);
  color: var(--text);
  transition: background 0.3s, color 0.3s;
}
```

- `:root`: 페이지 전체의 가장 꼭대기(html)예요. 여기에 물감 통 3개(`--bg` 배경, `--text` 글자, `--primary` 강조색)를 놓았어요.
- `[data-theme="dark"]`: html에 `data-theme="dark"`라는 표식이 붙으면, 같은 이름의 통에 어두운 물감을 다시 채워 넣어요.
- `var(--bg)`: “bg 통에 든 색을 쓰겠다”는 뜻이에요.
- `transition`: 색이 탁 바뀌지 않고 0.3초 동안 부드럽게 바뀌게 해요.
- `scroll-behavior: smooth`: 메뉴를 누르면 순간이동 대신 미끄럼틀처럼 스르륵 내려가요.
- 색 값(#ffffff 등)은 예시예요. 실제 값은 style.css를 기준으로 하세요.

### JavaScript 코드

```js
const themeToggle = document.querySelector('#theme-toggle');

const applyTheme = (theme) => {
  document.documentElement.setAttribute('data-theme', theme);
  themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
  localStorage.setItem('theme', theme);
};

applyTheme(localStorage.getItem('theme') || 'light');

themeToggle.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  applyTheme(current === 'dark' ? 'light' : 'dark');
});
```

1. `querySelector('#theme-toggle')`: 페이지에서 id가 theme-toggle인 버튼을 찾아서 상자에 담아요.
2. `applyTheme`: "테마 적용하기"라는 일을 한 묶음으로 만든 함수예요. 세 가지를 한 번에 해요.
   1. html에 `data-theme` 표식을 붙여요. 그러면 CSS가 알아서 색을 바꿔요.
   2. 버튼 글자를 바꿔요. 어두울 때는 ☀️(누르면 밝아짐), 밝을 때는 🌙를 보여줘요.
   3. `localStorage.setItem`으로 브라우저 서랍에 “theme”을 적어 둬요.
3. `localStorage.getItem('theme') || 'light'`: 처음 열 때 서랍을 열어 봐요. 적힌 게 없으면(`||`) 기본값 light를 써요.
4. `addEventListener('click', ...)`: 버튼에 "누르면 알려줘" 라는 귀를 달아요. 눌리면 지금이 dark인지 확인하고 반대로 바꿔요.

### 문제 해결 기록: 다크 모드가 작동하지 않았던 일

- **증상**: 버튼을 눌러도 아무 일도 일어나지 않았어요.
- **원인**: body 코드를 붙여 넣다가 `<head>`를 통째로 지워버렸어요. 그래서 CSS와 JS 연결이 끊긴 상태였어요.
- **진단 방법**: 브라우저 개발자 도구(F12) → Console을 열었어요. 붙여넣기가 막히면 안내대로 `allow pasting`을 입력해요. 그다음 `document.documentElement.setAttribute('data-theme', 'dark')`를 직접 실행해서, CSS 쪽은 살아 있는지 따로 확인했어요.
- **교훈**: Console에 뜨는 Grammarly나 `content.js` 같은 오류는 브라우저 확장 프로그램이 낸 것이라 내 코드와 상관없어요. 내 파일 이름(main.js)이 나오는 오류만 보면 돼요. 코드를 붙여 넣을 때는 바깥 태그가 남아 있는지 꼭 확인해요.

> **평가자에게 설명할 포인트**
>
> - 색은 CSS 변수 3개로만 관리해요. JS는 색을 직접 바꾸지 않고 `data-theme` 표식 하나만 바꿔요. 그래서 스타일과 동작이 섞이지 않아요.
> - 이벤트(클릭) → 상태(theme 값) → DOM 업데이트(data-theme, 버튼 글자) → 저장(localStorage) 흐름의 가장 좋은 예시예요.
> - 새로고침해도 테마가 유지되는 것을 직접 보여주면 좋아요.
> - 화살표 함수(`=>`)와 삼항 연산자(`조건 ? A : B`)를 썼어요.

## 3단계: Flexbox 내비게이션과 햄버거 메뉴

Flexbox는 "한 줄로 줄 세우기" 도구예요. 체육 시간에 선생님이 "한 줄로 서! 양 끝에 붙고 사이는 똑같이 벌려!"라고 하는 것과 같아요. 햄버거 메뉴(☰)는 좁은 휴대폰 화면에서 메뉴를 서랍 속에 넣어 두고, 버튼을 누르면 서랍을 여는 방식이에요.

**왜 중요할까요?** 요즘은 휴대폰으로 보는 사람이 많아요. 큰 화면용 메뉴를 휴대폰에 그대로 두면 글자가 겹치거나 화면 밖으로 나가요. 그래서 **모바일 우선(mobile-first)⁠**으로, 작은 화면 모양을 먼저 만들고 큰 화면에서 펼치는 방식을 썼어요.

### CSS 코드

```css
* { margin: 0; padding: 0; box-sizing: border-box; }

.header {
  position: fixed;
  top: 0;
  width: 100%;
  z-index: 100;
}

.nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

/* 모바일: 메뉴는 기본으로 숨김 */
.nav-menu { display: none; }
.nav-menu.active {
  display: flex;
  flex-direction: column;
}

/* 768px 이상(태블릿, PC) */
@media (min-width: 768px) {
  .nav-menu { display: flex; flex-direction: row; }
  #hamburger { display: none; }
}
```

- `* { margin: 0; ... }`: 브라우저마다 기본 여백이 달라서, 처음에 다 0으로 맞추는 "초기화(reset)"예요. `box-sizing: border-box`는 테두리와 안쪽 여백까지 포함해서 크기를 계산하라는 뜻이라 크기 계산이 쉬워져요.
- `position: fixed; top: 0`: 스크롤해도 머리말이 화면 맨 위에 딱 붙어 있어요. `z-index: 100`은 다른 것보다 위에 올라오게 하는 층수예요.
- `display: flex`: 안에 든 로고, 메뉴, 버튼을 가로 한 줄로 세워요.
- `justify-content: space-between`: 양 끝에 붙이고 사이를 똑같이 벌려요(가로 방향).
- `align-items: center`: 세로 방향 가운데 정렬이에요.
- `.nav-menu { display: none }`: 휴대폰에서는 메뉴를 숨겨요.
- `.nav-menu.active`: active라는 이름표가 붙으면 메뉴를 세로(column)로 펼쳐요.
- `@media (min-width: 768px)`: "화면 너비가 768px 이상이면"이라는 조건이에요. 이때는 메뉴를 가로로 보여주고 햄버거 버튼은 숨겨요.

### JavaScript 코드

```js
const hamburger = document.querySelector('#hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
  });
});
```

1. `querySelector`는 하나를, `querySelectorAll`은 조건에 맞는 것을 전부 찾아요. 메뉴 링크는 4개라서 All을 썼어요.
2. `classList.toggle('active')`: 전등 스위치처럼, active가 없으면 붙이고 있으면 떼요. 그래서 한 번 누르면 열리고 또 누르면 닫혀요.
3. `forEach`: 링크 4개에 하나씩 차례로 "눌리면 메뉴 닫기"를 달아 줘요. 메뉴를 고르면 서랍이 저절로 닫혀서 본문이 가려지지 않아요.

### Flexbox와 Grid의 차이 (과제 목표)

| 구분 | Flexbox | Grid |
| --- | --- | --- |
| 방향 | 1차원: 한 줄(가로 또는 세로) | 2차원: 가로와 세로를 동시에 |
| 비유 | 한 줄 서기 | 바둑판, 달력 칸 |
| 잘 맞는 곳 | 메뉴, 버튼 묶음, 카드 안의 정렬 | 카드 여러 장 배치, 사진 갤러리 |
| 이 미션에서 | 내비게이션(3단계) | 프로젝트 카드 목록(앞으로 할 일) |

> **평가자에게 설명할 포인트**
>
> - 내비게이션은 요소들이 한 줄로만 놓이면 돼서 1차원 배치인 Flexbox를 골랐어요. 프로젝트 카드처럼 줄과 칸이 다 필요한 곳은 Grid를 쓸 거예요.
> - 모바일 우선: 기본 CSS는 휴대폰용, `min-width: 768px` 미디어 쿼리에서 큰 화면용으로 덮어써요.
> - JS는 스타일을 직접 바꾸지 않고 `active` 클래스만 붙였다 떼요. 모양은 CSS가 담당해요.
> - 링크를 누르면 메뉴가 닫히게 해서 모바일 사용성을 챙겼어요.

## 4단계: 스크롤 효과 (색이 바뀌는 헤더, 맨 위로 버튼)

스크롤 감지는 엘리베이터의 층수 표시등과 같아요. 지금 몇 층(얼마나 내려왔는지)인지 계속 확인하고, 60층을 넘으면 헤더 색을 바꾸고, 300층을 넘으면 "맨 위로" 버튼을 켜요.

**왜 중요할까요?** 헤더가 투명한 채 내려가면 본문 글자와 겹쳐서 읽기 힘들어요. 긴 페이지에서는 맨 위로 한 번에 돌아가는 버튼이 있으면 편해요. 사용자가 있는 위치에 맞춰 화면이 반응하는 것이 "살아 있는" 페이지예요.

### CSS 코드

```css
.header.scrolled {
  background: var(--primary);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.15);
}

#scroll-top {
  position: fixed;
  right: 20px;
  bottom: 20px;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.3s;
}

#scroll-top.show {
  opacity: 1;
  pointer-events: auto;
}
```

- `.header.scrolled`: 헤더에 scrolled 이름표가 붙으면 배경을 강조색으로, 아래에 그림자를 줘요. 강조색도 CSS 변수라서 다크 모드에서도 자동으로 맞춰져요.
- `#scroll-top`: 화면 오른쪽 아래 구석에 고정된 버튼이에요. 처음에는 투명(`opacity: 0`)하고 눌리지도 않게(`pointer-events: none`) 해 두었어요.
- `#scroll-top.show`: show 이름표가 붙으면 보이고 눌릴 수 있어요.

### JavaScript 코드

```js
const NAV_THRESHOLD = 60;
const TOP_THRESHOLD = 300;

const header = document.querySelector('.header');
const scrollTopBtn = document.querySelector('#scroll-top');

window.addEventListener('scroll', () => {
  const { scrollY } = window;
  header.classList.toggle('scrolled', scrollY > NAV_THRESHOLD);
  scrollTopBtn.classList.toggle('show', scrollY > TOP_THRESHOLD);
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
```

1. `NAV_THRESHOLD = 60`, `TOP_THRESHOLD = 300`: 기준선(문턱값)을 대문자 상수로 따로 빼 두었어요. 코드 중간에 숫자 60이 뚫 나오면 무슨 뜻인지 몰라요. 이런 숫자를 "매직 넘버"라고 하고, 이름을 붙여 피하는 게 좋아요.
2. `window.addEventListener('scroll', ...)`: 스크롤할 때마다 안의 코드가 실행돼요.
3. `const { scrollY } = window`: **구조 분해 할당**이에요. “window라는 가방에서 scrollY만 꺼내서 같은 이름의 상자에 담아”라는 뜻이에요. `const scrollY = window.scrollY`와 같아요.
4. `classList.toggle(이름, 조건)`: 두 번째 칸에 조건을 주면, 참이면 붙이고 거짓이면 떼요. if/else 네 줄을 한 줄로 줄인 거예요.
5. `scrollTo({ top: 0, behavior: 'smooth' })`: 맨 위(0)로 부드럽게 올라가요.

> **평가자에게 설명할 포인트**
>
> - 기준값 60px과 300px은 상수로 이름을 붙여서 의미가 보이게 했어요(README에도 적을 예정).
> - 60px: 헤더 높이 정도만 내려가도 본문과 겹치기 시작해서 그때 배경을 채워요. 300px: 처음 화면을 어느 정도 벗어나야 맨 위로 버튼이 의미가 있어서예요.
> - 구조 분해(`const { scrollY } = window`)와 `classList.toggle(이름, 조건)`으로 코드를 짧고 읽기 쉽게 했어요.
> - 버튼은 opacity만이 아니라 pointer-events도 끄어서, 안 보이는 버튼이 실수로 눌리지 않게 했어요.

## 5단계: 콘텐츠 채우기와 등장 애니메이션

뼈대에 가구와 사진을 들여놓고, 손님이 방에 들어서는 순간 불이 스르르 켜지는 센서등을 달았어요. 섹션이 화면에 들어오면 아래에서 위로 살짝 올라오며 나타나요.

**왜 중요할까요?** 포트폴리오는 "나"를 보여주는 곳이라 내용이 가장 중요해요. 애니메이션은 보는 사람의 눈길을 자연스럽게 이끌어 줘요. 센서(IntersectionObserver)를 쓰면 스크롤할 때마다 직접 계산하지 않아도 돼서 더 가볍고 간단해요.

### 채운 내용

| 섹션 | 들어간 내용 |
| --- | --- |
| Hero (첫인사) | 인사말, `span.highlight`로 강조한 제목(h1), CTA 버튼 2개(`.btn-primary`, `.btn-outline`), 마우스를 올리면 살짝 떠오르고 그림자 생김 |
| About (자기소개) | 프로필 사진 `img.profile`, 경력 타임라인(글로컬에듀 유학원 대표, KOSA 행정이사, 에코마인 AI 특강 강사), 학력 타임라인(CODYSSEY 경남대 재학, GPTERS AI캠프 11기, 정보처리기사) |
| Skills (기술) | 알약 모양 태그(pill)로 기술 나열 |
| Projects (프로젝트) | 대표 프로젝트 article: Future Bridge AI (futurebridge.me, 호주 43개 대학 추천, 2024 부산 신사업창업사관학교 선정) |

### 프로필 이미지 코드

```html
<img src="./images/profile.jpg" alt="박종우 프로필 사진" class="profile">
```

- `img`는 닫는 태그(`</img>`)가 없어요. 안에 담을 내용이 없는 "빈 요소"이기 때문이에요.
- `alt`: 사진이 안 나오거나 스크린 리더로 들을 때 대신 읽히는 설명이에요. 접근성 필수 항목이에요.
- `article`: 대표 프로젝트처럼 따로 떼어내도 혼자 의미가 통하는 내용에 쓰는 시맨틱 태그예요.
- VS Code 팁: Emmet(줄임말)은 **줄의 맨 앞에서** 입력하고 Tab을 눌러야 펼쳐져요. 다른 글자 뒤에 이어 쓰면 작동하지 않아요.

### 등장 애니메이션 CSS

```css
.fade-in {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.6s, transform 0.6s;
}

.fade-in.visible {
  opacity: 1;
  transform: translateY(0);
}
```

- `.fade-in`: 처음에는 투명하고 30px 아래에 숨어 있어요.
- `.visible`이 붙으면 원래 자리로 올라오며 보여요. transition 덕분에 0.6초 동안 부드럽게 움직여요.

### IntersectionObserver JavaScript 코드

```js
const OBSERVER_THRESHOLD = 0.2;

const observer = new IntersectionObserver((entries) => {
  entries.forEach(({ isIntersecting, target }) => {
    if (isIntersecting) {
      target.classList.add('visible');
      observer.unobserve(target);
    }
  });
}, { threshold: OBSERVER_THRESHOLD });

document.querySelectorAll('.fade-in').forEach((el) => observer.observe(el));
```

1. `OBSERVER_THRESHOLD = 0.2`: 요소가 **20%** 보이면 "들어왔다"고 판단해요. 너무 낮으면(0) 끝만 살짝 보여도 바로 실행돼서 애니메이션을 못 보고, 너무 높으면(1) 화면보다 큰 섹션은 영원히 안 나타날 수 있어요.
2. `new IntersectionObserver(...)`: "화면에 들어오는지 지켜보는 센서"를 만들어요.
3. `({ isIntersecting, target })`: 구조 분해예요. 센서가 보내준 보고서(entry)에서 "화면에 들어왔나?(isIntersecting)"와 "누구인가?(target)" 두 가지만 꺼냈어요.
4. `classList.add('visible')`: 들어왔으면 visible 이름표를 붙여서 CSS 애니메이션을 시작해요.
5. `observer.unobserve(target)`: 한 번 나타난 요소는 더 지켜볼 필요가 없어서 센서를 꺼요. 다시 위로 올라갔다 내려와도 반복되지 않고, 컴퓨터 일도 줄어요.
6. 마지막 줄: `.fade-in`이 붙은 모든 요소를 찾아 센서에 하나씩 등록(observe)해요.

> **평가자에게 설명할 포인트**
>
> - scroll 이벤트로 위치를 계산하는 대신 IntersectionObserver를 썼어요. 브라우저가 알아서 판단해 주라서 성능에 유리해요.
> - threshold 0.2는 상수로 빼 두었고, "조금 보일 때 시작해야 애니메이션이 눈에 띄면서도 큰 섹션도 잘 나타나기 때문"이라고 설명해요.
> - 구조 분해 `({ isIntersecting, target })`와 화살표 함수를 썼어요.
> - 한 번 나타난 뒤 unobserve로 관찰을 멈춰서 불필요한 작업을 없앰어요.
> - 이미지에는 모두 alt를 달았고, 대표 프로젝트는 article로 감쌌어요.

## 6단계: GitHub API로 내 프로젝트 불러오기 (Grid 카드)

GitHub API는 “GitHub 도서관의 안내 데스크”예요. 주문서(fetch)를 내밀면 “glocaledu의 저장소 목록”을 꺼내 줘요. 기다리는 동안은 "찾는 중" 표지판을, 실패하면 "못 찾았어요, 다시 해볼까요?" 표지판을 세워요.

**왜 중요할까요?** 실제 서비스는 거의 다 다른 서버에서 데이터를 받아 와요. 인터넷은 느리거나 끊길 수 있어서, "성공했을 때"만 만들면 기다리는 동안 화면이 텅 비거나 오류가 나도 아무 말이 없어요. 그래서 **상태 4가지(loading, success, error, empty)⁠**를 모두 화면에 보여줬어요.

### 상태 객체와 그리는 함수

```js
const GITHUB_USER = 'glocaledu';

const repoState = {
  status: 'loading', // loading | success | error | empty
  repos: [],
  filter: 'All',
};

const setRepoState = (newState) => {
  Object.assign(repoState, newState);
  renderRepos();
  renderFilters();
};
```

- `repoState`: 지금 상황을 적어 두는 "상황판"이에요. 화면은 이 상황판만 보고 그려요.
- `setRepoState`: 상황판을 고칠 때는 꼭 이 함수를 써요. `Object.assign`으로 바뀐 칸만 덮어쓰고, 곧바로 화면을 다시 그려요. 그래서 "상황판은 바뀌었는데 화면은 그대로"인 실수가 생기지 않아요.

```js
const renderRepos = () => {
  const { status, repos, filter } = repoState;

  if (status === 'loading') {
    repoContainer.innerHTML = '<div class="spinner"></div><p>로딩 중...</p>';
    return;
  }
  if (status === 'error') {
    repoContainer.innerHTML = `
      <p>프로젝트를 불러올 수 없습니다.</p>
      <button id="retry-btn">다시 시도</button>`;
    return;
  }
  if (status === 'empty') {
    repoContainer.innerHTML = '<p>표시할 프로젝트가 없습니다.</p>';
    return;
  }

  const visibleRepos = filter === 'All'
    ? repos
    : repos.filter(({ language }) => (language ?? '기타') === filter);

  repoContainer.innerHTML = visibleRepos
    .map(({ name, description, language, stargazers_count, html_url }) => `
      <article class="repo-card">
        <h4><a href="${html_url}" target="_blank">${name}</a></h4>
        <p>${description ?? '설명 없음'}</p>
        <span>${language ?? '기타'}</span> <span>⭐ ${stargazers_count}</span>
      </article>`)
    .join('');
};
```

1. 맨 위에서 구조 분해로 상황판의 세 칸(status, repos, filter)을 꺼내요.
2. status가 loading, error, empty면 그에 맞는 안내를 그리고 `return`으로 바로 끝내요. 이렇게 "먼저 걸러내고 끝내기"를 하면 if가 깊게 겹치지 않아요.
3. `filter`: 필터가 All이 아니면 그 언어의 저장소만 골라요(보너스 기능).
4. `map`: 저장소 하나하나(데이터)를 카드 HTML 한 장으로 바꿔요. 괄호 안의 `{ name, description, ... }`는 구조 분해로, 저장소 정보에서 필요한 다섯 가지만 꺼낸 거예요.
5. 백틱(키보드 숫자 1 왼쪽의 ` 기호)으로 감싼 **템플릿 리터럴**은 `${...}` 안에 값을 끼워 넣을 수 있는 "빈칸 채우기 문장"이에요.
6. `.join('')`: map이 만든 카드 배열을 하나의 긴 문자열로 이어 붙여 화면에 넣어요.
7. `??`: 왼쪽이 null이나 undefined일 때만 오른쪽 값을 써요. 설명이나 언어가 없는 저장소를 위한 안전장치예요.

### 데이터 가져오기 (fetch + async/await)

```js
const fetchRepos = async () => {
  setRepoState({ status: 'loading' });
  try {
    const res = await fetch(
      `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated`
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const repos = data.filter((repo) => !repo.fork);
    setRepoState({ status: repos.length ? 'success' : 'empty', repos });
  } catch (error) {
    setRepoState({ status: 'error' });
  }
};

repoContainer.addEventListener('click', ({ target }) => {
  if (target.id === 'retry-btn') fetchRepos();
});

fetchRepos();
```

1. `async`: "이 함수 안에는 기다리는 일이 있어요"라는 표시예요.
2. 시작하자마자 상태를 loading으로 바꿔요. 그러면 스피너가 보여요.
3. `await fetch(...)`: 주문서를 보내고 답이 올 때까지 기다려요. 기다리는 동안 페이지의 다른 기능(메뉴, 다크 모드)은 멀쩡히 움직여요.
4. `if (!res.ok) throw ...`: fetch는 "답장이 오기만 하면" 성공으로 쳐요. 403(1시간 60회 요청 한도 초과)이나 404도 답장이라서, 직접 확인해서 오류로 던져야 해요. 이 미션에서 가장 많이 놓치는 부분이에요.
5. `await res.json()`: 답장 봉투를 열어 JS가 쓸 수 있는 데이터로 바꿔요.
6. `filter((repo) => !repo.fork)`: 남의 저장소를 복사해 온 포크(fork)는 빼고 내가 만든 것만 남겨요.
7. 개수가 0이면 empty, 아니면 success예요.
8. `try / catch`: 인터넷이 끊기거나 위에서 throw하면 catch로 넘어와서 error 상태가 돼요.
9. **이벤트 위임**: 다시 시도 버튼은 오류가 날 때 새로 그려지는 버튼이라, 버튼에 직접 귀를 달면 다시 그릴 때 사라져요. 그래서 늘 그 자리에 있는 부모(repoContainer)에 귀를 달고, 눌린 것이 retry-btn인지 확인해요.

### Grid 카드 배치

```css
.repo-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1.5rem;
}
```

- `minmax(260px, 1fr)`: 카드 한 장은 최소 260px, 남는 공간은 똑같이 나눠 가져요.
- `repeat(auto-fit, ...)`: 한 줄에 몇 장이 들어갈지 브라우저가 알아서 계산해요. 휴대폰은 1장, 태블릿은 2장, PC는 3~4장이 돼요. 미디어 쿼리를 따로 안 써도 반응형이 돼요.

### 테스트한 방법

| 상태 | 재현 방법 |
| --- | --- |
| 로딩 | DevTools → Network → 스로틀링을 3G로 바꾸고 새로고침하면 스피너가 오래 보여요 |
| 에러 | 페이지를 먼저 연 뒤 Network를 Offline으로 바꾸고 Console에서 fetchRepos()를 실행해요. Offline 상태로 새로고침하면 브라우저 공룡 페이지가 나와서 테스트가 안 돼요 |
| 다시 시도 | 다시 Online으로 바꾸고 다시 시도 버튼을 눌러 카드가 나오는지 확인해요 |

> **평가자에게 설명할 포인트**
>
> - 화면을 직접 고치지 않고 `setRepoState`로 상태만 바꾸면 `renderRepos`가 상태를 보고 다시 그려요. 이벤트 → 상태 → DOM 업데이트 흐름이에요.
> - fetch는 403, 404에도 실패하지 않아서 `res.ok`를 직접 검사했어요. 인증 없는 GitHub API는 1시간에 60회까지라 새로고침을 반복하면 에러 화면이 나올 수 있어요.
> - map(데이터 → 카드), filter(포크 제외, 언어 필터), 구조 분해, 템플릿 리터럴을 모두 여기서 썼어요.
> - 다시 시도 버튼은 이벤트 위임으로 처리했어요.
> - 카드는 Grid `auto-fit` + `minmax`라 미디어 쿼리 없이도 칸 수가 바뀌어요.

## 7단계: 연락처 폼 검사와 푸터

폼 검사는 우체국 창구 직원과 같아요. 편지를 받기 전에 "받는 사람 이름이 비었네요", "주소 형식이 틀렸어요"라고 그 자리에서 알려 줘요. 문제가 없을 때만 "접수됐어요"라고 말해요.

**왜 중요할까요?** 잘못된 이메일로 연락을 받으면 답장을 할 수 없어요. 또 어디가 틀렸는지 칸 바로 아래에 알려 주면 사용자가 헤매지 않아요.

### HTML 코드

```html
<form id="contact-form" novalidate>
  <div class="form-group">
    <label for="name">이름</label>
    <input type="text" id="name" name="name">
    <p class="error-message" id="name-error"></p>
  </div>
  <!-- email, message도 같은 구조 -->
  <button type="submit">보내기</button>
  <p id="form-success"></p>
</form>
```

- `novalidate`: 브라우저가 기본으로 띄우는 말풍선 검사를 끄고, 내가 만든 검사와 메시지를 쓰겠다는 뜻이에요. 그래야 디자인과 문구를 통일할 수 있어요.
- `label for="name"`과 `input id="name"`: 이름표와 입력칸을 짝지어요. 이름표를 눌러도 입력칸이 선택되고, 스크린 리더가 "이름 입력칸"이라고 읽어요.
- `p.error-message#name-error`: 칸마다 오류 문구를 넣을 자리를 미리 만들어 두었어요.

### CSS 코드

```css
.form-group.invalid input,
.form-group.invalid textarea {
  border-color: red;
}
```

- 칸을 감싼 `.form-group`에 invalid 이름표가 붙으면 테두리가 빨개져요.

### JavaScript 코드

```js
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validators = {
  name: (value) => (value.trim() ? '' : '이름을 입력해 주세요.'),
  email: (value) => {
    if (!value.trim()) return '이메일을 입력해 주세요.';
    return EMAIL_REGEX.test(value) ? '' : '이메일 형식이 올바르지 않습니다.';
  },
  message: (value) => (value.trim() ? '' : '메시지를 입력해 주세요.'),
};

const validateField = (field) => {
  const { name, value } = field;
  const error = validators[name](value);
  document.querySelector(`#${name}-error`).textContent = error;
  field.parentElement.classList.toggle('invalid', Boolean(error));
  return !error;
};

contactForm.addEventListener('input', ({ target }) => validateField(target));

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const fields = [...contactForm.querySelectorAll('input, textarea')];
  const allValid = fields.map(validateField).every(Boolean);
  if (allValid) {
    formSuccess.textContent = '메시지가 전송되었습니다!';
    contactForm.reset();
  }
});
```

1. `EMAIL_REGEX`: 정규표현식으로 "글자@글자.글자" 모양인지 검사하는 틀이에요. 이것도 이름 붙인 상수로 뺐어요.
2. `validators`: 칸 이름별 검사 규칙을 모아 둔 객체예요. 오류가 있으면 오류 문구를, 없으면 빈 문자열을 돌려줘요. `trim()`은 앞뒤 빈칸을 지워서 스페이스만 친 경우도 잡아내요.
3. `validateField`: 구조 분해로 칸의 `name`과 `value`를 꺼내고, 같은 이름의 규칙으로 검사해요. 오류 문구는 `textContent`로 넣어요(innerHTML보다 안전해요). `classList.toggle('invalid', Boolean(error))`로 오류가 있을 때만 빨간 테두리를 켜요.
4. `input` 이벤트: 글자를 칠 때마다 그 칸만 바로 검사해요(실시간 검사). `({ target })`도 구조 분해예요.
5. `submit` 이벤트: `preventDefault()`로 폼이 페이지를 새로고침하며 보내 버리는 기본 동작을 막아요.
6. `[...querySelectorAll(...)]`: 찾은 칸 목록을 진짜 배열로 펼쳐요(전개 연산자). 그래야 map을 쓸 수 있어요.
7. `.map(validateField).every(Boolean)`: map으로 **모든 칸을 다 검사해서** 오류를 한꺼번에 보여 주고, every로 "전부 통과했나?"를 확인해요. 바로 every만 쓰면 첫 오류에서 멈춰서 나머지 칸의 오류가 안 보여요.
8. 모두 통과하면 성공 메시지를 보여 주고 `reset()`으로 칸을 비워요.

### 푸터

- `© 2026 박종우`와 소셜 링크(GitHub, Future Bridge AI)를 넣었어요.

> **평가자에게 설명할 포인트**
>
> - novalidate로 브라우저 기본 검사를 끄고 직접 만든 검사를 썼어요. input 이벤트로 실시간, submit 이벤트로 최종 검사를 해요.
> - submit에서 preventDefault()로 새로고침을 막았어요.
> - map으로 모든 칸을 검사한 뒤 every로 합격 여부를 판단해서, 틀린 칸이 여러 개여도 한 번에 다 보여 줘요.
> - label for/id 짝, 칸별 오류 문구 자리로 접근성을 챙겼어요.

## 8단계: 큰 화면 마무리, 규칙 점검, 배포 문제 해결

PC처럼 큰 화면에 맞춰 마지막 단장을 하고, 집 전체를 점검하고, 인터넷 주소에서도 제대로 보이는지 확인한 단계예요.

### 1024px 브레이크포인트

```css
@media (min-width: 1024px) {
  section {
    max-width: 1200px;
    margin: 0 auto;
    padding: 6rem 2rem;
  }
  .hero h1 { font-size: 3.5rem; }
  .profile { width: 280px; }
}
```

- 화면이 1024px 이상이면 여백을 더 넓히고, 제목과 프로필 사진을 키워요. (숫자는 예시예요.)
- `max-width: 1200px`: 아주 넓은 모니터에서 글줄이 끝없이 길어지면 읽기 힘들어요. 그래서 최대 폭을 정하고 `margin: 0 auto`로 가운데 정렬했어요.
- 이제 브레이크포인트는 **기본(휴대폰) → 768px(태블릿) → 1024px(PC)** 세 단계예요.

### 금지 규칙 점검

VS Code의 전체 검색(Ctrl+Shift+F)으로 세 가지를 찾아서 하나도 없는 것을 확인했어요.

| 검색어 | 왜 없어야 하나 |
| --- | --- |
| ` var  ` (뒤에 빈칸) | const와 let만 써요. var는 범위가 헷갈려 실수를 만들어요 |
| `onclick` | 동작은 JS 파일의 addEventListener로만 연결해요 |
| `style="` | 꾸밈은 CSS 파일의 클래스로만 해요 |

### 배포에서 생긴 문제와 해결

| 증상 | 원인 | 해결 |
| --- | --- | --- |
| 배포 주소가 404 | GitHub Pages가 켜져 있지 않았음 | Settings → Pages에서 main / (root)로 켜기 |
| 내 컴퓨터에는 있는 기능이 배포에는 없음 | 커밋이나 push를 빠뜨림 | `git status`로 안 올린 파일, `git log`로 마지막 커밋을 확인하고 push |

- 교훈: GitHub Pages는 **GitHub에 올라간 것만** 보여 줘요. Live Server에서 보이는 것과 다르면 먼저 push를 의심해요. 반영되는 데 1~2분 걸릴 수 있어요.

> **평가자에게 설명할 포인트**
>
> - 모바일 우선으로 기본 → 768px → 1024px 순서로 화면을 키워 갔어요.
> - var, onclick, 인라인 style이 없는 것을 전체 검색으로 확인했어요.
> - 배포 404와 기능 누락을 각각 Pages 설정, git status/log로 해결했어요.

## 9단계: 스크린샷과 README

README는 집 앞에 붙이는 "안내문"이에요. 처음 온 사람(평가자)이 코드를 열지 않아도 무엇을, 왜, 어떻게 만들었는지 알 수 있게 해줘요.

- **스크린샷 3장**: `images/screenshot-desktop.png`, `images/screenshot-mobile.png`, `images/screenshot-dark.png`. 새로 만든 파일이라 `git commit -am`만으로는 안 올라가고 `git add`가 필요해요.
- **README에 넣은 내용**: 배포 URL, 스크린샷, 사용 기술, 폴더 구조, 주요 기능표, 보너스 기능표, 기준값(60px / 300px / 0.2), 상태 → 렌더링 흐름 4가지, API 상태별 화면, 배운 점, 실행 방법.
- 최종본은 프로젝트 파일의 `final/README.md`에 있어요. 저장소 루트의 README.md를 이 내용으로 바꾸고 `docs: README 작성`으로 커밋하면 돼요.

> **평가자에게 설명할 포인트**
>
> - README의 기준값 표를 보여 주며 "코드의 NAV\_THRESHOLD, TOP\_THRESHOLD, OBSERVER\_THRESHOLD 상수와 같은 값"이라고 연결해서 설명해요.
> - 스크린샷 3장으로 반응형(PC, 모바일)과 다크 모드를 한눈에 보여 줘요.

## 보너스 기능 4가지

필수 과제를 다 끝낸 뒤 더한 기능이에요. 네 가지 모두 이벤트 → 상태 → DOM 흐름을 따라요.

### 보너스 1: 언어별 필터

도서관 책장의 "소설 / 과학 / 역사" 표지판처럼, 저장소를 프로그래밍 언어별로 골라 보는 버튼이에요.

```js
const renderFilters = () => {
  const { repos, filter } = repoState;
  const languages = ['All', ...new Set(repos.map(({ language }) => language ?? '기타'))];
  filterBar.innerHTML = languages
    .map((lang) => `<button class="filter-btn ${lang === filter ? 'active' : ''}" data-lang="${lang}">${lang}</button>`)
    .join('');
};

filterBar.addEventListener('click', ({ target }) => {
  const { lang } = target.dataset;
  if (lang) setRepoState({ filter: lang });
});
```

1. `repos.map(...)`: 저장소마다 언어 이름만 뽑아요. 언어가 없으면 '기타'예요.
2. `new Set(...)`: Set은 "같은 것은 하나만 남기는 상자"예요. JavaScript가 5번 나와도 하나만 남아요.
3. `['All', ...]`: 전개 연산자로 Set을 다시 배열로 펼치고 맨 앞에 All을 붙여요.
4. 버튼마다 `data-lang`에 언어를 적어 두고, 클릭하면 `target.dataset`에서 꺼내 filter 상태를 바꿔요. 그러면 renderRepos가 `repos.filter`로 해당 카드만 그리고, renderFilters가 선택된 버튼에 active를 붙여요.
5. 여기서도 버튼이 다시 그려지기 때문에 부모(filterBar)에 이벤트 위임을 했어요.

### 보너스 2: 타이핑 효과

Hero의 문구가 타자기로 치는 것처럼 한 글자씩 써지고, 다 쓰면 한 글자씩 지워진 뒤 다음 문구로 넘어가요.

```js
const phrases = ['문구 1', '문구 2', '문구 3'];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

const type = () => {
  const current = phrases[phraseIndex];
  charIndex += isDeleting ? -1 : 1;
  typingEl.textContent = current.slice(0, charIndex);

  if (!isDeleting && charIndex === current.length) {
    isDeleting = true;
    setTimeout(type, 1500);
    return;
  }
  if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
  }
  setTimeout(type, isDeleting ? 50 : 100);
};

type();
```

- 상태는 세 개예요: 몇 번째 문구인지(phraseIndex), 몇 글자까지 보일지(charIndex), 지금 지우는 중인지(isDeleting). 값이 바뀌어야 해서 const가 아니라 let을 썼어요.
- `slice(0, charIndex)`: 문구의 앞에서부터 charIndex 글자까지만 잘라서 보여줘요.
- `setTimeout(type, ...)`: 잠깐 뒤에 자기 자신을 다시 부르는 "알람"이에요. 쓸 때는 천천히, 지울 때는 빠르게, 다 쓴 뒤에는 잠시 멈춰요.
- `% phrases.length`: 마지막 문구 다음에 다시 첫 문구로 돌아가게 하는 나머지 계산이에요.
- 깜빡이는 커서는 CSS `#typing::after`에 세로줄을 넣고 keyframes로 깜빡이게 했어요. JS는 글자만, 커서는 CSS만 담당해요.
- 문구와 시간(1500, 100, 50)은 예시예요. 실제 값은 main.js가 기준이에요.

### 보너스 3: 시스템 다크 모드 감지

컴퓨터나 휴대폰을 다크 모드로 쓰는 사람이 처음 들어오면, 버튼을 누르지 않아도 처음부터 어두운 화면을 보여줘요.

```js
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const initialTheme = localStorage.getItem('theme') || (prefersDark ? 'dark' : 'light');
applyTheme(initialTheme);
```

- 우선순위: **내가 직접 고른 테마(localStorage) → 기기 설정(matchMedia) → light**. 사용자가 직접 버튼을 눌렀다면 그 선택이 기기 설정보다 우선이에요.
- `matchMedia`: JS에서 CSS 미디어 쿼리를 물어보는 방법이에요. `.matches`가 참이면 기기가 다크 모드예요.
- 테스트: localStorage의 theme을 지운 뒤, DevTools → Rendering → prefers-color-scheme를 dark로 에뮬레이션하고 새로고침해요.

> **평가자에게 설명할 포인트**
>
> - 필터: 버튼 클릭 → filter 상태 → `repos.filter`로 카드 다시 그리기. README의 흐름 4번이에요. Set으로 중복 언어를 없얗어요.
> - 타이핑: charIndex와 isDeleting 상태를 setTimeout으로 바꾸며 다시 그려요. 커서는 CSS ::after예요.
> - 시스템 다크 모드: 저장된 선택이 없을 때만 matchMedia를 따르는 우선순위를 설명해요.

### 보너스 4: Contact 폼 실제 전송 (Formspree)

7단계의 폼은 검사만 하고 "전송되었습니다"라고 말만 했어요. 이번에는 진짜 우체통(Formspree)에 편지를 넣어서 내 이메일로 도착하게 했어요. Formspree는 서버를 직접 만들지 않아도 폼 내용을 받아서 이메일로 전달해 주는 서비스예요.

**왜 중요할까요?** 지금까지 fetch는 데이터를 "받아 오기"(GET)만 했어요. 실제 서비스는 회원가입, 댓글, 문의처럼 데이터를 "보내기"(POST)도 해야 해요. 그리고 보내는 동안 버튼을 여러 번 누르면 같은 메시지가 여러 통 가니까 막아야 해요.

### 준비

1. formspree.io 가입 → New Form → Endpoint 주소(`https://formspree.io/f/...`)를 복사해요.
2. 입력칸마다 `name="name"`, `name="email"`, `name="message"` 속성이 꼭 있어야 해요. Formspree는 이 name을 "항목 이름"으로 써요.
3. 처음 전송하면 Formspree가 확인 메일을 보내요. 메일에서 승인해야 그다음부터 메시지가 와요.

### JavaScript 코드

```js
const FORM_ENDPOINT = 'https://formspree.io/f/...'; // main.js 맨 위

form.addEventListener('submit', async (event) => {
  event.preventDefault();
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
    successMsg.textContent = '메시지가 전송되었습니다! 감사합니다.';
    form.reset();
  } catch (error) {
    successMsg.textContent = '전송에 실패했어요. 잠시 후 다시 시도해 주세요.';
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = '보내기';
  }
});
```

1. `async (event) => {...}`: 안에서 `await`로 전송을 기다려야 해서 submit 핸들러를 async로 바꿨어요.
2. `if (!isValid) return;`: 검사에 떨어지면 여기서 멈춰요. 틀린 내용은 아예 보내지 않아요.
3. `submitBtn.disabled = true` + `'보내는 중...'`: 보내는 동안 버튼을 잠가요. 여러 번 눌러도 한 번만 보내져요(중복 전송 방지). 사용자는 글자를 보고 "처리 중이구나"를 알아요.
4. `fetch(FORM_ENDPOINT, { method: 'POST', ... })`: 기본은 받아 오기(GET)라서 `method: 'POST'`로 "보내기"라고 알려 줘요.
5. `new FormData(form)`: 폼 안의 칸들을 name 기준으로 한 봉투에 담아 줘요. 그래서 name 속성이 필요해요.
6. `Accept: 'application/json'`: "답장은 JSON으로 주세요"라는 뜻이에요. 이게 없으면 Formspree가 감사 페이지로 이동시켜요.
7. `if (!response.ok) throw`: 6단계와 같아요. 답장이 왔어도 실패 답장일 수 있어서 직접 확인해요.
8. `try / catch / finally`: 성공하면 try, 실패하면 catch로 가요. `finally`는 성공이든 실패든 **무조건** 실행돼서, 버튼을 다시 "보내기"로 되돌리는 일을 한 곳에서 해요.

### 문제 해결 기록

| 증상 | 원인 | 해결 |
| --- | --- | --- |
| Contact 폼이 안 보임 (메뉴, 다크 모드 등도 같이 멈춤) | 새 코드를 submit 함수 **바깥**에 붙여 넣어 문법 에러 → main.js 전체가 멈춤 → fade-in에 visible이 안 붙어 Contact 섹션이 투명한 채로 남음 | 새 코드를 기존 submit 핸들러 **안으로** 합치고, 예시의 변수 이름(contactForm, successMessage)을 내 코드의 이름(form, successMsg)으로 맞춤 |
| 타이핑 효과(보너스 2)가 안 나옴 | HTML의 `id=""typing"` 따옴표 오타로 `#typing`을 못 찾음 | `id="typing"`으로 수정 |

- 교훈 1: **여러 기능이 한꺼번에 멈추면 Console의 빨간 에러부터** 봐요. JS 파일은 한 군데만 문법이 틀려도 파일 전체가 실행되지 않아요.
- 교훈 2: 예시 코드를 붙여 넣을 때는 "어디에 넣는지"(함수 안인지 밖인지)와 "변수 이름이 내 코드와 같은지"를 꼭 확인해요.
- 결과: 배포 사이트에서 보낸 메시지가 이메일로 도착하는 것을 확인했어요. 이것으로 미션을 모두 마쳤어요.

> **평가자에게 설명할 포인트**
>
> - 6단계는 fetch로 데이터를 **받아 오기**(GET), 보너스 4는 fetch POST + FormData로 데이터를 **보내기**예요.
> - async/await와 try/catch/finally로 성공, 실패, 마무리(버튼 복구)를 나눴어요.
> - 보내는 동안 버튼을 disabled로 잠가서 중복 전송을 막았어요.
> - 유효성 검사를 통과한 경우에만 전송해요.
> - 폼이 안 보였던 문제는 문법 에러 하나로 JS 전체가 멈춘 것이었고, Console로 원인을 찾았다는 경험을 함께 설명하면 좋아요.

## 추가 개선: 마무리 다듬기

미션을 끝낸 뒤 화면을 보며 어색한 곳 세 군데를 더 고쳤어요.

### 1. 헤더 메뉴를 정확히 가운데로 (Grid `1fr auto 1fr`) + 반투명 배경

Flexbox `space-between`은 "양 끝에 붙이고 사이를 나누기"라서, 왼쪽 로고와 오른쪽 버튼의 폭이 다르면 메뉴가 정가운데에서 살짝 밀려요. 그래서 헤더만 Grid로 바꿨어요.

```css
.nav {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
}

.header.scrolled {
  background: rgba(255, 255, 255, 0.7); /* 반투명 */
  backdrop-filter: blur(10px);           /* 뒤를 뿌옇게 */
}
```

- `1fr auto 1fr`: 칸을 세 개로 나눠요. 가운데 칸(메뉴)은 내용만큼(auto), 양쪽 칸은 남는 공간을 똑같이(1fr) 나눠 가져요. 양쪽이 항상 같은 폭이라 메뉴가 정확히 가운데에 와요. 마치 시소의 양쪽 무게를 똑같이 맞추는 것과 같아요.
- 스크롤하면 헤더 배경을 꽉 찬 색 대신 반투명 + `blur`로 바꿨어요. 젖빛 유리처럼 뒤 내용이 은은하게 비쳐서 덜 답답해요. (색 값은 예시예요. 다크 모드용 값은 실제 style.css를 기준으로 하세요.)
- Flexbox와 Grid의 차이를 설명할 때 좋은 실제 사례예요. "한 줄 배치라도 가운데를 정확히 맞추려면 Grid가 더 쉬웠다."

### 2. 섹션 사이 빈 공간 없애기 (hero만 `100vh`)

- **증상**: 내용이 짧은 섹션 아래에 큰 빈 공간이 생겼어요.
- **원인**: 모든 `section`에 `min-height: 100vh`(최소 화면 한 장 높이)를 줘서, 내용이 짧아도 화면 한 장만큼 늘어났어요.
- **해결**: 첫 화면인 hero에만 `min-height: 100vh`를 남기고, 나머지 섹션은 내용 높이 + 여백(padding)만 쓰게 했어요.

```css
.hero { min-height: 100vh; }   /* 첫인사만 화면 가득 */
section { padding: 5rem 1.5rem; } /* 나머지는 내용만큼 */
```

### 3. 프로필 사진 찌그러짐 막기 (`object-fit: cover`)

```css
.profile {
  width: 240px;
  height: 240px;
  border-radius: 50%;
  object-fit: cover;
  object-position: center top;
}
```

- 정사각형 틀에 직사각형 사진을 넣으면 사진이 눌려서 찌그러져요.
- `object-fit: cover`: 비율은 그대로 두고 틀을 꽉 채운 뒤 넘치는 부분을 잘라요. 액자에 사진을 넣고 남는 부분을 접어 넣는 것과 같아요.
- `object-position`: 어느 쪽을 남길지 정해요. 얼굴이 위쪽에 있으면 `top` 쪽을 남겨서 얼굴이 잘리지 않게 해요. (크기와 위치 값은 예시예요.)

> **평가자에게 설명할 포인트**
>
> - 헤더는 Grid `1fr auto 1fr`로 메뉴를 정확히 가운데에 두었고, 스크롤 시 반투명 + blur 배경을 썼어요.
> - `min-height: 100vh`는 hero에만 적용해 짧은 섹션의 빈 공간을 없앴어요.
> - 프로필 사진은 `object-fit: cover`와 `object-position`으로 비율을 지키면서 얼굴이 보이게 했어요.

## 핵심 개념 정리

이 미션의 JavaScript는 모두 같은 흐름을 따라요. 무언가 일어나면(이벤트), 지금 어떤 상태인지 정하고(상태), 그 상태를 HTML에 표시하면(DOM 업데이트), CSS가 화면을 바꿔요.

```text
[1. 이벤트]        →  [2. 상태 정하기]   →  [3. DOM 업데이트]   →  [4. 화면이 바뀜]
클릭, 스크롤,          theme = 'dark'        setAttribute          CSS가 새 표식에
화면 진입              scrollY > 60 ?        classList.toggle      맞춰 다시 그려요
addEventListener
(테마 상태는 localStorage에도 저장해서 새로고침 후에도 기억해요)
```

비유하면 이래요. 초인종이 울리면(이벤트) "손님이 왔다"고 판단하고(상태) 현관 불을 켜요(DOM 업데이트). 불이 어떤 색인지는 전구(CSS)가 정해요.

### 기능별로 본 흐름

| 기능 | 1. 이벤트 | 2. 상태 | 3. DOM 업데이트 |
| --- | --- | --- | --- |
| 다크 모드 | 테마 버튼 click | theme: light 또는 dark | html의 data-theme, 버튼 글자, localStorage |
| 햄버거 메뉴 | 햄버거 버튼 click | 메뉴 열림 / 닫힘 | .nav-menu에 active 붙이기/떼기 |
| 헤더 색 | window scroll | scrollY > 60 인가 | .header에 scrolled 토글 |
| 맨 위로 버튼 | window scroll | scrollY > 300 인가 | #scroll-top에 show 토글 |
| 등장 애니메이션 | 요소가 화면에 20% 진입 | isIntersecting 참 | visible 추가 후 관찰 중지 |

### 이번 미션에서 쓴 최신 JavaScript(ES6) 문법

| 문법 | 쉬운 설명 | 쓴 곳 |
| --- | --- | --- |
| const | 한 번 정하면 바꾸지 않는 상자. var 대신 써요 | 모든 변수 |
| 화살표 함수 `() => {}` | function을 짧게 쓰는 방법 | applyTheme, 모든 이벤트 리스너 |
| 구조 분해 `const { a } = obj` | 가방에서 필요한 물건만 이름 그대로 꺼내기 | `{ scrollY }`, `{ isIntersecting, target }` |
| 삼항 연산자 `조건 ? A : B` | 한 줄짜리 if/else | 테마 전환, 버튼 아이콘 |
| 기본값 연산자 a \|\| b | 왼쪽이 비어 있으면 오른쪽 값을 써요 | localStorage.getItem('theme') \|\| 'light' |
| forEach | 목록을 하나씩 돌며 같은 일 하기 | 메뉴 링크, fade-in 요소 |
| map / filter | map은 목록을 다른 모양으로 바꾸기, filter는 조건에 맞는 것만 고르기 | 저장소 카드 만들기(map), 포크 제외와 언어 필터(filter), 폼 검사(map + every) |

### 지켜 온 규칙

- **var, onclick, 인라인 style을 쓰지 않아요.** HTML에 `onclick="..."`이나 `style="..."`을 직접 적으면 구조, 꾸밈, 동작이 섞여요. 그래서 동작은 JS 파일의 addEventListener로, 꾸밈은 CSS 파일의 클래스로만 했어요.
- **매직 넘버는 이름 붙은 상수로.** 60, 300, 0.2는 NAV\_THRESHOLD, TOP\_THRESHOLD, OBSERVER\_THRESHOLD예요.
- **JS는 클래스와 속성만 바꾸고, 모양은 CSS가 정해요.**

### Git 습관

| 접두어 | 언제 쓰나 | 예시 |
| --- | --- | --- |
| feat | 새 기능 | feat: 다크 모드 토글 추가 |
| fix | 버그 수정 | fix: 지워진 head 태그 복구 |
| style | 보기 좋게 다듬기(동작 변화 없음) | style: 버튼 hover 효과 |
| docs | 문서 | docs: README 작성 |
| chore | 설정, 폴더 정리 같은 잡일 | chore: 프로젝트 기본 구조 세팅 |

- `git commit -am "메시지"`는 **이미 Git이 알고 있는(추적 중인) 파일만** 담아요. 새로 만든 파일(예: 처음 넣은 profile.jpg)은 먼저 `git add`를 해야 해요.
- 기능 하나를 끝낼 때마다 작게 커밋하면, 평가자가 커밋 기록만 봐도 작업 순서를 알 수 있어요.

> **평가자에게 설명할 포인트**
>
> - "모든 기능은 이벤트 → 상태 → DOM 업데이트 순서예요"라고 말하고, 위 표에서 다크 모드 한 줄을 예로 들면 가장 쉽게 전달돼요.
> - querySelector로 요소를 찾고, addEventListener로 이벤트를 연결하고, classList나 setAttribute로 DOM을 바꿔요.
> - var, onclick, 인라인 style 없이 역할을 파일별로 나눴어요.

## 최종 점검 체크리스트

제출 전에 남아 있던 일을 모두 끝냈어요. 평가 직전에 배포 주소에서 한 번 더 눌러 보며 확인하면 돼요.

- [x] GitHub API로 프로젝트 불러오기 (로딩, 성공, 에러, 빈 상태, 다시 시도) → 6단계
- [x] Grid auto-fit + minmax 카드 배치 → 6단계
- [x] 연락처 폼 검사 (input, submit, preventDefault) → 7단계
- [x] 1024px 브레이크포인트 → 8단계
- [x] var, onclick, 인라인 style 검색 → 8단계
- [x] 스크린샷 3장 → 9단계
- [x] README 작성 (기준값 60px / 300px / 0.2, 보너스 기능) → 9단계
- [x] 보너스: 언어 필터, 타이핑 효과, 시스템 다크 모드

* [x] 보너스 4: Formspree로 Contact 폼 실제 전송 (이메일 수신 확인)

## 용어 사전

| 용어 | 초등학생도 알 수 있게 |
| --- | --- |
| DOM | 브라우저가 HTML을 읽고 만든 "나무 모양 설계도". JS는 이 설계도를 바꿔서 화면을 바꿔요 |
| 이벤트 | 클릭, 스크롤, 입력처럼 "무언가 일어난 일" |
| 상태 | 지금 어떤지를 나타내는 값. 예: 테마가 dark인지, 메뉴가 열렸는지 |
| 클래스 | 요소에 붙이는 이름표. CSS는 이름표를 보고 모양을 정해요 |
| CSS 변수 | 여러 곳에서 같이 쓰는 물감 통 |
| localStorage | 브라우저 안의 작은 서랍. 창을 닫아도 남아 있어요 |
| 미디어 쿼리 | "화면이 이만큼 넓으면 이렇게 보여줘"라는 조건 |
| 반응형 | 휴대폰, 태블릿, PC 어느 화면에서도 잘 보이게 만드는 것 |
| 접근성 | 눈이나 손이 불편한 사람도 쓸 수 있게 만드는 것 |
| 문턱값(threshold) | "여기를 넘으면 반응해"라는 기준선 |
| fetch / async / await | 인터넷에 주문서를 보내고(fetch), 답이 올 때까지 기다리는(await) 방법 |
| 커밋 / push | 커밋은 내 컴퓨터에 세이브, push는 그 세이브를 GitHub에 올리기 |
| 웹훅 | 사건이 생기면 다른 서비스의 초인종을 눌러 주는 연결 |
