
(() => {
  "use strict";

  const D =
  typeof ALLIANCE_DATA !== "undefined"
    ? ALLIANCE_DATA
    : {};
  const params = new URLSearchParams(location.search);
  const noticeId = params.get("id");

  const language =
    localStorage.getItem("asiaHCBBLanguage") || "ja";

  const lang = ["ja", "ko", "en", "zh"].includes(language)
    ? language
    : "ja";

  const labels = {
    ja: {
      list: "AHBAからのお知らせ",
      detail: "NEWS DETAILS",
      back: "お知らせ一覧へ戻る",
      empty: "現在、お知らせはありません",
      notFound: "お知らせが見つかりません",
      date: "掲載日"
    },
    ko: {
      list: "AHBA 공지사항",
      detail: "NEWS DETAILS",
      back: "공지사항 목록으로 돌아가기",
      empty: "현재 공지사항이 없습니다",
      notFound: "공지사항을 찾을 수 없습니다",
      date: "게시일"
    },
    en: {
      list: "AHBA News",
      detail: "NEWS DETAILS",
      back: "Back to News",
      empty: "There are currently no notices",
      notFound: "Notice not found",
      date: "Published"
    },
    zh: {
      list: "AHBA 公告",
      detail: "NEWS DETAILS",
      back: "返回公告列表",
      empty: "目前沒有公告",
      notFound: "找不到公告",
      date: "發布日期"
    }
  };

  const t = labels[lang];

  function localized(value) {
    if (value && typeof value === "object") {
      return value[lang] ?? value.ja ?? value.en ?? "";
    }
    return value ?? "";
  }

  function escapeHTML(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function getNotices() {
    return Array.isArray(D.notices)
      ? [...D.notices]
          .filter(n => n && n.id && n.title && n.published !== false)
          .sort((a, b) =>
            String(b.date || "").localeCompare(String(a.date || ""))
          )
      : [];
  }

  function renderList() {
    const container = document.getElementById("newsList");
    if (!container) return;

    const notices = getNotices();

    container.innerHTML = notices.length
      ? notices.map(notice => `
          <article class="notice-item notice-title-only">
            <a
              class="notice-title-link"
              href="./notice.html?id=${encodeURIComponent(notice.id)}"
            >
              ${escapeHTML(localized(notice.title))}
              <span aria-hidden="true">→</span>
            </a>
          </article>
        `).join("")
      : `<p class="empty-state">${escapeHTML(t.empty)}</p>`;
  }

  function renderDetail() {
    const container = document.getElementById("noticeDetail");
    if (!container) return;

    const notice = getNotices().find(
      item => String(item.id) === noticeId
    );

    if (!notice) {
      container.innerHTML = `
        <div class="detail-card">
          <h2>${escapeHTML(t.notFound)}</h2>
          <a href="./news.html">${escapeHTML(t.back)}</a>
        </div>
      `;
      return;
    }

    const image = notice.image
      ? String(notice.image)
      : "";

    const safeImage =
      /^https?:\/\//i.test(image) || image.startsWith("./") || image.startsWith("../")
        ? image
        : "";

    const body = localized(notice.body);

    container.innerHTML = `
      <article class="news-detail-card">
        <div class="eyebrow">${escapeHTML(t.detail)}</div>

        <h1>${escapeHTML(localized(notice.title))}</h1>

        <div class="news-detail-date">
          ${escapeHTML(t.date)}：
          <time>${escapeHTML(notice.date || "")}</time>
        </div>

        ${
          safeImage
            ? `<img
                class="news-detail-image"
                src="${escapeHTML(safeImage)}"
                alt="${escapeHTML(localized(notice.title))}"
              >`
            : ""
        }

        <div class="news-detail-body">${escapeHTML(body)}</div>

        <a class="btn news-back" href="./news.html">
          ← ${escapeHTML(t.back)}
        </a>
      </article>
    `;

    document.title =
      `${localized(notice.title)} | AHBA`;
  }

  document.documentElement.lang = lang;

  const listTitle = document.getElementById("newsPageTitle");
  if (listTitle) listTitle.textContent = t.list;

  const backLink = document.getElementById("newsBack");
  if (backLink) backLink.textContent = t.back;

  renderList();
  renderDetail();
})();
