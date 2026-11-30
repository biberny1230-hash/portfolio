---
description: 새 프로젝트 케이스 스터디 페이지를 만들고 홈 Work 그리드에 등록
argument-hint: <slug> [프로젝트 설명 또는 자료 위치]
---

새 프로젝트를 포트폴리오에 추가한다. 인자: $ARGUMENTS

1. 첫 단어를 slug(영문 소문자·하이픈)로 쓴다. 없으면 사용자에게 묻는다.
2. `projects/_template.html`을 `projects/<slug>.html`로 복사하고, 사용자가 준 자료로 `{{ }}`를 모두 채운다.
   섹션 블록은 `projects/readx.html`의 패턴(cs-split, step-grid, solutions, feature-list, swatches)을 재사용한다.
   자료에 없는 내용은 지어내지 말고 `[입력 필요: …]`로 남긴다.
3. 이미지는 `assets/projects/<slug>/`에 넣는다(가로 1600px 이하 JPG, 대표 이미지는 `cover.jpg`).
4. `data/projects.js`의 `window.PROJECTS`에 항목을 추가하거나, 이미 있으면 `thumb`, `href`, `status: "published"`로 갱신한다.
5. `python3 -m http.server`로 띄워 홈과 새 페이지가 깨지지 않는지 확인하고, 바뀐 파일 목록을 알려준다.
