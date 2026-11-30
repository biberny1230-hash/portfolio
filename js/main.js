// =========================================================
// Portfolio — 공통 스크립트
//  1) 헤더 스크롤 상태
//  2) 홈: data/projects.js 로 Work 그리드 + 필터 렌더
//  3) .reveal 요소 스크롤 등장 애니메이션
// =========================================================

(function () {
  "use strict";

  // IntersectionObserver 인스턴스. Work 그리드 렌더가 먼저 쓰므로 맨 위에 선언해야 함.
  let io = null;

  // 1) Header border on scroll
  const header = document.querySelector(".site-header");
  if (header) {
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // 2) Work grid
  const grid = document.getElementById("work-grid");
  const filterWrap = document.getElementById("work-filter");
  const projects = (window.PROJECTS || []).filter((p) => p.status !== "hidden");

  const escapeHTML = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function cardHTML(p) {
    const linked = p.href && p.status === "published";
    const tag = linked ? "a" : "div";
    const attrs = linked ? ` href="${escapeHTML(p.href)}"` : "";
    const media = p.thumb
      ? `<img src="${escapeHTML(p.thumb)}" alt="${escapeHTML(p.title)} 대표 이미지" loading="lazy">`
      : `<div class="card__placeholder" aria-hidden="true">${escapeHTML(p.title)}</div>`;
    const tags = (p.tags || []).map((t) => `<span class="tag">${escapeHTML(t)}</span>`).join("");
    const status = p.status === "wip" ? `<span class="card__status">준비 중</span>` : "";

    return `
      <${tag} class="card reveal"${attrs} data-category="${escapeHTML(p.category)}">
        <div class="card__media">${media}</div>
        <div class="card__body">
          <div class="card__top">
            <span class="label label--accent">${escapeHTML(p.category)}</span>
            <span class="label">${escapeHTML(p.year)}</span>
          </div>
          <h3 class="card__title">${escapeHTML(p.title)}</h3>
          <p class="card__summary">${escapeHTML(p.summary)}</p>
          ${status}
          <div class="card__tags">${tags}</div>
        </div>
      </${tag}>`;
  }

  function render(category) {
    const list = category === "All" ? projects : projects.filter((p) => p.category === category);
    grid.innerHTML = list.map(cardHTML).join("");
    observeReveals(grid);
  }

  if (grid) {
    const categories = ["All", ...new Set(projects.map((p) => p.category))];
    if (filterWrap && categories.length > 2) {
      filterWrap.innerHTML = categories
        .map((c, i) => `<button type="button" class="chip${i === 0 ? " is-active" : ""}" data-cat="${escapeHTML(c)}">${escapeHTML(c)}</button>`)
        .join("");
      filterWrap.addEventListener("click", (e) => {
        const btn = e.target.closest(".chip");
        if (!btn) return;
        filterWrap.querySelectorAll(".chip").forEach((b) => b.classList.toggle("is-active", b === btn));
        render(btn.dataset.cat);
      });
    }
    render("All");
  }

  // 3) Reveal on scroll (observeReveals는 함수 선언이라 위에서 호출 가능)
  function observeReveals(root) {
    const els = (root || document).querySelectorAll(".reveal:not(.is-visible)");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    io = io || new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
  }
  observeReveals(document);

  // Footer year
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
})();
