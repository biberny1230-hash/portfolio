/**
 * 프로젝트 목록 — 홈 화면의 "Work" 그리드가 이 배열로 그려집니다.
 * 순서 = 화면에 보이는 순서.
 *
 * 필드
 *  slug      : 고유 id (케이스 스터디 파일명과 맞추면 편함)
 *  title     : 카드 제목
 *  summary   : 한두 문장 요약
 *  category  : 필터 칩에 쓰이는 분류 (예: "UX/UI", "XR", "Branding", "Research")
 *  tags      : 카드 하단 태그
 *  year      : 연도/기간 표시
 *  thumb     : 썸네일 경로 (없으면 제목 글자로 된 플레이스홀더가 나옴)
 *  href      : 케이스 스터디 페이지 경로 (없으면 카드가 링크 없이 표시)
 *  status    : "published" | "wip" | "hidden"
 *              - published: 정상 노출
 *              - wip: "준비 중" 배지와 함께 노출 (링크 없음)
 *              - hidden: 목록에서 숨김
 */
window.PROJECTS = [
  {
    slug: "readx",
    title: "readx",
    summary:
      "『어린 왕자』를 오감으로 탐험하는 XR 리딩 플랫폼. 캐릭터의 시선으로 읽고, 선택으로 이야기를 바꾸고, 가상 캐릭터와 독서 토론까지 이어집니다.",
    category: "XR",
    tags: ["UX/UI", "XR", "Spatial UI"],
    year: "2025",
    thumb: "assets/projects/readx/cover.jpg",
    href: "projects/readx.html",
    status: "published",
  },
  {
    slug: "inppo",
    title: "인뽀",
    summary:
      "외국인 유학생이 한국에서 규칙적이고 균형 잡힌 식사를 이어가도록 돕는 영양섭취 지원 앱 기획.",
    category: "UX/UI",
    tags: ["App", "UX Research", "Service Planning"],
    year: "2026",
    thumb: "",
    href: "",
    status: "wip",
  },
  {
    slug: "soltu",
    title: "솔투미래연 특허 분석 플랫폼",
    summary:
      "AI 기반 특허 분석·IP금융 플랫폼의 웹 MVP. 복잡한 특허 데이터를 실행 가능한 의사결정으로 바꾸는 UI 디자인 시스템과 UX/UI 프로세스.",
    category: "UX/UI",
    tags: ["Web", "Design System", "B2B"],
    year: "2026",
    thumb: "",
    href: "",
    status: "wip",
  },
  {
    slug: "remo",
    title: "remo",
    summary: "다시, 그 순간. — 요약을 입력해 주세요.",
    category: "UX/UI",
    tags: ["TBD"],
    year: "2026",
    thumb: "",
    href: "",
    status: "hidden",
  },
  {
    slug: "beyond-yes",
    title: "BEYOND YES",
    summary: "기획서 및 디자인 제안 — 요약을 입력해 주세요.",
    category: "Branding",
    tags: ["TBD"],
    year: "2026",
    thumb: "",
    href: "",
    status: "hidden",
  },
  {
    slug: "metchnikoff",
    title: "메치니코프 신제품 공모전",
    summary: "신제품 공모전 기획서 — 요약을 입력해 주세요.",
    category: "Branding",
    tags: ["TBD"],
    year: "2026",
    thumb: "",
    href: "",
    status: "hidden",
  },
  {
    slug: "haenam-greek",
    title: "해남 꿀고구마 그릭",
    summary: "제품 콘셉트 디자인 — 요약을 입력해 주세요.",
    category: "Branding",
    tags: ["TBD"],
    year: "2026",
    thumb: "",
    href: "",
    status: "hidden",
  },
  {
    slug: "genai-ad-label",
    title: "생성형 AI 광고 확장정보형 라벨",
    summary: "생성형 AI 광고를 위한 구성요소별 확장정보형 라벨 디자인 연구 — 요약을 입력해 주세요.",
    category: "Research",
    tags: ["Research", "TBD"],
    year: "2026",
    thumb: "",
    href: "",
    status: "hidden",
  },
];
