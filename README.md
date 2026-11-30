# portfolio

UX/UI · XR 디자이너 포트폴리오 웹사이트. 빌드 없이 동작하는 정적 사이트(HTML · CSS · JS)이고,
`main`에 push하면 GitHub Pages로 자동 배포됩니다.

- 사이트 주소: https://biberny1230-hash.github.io/portfolio/
- 첫 배포 전 한 번: **Settings → Pages → Build and deployment → Source = GitHub Actions**

## 로컬에서 보기

```bash
git clone https://github.com/biberny1230-hash/portfolio.git
cd portfolio
python3 -m http.server 8000   # http://localhost:8000
```

## Claude Code로 수정하기

```bash
cd portfolio
claude
```

- 구조와 규칙은 `CLAUDE.md`에 정리되어 있어 Claude Code가 자동으로 읽습니다.
- 새 프로젝트 추가: `/add-project <slug> <설명>`
- 예시 요청: "About 자기소개를 이 내용으로 바꿔줘", "인뽀 케이스 스터디 페이지 만들어줘", "포인트 컬러를 파란색으로"

## 구조

| 경로 | 내용 |
|---|---|
| `index.html` | 홈 (Hero · Work · About · Contact) |
| `projects/readx.html` | readx 케이스 스터디 |
| `projects/_template.html` | 새 케이스 스터디 템플릿 |
| `data/projects.js` | Work 그리드 프로젝트 목록 |
| `css/style.css` | 스타일 (`:root` 디자인 토큰) |
| `js/main.js` | 그리드 렌더 · 필터 · 스크롤 애니메이션 |
| `assets/` | 이미지 |
| `docs/source/` | 원본 디자인 보드(참고용) |
