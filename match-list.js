(() => {
  "use strict";
  const SUPABASE_URL = "https://lirtzfvxyejztnqtojor.supabase.co";
  const SUPABASE_KEY = "sb_publishable_hAu9Emc4Zh-YX0CPf7PwTQ_RW_tK9oe";
  const PAGE_SIZE = 15;
  const $ = selector => document.querySelector(selector);
  const state = { games: [], events: Array.isArray(window.ALLIANCE_DATA?.events) ? window.ALLIANCE_DATA.events : [], view: "current", page: 1, lang: localStorage.getItem("asiaHCBBLanguage") || "en" };
  const copy = {
    ja:{calendar:"日程カレンダー",matches:"試合一覧",standings:"順位表",rankings:"個人順位",leagues:"リーグ",about:"AHBA紹介",title:"試合一覧",description:"開催予定の試合から過去の試合結果まで、一覧で確認できます。",total:"試合",current:"現行シーズン",archive:"過去シーズン",search:"検索",searchPlaceholder:"チーム・リーグ・試合を検索",league:"リーグ・大会",season:"シーズン",status:"試合状況",all:"すべて",allStatus:"すべての試合",upcoming:"予定",finished:"終了",live:"試合中",date:"日時",match:"対戦カード",result:"結果",leagueCol:"リーグ・大会",state:"状況",cancelled:"中止",noGames:"該当する試合がありません",previous:"前へ",next:"次へ",home:"← ホームへ戻る",adminPortal:"管理者ログイン",guide:"GUIDE / ご利用案内"},
    en:{calendar:"Schedule",matches:"Match List",standings:"Standings",rankings:"Player Rankings",leagues:"Leagues",about:"About AHBA",title:"Match List",description:"Browse upcoming fixtures and results from previous games.",total:"MATCHES",current:"Current Season",archive:"Past Seasons",search:"Search",searchPlaceholder:"Search teams, leagues or matches",league:"League / Tournament",season:"Season",status:"Status",all:"All",allStatus:"All Matches",upcoming:"Upcoming",finished:"Finished",live:"Live",date:"DATE",match:"MATCHUP",result:"RESULT",leagueCol:"LEAGUE / EVENT",state:"STATUS",cancelled:"Cancelled",noGames:"No matches found.",previous:"Previous",next:"Next",home:"← Back to Home",adminPortal:"관리자 로그인",guide:"GUIDE / 이용 안내"},
    ko:{calendar:"일정 캘린더",matches:"경기 목록",standings:"순위표",rankings:"선수 순위",leagues:"리그",about:"AHBA 소개",title:"경기 목록",description:"예정된 경기와 지난 경기 결과를 목록으로 확인할 수 있습니다.",total:"경기",current:"현재 시즌",archive:"지난 시즌",search:"검색",searchPlaceholder:"팀·리그·경기 검색",league:"리그 / 대회",season:"시즌",status:"경기 상태",all:"전체",allStatus:"모든 경기",upcoming:"예정",finished:"종료",live:"진행 중",date:"일시",match:"대진",result:"결과",leagueCol:"리그 / 대회",state:"상태",cancelled:"취소",noGames:"경기가 없습니다.",previous:"이전",next:"다음",home:"← 홈으로",adminPortal:"Admin Login",guide:"GUIDE / User Guide"},
    zh:{calendar:"賽程日曆",matches:"比賽列表",standings:"排名",rankings:"球員排名",leagues:"聯盟",about:"關於 AHBA",title:"比賽列表",description:"查看即將舉行的賽事與過往比賽結果。",total:"場比賽",current:"目前賽季",archive:"過往賽季",search:"搜尋",searchPlaceholder:"搜尋球隊、聯盟或比賽",league:"聯盟 / 賽事",season:"賽季",status:"比賽狀態",all:"全部",allStatus:"所有比賽",upcoming:"即將開始",finished:"已結束",live:"進行中",date:"日期",match:"對戰",result:"結果",leagueCol:"聯盟 / 賽事",state:"狀態",cancelled:"已取消",noGames:"沒有符合條件的比賽。",previous:"上一頁",next:"下一頁",home:"← 返回首頁",adminPortal:"管理員登入",guide:"GUIDE / 使用指南"}
  };
  const t = key => (copy[state.lang] || copy.en)[key] || copy.en[key] || key;
  const safe = value => String(value ?? "").replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  const zone = () => window.AHBA_TIMEZONE?.getTimeZone() || "Asia/Tokyo";
  const locale = () => ({ja:"ja-JP",en:"en-US",ko:"ko-KR",zh:"zh-TW"}[state.lang] || "en-US");
  function formatDate(value, options) {
    if (!value) return "—";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return String(value);
    return new Intl.DateTimeFormat(locale(), {timeZone:zone(), ...options}).format(date);
  }
  const statusOf = game => String(game.status || "scheduled").toLowerCase();
  const finished = game => ["finished","completed","final"].includes(statusOf(game));
  const currentGame = game => {
    if (game.seasonId) {
      if (typeof game.seasonIsCurrent === "boolean" || typeof game.seasonIsArchived === "boolean") return game.seasonIsCurrent === true && game.seasonIsArchived !== true;
      return true;
    }
    if (game.tournamentId) {
      const end = game.tournamentEndDate ? String(game.tournamentEndDate).slice(0,10) : "";
      const today = new Intl.DateTimeFormat("en-CA",{timeZone:zone(),year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
      return end ? end >= today : !!game.time && new Date(game.time).getTime() >= Date.now();
    }
    return true;
  };
  const eventId = game => String(game.eventId || game.tournamentId || game.leagueId || "");
  const localized = value => value && typeof value === "object" ? (value[state.lang] || value.en || value.ja || Object.values(value)[0] || "") : value;
  const eventName = game => localized(game.eventName) || localized(state.events.find(event => String(event.id) === eventId(game))?.name) || eventId(game) || "—";
  function statusLabel(game) {
    const status = statusOf(game);
    if (status === "live") return t("live");
    if (status === "cancelled") return t("cancelled");
    return finished(game) ? t("finished") : t("upcoming");
  }
  function updateLabels() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-list-label]").forEach(el => { const key = el.dataset.listLabel; if (copy[state.lang]?.[key]) el.textContent = t(key); });
    $("#matchListSearch").placeholder = t("searchPlaceholder");
    document.querySelectorAll("[data-lang]").forEach(button => button.classList.toggle("active", button.dataset.lang === state.lang));
    updateFilters();
    render();
  }
  function updateFilters() {
    const league = $("#matchListLeague"), season = $("#matchListSeason"), status = $("#matchListStatus");
    const oldLeague = league.value, oldSeason = season.value, oldStatus = status.value;
    const games = state.games.filter(game => state.view === "archive" ? !currentGame(game) : currentGame(game));
    const eventMap = new Map();
    games.forEach(game => eventMap.set(eventId(game), eventName(game)));
    league.innerHTML = '<option value="">' + safe(t("all")) + '</option>' + [...eventMap.entries()].filter(([id])=>id).sort((a,b)=>a[1].localeCompare(b[1])).map(([id,name])=>'<option value="'+safe(id)+'">'+safe(name)+'</option>').join("");
    season.innerHTML = '<option value="">' + safe(t("all")) + '</option>' + [...new Map(games.filter(game=>game.seasonId&&game.seasonName).map(game=>[String(game.seasonId),String(game.seasonName)])).entries()].sort((a,b)=>a[1].localeCompare(b[1])).map(([id,name])=>'<option value="'+safe(id)+'">'+safe(name)+'</option>').join("");
    if ([...league.options].some(option=>option.value===oldLeague)) league.value=oldLeague;
    if ([...season.options].some(option=>option.value===oldSeason)) season.value=oldSeason;
    if ([...status.options].some(option=>option.value===oldStatus)) status.value=oldStatus;
    status.querySelector('[value=""]').textContent=t("allStatus");
    status.querySelector('[value="upcoming"]').textContent=t("upcoming");
    status.querySelector('[value="finished"]').textContent=t("finished");
    status.querySelector('[value="live"]').textContent=t("live");
  }
  function render() {
    const league = $("#matchListLeague").value, season = $("#matchListSeason").value, status = $("#matchListStatus").value;
    const query = $("#matchListSearch").value.trim().toLocaleLowerCase();
    let games = state.games.filter(game => state.view === "archive" ? !currentGame(game) : currentGame(game));
    if (league) games = games.filter(game => eventId(game) === league);
    if (season) games = games.filter(game => String(game.seasonId || "") === season);
    if (status === "finished") games = games.filter(finished);
    else if (status === "upcoming") games = games.filter(game => !finished(game) && !["cancelled","live"].includes(statusOf(game)));
    else if (status === "live") games = games.filter(game => statusOf(game) === "live");
    if (query) games = games.filter(game => [game.home,game.away,eventName(game),game.seasonName,game.round,game.detail?.round].join(" ").toLocaleLowerCase().includes(query));
    games.sort((a,b)=>new Date(b.time || 0)-new Date(a.time || 0));
    $("#matchListTotal").textContent = String(games.length);
    const totalPages = Math.max(1,Math.ceil(games.length/PAGE_SIZE));
    state.page = Math.min(Math.max(1,state.page),totalPages);
    const start = (state.page-1)*PAGE_SIZE;
    const rows = games.slice(start,start+PAGE_SIZE);
    $("#matchListRows").innerHTML = rows.length ? rows.map(game => {
      const date = game.time ? formatDate(game.time,{year:"numeric",month:"numeric",day:"numeric",weekday:"short"}) : "—";
      const time = game.time ? formatDate(game.time,{hour:"2-digit",minute:"2-digit"}) : "";
      const hasScore = game.homeScore !== null && game.homeScore !== undefined && game.awayScore !== null && game.awayScore !== undefined && (finished(game)||statusOf(game)==="live");
      const score = hasScore ? safe(game.homeScore)+" : "+safe(game.awayScore) : "VS";
      const statusClass = statusOf(game)==="live" ? "live" : finished(game) ? "finished" : statusOf(game)==="cancelled" ? "cancelled" : "upcoming";
      return '<a class="match-list-row" href="game.html?id='+encodeURIComponent(game.id)+'" aria-label="'+safe(game.home+" vs "+game.away)+'"><span class="match-list-date">'+safe(date)+'<small>'+safe(time)+'</small></span><span class="match-list-match"><span>'+safe(game.home||"—")+'</span><em>VS</em><span>'+safe(game.away||"—")+'</span></span><span class="match-list-score">'+score+'</span><span class="match-list-event">'+safe(eventName(game))+'</span><span class="match-list-status '+statusClass+'">'+safe(statusLabel(game))+'</span></a>';
    }).join("") : '<div class="match-list-empty">'+safe(t("noGames"))+'</div>';
    $("#matchListPagination").innerHTML = totalPages > 1 ? '<button type="button" data-page="'+(state.page-1)+'" '+(state.page<=1?'disabled':'')+'>'+safe(t("previous"))+'</button><span class="match-list-page-count">'+state.page+' / '+totalPages+'</span><button type="button" data-page="'+(state.page+1)+'" '+(state.page>=totalPages?'disabled':'')+'>'+safe(t("next"))+'</button>' : "";
  }
  async function loadGames() {
    try {
      const base = "id,league_id,season_id,tournament_id,scheduled_at,status,home_score,away_score,counts_for_standings,detail,home:teams!games_home_team_id_fkey(name),away:teams!games_away_team_id_fkey(name)";
      const headers = {apikey:SUPABASE_KEY,Authorization:"Bearer "+SUPABASE_KEY};
      const seasonParams = new URLSearchParams({select:base+",season:seasons!inner(name,is_published,is_current,is_archived),league:leagues(name,is_published)","season.is_published":"eq.true",league_id:"not.is.null",tournament_id:"is.null",order:"scheduled_at.asc.nullslast"});
      const tournamentParams = new URLSearchParams({select:base+",tournament:tournaments!inner(name,description,is_published,end_date)","tournament.is_published":"eq.true",tournament_id:"not.is.null",order:"scheduled_at.asc.nullslast"});
      const responses = await Promise.all([fetch(SUPABASE_URL+"/rest/v1/games?"+seasonParams,{headers}),fetch(SUPABASE_URL+"/rest/v1/games?"+tournamentParams,{headers})]);
      if (responses.some(response=>!response.ok)) throw new Error("Published match data request failed");
      const [seasonRows,tournamentRows] = await Promise.all(responses.map(response=>response.json()));
      const allRowsCount = (seasonRows || []).length + (tournamentRows || []).length;
      const rows = [...(seasonRows||[]),...(tournamentRows||[])].filter(row=>row.detail?._ahba_hidden!==true).sort((a,b)=>new Date(a.scheduled_at||0)-new Date(b.scheduled_at||0));
      state.events = [];
      const eventMap = new Map();
      state.games = rows.map(row => {
        const tournament = !!row.tournament_id, id = tournament ? row.tournament_id : row.league_id;
        const name = tournament ? (row.tournament?.name || id) : (row.league?.name || id);
        if (id) eventMap.set(String(id),{id,name});
        return {id:row.id,eventId:id,eventName:name,leagueId:row.league_id,tournamentId:row.tournament_id,seasonId:row.season_id,seasonName:row.season?.name||"",seasonIsCurrent:row.season?.is_current,seasonIsArchived:row.season?.is_archived,tournamentEndDate:row.tournament?.end_date||"",time:row.scheduled_at,home:row.home?.name||"—",away:row.away?.name||"—",homeScore:row.home_score,awayScore:row.away_score,status:String(row.status||"scheduled").toLowerCase(),round:row.detail?.round||row.detail?.roundTitle||"",detail:row.detail||null};
      });
      state.events = [...eventMap.values()];
      if (!allRowsCount && Array.isArray(window.ALLIANCE_DATA?.games)) state.games = window.ALLIANCE_DATA.games;
    } catch(error) {
      console.warn("Match list could not load published database games:",error);
      state.games = Array.isArray(window.ALLIANCE_DATA?.games) ? window.ALLIANCE_DATA.games : [];
    }
    updateFilters();
    render();
  }
  document.querySelectorAll("[data-lang]").forEach(button=>button.addEventListener("click",()=>{
    const next=button.dataset.lang;
    if (!copy[next]) return;
    state.lang=next;
    localStorage.setItem("asiaHCBBLanguage",next);
    window.dispatchEvent(new Event("ahba-language-change"));
    updateLabels();
  }));
  document.querySelectorAll("[data-view]").forEach(button=>button.addEventListener("click",()=>{
    state.view=button.dataset.view;
    state.page=1;
    document.querySelectorAll("[data-view]").forEach(item=>{const active=item===button;item.classList.toggle("active",active);item.setAttribute("aria-pressed",String(active));});
    updateFilters();
    render();
  }));
  ["#matchListLeague","#matchListSeason","#matchListStatus"].forEach(selector=>$(selector).addEventListener("change",()=>{state.page=1;render();}));
  $("#matchListSearch").addEventListener("input",()=>{state.page=1;render();});
  $("#matchListPagination").addEventListener("click",event=>{const button=event.target.closest("[data-page]");if(!button||button.disabled)return;state.page=Number(button.dataset.page)||1;render();window.scrollTo({top:$("#matchListRows").getBoundingClientRect().top+window.scrollY-110,behavior:"smooth"});});
  window.addEventListener("ahba-timezone-change",render);
  updateLabels();
  loadGames();
})();