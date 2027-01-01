/* =========================================================
   Asia HCBB Baseball Alliance
   league.js
   ========================================================= */

(function () {

  "use strict";

  const SUPABASE_URL = "https://lirtzfvxyejztnqtojor.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_hAu9Emc4Zh-YX0CPf7PwTQ_RW_tK9oe";
  let activeLeague = null;
  let selectedSeasonId = "";
  let selectedGamesSeasonId = "";
  let selectedGamesTeamId = "";
  let selectedGamesStatus = "";
  let selectedStandingsSeasonId = "";
  let selectedRankingSeasonId = "";
  let selectedRankingCategoryId = "";
  let leagueRankingRequest = 0;


  /* =======================================================
     LANGUAGE
     ======================================================= */

  let currentLanguage =
    localStorage.getItem("asiaHCBBLanguage") || "ja";


  const leagueTranslations = {

    ja: {

      nav: {
        games: "試合情報",
        standings: "順位表",
        schedule: "日程",
        leagues: "リーグ紹介",
        about: "AHBAについて"
      },

      back:
        "← リーグ紹介へ戻る",

      league: {
        label: "LEAGUE"
      },

      information: {
        eyebrow: "リーグ情報",
        title: "リーグ情報",
        matchTime: "試合時間",
        region: "地域",
        teams: "参加チーム数",
        owner: "運営",
        website: "公式サイト"
      },

      teams: {
        eyebrow: "参加チーム",
        title: "参加チーム",
        count: "チーム",
        season: "シーズン",
        empty:
          "参加チーム情報はありません。"
      },
      games: { todayEyebrow:"本日の試合",calendarEyebrow:"リーグ日程",matchesEyebrow:"シーズン試合",standingsEyebrow:"シーズン順位表",rankingsEyebrow:"個人成績", title: "試合結果・予定", noGames: "このシーズンの試合はありません。", upcoming: "予定", finished: "終了", live: "試合中", cancelled: "中止", viewDetail: "試合詳細を見る", standingsTitle: "順位表", noStandings: "このシーズンの順位表はありません。", rank: "順位", team: "チーム", played: "試合", wins: "勝", losses: "敗", draws: "分", pct: "勝率", gb: "勝差", gb: "GB", runsFor: "得点", runsAgainst: "失点", runDiff: "得失点", points: "勝点", season: "シーズン", allTeams: "すべてのチーム", allStatus: "すべての試合", rankingTitle: "個人順位", todayTitle: "本日の試合", noTodayGames: "本日の試合はありません。", rankingCategory: "成績カテゴリ", noRanking: "このシーズンの個人成績はありません。", record: "記録", player: "選手" },
      staff: { eyebrow:"リーグスタッフ", title: "リーグスタッフ", empty: "リーグスタッフ情報はありません。" },
      news: { eyebrow:"リーグニュース", title: "リーグニュース", empty: "このリーグのニュースはまだありません。", date: "掲載日", issuer: "発信元" },
      roblox: { eyebrow:"Robloxコミュニティ", title: "公式Robloxコミュニティ", description: "このリーグのRobloxコミュニティに参加できます。", button: "Robloxコミュニティへ" },

      discord: {
        eyebrow: "DISCORD",
        title: "公式Discordサーバー",
        description:
          "このリーグの運営・連絡・交流はDiscordサーバーで行われます。",
        code: "Roblox リーグサーバーコード",
        button: "Discordサーバーへ"
      },

      error: {
        title: "リーグが見つかりません",
        description:
          "指定されたリーグは存在しません。"
      },

      footer: {
        rights: "無断転載・複製を禁じます。"
      }

    },


    ko: {

      nav: {
        games: "경기 정보",
        standings: "순위표",
        schedule: "일정",
        leagues: "리그 소개",
        about: "AHBA 소개"
      },

      back:
        "← 리그 소개로 돌아가기",

      league: {
        label: "LEAGUE"
      },

      information: {
        eyebrow: "리그 정보",
        title: "리그 정보",
        matchTime: "경기 시간",
        region: "지역",
        teams: "참가 팀 수",
        owner: "운영",
        website: "공식 사이트"
      },

      teams: {
        eyebrow: "참가 팀",
        title: "참가 팀",
        count: "팀",
        season: "시즌",
        empty:
          "참가 팀 정보가 없습니다."
      },
      games: { todayEyebrow:"오늘의 경기",calendarEyebrow:"리그 일정",matchesEyebrow:"시즌 경기",standingsEyebrow:"시즌 순위표",rankingsEyebrow:"개인 기록", title: "경기 결과·일정", noGames: "이 시즌의 경기가 없습니다.", upcoming: "예정", finished: "종료", live: "경기 중", cancelled: "취소", viewDetail: "경기 상세 보기", standingsTitle: "순위표", noStandings: "이 시즌의 순위표가 없습니다.", rank: "순위", team: "팀", played: "경기", wins: "승", losses: "패", draws: "무", pct: "승률", gb: "게임차", runsFor: "득점", runsAgainst: "실점", runDiff: "득실차", points: "승점", season: "시즌", allTeams: "모든 팀", allStatus: "모든 경기", rankingTitle: "개인 순위", todayTitle: "오늘의 경기", noTodayGames: "오늘 예정된 경기가 없습니다.", rankingCategory: "기록 항목", noRanking: "이 시즌의 개인 기록이 없습니다.", record: "기록", player: "선수" },
      staff: { eyebrow:"리그 스태프", title: "리그 스태프", empty: "등록된 리그 스태프가 없습니다." },
      news: { eyebrow:"리그 뉴스", title: "리그 뉴스", empty: "아직 이 리그의 뉴스가 없습니다.", date: "게시일", issuer: "발신처" },
      roblox: { eyebrow:"Roblox 커뮤니티", title: "공식 Roblox 커뮤니티", description: "이 리그의 Roblox 커뮤니티에 참여할 수 있습니다.", button: "Roblox 커뮤니티로 이동" },

      discord: {
        eyebrow: "DISCORD",
        title: "공식 Discord 서버",
        description:
          "이 리그의 운영·연락·교류는 Discord 서버를 통해 진행됩니다.",
        code: "Roblox 리그 서버 코드",
        button: "Discord 서버로 이동"
      },

      error: {
        title: "리그를 찾을 수 없습니다",
        description:
          "지정된 리그가 존재하지 않습니다."
      },

      footer: {
        rights: "무단 복제 및 배포 금지."
      }

    },


    zh: {

      nav: {
        games: "比賽資訊",
        standings: "積分榜",
        schedule: "賽程",
        leagues: "聯賽介紹",
        about: "關於 AHBA"
      },

      back:
        "← 返回聯賽介紹",

      league: {
        label: "LEAGUE"
      },

      information: {
        eyebrow: "聯賽資訊",
        title: "聯賽資訊",
        matchTime: "比賽時間",
        region: "地區",
        teams: "參賽隊伍數",
        owner: "營運",
        website: "官方網站"
      },

      teams: {
        eyebrow: "參賽隊伍",
        title: "參賽隊伍",
        count: "隊",
        season: "賽季",
        empty:
          "目前沒有參賽隊伍資訊。"
      },
      games: { todayEyebrow:"今日賽事",calendarEyebrow:"聯賽賽程",matchesEyebrow:"賽季賽事",standingsEyebrow:"賽季積分榜",rankingsEyebrow:"個人成績", title: "比賽結果與賽程", noGames: "本賽季沒有比賽。", upcoming: "預定", finished: "已結束", live: "比賽中", cancelled: "取消", viewDetail: "查看比賽詳情", standingsTitle: "積分榜", noStandings: "本賽季沒有積分榜。", rank: "排名", team: "球隊", played: "場次", wins: "勝", losses: "敗", draws: "和", pct: "勝率", runsFor: "得分", runsAgainst: "失分", runDiff: "得失分差", points: "積分", season: "賽季", allTeams: "所有球隊", allStatus: "所有比賽", rankingTitle: "個人排名", todayTitle: "今日賽事", noTodayGames: "今天沒有比賽。", rankingCategory: "成績項目", noRanking: "本賽季沒有個人成績。", record: "紀錄", player: "選手" },
      staff: { eyebrow:"聯賽工作人員", title: "聯賽工作人員", empty: "目前沒有聯賽工作人員資訊。" },
      news: { eyebrow:"聯賽新聞", title: "聯賽新聞", empty: "目前沒有此聯賽的新聞。", date: "發布日期", issuer: "發布方" },
      roblox: { eyebrow:"Roblox社群", title: "官方 Roblox 社群", description: "加入此聯賽的 Roblox 社群。", button: "前往 Roblox 社群" },

      discord: {
        eyebrow: "DISCORD",
        title: "官方 Discord 伺服器",
        description:
          "本聯賽的營運、聯絡與交流將透過 Discord 伺服器進行。",
        code: "Roblox 聯盟伺服器代碼",
        button: "前往 Discord 伺服器"
      },

      error: {
        title: "找不到聯賽",
        description:
          "指定的聯賽不存在。"
      },

      footer: {
        rights: "保留所有權利。"
      }

    },


    en: {

      nav: {
        games: "Games",
        standings: "Standings",
        schedule: "Schedule",
        leagues: "Leagues",
        about: "About AHBA"
      },

      back:
        "← Back to League Introduction",

      league: {
        label: "LEAGUE"
      },

      information: {
        eyebrow: "INFORMATION",
        title: "League Information",
        matchTime: "Match Time",
        region: "Region",
        teams: "Participating Teams",
        owner: "Owner",
        website: "Official Website"
      },

      teams: {
        eyebrow: "PARTICIPATING TEAMS",
        title: "Participating Teams",
        count: "teams",
        season: "Season",
        empty:
          "No participating team information is available."
      },
      games: { todayEyebrow:"Today's Games",calendarEyebrow:"League Schedule",matchesEyebrow:"Season Matches",standingsEyebrow:"Season Standings",rankingsEyebrow:"Player Rankings", title: "Results & Schedule", noGames: "There are no games for this season.", upcoming: "Upcoming", finished: "Finished", live: "Live", cancelled: "Cancelled", viewDetail: "View match details", standingsTitle: "Standings", noStandings: "No standings are available for this season.", rank: "Rank", team: "Team", played: "GP", wins: "W", losses: "L", draws: "D", pct: "PCT", gb: "GB", runsFor: "RS", runsAgainst: "RA", runDiff: "DIFF", points: "PTS", season: "Season", allTeams: "All teams", allStatus: "All games", rankingTitle: "Player Rankings", todayTitle: "TODAY'S GAMES", noTodayGames: "There are no games scheduled for today.", rankingCategory: "Stat category", noRanking: "No player rankings are available for this season.", record: "Value", player: "Player" },
      staff: { eyebrow:"League Staff", title: "League Staff", empty: "No league staff information is available." },
      news: { eyebrow:"League News", title: "League News", empty: "There is no news for this league yet.", date: "DATE", issuer: "ISSUED BY" },
      roblox: { eyebrow:"Roblox Community", title: "Official Roblox Community", description: "Join the Roblox community for this league.", button: "Visit Roblox Community" },

      discord: {
        eyebrow: "DISCORD",
        title: "Official Discord Server",
        description:
          "League operations, communication, and community activities are conducted through the Discord server.",
        code: "Roblox League Server Code",
        button: "Go to Discord Server"
      },

      error: {
        title: "League Not Found",
        description:
          "The specified league does not exist."
      },

      footer: {
        rights: "All Rights Reserved."
      }

    }

  };


  const supportedLanguages = [
    "ja",
    "ko",
    "zh",
    "en"
  ];


  if (
    !supportedLanguages.includes(
      currentLanguage
    )
  ) {
    currentLanguage = "ja";
  }


  /* =======================================================
     HELPERS
     ======================================================= */

  function $(selector) {
    return document.querySelector(selector);
  }


  function isCurrentSeason(season) {
    if (!season || !season.is_current || season.is_archived) return false;
    const today = new Date().toISOString().slice(0, 10);
    return !season.end_date || String(season.end_date) >= today;
  }

  function escapeHTML(value) {

    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");

  }


  function localized(value) {

    if (
      value &&
      typeof value === "object"
    ) {

      return (
        value[currentLanguage] ??
        value.ja ??
        value.en ??
        value.ko ??
        value.zh ??
        Object.values(value)[0] ??
        ""
      );

    }

    return value ?? "";

  }


    /* =======================================================
     MATCH SCHEDULE
     ======================================================= */

  
  const weekdayTranslations = {
    ja: {
      Monday: "月曜日",
      Tuesday: "火曜日",
      Wednesday: "水曜日",
      Thursday: "木曜日",
      Friday: "金曜日",
      Saturday: "土曜日",
      Sunday: "日曜日"
    },
    ko: {
      Monday: "월요일",
      Tuesday: "화요일",
      Wednesday: "수요일",
      Thursday: "목요일",
      Friday: "금요일",
      Saturday: "토요일",
      Sunday: "일요일"
    },
    zh: {
      Monday: "星期一",
      Tuesday: "星期二",
      Wednesday: "星期三",
      Thursday: "星期四",
      Friday: "星期五",
      Saturday: "星期六",
      Sunday: "星期日"
    },
    en: {
      Monday: "Monday",
      Tuesday: "Tuesday",
      Wednesday: "Wednesday",
      Thursday: "Thursday",
      Friday: "Friday",
      Saturday: "Saturday",
      Sunday: "Sunday"
    }
  };

  const languageTimeZones = {
    ja: { zone: "Asia/Tokyo", locale: "ja-JP" },
    ko: { zone: "Asia/Seoul", locale: "ko-KR" },
    en: { zone: "America/New_York", locale: "en-US" },
    zh: { zone: "Asia/Taipei", locale: "zh-TW" }
  };
  function getViewerTimeZone() {
    return window.AHBA_TIMEZONE?.getTimeZone()
      || Intl.DateTimeFormat().resolvedOptions().timeZone
      || "Asia/Tokyo";
  }

  // 指定タイムゾーンでの日時の各要素を取得
  function getZonedParts(date, timeZone) {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    }).formatToParts(date);

    const result = {};

    parts.forEach(part => {
      if (part.type !== "literal") {
        result[part.type] = Number(part.value);
      }
    });

    return result;
  }

  // 元のタイムゾーンの現地日時をUTCの日時に変換
  function localTimeToUTC(year, month, day, hour, minute, timeZone) {
    const target = Date.UTC(
      year, month - 1, day, hour, minute
    );

    let result = target;

    for (let i = 0; i < 3; i++) {
      const parts = getZonedParts(
        new Date(result),
        timeZone
      );

      const represented = Date.UTC(
        parts.year,
        parts.month - 1,
        parts.day,
        parts.hour,
        parts.minute
      );

      result += target - represented;
    }

    return new Date(result);
  }

  function renderMatchSchedule(league) {
    const container = $("#leagueMatchSchedule");

    if (!container) {
      return;
    }

    const schedule = Array.isArray(league.matchSchedule)
      ? league.matchSchedule
      : [];

    const validSchedule = schedule.filter(item =>
      item &&
      weekdayTranslations.en[item.day] &&
      /^\d{2}:\d{2}$/.test(item.time || "")
    );

    if (!validSchedule.length) {
      container.innerHTML = `
        <div class="match-schedule-empty">--</div>
      `;
      return;
    }

    const languageSettings =
      languageTimeZones[currentLanguage] ||
      languageTimeZones.ja;

    const sourceTimeZone =
      league.timezone || "Asia/Tokyo";

    const targetTimeZone =
      getViewerTimeZone();

    // 月曜日を基準にした1週間を作成
    const weekdays = [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday"
    ];

    const baseMonday = new Date(Date.UTC(2024, 0, 1));

    const days = weekdayTranslations[currentLanguage]
      || weekdayTranslations.ja;

    const scheduleHTML = validSchedule.map(item => {
      const dayIndex = weekdays.indexOf(item.day);
      const [hour, minute] = item.time.split(":").map(Number);

      const sourceDate = new Date(baseMonday);
      sourceDate.setUTCDate(
        sourceDate.getUTCDate() + dayIndex
      );

      const utcDate = localTimeToUTC(
        sourceDate.getUTCFullYear(),
        sourceDate.getUTCMonth() + 1,
        sourceDate.getUTCDate(),
        hour,
        minute,
        sourceTimeZone
      );

      const targetParts = getZonedParts(
        utcDate,
        targetTimeZone
      );

      const targetDate = new Date(Date.UTC(
        targetParts.year,
        targetParts.month - 1,
        targetParts.day
      ));

      const targetDayIndex =
        (targetDate.getUTCDay() + 6) % 7;

      const targetDay = weekdays[targetDayIndex];

      const targetTime =
        new Intl.DateTimeFormat(
          languageSettings.locale,
          {
            timeZone: targetTimeZone,
            hour: "2-digit",
            minute: "2-digit",
            hourCycle: "h23"
          }
        ).format(utcDate);

      return `
        <div class="match-schedule-item">
          <span class="match-schedule-day">
            ${escapeHTML(days[targetDay])}
          </span>

          <span class="match-schedule-time">
            ${escapeHTML(targetTime)}
          </span>
        </div>
      `;
    }).join("");

    const timezone = `
      <div class="match-schedule-timezone">
        ${escapeHTML(targetTimeZone)}
      </div>
    `;

    container.innerHTML =
      scheduleHTML + timezone;
  }


   
  /* =======================================================
     STATIC TRANSLATIONS
     ======================================================= */

  function updateStaticTranslations() {

    const documentLanguages = { ja: "ja", en: "en", ko: "ko", zh: "zh-Hant" };
    document.documentElement.lang = documentLanguages[currentLanguage] || "ja";

    document
      .querySelectorAll(
        "[data-league-i18n]"
      )
      .forEach(element => {

        const key =
          element.dataset.leagueI18n;

        const parts =
          key.split(".");

        let value =
          leagueTranslations[
            currentLanguage
          ];

        for (
          const part of parts
        ) {

          if (
            value &&
            typeof value === "object"
          ) {

            value =
              value[part];

          } else {

            value = null;
            break;

          }

        }

        if (value != null && !element.classList.contains("eyebrow")) {

          element.textContent =
            value;

        }

      });

  }


  /* =======================================================
     GET LEAGUE
     ======================================================= */

  function getLeagueId() {

    const params =
      new URLSearchParams(
        window.location.search
      );

    return params.get("id");

  }


  function getLeague() {

    if (
      typeof ALLIANCE_DATA ===
        "undefined" ||
      !Array.isArray(
        ALLIANCE_DATA.leagues
      )
    ) {

      return null;

    }


    const id =
      getLeagueId();


    return ALLIANCE_DATA.leagues.find(
      league =>
        String(league.id) ===
        String(id)
    ) || null;

  }


  /* =======================================================
     RENDER LEAGUE
     ======================================================= */

  function renderLeague(leagueOverride) {

    updateStaticTranslations();


    const league =
      arguments.length ? leagueOverride : (activeLeague || getLeague());


    const notFound =
      $("#leagueNotFound");


    if (!league) {

      if (notFound) {
        notFound.hidden = false;
      }

      return;

    }


    if (notFound) {
      notFound.hidden = true;
    }


    /* -----------------------------------------------
       BASIC
       ----------------------------------------------- */

    const name =
      localized(league.name);

    const country =
      localized(league.country);

    const region =
      localized(
        league.region ||
        league.country
      );

    const description =
      localized(
        league.description
      );


    $("#leagueName").textContent =
      name || "--";

    $("#leagueCountry").textContent =
      country || "--";

    $("#leagueDescription").textContent =
      description || "--";


    document.title =
      `${name} | Asia HCBB Baseball Alliance`;


    /* -----------------------------------------------
       MATCH TIME
       ----------------------------------------------- */

    renderMatchSchedule(league);
    renderLeagueTodayGames(league);
    renderLeagueGames(league);
    renderLeagueStandings(league);
    renderLeaguePlayerRankings(league);
    renderLeagueNews(league);
    renderLeagueWebsite(league);
    renderRobloxCommunity(league);


    /* -----------------------------------------------
       REGION
       ----------------------------------------------- */

    $("#leagueRegion").textContent =
      region || "--";


    /* -----------------------------------------------
       OWNER
       ----------------------------------------------- */

    $("#leagueOwner").textContent =
      localized(
        league.owner
      ) || "--";


    /* -----------------------------------------------
       TEAMS
       ----------------------------------------------- */

    const allTeams =
      Array.isArray(league.teams)
        ? league.teams
        : [];
    const seasons =
      Array.isArray(league.seasons)
        ? league.seasons
        : [];
    const seasonTeams =
      Array.isArray(league.seasonTeams)
        ? league.seasonTeams
        : [];
    const seasonSelect = $("#leagueSeasonSelect");

    if (seasonSelect) {
      seasonSelect.innerHTML = "";
      seasons.forEach(season => {
        const option = document.createElement("option");
        option.value = season.id;
        option.textContent = localized(season.name) || season.name || "";
        seasonSelect.appendChild(option);
      });
      const seasonFilter = seasonSelect.closest(".league-season-filter");
      if (seasonFilter) seasonFilter.hidden = seasons.length === 0;
      if (seasons.length) {
        if (!seasons.some(season => String(season.id) === String(selectedSeasonId))) {
          const currentSeason = seasons.find(isCurrentSeason);
          selectedSeasonId = String((currentSeason || seasons[0]).id);
        }
        seasonSelect.value = selectedSeasonId;
      }
    }

    const hasSeasonData = seasons.length > 0;
    const teams = selectedSeasonId && hasSeasonData
      ? allTeams.filter(team =>
          seasonTeams.some(link =>
            String(link.team_id) === String(team.id) &&
            String(link.season_id) === String(selectedSeasonId)
          )
        )
      : allTeams;

    const currentSeason = seasons.find(isCurrentSeason);
    const currentSeasonTeams = currentSeason
      ? allTeams.filter(team => seasonTeams.some(link =>
          String(link.team_id) === String(team.id) &&
          String(link.season_id) === String(currentSeason.id)
        ))
      : [];
    const teamCountLabel = leagueTranslations[currentLanguage].teams.count;

    $("#leagueTeamCount").textContent =
      currentLanguage === "en"
        ? `${currentSeasonTeams.length} ${teamCountLabel}`
        : `${currentSeasonTeams.length}${teamCountLabel}`;

    const teamsList = $("#teamsList");
    teamsList.innerHTML = "";

    if (teams.length === 0) {
      teamsList.innerHTML = `
        <div class="empty-result">
          ${escapeHTML(leagueTranslations[currentLanguage].teams.empty)}
        </div>
      `;
    } else {
      teams.forEach((team, index) => {
        const teamName = team.name ?? "";

        teamsList.insertAdjacentHTML(
          "beforeend",
          `
            <a class="team-card league-link" href="team.html?id=${encodeURIComponent(team.id || "")}">
              <div class="team-number">${String(index + 1).padStart(2, "0")}</div>
              <div class="team-main">
                <div class="team-name">${escapeHTML(teamName)}</div>
              </div>
              <div class="league-view"><span>チーム詳細</span><span>→</span></div>
            </a>
          `
        );
      });
    }

    const staffList = $("#leagueStaffList");
    if (staffList) {
      const staff = Array.isArray(league.staff) ? [...league.staff].sort((a,b)=>String(a.role_title||"").localeCompare(String(b.role_title||""),currentLanguage,{sensitivity:"base"}) || String(a.name||"").localeCompare(String(b.name||""),currentLanguage)) : [];
      staffList.innerHTML = staff.length ? staff.map(person => `
        <article class="team-card">
          <div class="team-main">
            <div class="team-name">${escapeHTML(person.name || "")}</div>
            <div class="team-country">${escapeHTML(person.role_title || "")}</div>
            ${person.assignment ? `<p>${escapeHTML(person.assignment)}</p>` : ""}
            ${person.profile ? `<p>${escapeHTML(person.profile)}</p>` : ""}
          </div>
        </article>
      `).join("") : `<div class="empty-result">${escapeHTML(leagueTranslations[currentLanguage].staff.empty)}</div>`;
    }

    /* -----------------------------------------------
       DISCORD
       ----------------------------------------------- */

    const discord =
      league.discord || {};


    const discordLink =
      $("#discordLink");

    const discordCode =
      $("#discordCode");


    if (discordCode) {

      discordCode.textContent =
        league.robloxLeagueServerCode || discord.code || "--";

    }


    if (
      discordLink &&
      discord.url
    ) {

      discordLink.href =
        discord.url;

      discordLink.style.display =
        "inline-flex";

    } else if (
      discordLink
    ) {

      discordLink.style.display =
        "none";

    }

  }


  function renderLeagueWebsite(league) {
    const card = $("#leagueWebsiteCard");
    const link = $("#leagueWebsiteLink");
    if (!card || !link) return;
    let validUrl = "";
    try {
      const parsed = new URL(String(league.websiteUrl || ""));
      if (parsed.protocol === "https:") validUrl = parsed.href;
    } catch {}
    card.hidden = !validUrl;
    if (validUrl) link.href = validUrl;
    else link.removeAttribute("href");
  }

  function renderRobloxCommunity(league) {
    const section = $("#robloxCommunitySection");
    const link = $("#robloxCommunityLink");
    if (!section || !link) return;
    const rawUrl = league.robloxCommunity?.url || "";
    let validUrl = "";
    try {
      const parsed = new URL(rawUrl);
      if (parsed.protocol === "https:" && /(^|\.)roblox\.com$/i.test(parsed.hostname)) validUrl = parsed.href;
    } catch {}
    section.hidden = !validUrl;
    if (validUrl) link.href = validUrl;
  }

  function renderLeagueNews(league) {
    const section = $("#leagueNewsSection");
    const container = $("#leagueNewsList");
    if (!section || !container) return;

    const articles = Array.isArray(league.news) ? league.news : [];
    section.hidden = articles.length === 0;
    container.replaceChildren();

    const labels = leagueTranslations[currentLanguage].news;
    const issuer = localized(league.name) || "AHBA";

    for (const article of articles) {
      const title = localized(article.title) || "";
      const category = localized(article.category) || "INFO";
      const date = String(article.date || "-").replace(/-/g, ".");
      const categoryClass = String(category)
        .toLowerCase()
        .replace(/[^a-z0-9_-]/g, "");

      const card = document.createElement("article");
      card.className = "notice-item notice-title-only";
      card.innerHTML = `
        <div class="notice-list-content">
          <div class="home-news-meta">
            <span class="news-category category-${escapeHTML(categoryClass)}">
              ${escapeHTML(category)}
            </span>
            <span class="home-news-date">
              <span class="news-meta-label">${escapeHTML(labels.date)}</span>
              <strong>${escapeHTML(date)}</strong>
            </span>
            <span class="home-news-issuer">
              <span class="news-meta-label">${escapeHTML(labels.issuer)}</span>
              <strong>${escapeHTML(issuer)}</strong>
            </span>
          </div>
          <a class="notice-title-link" href="./notice.html?id=${encodeURIComponent(article.id || "")}">
            ${escapeHTML(title)}
            <span aria-hidden="true">→</span>
          </a>
        </div>
      `;
      container.appendChild(card);
    }
  }

  function getLeagueDateKey(value, timeZone = getViewerTimeZone()) {
    if (!value) return "";
    const date = value instanceof Date ? value : new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    try {
      const parts = new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(date);
      const part = type => parts.find(item => item.type === type)?.value || "";
      return part("year") + "-" + part("month") + "-" + part("day");
    } catch {
      return date.toISOString().slice(0, 10);
    }
  }

  function renderLeagueTodayGames(league) {
    const section = $("#leagueTodayGamesSection");
    const container = $("#leagueTodayGamesList");
    if (!section || !container) return;
    const seasons = Array.isArray(league.seasons) ? league.seasons : [];
    const currentSeason = seasons.find(isCurrentSeason);
    const games = Array.isArray(league.games) ? league.games : [];
    if (!currentSeason) {
      section.hidden = true;
      return;
    }
    const timeZone = getViewerTimeZone();
    const todayKey = getLeagueDateKey(new Date(), timeZone);
    const labels = leagueTranslations[currentLanguage].games;
    const todayGames = games.filter(game => {
      const status = String(game.status || "scheduled").toLowerCase();
      return String(game.season_id) === String(currentSeason.id)
        && status !== "cancelled"
        && getLeagueDateKey(game.scheduled_at, timeZone) === todayKey;
    }).sort((a, b) => new Date(a.scheduled_at) - new Date(b.scheduled_at));
    section.hidden = false;
    if (!todayGames.length) {
      container.innerHTML = '<div class="league-games-empty">' + escapeHTML(labels.noTodayGames) + '</div>';
      return;
    }
    const locale = (languageTimeZones[currentLanguage] || languageTimeZones.ja).locale;
    container.innerHTML = '<div class="league-game-cards">' + todayGames.map(game => {
      const status = String(game.status || "scheduled").toLowerCase();
      const finished = ["final", "finished", "completed"].includes(status);
      const live = status === "live";
      const statusLabel = live ? labels.live : finished ? labels.finished : labels.upcoming;
      const time = game.scheduled_at ? new Intl.DateTimeFormat(locale, {
        dateStyle: "medium", timeStyle: "short", timeZone
      }).format(new Date(game.scheduled_at)) + " (" + (window.AHBA_TIMEZONE?.getTimeZoneLabel(timeZone) || timeZone) + ")" : "—";
      const score = game.home_score !== null && game.home_score !== undefined && game.away_score !== null && game.away_score !== undefined
        ? game.home_score + " – " + game.away_score : "VS";
      const round = localized(game.detail?.round || game.detail?.roundTitle || "");
      return '<a class="league-game-card league-today-game-card" href="game.html?id=' + encodeURIComponent(game.id) + '">'
        + '<div class="league-game-meta"><time>' + escapeHTML(time) + '</time><span class="league-game-status ' + (finished ? "finished" : live ? "live" : "") + '">' + escapeHTML(statusLabel) + '</span></div>'
        + (round ? '<div class="league-game-card-round">' + escapeHTML(round) + '</div>' : "")
        + (localized(game.detail?.gameLocation || game.detail?.location) ? '<div class="league-game-card-round">📍 ' + escapeHTML(localized(game.detail?.gameLocation || game.detail?.location)) + '</div>' : "")
        + '<div class="league-game-teams"><span>' + escapeHTML(game.home?.name || "—") + '</span><strong class="league-game-score">' + escapeHTML(score) + '</strong><span>' + escapeHTML(game.away?.name || "—") + '</span></div>'
        + '<div class="league-game-detail-link">' + escapeHTML(labels.viewDetail) + ' <span aria-hidden="true">→</span></div></a>';
    }).join("") + '</div>';
  }

  function renderLeagueGames(league) {
    const section = $("#leagueGamesSection");
    const container = $("#leagueGamesList");
    const seasonSelect = $("#leagueGamesSeasonSelect");
    const teamSelect = $("#leagueGamesTeamSelect");
    const statusSelect = $("#leagueGamesStatusSelect");
    if (!section || !container) return;

    const seasons = Array.isArray(league.seasons) ? league.seasons : [];
    section.hidden = seasons.length === 0;
    if (section.hidden) return;
    const labels = leagueTranslations[currentLanguage].games;

    if (seasonSelect) {
      const previous = selectedGamesSeasonId || selectedSeasonId;
      seasonSelect.replaceChildren();
      seasons.forEach(season => {
        const option = document.createElement("option");
        option.value = season.id;
        option.textContent = localized(season.name) || season.name || "";
        seasonSelect.appendChild(option);
      });
      selectedGamesSeasonId = seasons.some(season => String(season.id) === String(previous))
        ? String(previous)
        : String((seasons.find(isCurrentSeason) || seasons[0]).id);
      seasonSelect.value = selectedGamesSeasonId;
    }

    const allGames = Array.isArray(league.games) ? league.games : [];
    const seasonGames = allGames.filter(game => String(game.season_id) === String(selectedGamesSeasonId));
    const teamMap = new Map();
    seasonGames.forEach(game => {
      if (game.home_team_id && game.home?.name) teamMap.set(String(game.home_team_id), game.home.name);
      if (game.away_team_id && game.away?.name) teamMap.set(String(game.away_team_id), game.away.name);
    });
    if (teamSelect) {
      const previousTeam = selectedGamesTeamId;
      teamSelect.replaceChildren();
      const allOption = document.createElement("option");
      allOption.value = "";
      allOption.textContent = labels.allTeams;
      teamSelect.appendChild(allOption);
      Array.from(teamMap.entries()).sort((a,b) => String(a[1]).localeCompare(String(b[1]))).forEach(([id,name]) => {
        const option = document.createElement("option");
        option.value = id;
        option.textContent = name;
        teamSelect.appendChild(option);
      });
      selectedGamesTeamId = teamMap.has(String(previousTeam)) ? String(previousTeam) : "";
      teamSelect.value = selectedGamesTeamId;
      teamSelect.disabled = teamMap.size === 0;
    }
    if (statusSelect) {
      const previousStatus = selectedGamesStatus;
      statusSelect.replaceChildren();
      [["",labels.allStatus],["upcoming",labels.upcoming],["finished",labels.finished],["live",labels.live],["cancelled",labels.cancelled]].forEach(([value,label]) => {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = label;
        statusSelect.appendChild(option);
      });
      selectedGamesStatus = ["","upcoming","finished","live","cancelled"].includes(previousStatus) ? previousStatus : "";
      statusSelect.value = selectedGamesStatus;
    }

    let games = seasonGames.filter(game => {
      if (selectedGamesTeamId && String(game.home_team_id) !== selectedGamesTeamId && String(game.away_team_id) !== selectedGamesTeamId) return false;
      const status = String(game.status || "scheduled").toLowerCase();
      if (selectedGamesStatus === "finished" && !["final","finished","completed"].includes(status)) return false;
      if (selectedGamesStatus === "upcoming" && ["final","finished","completed","cancelled","live"].includes(status)) return false;
      if (selectedGamesStatus === "live" && status !== "live") return false;
      if (selectedGamesStatus === "cancelled" && status !== "cancelled") return false;
      return true;
    }).sort((a,b) => new Date(a.scheduled_at) - new Date(b.scheduled_at));

    if (!games.length) {
      container.innerHTML = '<div class="league-games-empty">' + escapeHTML(labels.noGames) + '</div>';
      return;
    }

    const languageSettings = languageTimeZones[currentLanguage] || languageTimeZones.ja;
    const targetTimeZone = getViewerTimeZone();
    container.innerHTML = '<div class="league-game-cards">' + games.map(game => {
      const status = String(game.status || "scheduled").toLowerCase();
      const finished = ["final","finished","completed"].includes(status);
      const live = status === "live";
      const cancelled = status === "cancelled";
      const statusLabel = cancelled ? labels.cancelled : live ? labels.live : finished ? labels.finished : labels.upcoming;
      const time = game.scheduled_at ? new Intl.DateTimeFormat(languageSettings.locale, {
        dateStyle:"medium",timeStyle:"short",timeZone:targetTimeZone
      }).format(new Date(game.scheduled_at)) + " (" + (window.AHBA_TIMEZONE?.getTimeZoneLabel(targetTimeZone) || targetTimeZone) + ")" : "—";
      const score = game.home_score !== null && game.home_score !== undefined && game.away_score !== null && game.away_score !== undefined
        ? game.home_score + " – " + game.away_score : "VS";
      const round = localized(game.detail?.round || game.detail?.roundTitle || "");
      return '<a class="league-game-card" href="game.html?id=' + encodeURIComponent(game.id) + '">' +
        '<div class="league-game-meta"><time>' + escapeHTML(time) + '</time><span class="league-game-status ' + (finished ? "finished" : "") + '">' + escapeHTML(statusLabel) + '</span></div>' +
        (round ? '<div class="league-game-card-round">' + escapeHTML(round) + '</div>' : "") +
        (localized(game.detail?.gameLocation || game.detail?.location) ? '<div class="league-game-card-round">📍 ' + escapeHTML(localized(game.detail?.gameLocation || game.detail?.location)) + '</div>' : "") +
        '<div class="league-game-teams"><span>' + escapeHTML(game.home?.name || "—") + '</span><strong class="league-game-score">' + escapeHTML(score) + '</strong><span>' + escapeHTML(game.away?.name || "—") + '</span></div>' +
        '<div class="league-game-detail-link">' + escapeHTML(labels.viewDetail) + ' <span aria-hidden="true">→</span></div></a>';
    }).join("") + '</div>';
  }


  async function renderLeagueStandings(league) {
    const section = $("#leagueStandingsSection");
    const container = $("#leagueStandingsContent");
    const seasonSelect = $("#leagueStandingsSeasonSelect");
    if (!section || !container) return;
    const seasons = Array.isArray(league.seasons) ? league.seasons : [];
    if (!seasons.length) { section.hidden = true; return; }
    section.hidden = false;
    if (seasonSelect) {
      const previous = selectedStandingsSeasonId || selectedSeasonId;
      seasonSelect.replaceChildren();
      seasons.forEach(season => {
        const option = document.createElement("option");
        option.value = season.id;
        option.textContent = localized(season.name) || season.name || "";
        seasonSelect.appendChild(option);
      });
      selectedStandingsSeasonId = seasons.some(season => String(season.id) === String(previous))
        ? String(previous)
        : String((seasons.find(isCurrentSeason) || seasons[0]).id);
      seasonSelect.value = selectedStandingsSeasonId;
    }
    const seasonId = selectedStandingsSeasonId;
    container.innerHTML = '<div class="league-games-empty">...</div>';
    try {
      const selectedSeason = seasons.find(item => String(item.id) === String(seasonId));
      let rows = [];
      let method = league.ranking_method || "win_pct";
      if (selectedSeason?.standings_mode === "manual") {
        rows = (Array.isArray(selectedSeason.manual_standings) ? selectedSeason.manual_standings : []).map(item => {
          const played=Number(item.played||0),wins=Number(item.wins||0),losses=Number(item.losses||0),draws=Number(item.draws||0);
          const runsFor=Number(item.runs_for||0),runsAgainst=Number(item.runs_against||0);
          return {team_name:item.team_name||item.name||"—",played,wins,losses,draws,win_pct:item.win_pct!==undefined?Number(item.win_pct||0):(wins+losses?wins/(wins+losses):0),runs_for:runsFor,runs_against:runsAgainst,run_diff:runsFor-runsAgainst,points:Number(item.points||0)};
        });
      } else {
        const params = new URLSearchParams({
          select:"season_id,league_id,team_id,team_name,played,wins,losses,draws,win_pct,runs_for,runs_against,run_diff,points,ranking_method",
          league_id:"eq." + league.id,
          season_id:"eq." + seasonId
        });
        const response = await fetch(SUPABASE_URL + "/rest/v1/ahba_event_standings?" + params.toString(), {
          headers:{apikey:SUPABASE_PUBLISHABLE_KEY,Authorization:"Bearer " + SUPABASE_PUBLISHABLE_KEY}
        });
        if (!response.ok) throw new Error("HTTP " + response.status);
        rows = await response.json();
        method = rows[0]?.ranking_method || method;
      }
      if (String(selectedStandingsSeasonId) !== String(seasonId)) return;
      const labels = leagueTranslations[currentLanguage].games;
      if (!Array.isArray(rows) || !rows.length) {
        container.innerHTML = '<div class="league-games-empty">' + escapeHTML(labels.noStandings) + '</div>';
        return;
      }
      rows.sort((a,b) => {
        const av = method === "points" ? Number(a.points||0) : Number(a.win_pct||0);
        const bv = method === "points" ? Number(b.points||0) : Number(b.win_pct||0);
        return bv-av || Number(b.run_diff||0)-Number(a.run_diff||0) || Number(b.runs_for||0)-Number(a.runs_for||0);
      });
      const leader=rows[0];
      const seasonGames=(Array.isArray(league.games)?league.games:[]).filter(game=>String(game.season_id||game.seasonId||"")===String(seasonId));
      const remainingFor=teamId=>seasonGames.filter(game=>{
        const status=String(game.status||"").toLowerCase();
        const finished=["finished","completed","complete","final","finalized","cancelled","canceled","中止"].includes(status);
        return !finished && (String(game.home_team_id||"")===String(teamId)||String(game.away_team_id||"")===String(teamId));
      }).length;
      const second=rows[1]||null;
      const plannedGames=Number(selectedSeason?.games_per_team||0);
      const secondRemaining=plannedGames>0
        ? Math.max(0,plannedGames-Number(second?.played||0))
        : (second?remainingFor(second.team_id):0);
      const hasScheduleData=seasonGames.length>0;
      const magicNumber=(method!=="points"&&second&&(plannedGames>0||hasScheduleData))
        ? Number(second.wins||0)+secondRemaining+1-Number(leader.wins||0)
        : null;
      const champion=magicNumber!==null&&magicNumber<=0;
      const headers = [labels.rank,labels.team,labels.played,labels.wins,labels.losses,labels.draws,labels.pct,labels.gb,labels.runsFor,labels.runsAgainst,labels.runDiff];
      if (method === "points") headers.push(labels.points);
      container.innerHTML = (magicNumber!==null ? '<div class="league-standings-status">'+(champion?'<span class="league-standings-champion">🏆 '+escapeHTML(labels.champion||"優勝")+'</span>':'<span class="league-standings-magic">M '+escapeHTML(String(magicNumber))+'</span>')+'</div>' : '') +
        '<div class="league-standings-table-wrap"><table class="league-standings-table"><thead><tr>' +
        headers.map(label => '<th>' + escapeHTML(label) + '</th>').join("") +
        '</tr></thead><tbody>' + rows.map((row,index) => {
          const pct = Number(row.win_pct||0);
          const gamesBehind=((Number(leader.wins||0)-Number(row.wins||0))+(Number(row.losses||0)-Number(leader.losses||0)))/2;
          const values = [index+1,row.team_name||"—",Number(row.played||0),Number(row.wins||0),Number(row.losses||0),Number(row.draws||0),pct<=1?pct.toFixed(3).replace(/^0/,""):pct.toFixed(3),index===0?"-":gamesBehind.toFixed(1),Number(row.runs_for||0),Number(row.runs_against||0),Number(row.run_diff||0)];
          if (method === "points") values.push(Number(row.points||0));
          return '<tr>' + values.map((value,i) => i===1 ? '<th scope="row">'+escapeHTML(value)+'</th>' : '<td>'+escapeHTML(value)+'</td>').join("") + '</tr>';
        }).join("") + '</tbody></table></div>';
    } catch(error) {
      console.warn("League standings could not be loaded:",error);
      if (String(selectedStandingsSeasonId)===String(seasonId)) container.innerHTML='<div class="league-games-empty">'+escapeHTML(leagueTranslations[currentLanguage].games.noStandings)+'</div>';
    }
  }

  function rankingCategoryDisplayName(category) {
    let labels = {};
    if (category?.label && typeof category.label === "object") labels = category.label;
    else if (typeof category?.label === "string") {
      try { const parsed = JSON.parse(category.label); if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) labels = parsed; else labels = { ja: category.label }; }
      catch (_) { labels = { ja: category.label }; }
    }
    return localized(labels) || labels.ja || labels.en || category?.label || "";
  }

  async function renderLeaguePlayerRankings(league) {
    const section = $("#leaguePlayerRankingsSection");
    const container = $("#leaguePlayerRankingsContent");
    const seasonSelect = $("#leaguePlayerRankingsSeasonSelect");
    const categorySelect = $("#leaguePlayerRankingsCategorySelect");
    if (!section || !container || !seasonSelect || !categorySelect) return;
    const seasons = Array.isArray(league.seasons) ? league.seasons : [];
    if (!seasons.length) { section.hidden = true; return; }
    section.hidden = false;
    const previousSeason = selectedRankingSeasonId || selectedSeasonId;
    seasonSelect.replaceChildren();
    seasons.forEach(season => {
      const option=document.createElement("option");
      option.value=season.id;
      option.textContent=localized(season.name)||season.name||"";
      seasonSelect.appendChild(option);
    });
    selectedRankingSeasonId = seasons.some(season=>String(season.id)===String(previousSeason))
      ? String(previousSeason) : String((seasons.find(isCurrentSeason)||seasons[0]).id);
    seasonSelect.value=selectedRankingSeasonId;
    const requestId=++leagueRankingRequest;
    const labels=leagueTranslations[currentLanguage].games;
    container.innerHTML='<div class="league-games-empty">...</div>';
    try {
      const categoryParams=new URLSearchParams({
        select:"id,season_id,label,sort_order,display_limit,decimal_places,value_suffix",
        season_id:"eq."+selectedRankingSeasonId,
        enabled:"eq.true",
        order:"sort_order.asc"
      });
      const categoryResponse=await fetch(SUPABASE_URL+"/rest/v1/ranking_categories?"+categoryParams.toString(),{
        headers:{apikey:SUPABASE_PUBLISHABLE_KEY,Authorization:"Bearer "+SUPABASE_PUBLISHABLE_KEY}
      });
      if(!categoryResponse.ok) throw new Error("Categories HTTP "+categoryResponse.status);
      const categories=await categoryResponse.json();
      if(requestId!==leagueRankingRequest) return;
      categorySelect.replaceChildren();
      categories.forEach(category=>{
        const option=document.createElement("option");
        option.value=category.id;
        option.textContent=rankingCategoryDisplayName(category);
        categorySelect.appendChild(option);
      });
      selectedRankingCategoryId=categories.some(item=>String(item.id)===String(selectedRankingCategoryId))
        ? String(selectedRankingCategoryId) : String(categories[0]?.id||"");
      categorySelect.value=selectedRankingCategoryId;
      categorySelect.disabled=!categories.length;
      if(!categories.length){
        container.innerHTML='<div class="league-games-empty">'+escapeHTML(labels.noRanking)+'</div>';
        return;
      }
      const category=categories.find(item=>String(item.id)===selectedRankingCategoryId);
      const rankingParams=new URLSearchParams({
        select:"player_id,player_name,team_id,value,rank_order,teams(name),players(display_name)",
        category_id:"eq."+selectedRankingCategoryId,
        order:"rank_order.asc,value.desc",
        limit:String(Math.max(1,Math.min(100,Number(category.display_limit||10))))
      });
      const rankingResponse=await fetch(SUPABASE_URL+"/rest/v1/player_rankings?"+rankingParams.toString(),{
        headers:{apikey:SUPABASE_PUBLISHABLE_KEY,Authorization:"Bearer "+SUPABASE_PUBLISHABLE_KEY}
      });
      if(!rankingResponse.ok) throw new Error("Rankings HTTP "+rankingResponse.status);
      const rows=await rankingResponse.json();
      if(requestId!==leagueRankingRequest) return;
      if(!Array.isArray(rows)||!rows.length){
        container.innerHTML='<div class="league-games-empty">'+escapeHTML(labels.noRanking)+'</div>';
        return;
      }
      const decimals=Math.max(0,Math.min(6,Number(category.decimal_places||0)));
      const suffix=category.value_suffix||"";
      container.innerHTML='<div class="league-standings-table-wrap"><table class="league-standings-table league-player-rankings-table"><thead><tr><th>'+escapeHTML(labels.rank)+'</th><th>'+escapeHTML(currentLanguage==="ja"?"選手":currentLanguage==="ko"?"선수":currentLanguage==="zh"?"選手":"Player")+'</th><th>'+escapeHTML(labels.team)+'</th><th>'+escapeHTML(labels.record)+'</th></tr></thead><tbody>'+
        rows.map(row=>{
          const player=row.players?.display_name||row.player_name||"—";
          const value=Number(row.value);
          const formatted=Number.isFinite(value)?value.toFixed(decimals)+suffix:"—";
          return '<tr><td>'+escapeHTML(row.rank_order)+'</td><th scope="row">'+escapeHTML(player)+'</th><td>'+escapeHTML(row.teams?.name||"—")+'</td><td>'+escapeHTML(formatted)+'</td></tr>';
        }).join("")+'</tbody></table></div>';
    } catch(error) {
      if(requestId!==leagueRankingRequest) return;
      console.warn("League player rankings could not be loaded:",error);
      container.innerHTML='<div class="league-games-empty">'+escapeHTML(labels.noRanking)+'</div>';
    }
  }

  async function loadPublicLeague() {
    const id = getLeagueId();
    if (!id) { renderLeague(); return; }
    try {
      const params = new URLSearchParams({ select: "id,name,short_name,region,description,public_info,is_published,ranking_method", id: `eq.${id}`, is_published: "eq.true", limit: "1" });
      const response = await fetch(`${SUPABASE_URL}/rest/v1/leagues?${params.toString()}`, {
        headers: { apikey: SUPABASE_PUBLISHABLE_KEY, Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}` }
      });
      if (!response.ok) throw new Error(`Supabase league request failed: ${response.status}`);
      const rows = await response.json();
      if (!rows.length) { activeLeague = null; renderLeague(null); return; }
      const row = rows[0], fallback = getLeague() || {};
      const info = row.public_info && typeof row.public_info === "object" ? row.public_info : {};
      const teamParams = new URLSearchParams({ select: "id,league_id,name,short_name,overview,overview_translations,discord_url,is_active", league_id: `eq.${id}`, order: "name.asc" });
      const teamResponse = await fetch(`${SUPABASE_URL}/rest/v1/teams?${teamParams.toString()}`, {
        headers: { apikey: SUPABASE_PUBLISHABLE_KEY, Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}` }
      });
      if (!teamResponse.ok) throw new Error(`Supabase teams request failed: ${teamResponse.status}`);
      const teamRows = await teamResponse.json();
      const seasonParams = new URLSearchParams({
        select: "id,name,is_current,is_archived,start_date,end_date,standings_mode,manual_standings,games_per_team",
        league_id: `eq.${id}`,
        is_published: "eq.true",
        order: "start_date.desc"
      });
      const seasonResponse = await fetch(`${SUPABASE_URL}/rest/v1/seasons?${seasonParams.toString()}`, {
        headers: { apikey: SUPABASE_PUBLISHABLE_KEY, Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}` }
      });
      if (!seasonResponse.ok) throw new Error(`Supabase seasons request failed: ${seasonResponse.status}`);
      const seasonRows = await seasonResponse.json();
      let seasonTeamRows = [];
      if (seasonRows.length) {
        const seasonIds = seasonRows.map(season => season.id).join(",");
        const membershipParams = new URLSearchParams({
          select: "season_id,team_id",
          season_id: `in.(${seasonIds})`
        });
        const membershipResponse = await fetch(`${SUPABASE_URL}/rest/v1/season_teams?${membershipParams.toString()}`, {
          headers: { apikey: SUPABASE_PUBLISHABLE_KEY, Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}` }
        });
        if (!membershipResponse.ok) throw new Error(`Supabase season teams request failed: ${membershipResponse.status}`);
        seasonTeamRows = await membershipResponse.json();
      }
      let gameRows = [];
      if (seasonRows.length) {
        const seasonIds = seasonRows.map(season => season.id).join(",");
        const gameParams = new URLSearchParams({
          select: "id,season_id,home_team_id,away_team_id,scheduled_at,status,home_score,away_score,detail,home:teams!games_home_team_id_fkey(id,name),away:teams!games_away_team_id_fkey(id,name)",
          league_id: `eq.${id}`,
          season_id: `in.(${seasonIds})`,
          order: "scheduled_at.asc.nullslast"
        });
        let gameResponse = await fetch(`${SUPABASE_URL}/rest/v1/games?${gameParams.toString()}`, {
          headers: { apikey: SUPABASE_PUBLISHABLE_KEY, Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}` }
        });
        if (!gameResponse.ok && gameResponse.status === 400) {
          gameParams.set("select", gameParams.get("select").replace(",detail,", ","));
          gameResponse = await fetch(`${SUPABASE_URL}/rest/v1/games?${gameParams.toString()}`, {
            headers: { apikey: SUPABASE_PUBLISHABLE_KEY, Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}` }
          });
        }
        if (!gameResponse.ok) throw new Error(`Supabase league games request failed: ${gameResponse.status}`);
        gameRows = (await gameResponse.json()).filter(game => game.detail?._ahba_hidden !== true);
      }
      const staffParams = new URLSearchParams({ select: "id,name,role_title,assignment,profile,season_id", league_id: `eq.${id}`, is_active: "eq.true", order: "sort_order.asc,name.asc" });
      const staffResponse = await fetch(`${SUPABASE_URL}/rest/v1/league_staff?${staffParams.toString()}`, {
        headers: { apikey: SUPABASE_PUBLISHABLE_KEY, Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}` }
      });
      if (!staffResponse.ok) throw new Error(`Supabase league staff request failed: ${staffResponse.status}`);
      const staffRows = await staffResponse.json();
      const discord = info.discord && typeof info.discord === "object" ? info.discord : {};
      const robloxCommunity = info.robloxCommunity && typeof info.robloxCommunity === "object" ? info.robloxCommunity : {};
      let newsRows = [];
      try {
        const newsParams = new URLSearchParams({
          select: "id,date,category,title,body,images,created_at",
          published: "eq.true",
          "issuer->>id": `eq.${id}`,
          order: "date.desc,created_at.desc"
        });
        const newsResponse = await fetch(`${SUPABASE_URL}/rest/v1/news_articles?${newsParams.toString()}`, {
          headers: { apikey: SUPABASE_PUBLISHABLE_KEY, Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}` }
        });
        if (!newsResponse.ok) throw new Error(`Supabase league news request failed: ${newsResponse.status}`);
        newsRows = await newsResponse.json();
      } catch (newsError) {
        console.warn("League news could not be loaded:", newsError);
      }
      const league = {
        ...fallback, id: row.id,
        ranking_method: row.ranking_method || fallback.ranking_method || "win_pct",
        name: Object.keys(info).length ? (row.name || fallback.name || row.id) : (fallback.name || row.name || row.id),
        country: info.country || fallback.country || row.region || "",
        region: row.region || fallback.region || "",
        description: info.description && typeof info.description === "object"
          ? info.description
          : (row.description || fallback.description || ""),
        timezone: info.timezone || fallback.timezone || "Asia/Tokyo",
        matchSchedule: Array.isArray(info.matchSchedule) ? info.matchSchedule : (fallback.matchSchedule || []),
        owner: info.owner || fallback.owner || "",
        websiteUrl: info.websiteUrl || info.website_url || fallback.websiteUrl || "",
        robloxLeagueServerCode: info.robloxLeagueServerCode || info.discord?.code || fallback.robloxLeagueServerCode || "",
        discord: { ...(fallback.discord || {}), ...discord },
        robloxCommunity: { ...(fallback.robloxCommunity || {}), ...robloxCommunity },
        news: newsRows || [],
        teams: teamRows.length ? teamRows.map(team => ({ id: team.id, name: team.name, country: info.country || fallback.country || "", shortName: team.short_name, overview: team.overview, overviewTranslations: team.overview_translations, discordUrl: team.discord_url })) : (fallback.teams || []),
        seasons: seasonRows || [],
        seasonTeams: seasonTeamRows || [],
        games: gameRows || [],
        staff: staffRows || []
      };
      activeLeague = league;
      const currentSeason = seasonRows.find(isCurrentSeason);
      selectedSeasonId = seasonRows.length ? String((currentSeason || seasonRows[0]).id) : "";
      renderLeague(league);
    } catch (error) {
      activeLeague = null;
      console.warn("Public league detail could not be loaded; using legacy data:", error);
      renderLeague();
    }
  }


  const leagueGamesSeasonSelect = $("#leagueGamesSeasonSelect");
  if (leagueGamesSeasonSelect) leagueGamesSeasonSelect.addEventListener("change", () => { selectedGamesSeasonId = leagueGamesSeasonSelect.value; selectedGamesTeamId = ""; if (activeLeague) renderLeagueGames(activeLeague); });
  const leagueGamesTeamSelect = $("#leagueGamesTeamSelect");
  if (leagueGamesTeamSelect) leagueGamesTeamSelect.addEventListener("change", () => { selectedGamesTeamId = leagueGamesTeamSelect.value; if (activeLeague) renderLeagueGames(activeLeague); });
  const leagueGamesStatusSelect = $("#leagueGamesStatusSelect");
  if (leagueGamesStatusSelect) leagueGamesStatusSelect.addEventListener("change", () => { selectedGamesStatus = leagueGamesStatusSelect.value; if (activeLeague) renderLeagueGames(activeLeague); });
  const leagueStandingsSeasonSelect = $("#leagueStandingsSeasonSelect");
  if (leagueStandingsSeasonSelect) leagueStandingsSeasonSelect.addEventListener("change", () => { selectedStandingsSeasonId = leagueStandingsSeasonSelect.value; if (activeLeague) renderLeagueStandings(activeLeague); });
  const leaguePlayerRankingsSeasonSelect = $("#leaguePlayerRankingsSeasonSelect");
  if (leaguePlayerRankingsSeasonSelect) leaguePlayerRankingsSeasonSelect.addEventListener("change", () => { selectedRankingSeasonId = leaguePlayerRankingsSeasonSelect.value; selectedRankingCategoryId = ""; if (activeLeague) renderLeaguePlayerRankings(activeLeague); });
  const leaguePlayerRankingsCategorySelect = $("#leaguePlayerRankingsCategorySelect");
  if (leaguePlayerRankingsCategorySelect) leaguePlayerRankingsCategorySelect.addEventListener("change", () => { selectedRankingCategoryId = leaguePlayerRankingsCategorySelect.value; if (activeLeague) renderLeaguePlayerRankings(activeLeague); });

  const leagueSeasonSelect = $("#leagueSeasonSelect");
  if (leagueSeasonSelect) {
    leagueSeasonSelect.addEventListener("change", () => {
      selectedSeasonId = leagueSeasonSelect.value;
      renderLeague();
    });
  }

  window.addEventListener("ahba-timezone-change", () => {
    if (activeLeague) renderLeague(activeLeague);
  });

  /* =======================================================
     LANGUAGE SWITCH
     ======================================================= */

  document.addEventListener(
    "click",
    function (event) {

      const button =
        event.target.closest(
          "[data-lang]"
        );


      if (!button) {
        return;
      }


      const language =
        button.dataset.lang;


      if (
        !supportedLanguages.includes(
          language
        )
      ) {
        return;
      }


      currentLanguage =
        language;


      localStorage.setItem(
        "asiaHCBBLanguage",
        currentLanguage
      );

      window.dispatchEvent(
        new Event("ahba-language-change")
      );

      if (window.refreshAHBAHeader) {
        window.refreshAHBAHeader();
      }

      updateStaticTranslations();

      renderLeague();


      document
        .querySelectorAll(
          "[data-lang]"
        )
        .forEach(
          button => {

            button.classList.toggle(
              "active",
              button.dataset.lang ===
              currentLanguage
            );

          }
        );

    }
  );


  /* =======================================================
     START
     ======================================================= */

  document.addEventListener(
    "DOMContentLoaded",
    function () {

      updateStaticTranslations();

      loadPublicLeague();
      window.setInterval(() => {
        if (document.visibilityState === "visible") loadPublicLeague();
      }, 60000);
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") loadPublicLeague();
      });

      document
        .querySelectorAll(
          "[data-lang]"
        )
        .forEach(
          button => {

            button.classList.toggle(
              "active",
              button.dataset.lang ===
              currentLanguage
            );

          }
        );

    }
  );

})();
