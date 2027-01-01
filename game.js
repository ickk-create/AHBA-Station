/* =========================================================
   Asia HCBB Baseball Alliance
   game.js
   ========================================================= */

(function () {

  "use strict";

  const SUPABASE_URL = "https://lirtzfvxyejztnqtojor.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_hAu9Emc4Zh-YX0CPf7PwTQ_RW_tK9oe";
  let databaseGame = null;


  /* =======================================================
     LANGUAGE
     ======================================================= */

  const translations = {

    ja: {

      nav: {
        games: "試合結果",
        standings: "順位表",
        schedule: "試合日程",
        leagues: "参加リーグ",
        about: "AHBAについて"
      },

      game: {
        back: "← 試合一覧へ戻る",

        eyebrow: "GAME DETAILS",

        scoreboardEyebrow: "SCOREBOARD",
        scoreboard: "スコアボード",
        forfeit: "没収試合",

        pitchingEyebrow: "PITCHING",
        pitching: "責任投手",
        battery: "バッテリー",

        homeRunsEyebrow: "HOME RUNS",
        homeRuns: "ホームラン",

        notesEyebrow: "GAME NOTES",
        notes: "試合メモ",

        win: "勝利投手",
        loss: "敗戦投手",
        save: "セーブ",
        holds: "ホールド",

        lineup: "打順・ベンチ入り",
        home: "ホーム",
        away: "ビジター",
        starters: "STARTING LINEUP",
        bench: "BENCH",
        dh: "DH制",
        noDh: "DHなし",
        showPositions: "守備位置を表示",
        hidePositions: "守備位置を非表示",

        inning: "回",

        noData: "記録なし",

        notFound: "試合が見つかりません",
        notFoundDescription:
          "指定された試合は存在しません。",

        return: "試合一覧へ戻る",

        international: "国際試合",
        friendly: "親善試合",
        tournament: "大会",
        ahba: "AHBA公式試合",

        pitcher: "投手",
        catcher: "捕手",
        probableStarters: "予告先発"
      },

      footer: {
        copyright:
          "© Asia HCBB Baseball Alliance"
      }

    },


    ko: {

      nav: {
        games: "경기 결과",
        standings: "순위표",
        schedule: "경기 일정",
        leagues: "리그 소개",
        about: "AHBA 소개"
      },

      game: {
        back: "← 경기 목록으로 돌아가기",

        eyebrow: "GAME DETAILS",

        scoreboardEyebrow: "SCOREBOARD",
        scoreboard: "스코어보드",
        forfeit: "몰수 경기",

        pitchingEyebrow: "PITCHING",
        pitching: "책임 투수",
        battery: "배터리",

        homeRunsEyebrow: "HOME RUNS",
        homeRuns: "홈런",

        notesEyebrow: "GAME NOTES",
        notes: "경기 메모",

        win: "승리 투수",
        loss: "패전 투수",
        save: "세이브",
        holds: "홀드",

        lineup: "타순 및 벤치 명단",
        home: "홈",
        away: "원정",
        starters: "선발 라인업",
        bench: "벤치",
        dh: "지명타자제",
        noDh: "지명타자제 없음",
        showPositions: "수비 위치 표시",
        hidePositions: "수비 위치 숨기기",

        inning: "회",

        noData: "기록 없음",

        notFound: "경기를 찾을 수 없습니다",
        notFoundDescription:
          "지정된 경기가 존재하지 않습니다.",

        return: "경기 목록으로 돌아가기",

        international: "국제 경기",
        friendly: "친선 경기",
        tournament: "대회",
        ahba: "AHBA 공식 경기",

        pitcher: "투수",
        catcher: "포수",
        probableStarters: "예고 선발"
      },

      footer: {
        copyright:
          "© Asia HCBB Baseball Alliance"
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

      game: {
        back: "← Back to Games",

        eyebrow: "GAME DETAILS",

        scoreboardEyebrow: "SCOREBOARD",
        scoreboard: "Scoreboard",
        forfeit: "Forfeit",

        pitchingEyebrow: "PITCHING",
        pitching: "Pitching Decisions",
        battery: "Battery",

        homeRunsEyebrow: "HOME RUNS",
        homeRuns: "Home Runs",

        notesEyebrow: "GAME NOTES",
        notes: "Game Notes",

        win: "Winning Pitcher",
        loss: "Losing Pitcher",
        save: "Save",
        holds: "Holds",

        lineup: "Batting Lineup & Bench",
        home: "Home",
        away: "Away",
        starters: "STARTING LINEUP",
        bench: "BENCH",
        dh: "DH",
        noDh: "No DH",
        showPositions: "Show Positions",
        hidePositions: "Hide Positions",
         
        inning: "th",

        noData: "No record",

        notFound: "Game Not Found",
        notFoundDescription:
          "The requested game does not exist.",

        return: "Back to Games",

        international: "International",
        friendly: "Friendly",
        tournament: "Tournament",
        ahba: "AHBA Official Game",

        pitcher: "Pitcher",
        catcher: "Catcher",
        probableStarters: "Probable Pitchers"
      },

      footer: {
        copyright:
          "© Asia HCBB Baseball Alliance"
      }

    },


    zh: {

      nav: {
        games: "比賽結果",
        standings: "積分榜",
        schedule: "比賽日程",
        leagues: "聯賽介紹",
        about: "關於AHBA"
      },

      game: {
        back: "← 返回比賽列表",

        eyebrow: "GAME DETAILS",

        scoreboardEyebrow: "SCOREBOARD",
        scoreboard: "記分板",
        forfeit: "棄權賽",

        pitchingEyebrow: "PITCHING",
        pitching: "責任投手",
        battery: "投捕搭檔",

        homeRunsEyebrow: "HOME RUNS",
        homeRuns: "本壘打",

        notesEyebrow: "GAME NOTES",
        notes: "比賽備註",

        win: "勝投",
        loss: "敗投",
        save: "救援成功",
        holds: "中繼成功",

        lineup: "打序與板凳名單",
        home: "主場",
        away: "客場",
        starters: "先發打線",
        bench: "板凳名單",
        dh: "指定打擊制",
        noDh: "無指定打擊制",
        showPositions: "顯示守備位置",
        hidePositions: "隱藏守備位置",
         
        inning: "局",

        noData: "暫無記錄",

        notFound: "找不到比賽",
        notFoundDescription:
          "指定的比賽不存在。",

        return: "返回比賽列表",

        international: "國際比賽",
        friendly: "友誼賽",
        tournament: "賽事",
        ahba: "AHBA官方比賽",

        pitcher: "投手",
        catcher: "捕手",
        probableStarters: "預告先發"
      },

      footer: {
        copyright:
          "© Asia HCBB Baseball Alliance"
      }

    }

  };


  /* =======================================================
     LANGUAGE STATE
     ======================================================= */

  let currentLanguage =
    localStorage.getItem("asiaHCBBLanguage") || "ja";


  if (!translations[currentLanguage]) {
    currentLanguage = "ja";
  }


  /* =======================================================
     TIME ZONES
     ======================================================= */

  const languageLocales = {
    ja: "ja-JP",
    ko: "ko-KR",
    en: "en-US",
    zh: "zh-TW"
  };

  let currentZone = window.AHBA_TIMEZONE?.getTimeZone()
    || Intl.DateTimeFormat().resolvedOptions().timeZone
    || "Asia/Tokyo";



  /* =======================================================
     HELPERS
     ======================================================= */

  function $(selector) {
    return document.querySelector(selector);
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
        Object.values(value)[0] ??
        ""
      );

    }

    return value ?? "";

  }


  function t(key) {

    const parts = key.split(".");

    let value =
      translations[currentLanguage];

    for (const part of parts) {

      if (
        value &&
        Object.prototype.hasOwnProperty.call(
          value,
          part
        )
      ) {

        value = value[part];

      } else {

        return key;

      }

    }

    return value;

  }


  /* =======================================================
     DATE
     ======================================================= */

  function formatDate(value) {

    if (!value) {
      return "--";
    }


    const date =
      new Date(value);


    if (Number.isNaN(date.getTime())) {
      return value;
    }


    const locale = languageLocales[currentLanguage] || "ja-JP";
    currentZone = window.AHBA_TIMEZONE?.getTimeZone() || currentZone;

    try {

      const formatted = new Intl.DateTimeFormat(
        locale,
        {
          timeZone: currentZone,
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          weekday: "short",
          hour: "2-digit",
          minute: "2-digit"
        }
      ).format(date);
      const zoneLabel = window.AHBA_TIMEZONE?.getTimeZoneLabel(currentZone) || currentZone;
      return formatted + " (" + zoneLabel + ")";

    } catch {

      return date.toLocaleString();

    }

  }


  /* =======================================================
     GAME ID
     ======================================================= */

  function getGameId() {

    const params =
      new URLSearchParams(
        window.location.search
      );

    return params.get("id");

  }


  /* =======================================================
     GET GAME
     ======================================================= */

  function getGame() {

    const gameId = getGameId();

    const staticGame =
      typeof ALLIANCE_DATA !== "undefined" &&
      Array.isArray(ALLIANCE_DATA.games)
        ? ALLIANCE_DATA.games.find(
            game => String(game.id) === String(gameId)
          ) || null
        : null;

    return databaseGame || staticGame;

  }


  async function loadDatabaseGame() {
    const gameId = getGameId();
    if (!gameId) return;

    const staticMatch =
      typeof ALLIANCE_DATA !== "undefined" &&
      Array.isArray(ALLIANCE_DATA.games) &&
      ALLIANCE_DATA.games.some(game => String(game.id) === String(gameId));

    if (staticMatch) return;

    const headers = {
      apikey: SUPABASE_PUBLISHABLE_KEY,
      Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`
    };
    const baseSelect = "id,league_id,season_id,tournament_id,scheduled_at,status,home_score,away_score,detail,home:teams!games_home_team_id_fkey(id,name),away:teams!games_away_team_id_fkey(id,name)";
    const requests = [
      {
        select: baseSelect + ",season:seasons!inner(name,is_published),league:leagues(name)",
        filters: {
          id: `eq.${gameId}`,
          "season.is_published": "eq.true",
          league_id: "not.is.null",
          tournament_id: "is.null",
          limit: "1"
        }
      },
      {
        select: baseSelect + ",tournament:tournaments!inner(name,is_published)",
        filters: {
          id: `eq.${gameId}`,
          "tournament.is_published": "eq.true",
          tournament_id: "not.is.null",
          limit: "1"
        }
      }
    ];

    try {
      // Keep season and tournament lookups separate. PostgREST does not
      // reliably support OR filters across two embedded relations.
      const results = await Promise.all(requests.map(async request => {
        const params = new URLSearchParams({
          select: request.select,
          ...request.filters
        });
        let response = await fetch(
          `${SUPABASE_URL}/rest/v1/games?${params.toString()}`,
          { method: "GET", headers }
        );

        if (!response.ok && response.status === 400) {
          params.set("select", params.get("select").replace(",detail,", ","));
          response = await fetch(
            `${SUPABASE_URL}/rest/v1/games?${params.toString()}`,
            { method: "GET", headers }
          );
        }
        if (!response.ok) {
          throw new Error(`Published game request failed: ${response.status}`);
        }
        return response.json();
      }));

      const row = results.flat().find(item => item && item.detail?._ahba_hidden !== true);
      if (!row) return;

      const isTournament = !!row.tournament_id;
      databaseGame = {
        id: row.id,
        type: isTournament ? "friendly" : "league",
        title: row.tournament?.name || row.league?.name || row.tournament_id || row.league_id,
        leagueName: row.league?.name || "",
        time: row.scheduled_at,
        home: row.home?.name || "—",
        away: row.away?.name || "—",
        homeTeamId: row.home?.id || "",
        awayTeamId: row.away?.id || "",
        homeScore: row.home_score,
        awayScore: row.away_score,
        status: String(row.status || "scheduled").toLowerCase() === "final"
          ? "finished"
          : String(row.status || "scheduled").toLowerCase(),
        round: row.detail?.round || row.detail?.roundTitle || "",
        seasonName: row.season?.name || "",
        detail: row.detail || null
      };
    } catch (error) {
      console.warn("Database game details could not be loaded:", error);
    }
  }


  /* =======================================================
     GAME TYPE
     ======================================================= */

  function getGameType(game) {

    const types = {

      international:
        t("game.international"),

      friendly:
        t("game.friendly"),

      tournament:
        t("game.tournament")

    };


    if (game.type === "league") return localized(game.leagueName || game.title || game.eventName || "") || t("game.ahba");
    return (
      types[game.type] ||
      t("game.ahba")
    );

  }


  /* =======================================================
     APPLY LANGUAGE
     ======================================================= */

  function applyLanguage() {

    document.documentElement.lang =
      currentLanguage;


    currentZone = window.AHBA_TIMEZONE?.getTimeZone() || currentZone;


    document
      .querySelectorAll("[data-i18n]")
      .forEach(element => {

        const key =
          element.dataset.i18n;

        const value =
          t(key);

        if (value !== key) {

          element.textContent =
            value;

        }

      });


    document
      .querySelectorAll("[data-lang]")
      .forEach(button => {

        button.classList.toggle(
          "active",
          button.dataset.lang ===
            currentLanguage
        );

      });


    window.dispatchEvent(new Event("ahba-language-change"));

    renderGame();

  }


  /* =======================================================
     SCOREBOARD
     ======================================================= */

  function renderScoreboard(game) {
    const table = $("#scoreboard");
    if (!table) return;

    const thead = table.querySelector("thead");
    const tbody = table.querySelector("tbody");
    if (!thead || !tbody) return;

    thead.innerHTML = "";
    tbody.innerHTML = "";

    const detail = game?.detail || {};
    let caption = table.querySelector("caption");
    if (!caption) caption = table.createCaption();
    caption.textContent = detail.forfeitType ? t("game.forfeit") : "";
    caption.hidden = !detail.forfeitType;
    const innings = detail.innings || {};
    const homeInnings = Array.isArray(innings.home) ? innings.home : [];
    const awayInnings = Array.isArray(innings.away) ? innings.away : [];
    const hits = detail.hits || {};
    const errors = detail.errors || {};
    const hasInnings = Array.isArray(innings.home) || Array.isArray(innings.away);
    const hasStats = [hits.home, hits.away, errors.home, errors.away]
      .some(value => value !== null && value !== undefined && value !== "");
    const hasFinalScore = game?.homeScore !== null && game?.homeScore !== undefined
      && game?.awayScore !== null && game?.awayScore !== undefined;

    if (!hasInnings && !hasStats && !hasFinalScore) {
      tbody.innerHTML = `
        <tr><td colspan="12" class="empty-result">${escapeHTML(t("game.noData"))}</td></tr>
      `;
      return;
    }

    const inningCount = Math.max(homeInnings.length, awayInnings.length);
    const sumInningRuns = values => values.reduce((sum, value) => {
      const match = String(value ?? "").match(/^(\d+)/);
      return sum + (match ? Number(match[1]) : 0);
    }, 0);
    const awayTotal = game?.awayScore ?? sumInningRuns(awayInnings);
    const homeTotal = game?.homeScore ?? sumInningRuns(homeInnings);
    const displayStat = value => value === null || value === undefined || value === ""
      ? "—"
      : escapeHTML(value);

    let headerHTML = "<tr><th></th>";
    for (let i = 0; i < inningCount; i++) headerHTML += `<th>${i + 1}</th>`;
    headerHTML += '<th class="total">R</th><th class="stat-total">H</th><th class="stat-total">E</th></tr>';
    thead.innerHTML = headerHTML;

    const renderTeamRow = (name, inningRuns, total, hitCount, errorCount) => {
      let html = `<tr><th>${escapeHTML(name || "--")}</th>`;
      for (let i = 0; i < inningCount; i++) {
        const value = inningRuns[i] ?? 0;
        html += `<td>${escapeHTML(value)}</td>`;
      }
      html += `<td class="total">${escapeHTML(total)}</td>
        <td class="stat-total">${displayStat(hitCount)}</td>
        <td class="stat-total">${displayStat(errorCount)}</td></tr>`;
      return html;
    };

    tbody.innerHTML =
      renderTeamRow(game.away, awayInnings, awayTotal, hits.away, errors.away) +
      renderTeamRow(game.home, homeInnings, homeTotal, hits.home, errors.home);
  }

    /* =======================================================
     BATTING LINEUP
     ======================================================= */

  function renderLineups(game) {

    const section = $("#lineupSection");
    const container = $("#lineupResults");
    const toggleButton = $("#togglePositions");

    if (!section || !container) return;

    const lineups = game?.detail?.lineups;
    const home = lineups?.home || {};
    const away = lineups?.away || {};

    const teams = [
      { name: game.home, data: home },
      { name: game.away, data: away }
    ];

    const getPlayers = (data, key) =>
      Array.isArray(data?.[key]) ? data[key] : [];

    const hasPlayers = teams.some(team =>
      [...getPlayers(team.data, "starters"),
       ...getPlayers(team.data, "bench")]
        .some(player => player?.player)
    );

    if (!hasPlayers) {
      section.hidden = true;
      container.innerHTML = "";
      return;
    }

    section.hidden = false;

    const hasPositions = teams.some(team =>
      [...getPlayers(team.data, "starters"),
       ...getPlayers(team.data, "bench")]
        .some(player => player?.player && player.position)
    );

    const renderPlayerRow = (player, order, className = "") => `
      <div class="lineup-player ${className}">
        <span class="lineup-order">${order}</span>

        <span class="lineup-player-name">
          ${escapeHTML(player.player)}
        </span>

        ${
          player.position
            ? `<span class="lineup-position">
                ${escapeHTML(player.position)}
              </span>`
            : ""
        }
      </div>
    `;

    container.classList.toggle(
      "positions-hidden",
      !hasPositions
    );

    container.innerHTML = teams.map(team => {

      const dhEnabled = team.data.dh === true;

      const starters = getPlayers(team.data, "starters")
        .filter(player => player?.player);

      const bench = getPlayers(team.data, "bench")
        .filter(player => player?.player);

      // DH制の場合、投手を打順から分離
      const pitchers = dhEnabled
        ? starters.filter(player =>
            String(player.position || "").trim().toUpperCase() === "P"
          )
        : [];

      // DH制あり：投手以外を打順にする
      // DH制なし：全選手を打順にする
      const battingOrder = dhEnabled
        ? starters.filter(player =>
            String(player.position || "").trim().toUpperCase() !== "P"
          )
        : starters;

      const dhLabel = dhEnabled
        ? t("game.dh")
        : t("game.noDh");

      return `
        <article class="lineup-card">

          <div class="lineup-card-header">
            <div class="lineup-team-name">
              ${escapeHTML(team.name || "--")}
            </div>

            <span class="lineup-dh">
              ${escapeHTML(dhLabel)}
            </span>
          </div>

          <h3 class="lineup-subheading">
            ${escapeHTML(t("game.starters"))}
          </h3>

          <div class="lineup-list">
            ${
              battingOrder.length
                ? battingOrder.map((player, index) =>
                    renderPlayerRow(player, index + 1)
                  ).join("") +
                  pitchers.map(player =>
                    renderPlayerRow(player, "", "lineup-pitcher")
                  ).join("")
                : `<div class="empty-result">
                    ${escapeHTML(t("game.noData"))}
                  </div>`
            }
          </div>

          <h3 class="lineup-subheading">
            ${escapeHTML(t("game.bench"))}
          </h3>

          <div class="lineup-list">
            ${
              bench.length
                ? bench.map(player =>
                    renderPlayerRow(player, "—", "lineup-bench")
                  ).join("")
                : `<div class="empty-result">
                    ${escapeHTML(t("game.noData"))}
                  </div>`
            }
          </div>

        </article>
      `;

    }).join("");

    if (toggleButton) {
      toggleButton.hidden = !hasPositions;
      toggleButton.classList.add("lineup-toggle");

      toggleButton.textContent = hasPositions
        ? t("game.hidePositions")
        : t("game.showPositions");
    }
  }



  /* =======================================================
     LINEUP POSITION TOGGLE
     ======================================================= */

  document.addEventListener("click", event => {

    const button = event.target.closest("#togglePositions");

    if (!button) {
      return;
    }

    const container = $("#lineupResults");

    if (!container) {
      return;
    }

    const isHidden = container.classList.toggle(
      "positions-hidden"
    );

    button.textContent = isHidden
      ? t("game.showPositions")
      : t("game.hidePositions");

  });

   
  /* =======================================================
     BATTERY
     ======================================================= */
  function renderBattery(game) {
    const section = $("#batterySection");
    const container = $("#batteryResults");
    if (!section || !container) return;

    const lineups = game?.detail?.lineups || {};
    const manualBattery = game?.detail?.battery || {};
    const teams = [
      { side: "home", name: game.home, data: lineups.home || {}, battery: manualBattery.home || {} },
      { side: "away", name: game.away, data: lineups.away || {}, battery: manualBattery.away || {} }
    ];

    const cards = teams.map(team => {
      const starters = Array.isArray(team.data.starters) ? team.data.starters : [];
      const manuallySet = team.battery.enabled === true;
      const pitcher = manuallySet
        ? (team.battery.pitcher ? { player: team.battery.pitcher } : null)
        : starters.find(player => String(player?.position || "").trim().toUpperCase() === "P" && player?.player);
      const catcher = manuallySet
        ? (team.battery.catcher ? { player: team.battery.catcher } : null)
        : starters.find(player => String(player?.position || "").trim().toUpperCase() === "C" && player?.player);
      if (!pitcher && !catcher && !manuallySet) return "";
      return `
        <article class="battery-card">
          <h3>${escapeHTML(team.name || "--")}</h3>
          <div class="result-row">
            <span class="result-label">${escapeHTML(t("game.pitcher"))}</span>
            <strong class="result-value">${escapeHTML(pitcher?.player || t("game.noData"))}</strong>
          </div>
          <div class="result-row">
            <span class="result-label">${escapeHTML(t("game.catcher"))}</span>
            <strong class="result-value">${escapeHTML(catcher?.player || t("game.noData"))}</strong>
          </div>
        </article>
      `;
    }).filter(Boolean);

    container.innerHTML = cards.join("");
    section.hidden = cards.length === 0;
  }


  /* =======================================================
     PITCHING
     ======================================================= */

  function renderPitching(game) {

    const container =
      $("#pitchingResults");

    if (!container) {
      return;
    }


    container.innerHTML = "";


    const pitching =
      game?.detail?.pitching || {};


    const rows = [

      {
        label: t("game.win"),
        value: pitching.win
      },

      {
        label: t("game.loss"),
        value: pitching.loss
      },

      {
        label: t("game.save"),
        value: pitching.save
      }

    ];


    rows.forEach(row => {

      container.insertAdjacentHTML(
        "beforeend",
        `
          <div class="result-row">

            <div class="result-label">
              ${escapeHTML(
                row.label
              )}
            </div>

            <div class="result-value">
              ${
                row.value
                  ? escapeHTML(
                      row.value
                    )
                  : escapeHTML(
                      t("game.noData")
                    )
              }
            </div>

          </div>
        `
      );

    });


    const holds =
      Array.isArray(pitching.holds)
        ? pitching.holds
        : [];


    container.insertAdjacentHTML(
      "beforeend",
      `
        <div class="result-row">

          <div class="result-label">
            ${escapeHTML(
              t("game.holds")
            )}
          </div>

          <div class="result-value">

            ${
              holds.length
                ? holds
                    .map(
                      player =>
                        escapeHTML(player)
                    )
                    .join("<br>")
                : escapeHTML(
                    t("game.noData")
                  )
            }

          </div>

        </div>
      `
    );

  }


  /* =======================================================
     HOME RUNS
     ======================================================= */

  function renderHomeRuns(game) {

    const container =
      $("#homeRuns");

    if (!container) {
      return;
    }


    container.innerHTML = "";


    const homeRuns =
      Array.isArray(
        game?.detail?.homeRuns
      )
        ? game.detail.homeRuns
        : [];


    if (!homeRuns.length) {

      container.innerHTML = `
        <div class="empty-result">
          ${escapeHTML(
            t("game.noData")
          )}
        </div>
      `;

      return;

    }


    homeRuns.forEach(homeRun => {

      const team =
        homeRun.team === "home"
          ? game.home
          : game.away;


      const inning =
        Number(
          homeRun.inning || 0
        );


      const runs =
        Number(
          homeRun.runs || 1
        );


      const runText =
        runs === 1
          ? "Solo"
          : `${runs}-run`;


      container.insertAdjacentHTML(
        "beforeend",
        `
          <div
            class="result-row hr-row"
          >

            <div class="hr-team">
              ${escapeHTML(
                team
              )}
            </div>

            <div class="hr-player">
              ${escapeHTML(
                homeRun.player
              )}
            </div>

            <div class="hr-info">

              ${inning}
              ${escapeHTML(
                t("game.inning")
              )}

              ・

              ${escapeHTML(
                runText
              )}

            </div>

          </div>
        `
      );

    });

  }


  /* =======================================================
     NOTES
     ======================================================= */

  function renderNotes(game) {

    const section =
      $("#notesSection");

    const notes =
      $("#gameNotes");


    if (!section || !notes) {
      return;
    }


    const value =
      game?.detail?.notes
        ? localized(
            game.detail.notes
          )
        : "";


    if (value) {

      notes.textContent =
        value;

      section.hidden =
        false;

    } else {

      notes.textContent =
        "";

      section.hidden =
        true;

    }

  }


  /* =======================================================
     MAIN RENDER
     ======================================================= */

  function renderProbableStarters(game) {
    const container = $("#probableStarters");

    if (!container) return;

    const data = game?.detail?.probableStarters;

    const pitchers = [
      {
        label: t("game.home"),
        team: game.home,
        pitcher: data?.home
      },
      {
        label: t("game.away"),
        team: game.away,
        pitcher: data?.away
      }
    ].filter(item => item.pitcher?.player);

    if (!pitchers.length) {
      container.hidden = true;
      container.innerHTML = "";
      return;
    }

    container.hidden = false;

    container.innerHTML = `
      <div class="probable-detail-title">
        ${escapeHTML(t("game.probableStarters"))}
      </div>

      <div class="probable-detail-grid">
        ${pitchers.map(item => `
          <div class="probable-detail-item">
            <span>${escapeHTML(item.label)}</span>
            <strong>${escapeHTML(item.team || "--")}</strong>
            <b>${escapeHTML(item.pitcher.player)}</b>

            ${item.pitcher.hand ? `
              <small>${escapeHTML(item.pitcher.hand)}</small>
            ` : ""}
          </div>
        `).join("")}
      </div>
    `;
  }
   
  function renderGame() {

    const game =
      getGame();


    const content =
      document.querySelector(
        ".game-hero"
      );


    const notFound =
      $("#gameNotFound");


    if (!game) {

      if (content) {
        content.hidden = true;
      }

      if (notFound) {
        notFound.hidden = false;
      }

      document.title =
        "Game Not Found | Asia HCBB Baseball Alliance";

      return;

    }


    if (content) {
      content.hidden = false;
    }


    if (notFound) {
      notFound.hidden = true;
    }


    /* Hero */

    const gameType =
      $("#gameType");

    const gameDate =
      $("#gameDate");

    const homeTeam =
      $("#homeTeam");

    const awayTeam =
      $("#awayTeam");

    const homeScore =
      $("#homeScore");

    const awayScore =
      $("#awayScore");

    const gameStatus =
      $("#gameStatus");

    const gameLocation = $("#gameLocation");
    const locationValue = game.detail?.gameLocation || game.detail?.location || game.gameLocation || "";
    if (gameLocation) {
      const valueNode = gameLocation.querySelector(".game-location-value");
      if (valueNode) valueNode.textContent = locationValue;
      gameLocation.hidden = !locationValue;
    }


    if (gameType) {

      gameType.textContent =
        getGameType(game);

    }


    if (gameDate) {

      gameDate.textContent =
        formatDate(
          game.time
        );

    }


    if (homeTeam) {

      homeTeam.replaceChildren();
      if (game.homeTeamId) {
        const link = document.createElement("a");
        link.href = "./team.html?id=" + encodeURIComponent(game.homeTeamId);
        link.className = "game-team-profile-link";
        link.textContent = game.home || "--";
        link.setAttribute("aria-label", (game.home || "Home team") + " team profile");
        homeTeam.appendChild(link);
      } else {
        homeTeam.textContent = game.home || "--";
      }

    }


    if (awayTeam) {

      awayTeam.replaceChildren();
      if (game.awayTeamId) {
        const link = document.createElement("a");
        link.href = "./team.html?id=" + encodeURIComponent(game.awayTeamId);
        link.className = "game-team-profile-link";
        link.textContent = game.away || "--";
        link.setAttribute("aria-label", (game.away || "Away team") + " team profile");
        awayTeam.appendChild(link);
      } else {
        awayTeam.textContent = game.away || "--";
      }

    }


    if (homeScore) {

      homeScore.textContent =
        game.homeScore ?? "-";

    }


    if (awayScore) {

      awayScore.textContent =
        game.awayScore ?? "-";

    }


    if (gameStatus) {

      gameStatus.textContent =
        game.status === "finished"
          ? "FINAL"
          : String(
              game.status || ""
            ).toUpperCase();

    }


    document.title =
      `${game.home || ""} vs ${
        game.away || ""
      } | Asia HCBB Baseball Alliance`;


    /* Detail */

    renderScoreboard(game);

    renderPitching(game);

    renderHomeRuns(game);

    renderBattery(game);

    renderLineups(game);

    renderNotes(game);

    renderProbableStarters(game);
  }


  /* =======================================================
     LANGUAGE BUTTONS
     ======================================================= */

  document.addEventListener(
    "click",
    event => {

      const button =
        event.target.closest(
          "[data-lang]"
        );


      if (!button) {
        return;
      }


      const language =
        button.dataset.lang;


      if (!translations[language]) {
        return;
      }


      currentLanguage =
        language;


      localStorage.setItem(
        "asiaHCBBLanguage",
        currentLanguage
      );


      applyLanguage();

    }
  );


  window.addEventListener("ahba-timezone-change", () => {
    currentZone = window.AHBA_TIMEZONE?.getTimeZone() || currentZone;
    renderGame();
  });

  /* =======================================================
     START
     ======================================================= */

  document.addEventListener(
    "DOMContentLoaded",
    async () => {

      await loadDatabaseGame();
      applyLanguage();
      window.setInterval(() => {
        if (document.visibilityState === "visible") loadDatabaseGame();
      }, 60000);
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") loadDatabaseGame();
      });


    }
  );


})();
