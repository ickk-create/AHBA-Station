/* ==================================================
   AHBA COMMON HEADER & VIEWER TIMEZONE
================================================== */
(function () {
  "use strict";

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
      const clockOptions = isHome
        ? { year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" }
        : { hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" };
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

    if (!isHome) {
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
    select.setAttribute("aria-label", "Display timezone");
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
    refreshHeader();
    setInterval(updateClock, 1000);
    window.addEventListener("ahba-language-change", refreshHeader);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
