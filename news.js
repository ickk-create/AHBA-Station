
(() => {
  "use strict";

  const D =
    typeof ALLIANCE_DATA !== "undefined"
      ? ALLIANCE_DATA
      : {};

  const params = new URLSearchParams(location.search);
  const noticeId = params.get("id");

  const supportedLanguages = ["ja", "ko", "en", "zh"];

  let lang = localStorage.getItem("asiaHCBBLanguage") || "ja";
  if (!supportedLanguages.includes(lang)) lang = "ja";

  const labels = {
    ja: {
      nav: { games: "試合情報", standings: "順位表", playerRankings: "個人成績", leagues: "リーグ紹介", about: "AHBAについて" },
      list: "AHBAからのお知らせ",
      detail: "NEWS DETAILS",
      back: "お知らせ一覧へ戻る",
      empty: "現在、お知らせはありません",
      notFound: "お知らせが見つかりません",
      date: "掲載日",
      category: "種類",
      issuer: "発信元",
      imageError: "画像を表示できませんでした"
    },
    ko: {
      nav: { games: "경기 정보", standings: "순위표", playerRankings: "개인 성적", leagues: "리그 소개", about: "AHBA 소개" },
      list: "AHBA 공지사항",
      detail: "NEWS DETAILS",
      back: "공지사항 목록으로 돌아가기",
      empty: "현재 공지사항이 없습니다",
      notFound: "공지사항을 찾을 수 없습니다",
      date: "게시일",
      category: "종류",
      issuer: "발신처",
      imageError: "이미지를 표시할 수 없습니다"
    },
    en: {
      nav: { games: "Games", standings: "Standings", playerRankings: "Player Stats", leagues: "Leagues", about: "About AHBA" },
      list: "AHBA News",
      detail: "NEWS DETAILS",
      back: "Back to News",
      empty: "There are currently no notices",
      notFound: "Notice not found",
      date: "Published",
      category: "Category",
      issuer: "Issued by",
      imageError: "Image could not be displayed"
    },
    zh: {
      nav: { games: "賽事資訊", standings: "排名表", playerRankings: "個人成績", leagues: "聯盟介紹", about: "關於 AHBA" },
      list: "AHBA 公告",
      detail: "NEWS DETAILS",
      back: "返回公告列表",
      empty: "目前沒有公告",
      notFound: "找不到公告",
      date: "發布日期",
      category: "類別",
      issuer: "發布方",
      imageError: "無法顯示圖片"
    }
  };


  const SUPABASE_URL = "https://lirtzfvxyejztnqtojor.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_hAu9Emc4Zh-YX0CPf7PwTQ_RW_tK9oe";

  async function loadPublicNotices() {
    try {
      const params = new URLSearchParams({
        select: "id,date,category,issuer,title,body,images,published,created_at",
        published: "eq.true",
        order: "date.desc,created_at.desc"
      });
      const response = await fetch(`${SUPABASE_URL}/rest/v1/news_articles?${params.toString()}`, {
        headers: { apikey: SUPABASE_PUBLISHABLE_KEY, Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}` }
      });
      if (!response.ok) throw new Error(`Supabase news request failed: ${response.status}`);
      const rows = await response.json();
      D.notices = Array.isArray(rows) ? rows : [];
      renderPage();
    } catch (error) {
      console.warn("Public notices could not be loaded; using legacy data:", error);
    }
  }

  const t = () => labels[lang];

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

  function formatDate(date) {
    if (!date) return "-";

    const parts = String(date).split("-");
    if (parts.length !== 3) return escapeHTML(date);

    return `${parts[0]}.${parts[1]}.${parts[2]}`;
  }

  function metadata(notice, detailed = false) {
    const date = formatDate(notice.date);
    const category = localized(notice.category) || "INFO";

    const issuer = localized(
      notice.issuer?.name ?? notice.department
    ) || "AHBA";

    return `
      <div class="news-meta">
        <span class="news-category">
          ${escapeHTML(category)}
        </span>

        <span class="news-meta-item">
          ${escapeHTML(t().date)}：
          ${date}
        </span>

        <span class="news-meta-item">
          ${escapeHTML(t().issuer)}：
          ${escapeHTML(issuer)}
        </span>
      </div>
    `;
  }

  function getImageList(notice) {
    const source = notice.images ?? notice.image ?? [];

    const list = Array.isArray(source) ? source : [source];

    return list
      .filter(Boolean)
      .map(item => {
        if (typeof item === "string") return item;
        return item.url || item.src || "";
      })
      .filter(Boolean);
  }

  function resolveImagePath(path) {
    const value = String(path).trim();

    if (/^https?:\/\//i.test(value)) {
      // GitHubのファイル閲覧URLを画像用URLに変換
      if (value.includes("github.com/") && value.includes("/blob/")) {
        return value
          .replace("https://github.com/", "https://raw.githubusercontent.com/")
          .replace("/blob/", "/");
      }
      return value;
    }

    if (/^(javascript:|data:|file:)/i.test(value)) return "";

    // ファイル名だけの場合は images/news 内を参照
    if (!value.includes("/") && !value.startsWith("./")) {
      return `./images/news/${value}`;
    }

    return value;
  }

  function renderImages(notice) {
    const images = getImageList(notice);
    if (!images.length) return "";

    return `
      <div class="news-image-gallery">
        ${images.map(path => {
          const src = resolveImagePath(path);
          if (!src) return "";

          return `
            <figure class="news-image-item">
              <img
                src="${escapeHTML(src)}"
                alt="${escapeHTML(localized(notice.title))}"
                loading="lazy"
                onerror="
                  this.style.display='none';
                  this.nextElementSibling.style.display='block';
                "
              >
              <figcaption style="display:none">
                ${escapeHTML(t().imageError)}
              </figcaption>
            </figure>
          `;
        }).join("")}
      </div>
    `;
  }

  function renderList() {
    const container = document.getElementById("newsList");
    if (!container) return;

    const notices = getNotices();

    container.innerHTML = notices.length
      ? notices.map(notice => `
          <article class="notice-item notice-title-only">
            <div class="notice-list-content">
              ${metadata(notice)}
              <a
                class="notice-title-link"
                href="./notice.html?id=${encodeURIComponent(notice.id)}"
              >
                ${escapeHTML(localized(notice.title))}
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>
        `).join("")
      : `<p class="empty-state">${escapeHTML(t().empty)}</p>`;
  }

  function getNoticeBackTarget(notice) {
    const leagueId = notice?.issuer?.id;
    if (leagueId && String(leagueId).toLowerCase() !== "ahba") {
      return {
        href: `./league.html?id=${encodeURIComponent(leagueId)}`,
        label: lang === "ja" ? "リーグページへ戻る"
          : lang === "ko" ? "리그 페이지로 돌아가기"
          : lang === "zh" ? "返回聯賽頁面"
          : "Back to League"
      };
    }
    return { href: "./news.html", label: t().back };
  }

  function renderDetail() {
    const container = document.getElementById("noticeDetail");
    if (!container) return;

    const notice = getNotices().find(
      item => String(item.id) === noticeId
    );

    if (!notice) {
      container.innerHTML = `
        <div class="news-detail-card">
          <h2>${escapeHTML(t().notFound)}</h2>
          <a href="./news.html">${escapeHTML(t().back)}</a>
        </div>
      `;
      return;
    }

    const backTarget = getNoticeBackTarget(notice);
    const leagueBackLink = document.getElementById("leagueBack");
    const newsBackLink = document.getElementById("newsBack");
    if (newsBackLink) newsBackLink.textContent = `← ${t().back}`;
    if (leagueBackLink) {
      leagueBackLink.href = backTarget.href;
      leagueBackLink.textContent = `← ${backTarget.label}`;
      leagueBackLink.hidden = backTarget.href === "./news.html";
    }

    container.innerHTML = `
      <article class="news-detail-card">
        <div class="eyebrow">${escapeHTML(t().detail)}</div>

        <h1>${escapeHTML(localized(notice.title))}</h1>

        ${metadata(notice, true)}

        ${renderImages(notice)}

        <div class="news-detail-body">${escapeHTML(localized(notice.body))}</div>

      </article>
    `;

    document.title = `${localized(notice.title)} | AHBA`;
  }

  function updateHeader() {
    document.querySelectorAll(".main-nav [data-i18n]").forEach(link => {
      const key = link.dataset.i18n.replace("nav.", "");
      const value = t().nav?.[key];
      if (value) link.textContent = value;
    });

    const clock = document.getElementById("clock");
    const tz = document.getElementById("tz");
    const languageZones = {
      ja: "Asia/Tokyo",
      ko: "Asia/Seoul",
      en: "America/New_York",
      zh: "Asia/Taipei"
    };
    const zoneLabels = {
      ja: "JST",
      ko: "KST",
      en: "ET",
      zh: "TST"
    };
    const zone = languageZones[lang] || "Asia/Tokyo";

    if (clock) {
      clock.textContent = new Intl.DateTimeFormat("ja-JP", {
        timeZone: zone,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
      }).format(new Date());
    }

    if (tz) tz.textContent = zoneLabels[lang] || "JST";

    document.querySelectorAll("[data-lang]").forEach(button => {
      button.classList.toggle("active", button.dataset.lang === lang);
    });
  }

  function renderPage() {
    document.documentElement.lang = lang;

    const listTitle = document.getElementById("newsPageTitle");
    if (listTitle) listTitle.textContent = t().list;

    renderList();
    renderDetail();
    updateHeader();
  }

  document.querySelectorAll("[data-lang]").forEach(button => {
    button.addEventListener("click", () => {
      const next = button.dataset.lang;
      if (!supportedLanguages.includes(next)) return;

      lang = next;
      localStorage.setItem("asiaHCBBLanguage", lang);
      renderPage();
    });
  });

  renderPage();
  loadPublicNotices();
  updateHeader();
  setInterval(updateHeader, 1000);
})();
