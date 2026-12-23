/* ==================================================
   AHBA COMMON HEADER & VIEWER TIMEZONE
================================================== */
(function () {
  "use strict";


  const sharedHeaderLabels = {
    ja: { games:"試合情報", calendar:"日程カレンダー", matches:"試合一覧", standings:"順位表", rankings:"個人順位", leagues:"リーグ紹介", news:"お知らせ", about:"AHBA紹介" },
    en: { games:"Games", calendar:"Schedule", matches:"Match List", standings:"Standings", rankings:"Player Rankings", leagues:"Leagues", news:"News", about:"About AHBA" },
    ko: { games:"경기 정보", calendar:"일정 캘린더", matches:"경기 목록", standings:"순위표", rankings:"선수 순위", leagues:"리그 소개", news:"공지사항", about:"AHBA 소개" },
    zh: { games:"賽事資訊", calendar:"賽程日曆", matches:"比賽列表", standings:"排名表", rankings:"個人成績", leagues:"聯盟介紹", news:"公告", about:"關於 AHBA" }
  };


  const sharedHeaderUiLabels = {
    ja: { navigation: "メインナビゲーション", timezone: "表示タイムゾーン" },
    en: { navigation: "Main navigation", timezone: "Display timezone" },
    ko: { navigation: "주요 탐색 메뉴", timezone: "표시 시간대" },
    zh: { navigation: "主要導覽", timezone: "顯示時區" }
  };
  const localizedZoneLabels = {
    ja: ["日本・東京 (JST)","韓国・ソウル (KST)","台湾・台北 (TST)","シンガポール (SGT)","オーストラリア・シドニー (AET)","ニュージーランド・オークランド (NZT)","米国・カナダ 太平洋時間 (PT)","米国・カナダ 山岳部時間 (MT)","米国・カナダ 中部時間 (CT)","米国・カナダ 東部時間 (ET)","カナダ・トロント (ET)","英国 (UK time)","中央ヨーロッパ (CET)","アラブ首長国連邦 (GST)"],
    en: ["Japan — Tokyo (JST)","South Korea — Seoul (KST)","Taiwan — Taipei (TST)","Singapore (SGT)","Australia — Sydney (AET)","New Zealand — Auckland (NZT)","US / Canada — Pacific (PT)","US / Canada — Mountain (MT)","US / Canada — Central (CT)","US / Canada — Eastern (ET)","Canada — Toronto (ET)","United Kingdom (UK time)","Central Europe (CET)","United Arab Emirates (GST)"],
    ko: ["일본 · 도쿄 (JST)","대한민국 · 서울 (KST)","대만 · 타이베이 (TST)","싱가포르 (SGT)","호주 · 시드니 (AET)","뉴질랜드 · 오클랜드 (NZT)","미국·캐나다 태평양 시간 (PT)","미국·캐나다 산악 시간 (MT)","미국·캐나다 중부 시간 (CT)","미국·캐나다 동부 시간 (ET)","캐나다 · 토론토 (ET)","영국 시간","중앙유럽 시간 (CET)","아랍에미리트 (GST)"],
    zh: ["日本・東京 (JST)","韓國・首爾 (KST)","台灣・台北 (TST)","新加坡 (SGT)","澳洲・雪梨 (AET)","紐西蘭・奧克蘭 (NZT)","美國／加拿大 太平洋時間 (PT)","美國／加拿大 山區時間 (MT)","美國／加拿大 中部時間 (CT)","美國／加拿大 東部時間 (ET)","加拿大・多倫多 (ET)","英國時間","中歐時間 (CET)","阿拉伯聯合大公國 (GST)"]
  };

  function mountSharedHeader() {
    const mount = document.getElementById("ahbaSharedHeader");
    if (!mount || mount.dataset.mounted === "true") return;
    mount.dataset.mounted = "true";
    mount.innerHTML = `
      <header class="site-header">
        <div class="header-inner">
          <a href="./index.html" class="site-brand">
            <img src="./E54D2CD1-606D-43CA-8438-216137170723.png" class="site-logo" alt="Asia HCBB Baseball Alliance">
            <div class="site-brand-text"><div class="site-brand-main">ASIA HCBB</div><div class="site-brand-sub">BASEBALL ALLIANCE</div></div>
          </a>
          <nav class="main-nav" aria-label="Main navigation">
            <a href="./index.html#games" data-ahba-nav="games">Games</a>
            <a href="./calendar.html" data-ahba-nav="calendar">Schedule</a>
            <a href="./match-list.html" data-ahba-nav="matches">Match List</a>
            <a href="./index.html#standings" data-ahba-nav="standings">Standings</a>
            <a href="./index.html#player-rankings" data-ahba-nav="rankings">Player Rankings</a>
            <a href="./index.html#leagues" data-ahba-nav="leagues">Leagues</a>
            <a href="./news.html" data-ahba-nav="news">News</a>
            <a href="./ahba.html" data-ahba-nav="about">About AHBA</a>
          </nav>
          <div class="header-right">
            <div class="header-clock"><span id="clock">--:--:--</span><small id="tz">JST</small></div>
            <div class="header-language">
              <button type="button" data-lang="ja" title="日本語">JP</button>
              <button type="button" data-lang="ko" title="한국어">KR</button>
              <button type="button" data-lang="zh" title="繁體中文">繁體</button>
              <button type="button" data-lang="en" title="English">EN</button>
            </div>
          </div>
        </div>
      </header>`;
    updateSharedHeaderLanguage();
    const currentPath = location.pathname.split("/").pop() || "index.html";
    const activeGroup = ({ "index.html":"games", "notice.html":"news", "news.html":"news", "team.html":"leagues", "league.html":"leagues", "game.html":"games", "match-list.html":"matches", "calendar.html":"calendar", "ahba.html":"about" })[currentPath] || currentPath.replace(".html","");
    mount.querySelectorAll("[data-ahba-nav]").forEach(link => {
      if (link.dataset.ahbaNav === activeGroup) link.setAttribute("aria-current","page");
    });
    mount.addEventListener("click", event => {
      const button = event.target.closest("[data-lang]");
      if (!button) return;
      const lang = button.dataset.lang;
      if (!languageLocales[lang]) return;
      localStorage.setItem("asiaHCBBLanguage", lang);
      updateSharedHeaderLanguage();
    });
  }

  function updateSharedHeaderLanguage() {
    const lang = getCurrentLanguage();
    const labels = sharedHeaderLabels[lang] || sharedHeaderLabels.ja;
    const uiLabels = sharedHeaderUiLabels[lang] || sharedHeaderUiLabels.ja;
    const nav = document.querySelector(".main-nav");
    if (nav) nav.setAttribute("aria-label", uiLabels.navigation);
    document.querySelectorAll("[data-ahba-nav]").forEach(link => {
      const key = link.dataset.ahbaNav;
      if (labels[key]) link.textContent = labels[key];
    });
    document.querySelectorAll(".header-language [data-lang]").forEach(button => {
      button.classList.toggle("active", button.dataset.lang === lang);
    });
  }

  const STORAGE_KEY = "ahbaTimeZone";
  const zones = [
    ["Asia/Tokyo", "Japan — Tokyo (JST)"],
    ["Asia/Seoul", "South Korea — Seoul (KST)"],
    ["Asia/Taipei", "Taiwan — Taipei (TST)"],
    ["Asia/Singapore", "Singapore (SGT)"],
    ["Australia/Sydney", "Australia — Sydney (AET)"],
    ["Pacific/Auckland", "New Zealand — Auckland (NZT)"],
    ["America/Los_Angeles", "US / Canada — Pacific (PT)"],
    ["America/Denver", "US / Canada — Mountain (MT)"],
    ["America/Chicago", "US / Canada — Central (CT)"],
    ["America/New_York", "US / Canada — Eastern (ET)"],
    ["America/Toronto", "Canada — Toronto (ET)"],
    ["Europe/London", "United Kingdom (UK time)"],
    ["Europe/Paris", "Central Europe (CET)"],
    ["Asia/Dubai", "United Arab Emirates (GST)"]
  ];

  const languageLocales = {
    ja: "ja-JP",
    ko: "ko-KR",
    zh: "zh-TW",
    en: "en-US"
  };

  function validZone(zone) {
    try { new Intl.DateTimeFormat("en-US", { timeZone: zone }); return true; }
    catch (_) { return false; }
  }

  function getCurrentLanguage() {
    const saved = localStorage.getItem("asiaHCBBLanguage");
    if (languageLocales[saved]) return saved;
    const pageLanguage = document.documentElement.lang;
    return languageLocales[pageLanguage] ? pageLanguage : "ja";
  }

  function getTimeZone() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && validZone(saved)) return saved;
    let detected = "Asia/Tokyo";
    try {
      const browserZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (browserZone && validZone(browserZone)) detected = browserZone;
    } catch (_) {}
    return detected;
  }

  function getLocale() {
    return languageLocales[getCurrentLanguage()] || "ja-JP";
  }

  function getTimeZoneLabel(zone = getTimeZone()) {
    try {
      const parts = new Intl.DateTimeFormat(getLocale(), {
        timeZone: zone, timeZoneName: "short"
      }).formatToParts(new Date());
      return parts.find(part => part.type === "timeZoneName")?.value || zone;
    } catch (_) { return zone; }
  }

  function formatDate(value, options = {}) {
    if (!value) return "—";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return String(value);
    return new Intl.DateTimeFormat(getLocale(), {
      timeZone: getTimeZone(), ...options
    }).format(date);
  }

  function updateClock() {
    const clock = document.getElementById("clock");
    const tz = document.getElementById("tz");
    const isHome = document.body.classList.contains("home-page");
    const zone = getTimeZone();
    const now = new Date();

    if (clock) {
      const clockOptions = {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hourCycle: "h23"
      };
      const nextText = formatDate(now, clockOptions);

      // Update the existing text node instead of replacing the clock element's contents.
      // This keeps the header stable while the seconds change.
      if (clock.textContent !== nextText) {
        if (clock.firstChild && clock.firstChild.nodeType === 3) {
          clock.firstChild.nodeValue = nextText;
        } else {
          clock.textContent = nextText;
        }
      }
    }

    const headerClock = document.querySelector(".header-clock");
    if (headerClock) {
      let dateLabel = document.getElementById("headerDate");
      if (!dateLabel) {
        dateLabel = document.createElement("span");
        dateLabel.id = "headerDate";
        dateLabel.className = "header-date";
        headerClock.insertBefore(dateLabel, clock || headerClock.firstChild);
      }
      const nextDate = new Intl.DateTimeFormat(getLocale(), {
        timeZone: zone,
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
      }).format(now);
      if (dateLabel.textContent !== nextDate) dateLabel.textContent = nextDate;
    }

    if (tz) {
      const nextZoneLabel = getTimeZoneLabel(zone);
      if (tz.textContent !== nextZoneLabel) tz.textContent = nextZoneLabel;
    }
  }

  function mountTimezonePicker() {
    const headerRight = document.querySelector(".header-right");
    if (!headerRight || document.getElementById("ahbaTimezoneSelect")) return;

    const select = document.createElement("select");
    select.id = "ahbaTimezoneSelect";
    select.className = "header-timezone";
    select.setAttribute("aria-label", (sharedHeaderUiLabels[getCurrentLanguage()] || sharedHeaderUiLabels.ja).timezone);
    const current = getTimeZone();
    const known = zones.some(([zone]) => zone === current);
    if (!known) {
      const detected = document.createElement("option");
      detected.value = current;
      detected.textContent = current.replace(/_/g, " ");
      select.appendChild(detected);
    }
    zones.forEach(([zone, label]) => {
      const option = document.createElement("option");
      option.value = zone;
      option.textContent = label;
      select.appendChild(option);
    });
    select.value = current;
    select.addEventListener("change", () => {
      if (!validZone(select.value)) return;
      localStorage.setItem(STORAGE_KEY, select.value);
      refreshHeader();
      window.dispatchEvent(new Event("ahba-timezone-change"));
    });

    const language = headerRight.querySelector(".header-language");
    if (language) headerRight.insertBefore(select, language);
    else headerRight.appendChild(select);
  }

  function updateTimezonePickerLanguage() {
    const select = document.getElementById("ahbaTimezoneSelect");
    if (!select) return;
    const lang = getCurrentLanguage();
    const ui = sharedHeaderUiLabels[lang] || sharedHeaderUiLabels.ja;
    select.setAttribute("aria-label", ui.timezone);
    const labels = localizedZoneLabels[lang] || localizedZoneLabels.ja;
    zones.forEach(([zone], index) => {
      const option = Array.from(select.options).find(item => item.value === zone);
      if (option) option.textContent = labels[index] || zone;
    });
  }

  function updateLanguageButton() {
    const currentLanguage = getCurrentLanguage();
    document.querySelectorAll("[data-lang]").forEach(button => {
      button.classList.toggle("active", button.dataset.lang === currentLanguage);
    });
  }

  function refreshHeader() {
    mountTimezonePicker();
    const select = document.getElementById("ahbaTimezoneSelect");
    if (select) select.value = getTimeZone();
    updateClock();
    updateLanguageButton();
    updateTimezonePickerLanguage();
  }

  window.AHBA_TIMEZONE = {
    getTimeZone,
    getLocale,
    getTimeZoneLabel,
    formatDate,
    getOptions: () => zones.map(([value, label]) => ({ value, label }))
  };
  window.refreshAHBAHeader = refreshHeader;

  function init() {
    mountSharedHeader();
    refreshHeader();
    setInterval(updateClock, 1000);
    window.addEventListener("ahba-language-change", () => { updateSharedHeaderLanguage(); refreshHeader(); });
  }

  mountSharedHeader();

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
