# Portfolio site — Claude Code 작업 가이드

UX/UI · XR 디자이너 개인 포트폴리오 사이트. **빌드 도구 없는 정적 사이트**(HTML/CSS/바닐라 JS)이며
`main` 브랜치에 push하면 GitHub Actions(`.github/workflows/pages.yml`)가 GitHub Pages로 배포한다.

## 구조

```
index.html              홈: Hero / Work 그리드 / About / Contact
projects/readx.html     케이스 스터디 (완성본, 다른 케이스 스터디의 기준)
projects/_template.html 새 케이스 스터디 템플릿
data/projects.js        홈 Work 그리드 데이터 (window.PROJECTS)
css/style.css           전체 스타일. 색·폰트(Pretendard)·간격 토큰은 맨 위 :root
js/main.js              헤더 스크롤, Work 그리드 렌더·필터, 스크롤 등장(.reveal)
assets/projects/<slug>/ 프로젝트 이미지
assets/og.jpg           공유 미리보기 이미지, assets/favicon.svg
docs/source/            원본 디자인 자료(readx Claude Design 보드). 사이트에 쓰이지 않음, 참고용
```

## 자주 하는 작업

- **스크롤 등장 효과**: `.reveal` 클래스가 붙은 요소는 JS가 `.is-visible`를 붙이기 전까지 투명하다.
  `js/main.js`에서 에러가 나면 Work 카드 등이 안 보이게 되므로, 수정 후 콘솔 에러를 꼭 확인한다.
- **프로젝트 추가**: `projects/_template.html`을 `projects/<slug>.html`로 복사해 채우고,
  이미지는 `assets/projects/<slug>/`에, `data/projects.js`에 항목 추가(`status: "published"`, `href` 지정).
  → `/add-project` 명령 참고.
- **카드만 노출/숨김**: `data/projects.js`의 `status` — `published`(링크) · `wip`(준비 중 배지, 링크 없음) · `hidden`(숨김).
- **색/폰트 변경**: `css/style.css` `:root` 토큰만 고친다. 하드코딩된 색을 새로 넣지 않는다.
- **이름·연락처**: 이름(`Hyungsuk Lee`)은 `index.html`, `projects/*.html`의 `<title>`·meta, 헤더 로고, 푸터에 있다.
  연락처는 `index.html` `#contact`. 이름을 바꿀 땐 `grep -rn "Hyungsuk Lee"`로 전부 찾아 한 번에.

## 규칙

- 빌드 단계·프레임워크·npm 의존성을 추가하지 않는다(사용자가 요청한 경우 제외). 파일을 열면 바로 동작해야 한다.
- 경로는 모두 **상대 경로**. GitHub Pages가 `/<repo>/` 하위 경로로 서비스되므로 `/`로 시작하는 절대 경로 금지.
  `projects/` 안의 페이지는 `../`로 시작.
- 한국어 본문은 `word-break: keep-all` 전제. 줄바꿈이 중요한 헤드라인은 `<br>`로 직접 끊는다.
- 이미지는 가로 1600px 이하 JPG로 넣고, 모든 `<img>`에 의미 있는 한국어 `alt`, 첫 화면 밖은 `loading="lazy"`.
- 원본 디자인 문구(케이스 스터디 텍스트)는 사용자가 쓴 글이므로 임의로 고치지 말고, 수정 요청이 있을 때만 바꾼다.
- 반응형 기준: 960px, 640px 브레이크포인트(`style.css` 하단). 새 레이아웃은 모바일에서도 확인.

## 로컬 미리보기

```
python3 -m http.server 8000    # → http://localhost:8000
```

## 남은 TODO

- 자기소개(About), 연락처 링크 채우기
- readx 커버의 `Role` 칸(역할·기여도)
- 인뽀, 솔투미래연 케이스 스터디 작성 후 `status: "published"`로 변경
- remo, BEYOND YES, 메치니코프, 해남 꿀고구마 그릭, 생성형 AI 라벨 연구 — 포트폴리오에 넣을지 결정 후 요약·썸네일 채우기 (현재 `hidden`)
