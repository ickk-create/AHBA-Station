/* =========================================================
   Asia HCBB Baseball Alliance
   app.js
   ========================================================= */

(() => {
  "use strict";

  /* ---------------------------------------------------------
     DATA
     --------------------------------------------------------- */

  const D =
    typeof ALLIANCE_DATA !== "undefined"
      ? ALLIANCE_DATA
      : {
          leagues: [],
          games: [],
          standings: {}
        };

  const SUPABASE_URL = "https://lirtzfvxyejztnqtojor.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_hAu9Emc4Zh-YX0CPf7PwTQ_RW_tK9oe";
  let databaseStandings = null;
  let databaseGames = [];
  let databaseEvents = [];

  /* ---------------------------------------------------------
     STATE
     --------------------------------------------------------- */

  let currentLang =
    localStorage.getItem("asiaHCBBLanguage") || "ja";

  let currentZone = "Asia/Tokyo";


  /* ---------------------------------------------------------
     TRANSLATIONS
     --------------------------------------------------------- */

  const translations = {

    ja: {

      nav: {
        games: "試合情報",
        standings: "順位表",
        playerRankings: "個人成績",
        schedule: "日程",
        leagues: "リーグ紹介",
        about: "AHBAについて"
      },

　　　　hero: {
　　　　  eyebrow: "ASIA HCBB BASEBALL ALLIANCE",
　　　　  title: "アジアのHCBBを、<br><span>ひとつにつなぐ。</span>",
　　　　  description:
　　　　    "アジア各地域のHCBBコミュニティをつなぎ、試合・リーグ・大会・交流の情報を共有します。",
　　　　  button: "リーグ・試合情報を見る →",
　　　　  games: "試合を見る",
　　　　  schedule: "日程を見る"
　　　　},

      next: {
　　　　  title: "NEXT GAME"
　　　　},

　　　　games: {
　　　　  eyebrow: "MATCH CENTER",
　　　　  title: "試合結果・予定"
　　　　},

　　　　filter: {
　　　　  all: "全試合",
　　　　  upcoming: "予定",
　　　　  finished: "終了"
　　　　},

　　　　country: {
　　　　  japan: "日本",
　　　　  korea: "韓国",
　　　　  taiwan: "台湾",
　　　　  newYork: "アメリカ"
　　　　},
       
      nextGame: {
        eyebrow: "NEXT GAME",
        noGame: "現在予定されている試合はありません",
        tbd: "対戦カード未定",
        probable: "予告先発"
      },

      matchCenter: {
　　　　  eyebrow: "MATCH CENTER",
　　　　  title: "試合結果・予定",
　　　　  allLeagues: "すべてのリーグ",
　　　　  allEvents: "すべてのリーグ・大会",
          eventFilter: "リーグ・大会",
          seasonFilter: "シーズン",
          allSeasons: "すべてのシーズン",
　　　　  allStatus: "すべて",
　　　　  upcoming: "予定",
        finished: "終了",
　　　　  noGames: "表示できる試合がありません"
　　　　},

      standings: {
　　　　  eyebrow: "STANDINGS",
　　　　  title: "順位表",
　　　　  rank: "#",
　　　　  team: "チーム",
　　　　  games: "試合",
　　　　  wins: "勝",
　　　　  losses: "敗",
        draws: "分",
        points: "勝ち点",
　　　　  pct: "PCT",
　　　　  runsScored: "RS",
　　　　  runsAllowed: "RA",
　　　　  diff: "DIFF",
　　　　  noData: "順位表のデータがありません",
        currentSeasonTag: "現行",
        archivedSeasonTag: "アーカイブ",
        playerTitle: "個人成績ランキング",
        playerEyebrow: "PLAYER RANKINGS",
        playerEvent: "リーグ・大会",
        playerSeason: "シーズン",
        playerCategory: "成績カテゴリ",
        playerRank: "順位",
        playerName: "選手",
        playerTeam: "チーム",
        playerValue: "記録",
playerNoData: "表示できる個人成績がありません",
playerProfile: "選手詳細",
playerProfileSeason: "シーズン",
playerProfileTeam: "所属チーム",
playerProfileCategory: "成績項目",
playerProfileRank: "順位",
playerProfileValue: "記録",
playerProfileLoading: "選手の成績を読み込んでいます…",
playerProfileNoData: "この選手の登録成績はありません",
playerProfileError: "選手の成績を読み込めませんでした",
playerProfileClose: "閉じる",
        playerProfileCompare: "過去シーズンと比較",
        playerProfileCompareHint: "選手IDで紐付いた記録は同一選手として比較し、未紐付けの記録は選手名を基に参考比較します。",
        playerProfileCompareSeason: "比較するシーズン",
        playerProfileCompareNoSeason: "比較できる過去シーズンはありません",
        playerProfileCompareLoading: "過去シーズンの成績を読み込んでいます…",
        playerProfileCompareNoData: "このシーズンに比較できる成績はありません",
        playerProfilePrevious: "前シーズン",
        playerProfileCurrent: "選択中",
        playerProfileMovement: "順位変動",
        playerProfilePreviousRank: "前シーズン順位",
        playerProfilePreviousValue: "前シーズン記録",
        playerProfileCurrentRank: "選択中順位",
        playerProfileCurrentValue: "選択中記録",
        playerNoSeasons: "公開中のランキングシーズンはありません",
        playerNoCategories: "このシーズンには公開中の成績カテゴリがありません",
        playerLoading: "個人成績を読み込んでいます…",
        playerLoadError: "個人成績を読み込めませんでした。時間をおいて再度お試しください"
　　　　},

      schedule: {
        eyebrow: "TIME TABLE",
        title: "日程",
        upcoming: "予定",
        finished: "終了",
        noGames: "表示できる日程がありません",
        timezone: "表示タイムゾーン"
      },

      scheduleStatus: {
        upcoming: "予定",
        finished: "終了"
      },

      leagues: {
        eyebrow: "LEAGUES",
        title: "リーグ紹介",
        region: "地域",
        teams: "参加チーム",
        view: "リーグ詳細を見る →",
        noLeagues: "リーグ情報がありません"
      },

      about: {
        eyebrow: "ABOUT AHBA",
        title: "アジアのHCBBを、<br><span>ひとつにつなぐ。</span>",
        description:
          "Asia HCBB Baseball Alliance（AHBA）は、アジア各地域のHCBBコミュニティをつなぎ、試合・リーグ・大会・交流の情報を共有するためのAllianceです。",
        button: "AHBAについて詳しく見る →"
      },

      footer: {
        subtitle: "Asia HCBB Baseball Alliance",
        rights: "All Rights Reserved.",
        adminPortal: "管理者ログイン"
      },

      common: {
        home: "ホーム",
        away: "ビジター",
        vs: "VS",
        at: "@"
      },

      notices: {
　　　　  eyebrow: "AHBA NEWS",
        title: "AHBAからのお知らせ",
　　　　  noNotices: "現在、お知らせはありません",
        date: "掲載日",
        issuer: "発信元"
      },

    },


    ko: {

      nav: {
        games: "경기 정보",
        standings: "순위표",
        playerRankings: "개인 기록",
        schedule: "일정",
        leagues: "리그 소개",
        about: "AHBA 소개"
      },

      hero: {
　　　　  eyebrow: "ASIA HCBB BASEBALL ALLIANCE",
　　　　  title: "아시아의 HCBB를,<br><span>하나로 연결합니다.</span>",
　　　　  description:
　　　　    "아시아 각 지역의 HCBB 커뮤니티를 연결하고 경기·리그·대회·교류 정보를 공유합니다.",
　　　　  button: "리그 및 경기 정보 보기 →",
　　　　  games: "경기 보기",
　　　　  schedule: "일정 보기"
　　　　},

      next: {
　　　　  title: "NEXT GAME"
　　　　},

　　　　games: {
　　　　  eyebrow: "MATCH CENTER",
　　　　  title: "경기 결과·예정"
　　　　},

　　　　filter: {
　　　　  all: "전체 경기",
　　　　  upcoming: "예정",
　　　　  finished: "종료"
　　　　},

　　　　country: {
　　　　  japan: "일본",
　　　　  korea: "한국",
　　　　  taiwan: "대만",
　　　　  newYork: "미국"
　　　　},
       
      nextGame: {
        eyebrow: "NEXT GAME",
        noGame: "현재 예정된 경기가 없습니다",
        tbd: "대진 미정",
        probable: "예고 선발"
      },

      matchCenter: {
        eyebrow: "MATCH CENTER",
        title: "경기 정보",
        allLeagues: "모든 리그",
        allEvents: "모든 리그·대회",
        eventFilter: "리그·대회",
        seasonFilter: "시즌",
        allSeasons: "모든 시즌",
        allStatus: "전체",
        upcoming: "예정",
        finished: "종료",
        noGames: "표시할 경기가 없습니다"
      },

      standings: {
　　　　  eyebrow: "STANDINGS",
　　　　  title: "순위표",
　　　　  rank: "순위",
　　　　  team: "팀",
　　　　  games: "경기",
　　　　  wins: "승",
　　　　  losses: "패",
        draws: "무",
        points: "승점",
　　　　  pct: "승률",
　　　　  runsScored: "득점",
　　　　  runsAllowed: "실점",
　　　　  diff: "득실차",
　　　　  noData: "순위표 데이터가 없습니다",
        currentSeasonTag: "현재",
        archivedSeasonTag: "보관됨",
        playerTitle: "개인 기록 순위",
        playerEyebrow: "PLAYER RANKINGS",
        playerEvent: "리그·대회",
        playerSeason: "시즌",
        playerCategory: "기록 항목",
        playerRank: "순위",
        playerName: "선수",
        playerTeam: "팀",
        playerValue: "기록",
playerNoData: "표시할 개인 기록이 없습니다",
playerProfile: "선수 상세 정보",
playerProfileSeason: "시즌",
playerProfileTeam: "소속 팀",
playerProfileCategory: "기록 항목",
playerProfileRank: "순위",
playerProfileValue: "기록",
playerProfileLoading: "선수 기록을 불러오는 중…",
playerProfileNoData: "등록된 선수 기록이 없습니다",
playerProfileError: "선수 기록을 불러오지 못했습니다",
playerProfileClose: "닫기",
        playerProfileCompare: "과거 시즌 비교",
        playerProfileCompareHint: "선수 ID로 연결된 기록은 동일 선수로 비교하고, 연결되지 않은 기록은 선수 이름을 기준으로 참고 비교합니다.",
        playerProfileCompareSeason: "비교할 시즌",
        playerProfileCompareNoSeason: "비교할 과거 시즌이 없습니다",
        playerProfileCompareLoading: "과거 시즌 기록을 불러오는 중…",
        playerProfileCompareNoData: "이 시즌에는 비교할 기록이 없습니다",
        playerProfilePrevious: "이전 시즌",
        playerProfileCurrent: "선택 시즌",
        playerProfileMovement: "순위 변동",
        playerProfilePreviousRank: "이전 시즌 순위",
        playerProfilePreviousValue: "이전 시즌 기록",
        playerProfileCurrentRank: "선택 시즌 순위",
        playerProfileCurrentValue: "선택 시즌 기록",
        playerNoSeasons: "공개된 순위 시즌이 없습니다",
        playerNoCategories: "이 시즌에는 공개된 기록 항목이 없습니다",
        playerLoading: "개인 기록을 불러오는 중…",
        playerLoadError: "개인 기록을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요"
　　　　},

      schedule: {
        eyebrow: "TIME TABLE",
        title: "일정",
        upcoming: "예정",
        finished: "종료",
        noGames: "표시할 일정이 없습니다",
        timezone: "표시 시간대"
      },

      scheduleStatus: {
        upcoming: "예정",
        finished: "종료"
      },

      leagues: {
        eyebrow: "LEAGUES",
        title: "리그 소개",
        region: "지역",
        teams: "참가 팀",
        view: "리그 상세 보기 →",
        noLeagues: "리그 정보가 없습니다"
      },

      about: {
        eyebrow: "ABOUT AHBA",
        title: "아시아의 HCBB를,<br><span>하나로 연결합니다.</span>",
        description:
          "Asia HCBB Baseball Alliance（AHBA）는 아시아 각 지역의 HCBB 커뮤니티를 연결하고 경기·리그·대회·교류 정보를 공유하는 Alliance입니다.",
        button: "AHBA 자세히 보기 →"
      },

      footer: {
        subtitle: "Asia HCBB Baseball Alliance",
        rights: "All Rights Reserved.",
        adminPortal: "관리자 로그인"
      },

      common: {
        home: "홈",
        away: "원정",
        vs: "VS",
        at: "@"
      },

      notices: {
        eyebrow: "AHBA NEWS",
        title: "AHBA 공지사항",
        noNotices: "현재 공지사항이 없습니다",
        date: "게시일",
        issuer: "발신처"
      },

    },


    en: {

      nav: {
        games: "GAMES",
        standings: "STANDINGS",
        playerRankings: "PLAYER STATS",
        schedule: "SCHEDULE",
        leagues: "LEAGUES",
        about: "ABOUT AHBA"
      },

      hero: {
　　　　  eyebrow: "ASIA HCBB BASEBALL ALLIANCE",
　　　　  title: "Connecting Asia's HCBB,<br><span>as one community.</span>",
　　　　  description:
　　　　    "Connecting HCBB communities across Asia and sharing information about games, leagues, tournaments and community exchange.",
　　　　  button: "VIEW GAMES & LEAGUES →",
　　　　  games: "VIEW GAMES",
　　　　  schedule: "VIEW SCHEDULE"
　　　　},

      next: {
　　　　  title: "NEXT GAME"
　　　　},

　　　　games: {
　　　　  eyebrow: "MATCH CENTER",
　　　　  title: "Games & Results"
　　　　},

　　　　filter: {
　　　　  all: "All Games",
　　　　  upcoming: "Upcoming",
　　　　  finished: "Finished"
　　　　},

　　　　country: {
　　　　  japan: "Japan",
　　　　  korea: "Korea",
　　　　  taiwan: "Taiwan",
　　　　  newYork: "United States"
　　　　},
       
      nextGame: {
        eyebrow: "NEXT GAME",
        noGame: "There are currently no scheduled games.",
        tbd: "TBD",
        probable: "Probable Pitchers"
      },

      matchCenter: {
        eyebrow: "MATCH CENTER",
        title: "Games",
        allLeagues: "All Leagues",
        allEvents: "All Leagues & Tournaments",
        eventFilter: "LEAGUE / TOURNAMENT",
        seasonFilter: "SEASON",
        allSeasons: "All Seasons",
        allStatus: "All",
        upcoming: "Upcoming",
        finished: "Finished",
        noGames: "No games to display."
      },

      standings: {
　　　　  eyebrow: "STANDINGS",
　　　　  title: "Standings",
　　　　  rank: "#",
　　　　  team: "Team",
　　　　  games: "GP",
　　　　  wins: "W",
　　　　  losses: "L",
        draws: "D",
        points: "PTS",
　　　　  pct: "PCT",
　　　　  runsScored: "RS",
　　　　  runsAllowed: "RA",
　　　　  diff: "DIFF",
　　　　  noData: "No standings data available.",
        currentSeasonTag: "Current",
        archivedSeasonTag: "Archived",
        playerTitle: "Player Rankings",
        playerEyebrow: "PLAYER RANKINGS",
        playerEvent: "League / Tournament",
        playerSeason: "Season",
        playerCategory: "Category",
        playerRank: "Rank",
        playerName: "Player",
        playerTeam: "Team",
        playerValue: "Value",
playerNoData: "No player statistics to display.",
playerProfile: "Player Details",
playerProfileSeason: "Season",
playerProfileTeam: "Team",
playerProfileCategory: "Category",
playerProfileRank: "Rank",
playerProfileValue: "Value",
playerProfileLoading: "Loading player statistics…",
playerProfileNoData: "No statistics are registered for this player.",
playerProfileError: "Could not load player statistics.",
playerProfileClose: "Close",
        playerProfileCompare: "Compare past seasons",
        playerProfileCompareHint: "Records linked by player ID are compared as the same player; unlinked records are matched by name for reference.",
        playerProfileCompareSeason: "Season to compare",
        playerProfileCompareNoSeason: "No previous season is available for comparison.",
        playerProfileCompareLoading: "Loading past-season statistics…",
        playerProfileCompareNoData: "There are no comparable statistics for this season.",
        playerProfilePrevious: "Previous",
        playerProfileCurrent: "Selected",
        playerProfileMovement: "Rank change",
        playerProfilePreviousRank: "Previous rank",
        playerProfilePreviousValue: "Previous value",
        playerProfileCurrentRank: "Selected rank",
        playerProfileCurrentValue: "Selected value",
        playerNoSeasons: "There are no published ranking seasons.",
        playerNoCategories: "There are no published categories for this season.",
        playerLoading: "Loading player rankings…",
        playerLoadError: "Could not load player rankings. Please try again later."
　　　　},
       
      schedule: {
        eyebrow: "TIME TABLE",
        title: "Schedule",
        upcoming: "Upcoming",
        finished: "Finished",
        noGames: "No games to display.",
        timezone: "TIME ZONE"
      },

      scheduleStatus: {
        upcoming: "Upcoming",
        finished: "Finished"
      },

      leagues: {
        eyebrow: "LEAGUES",
        title: "League Introduction",
        region: "Region",
        teams: "Teams",
        view: "VIEW LEAGUE →",
        noLeagues: "No league information available."
      },

      about: {
        eyebrow: "ABOUT AHBA",
        title: "Connecting Asia's HCBB,<br><span>as one community.</span>",
        description:
          "Asia HCBB Baseball Alliance (AHBA) connects HCBB communities across Asia and provides a shared place for games, leagues, tournaments and community exchange.",
        button: "LEARN MORE ABOUT AHBA →"
      },

      footer: {
        subtitle: "Asia HCBB Baseball Alliance",
        rights: "All Rights Reserved.",
        adminPortal: "Admin Login"
      },

      common: {
        home: "Home",
        away: "Away",
        vs: "VS",
        at: "@"
      },

      notices: {
        eyebrow: "AHBA NEWS",
        title: "AHBA News",
        noNotices: "There are currently no notices",
        date: "DATE",
        issuer: "ISSUED BY"
      },

    },


    zh: {

      nav: {
        games: "比賽資訊",
        standings: "積分榜",
        playerRankings: "個人成績",
        schedule: "賽程",
        leagues: "聯賽介紹",
        about: "關於 AHBA"
      },

      hero: {
        eyebrow: "ASIA HCBB BASEBALL ALLIANCE",
        title: "連結亞洲 HCBB，<br><span>讓社群匯聚一處。</span>",
        description:
          "連結亞洲各地區的 HCBB 社群，共享比賽、聯賽、賽事與交流資訊。",
        button: "查看比賽與聯賽 →",
        games: "查看比賽",
        schedule: "查看賽程"
      },

      next: {
        title: "NEXT GAME"
      },

      games: {
        eyebrow: "MATCH CENTER",
        title: "比賽結果與賽程"
      },

      filter: {
        all: "全部比賽",
        upcoming: "即將進行",
        finished: "已結束"
      },

      country: {
        japan: "日本",
        korea: "韓國",
        taiwan: "臺灣",
        newYork: "美國"
      },

      nextGame: {
        eyebrow: "NEXT GAME",
        noGame: "目前沒有安排中的比賽",
        tbd: "待定",
        probable: "預告先發"
      },

      matchCenter: {
        eyebrow: "MATCH CENTER",
        title: "比賽資訊",
        allLeagues: "所有聯賽",
        allEvents: "所有聯賽・大會",
        eventFilter: "聯賽／大會",
        seasonFilter: "賽季",
        allSeasons: "所有賽季",
        allStatus: "全部",
        upcoming: "即將進行",
        finished: "已結束",
        noGames: "沒有可顯示的比賽"
      },

      standings: {
        eyebrow: "STANDINGS",
        title: "積分榜",
        rank: "排名",
        team: "球隊",
        games: "場",
        wins: "勝",
        losses: "負",
        draws: "和",
        points: "積分",
        pct: "勝率",
        runsScored: "得分",
        runsAllowed: "失分",
        diff: "淨勝分",
        noData: "暫無積分榜資料",
        currentSeasonTag: "目前",
        archivedSeasonTag: "已封存",
        playerTitle: "個人成績排行榜",
        playerEyebrow: "PLAYER RANKINGS",
        playerEvent: "聯賽／大會",
        playerSeason: "賽季",
        playerCategory: "成績項目",
        playerRank: "排名",
        playerName: "選手",
        playerTeam: "球隊",
        playerValue: "數值",
playerNoData: "目前沒有可顯示的個人成績",
playerProfile: "選手詳細資料",
playerProfileSeason: "賽季",
playerProfileTeam: "所屬球隊",
playerProfileCategory: "成績項目",
playerProfileRank: "排名",
playerProfileValue: "數值",
playerProfileLoading: "正在載入選手成績…",
playerProfileNoData: "目前沒有此選手的登錄成績",
playerProfileError: "無法載入此選手的成績",
playerProfileClose: "關閉",
        playerProfileCompare: "比較過往賽季",
        playerProfileCompareHint: "已連結選手 ID 的紀錄會視為同一位球員比較；未連結的紀錄則依姓名進行參考比對。",
        playerProfileCompareSeason: "比較賽季",
        playerProfileCompareNoSeason: "沒有可供比較的過往賽季",
        playerProfileCompareLoading: "正在載入過往賽季成績…",
        playerProfileCompareNoData: "此賽季沒有可比較的成績",
        playerProfilePrevious: "前一賽季",
        playerProfileCurrent: "目前選擇",
        playerProfileMovement: "排名變化",
        playerProfilePreviousRank: "前一賽季排名",
        playerProfilePreviousValue: "前一賽季數值",
        playerProfileCurrentRank: "目前賽季排名",
        playerProfileCurrentValue: "目前賽季數值",
        playerNoSeasons: "目前沒有已公開的排名賽季",
        playerNoCategories: "此賽季沒有已公開的成績項目",
        playerLoading: "正在載入個人成績…",
        playerLoadError: "無法載入個人成績，請稍後再試"
      },

      schedule: {
        eyebrow: "TIME TABLE",
        title: "賽程",
        upcoming: "即將進行",
        finished: "已結束",
        noGames: "沒有可顯示的賽程",
        timezone: "顯示時區"
      },

      scheduleStatus: {
        upcoming: "即將進行",
        finished: "已結束"
      },

      leagues: {
        eyebrow: "LEAGUES",
        title: "聯賽介紹",
        region: "地區",
        teams: "參賽球隊",
        view: "查看聯賽詳情 →",
        noLeagues: "暫無聯賽資訊"
      },

      about: {
        eyebrow: "ABOUT AHBA",
        title: "連結亞洲 HCBB，<br><span>讓社群匯聚一處。</span>",
        description:
          "Asia HCBB Baseball Alliance（AHBA）連結亞洲各地區的 HCBB 社群，為比賽、聯賽、賽事與交流提供統一的資訊平台。",
        button: "了解更多關於 AHBA →"
      },

      footer: {
        subtitle: "Asia HCBB Baseball Alliance",
        rights: "All Rights Reserved.",
        adminPortal: "管理員登入"
      },

      common: {
        home: "主隊",
        away: "客隊",
        vs: "VS",
        at: "@"
      },

      notices: {
        eyebrow: "AHBA NEWS",
        title: "AHBA 公告",
        noNotices: "目前沒有公告",
        date: "發布日期",
        issuer: "發布方"
      },

    }

  };


  /* ---------------------------------------------------------
     HELPERS
     --------------------------------------------------------- */

  const $ = (selector) =>
    document.querySelector(selector);

  const $$ = (selector) =>
    Array.from(document.querySelectorAll(selector));


  function t(key) {

    const parts = key.split(".");

    let value =
      translations[currentLang] ||
      translations.ja;

    for (const part of parts) {

      if (
        value &&
        Object.prototype.hasOwnProperty.call(value, part)
      ) {
        value = value[part];
      } else {
        return key;
      }

    }

    return value;
  }


  /*
   * 多言語オブジェクトを表示用文字列に変換
   *
   * 例:
   * {
   *   ja: "日本",
   *   ko: "일본",
   *   en: "Japan",
   *   zh: "日本"
   * }
   */
  function getLocalized(value, fallback = "") {

    if (
      value !== null &&
      value !== undefined &&
      typeof value === "object"
    ) {

      return (
        value[currentLang] ??
        value.ja ??
        value.en ??
        value.ko ??
        value.zh ??
        fallback
      );

    }

    if (
      value !== null &&
      value !== undefined &&
      value !== ""
    ) {
      return String(value);
    }

    return fallback;
  }


  function displayText(value, fallback = "-") {

    const result =
      getLocalized(value, fallback);

    return result === "" ? fallback : result;
  }


  function escapeHTML(value) {

    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }


  function getGameTime(game) {

    return (
      game?.time ??
      game?.startTime ??
      game?.date ??
      game?.datetime ??
      null
    );

  }


  function getGameHome(game) {

    return displayText(
      game?.home ??
      game?.homeTeam ??
      game?.home_team ??
      game?.homeName,
      t("nextGame.tbd")
    );

  }


  function getGameAway(game) {

    return displayText(
      game?.away ??
      game?.awayTeam ??
      game?.away_team ??
      game?.awayName,
      t("nextGame.tbd")
    );

  }


  function getHomeScore(game) {

    const value =
      game?.homeScore ??
      game?.home_score ??
      game?.homeResult;

    return value === null ||
           value === undefined ||
           value === ""
      ? "-"
      : value;

  }


  function getAwayScore(game) {

    const value =
      game?.awayScore ??
      game?.away_score ??
      game?.awayResult;

    return value === null ||
           value === undefined ||
           value === ""
      ? "-"
      : value;

  }


  function getGameLeague(game) {

    return (
      game?.league ??
      game?.leagueId ??
      game?.league_id ??
      game?.eventId ??
      game?.event_id ??
      game?.tournamentId ??
      game?.tournament_id ??
      ""
    );

  }


  function getGameEventId(game) {

    return (
      game?.eventId ??
      game?.event_id ??
      game?.tournamentId ??
      game?.tournament_id ??
      game?.event?.id ??
      game?.tournament?.id ??
      game?.type ??
      ""
　　  );

　　}


　　function getEventById(id) {

     if (!id) {
       return null;
     }

     const events =
       Array.isArray(D.events)
         ? D.events
         : [];

     return (
       events.find(
         event =>
           event &&
           String(event.id) === String(id)
       ) ||
       databaseEvents.find(
         event =>
           event &&
           String(event.id) === String(id)
       ) ||
       null
     );

   }


　　function getEventDescription(id) {
    const event = getEventById(id);
    if (!event || !event.description) return "";
    const value = event.description;
    if (typeof value === "string") {
      try { const parsed = JSON.parse(value); if (parsed && typeof parsed === "object") return displayText(parsed, ""); } catch (_) {}
      return value;
    }
    return displayText(value, "");
  }

  function getEventName(id) {

　　  const event =
　　    getEventById(id);

　　  if (!event) {
　　    return id || "-";
　　  }

　　  return displayText(
　　    event.name,
       event.id
　　  );

　　}


  function getEvents() {
    const eventMap = new Map();

    (Array.isArray(D.events) ? D.events : []).forEach(event => {
      if (event?.id) eventMap.set(String(event.id), event);
    });

    databaseEvents.forEach(event => {
      if (event?.id && !eventMap.has(String(event.id))) {
        eventMap.set(String(event.id), event);
      }
    });

    if (databaseEvents.length) return Array.from(eventMap.values()).filter(event => databaseEvents.some(item => String(item.id) === String(event.id)));

    const fallbackNames = {
      international: { ja: "国際試合", ko: "국제 경기", en: "International", zh: "國際比賽" },
      friendly: { ja: "AHBA交流戦", ko: "AHBA 교류전", en: "AHBA Exchange", zh: "AHBA交流賽" },
      tournament: { ja: "大会", ko: "대회", en: "Tournament", zh: "賽事" },
      other: { ja: "その他", ko: "기타", en: "Other", zh: "其他" }
    };

    (D.games || []).forEach(game => {
      const id = getGameEventId(game);
      if (!id || eventMap.has(String(id))) return;
      eventMap.set(String(id), {
        id,
        name: game?.eventName || game?.tournamentName || fallbackNames[game?.type] || fallbackNames.other
      });
    });

    return Array.from(eventMap.values());
  }


  function getGameStatus(game) {

    return String(
      game?.status ?? ""
    ).toLowerCase();

  }


  function isFinished(game) {
    return ["finished", "completed", "final"].includes(getGameStatus(game));
  }

  function isLive(game) {
    return getGameStatus(game) === "live";
  }

  function isCancelled(game) {
    return getGameStatus(game) === "cancelled";
  }

  function getGameStatusLabel(game) {
    const labels = {
      scheduled: { ja: "予定", ko: "예정", en: "Scheduled", zh: "預定" },
      upcoming: { ja: "予定", ko: "예정", en: "Upcoming", zh: "預定" },
      live: { ja: "試合中", ko: "경기 중", en: "Live", zh: "進行中" },
      final: { ja: "終了", ko: "종료", en: "Final", zh: "結束" },
      finished: { ja: "終了", ko: "종료", en: "Finished", zh: "結束" },
      completed: { ja: "終了", ko: "종료", en: "Completed", zh: "完成" },
      cancelled: { ja: "中止", ko: "취소", en: "Cancelled", zh: "取消" }
    };
    return labels[getGameStatus(game)]?.[currentLang] ||
      (isFinished(game) ? t("matchCenter.finished") : t("matchCenter.upcoming"));
  }


  function getLeagueById(id) {

    if (!id) {
      return null;
    }

    const leagues =
      Array.isArray(D.leagues)
        ? D.leagues
        : [];

    return leagues.find(
      league =>
        league &&
        String(league.id) === String(id)
    ) || null;

  }


  function getLeagueName(id) {

    const league =
      getLeagueById(id);

    if (!league) {
      return id || "-";
    }

    return displayText(
      league.name,
      league.id
    );

  }


  function formatDate(
    value,
    zone = currentZone
  ) {

    if (!value) {
      return "-";
    }

    const date =
      new Date(value);

    if (Number.isNaN(date.getTime())) {
      return displayText(value);
    }

    const locale =
      currentLang === "ja"
        ? "ja-JP"
        : currentLang === "ko"
        ? "ko-KR"
        : currentLang === "zh"
        ? "zh-CN"
        : "en-US";

    try {

      return new Intl.DateTimeFormat(
        locale,
        {
          timeZone: zone,
          month: "numeric",
          day: "numeric",
          weekday: "short",
          hour: "2-digit",
          minute: "2-digit"
        }
      ).format(date);

    } catch {

      return new Intl.DateTimeFormat(
        locale,
        {
          month: "numeric",
          day: "numeric",
          weekday: "short",
          hour: "2-digit",
          minute: "2-digit"
        }
      ).format(date);

    }

  }


  function sortByTimeAscending(a, b) {

    const ta =
      new Date(getGameTime(a) || 0).getTime();

    const tb =
      new Date(getGameTime(b) || 0).getTime();

    return ta - tb;

  }


  function sortByTimeDescending(a, b) {

    return sortByTimeAscending(b, a);

  }


  /* ---------------------------------------------------------
     LANGUAGE
     --------------------------------------------------------- */

  function applyLanguage() {

    document.documentElement.lang =
      currentLang;


    /*
     * 言語ごとの標準タイムゾーン
     */
    const languageZones = {

      ja: "Asia/Tokyo",

      ko: "Asia/Seoul",

      en: "America/New_York",

      zh: "Asia/Taipei"

    };


    if (
      languageZones[currentLang]
    ) {

      currentZone =
        languageZones[currentLang];

    }


    /*
     * 通常テキスト
     */
    $$("[data-i18n]")
      .forEach(el => {

        const key =
          el.dataset.i18n;

        const value =
          t(key);

        if (value !== undefined) {
          el.textContent = value;
        }

      });


    /*
     * HTMLを含む翻訳
     *
     * hero.title
     * about.title
     * など
     */
    $$("[data-i18n-html]")
      .forEach(el => {

        const key =
          el.dataset.i18nHtml;

        const value =
          t(key);

        if (value !== undefined) {
          el.innerHTML = value;
        }

      });


    /*
     * 言語ボタン
     *
     * index.html:
     * .header-language
     *
     * 以前の構造:
     * .language-switcher
     */
    $$(
      ".language-switcher button, " +
      ".header-language button, " +
      "[data-lang]"
    )
      .forEach(button => {

        button.classList.toggle(
          "active",
          button.dataset.lang === currentLang
        );

      });


    updateFilterTexts();

    renderNextGame();

    renderGames();

    renderStandings();

    renderLeagues();

    renderNotices();


    /*
     * タイムゾーンボタン
     */
    $$("[data-zone]")
      .forEach(tab => {

        tab.classList.toggle(
          "active",
          tab.dataset.zone === currentZone
        );

      });

     
    refreshPlayerRankingSeasonLabels();
    renderPlayerRankings();

    updateClock();
  }


  function updateFilterTexts() {

    const leagueFilter =
      $("#leagueFilter");

    const seasonFilter =
      $("#seasonFilter");

    const statusFilter =
      $("#statusFilter");


    /*
     * リーグ・大会フィルター
     */
    if (leagueFilter) {

      const previous =
        leagueFilter.value;

      const options = [
        `<option value="">${escapeHTML(
          t("matchCenter.allEvents")
        )}</option>`
      ];


      getEvents()
        .forEach(event => {

          options.push(`
            <option value="${escapeHTML(
              event.id
            )}">
              ${escapeHTML(
                displayText(
                  event.name,
                  event.id
                )
              )}
            </option>
          `);

        });


      leagueFilter.innerHTML =
        options.join("");


      if (
        Array.from(
          leagueFilter.options
        ).some(
          option =>
            option.value === previous
        )
      ) {
        leagueFilter.value =
          previous;
      }

    }


    /*
     * シーズンフィルター
     * 選択中のリーグ・大会に紐づくシーズンだけを表示する。
     * 大会などシーズンを持たないイベントでは選択不可にする。
     */
    if (seasonFilter) {
      const previous = seasonFilter.value;
      const selectedEvent = leagueFilter?.value || "";
      const relevantGames = (D.games || []).filter(game =>
        !selectedEvent || String(getGameEventId(game)) === String(selectedEvent)
      );
      const seasonMap = new Map();
      relevantGames.forEach(game => {
        if (game?.seasonId && game?.seasonName) {
          seasonMap.set(String(game.seasonId), String(game.seasonName));
        }
      });
      const options = [`<option value="">${escapeHTML(t("matchCenter.allSeasons"))}</option>`];
      Array.from(seasonMap.entries())
        .sort((a, b) => a[1].localeCompare(b[1]))
        .forEach(([id, name]) => {
          options.push(`<option value="${escapeHTML(id)}">${escapeHTML(name)}</option>`);
        });
      seasonFilter.innerHTML = options.join("");
      const hasSeasons = seasonMap.size > 0;
      seasonFilter.disabled = !hasSeasons;
      if (hasSeasons && Array.from(seasonFilter.options).some(option => option.value === previous)) {
        seasonFilter.value = previous;
      } else {
        seasonFilter.value = "";
      }
    }

    /*
     * ステータスフィルター
     */
    if (statusFilter) {

      const previous =
        statusFilter.value;

      statusFilter.innerHTML = `
        <option value="">
          ${escapeHTML(
            t("matchCenter.allStatus")
          )}
        </option>

        <option value="upcoming">
          ${escapeHTML(
            t("matchCenter.upcoming")
          )}
        </option>

        <option value="finished">
          ${escapeHTML(
            t("matchCenter.finished")
          )}
        </option>
      `;


      if (
        Array.from(
          statusFilter.options
        ).some(
          option =>
            option.value === previous
        )
      ) {
        statusFilter.value =
          previous;
      }

    }

  }


  /* ---------------------------------------------------------
     CLOCK
     --------------------------------------------------------- */

  function updateClock() {

    const clock =
      $("#clock");

    const tz =
      $("#tz");

    if (!clock) {
      return;
    }

    const zone =
      currentZone ||
      "Asia/Tokyo";

    const now =
      new Date();

    try {

      clock.textContent =
        new Intl.DateTimeFormat(
          "ja-JP",
          {
            timeZone: zone,
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false
          }
        ).format(now);

    } catch {

      clock.textContent =
        now.toLocaleString();

    }


    if (tz) {

      const labels = {
        "Asia/Tokyo": "JST",
        "Asia/Seoul": "KST",
        "Asia/Taipei": "TST",
        "Asia/Shanghai": "CST",
        "America/New_York": "ET"
      };

      tz.textContent =
        labels[zone] || zone;

    }

  }


  /* ---------------------------------------------------------
     NEXT GAME
     --------------------------------------------------------- */

  function renderProbableStarters(game) {
    const data = game?.detail?.probableStarters;

    if (!data) return "";

    const pitchers = [
      { label: t("common.home"), player: data.home },
      { label: t("common.away"), player: data.away }
    ].filter(item => item.player?.player);

    if (!pitchers.length) return "";

    return `
      <div class="probable-starters">
        <div class="probable-starters-title">
          ${escapeHTML(t("nextGame.probable"))}
        </div>

        <div class="probable-starters-list">
          ${pitchers.map(item => `
            <div class="probable-starter">
              <span class="probable-starter-side">
                ${escapeHTML(item.label)}
              </span>

              <strong>
                ${escapeHTML(item.player.player)}
              </strong>

              ${item.player.hand ? `
                <span class="probable-starter-hand">
                  ${escapeHTML(item.player.hand)}
                </span>
              ` : ""}
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }

   
  function renderNextGame() {

    const container =
      $("#nextGame");

    if (!container) {
      return;
    }


    const games =
      Array.isArray(D.games)
        ? D.games
        : [];

    const now = Date.now();

    const upcoming =
      games
        .filter(game => !isFinished(game) && !isCancelled(game) && !isLive(game))
        .filter(game => {
          const time = new Date(getGameTime(game)).getTime();
          return Number.isFinite(time) && time >= now;
        })
        .sort(sortByTimeAscending);

    if (!upcoming.length) {

      container.innerHTML = `
        <div class="next-game-empty">
          ${escapeHTML(
            t("nextGame.noGame")
          )}
        </div>
      `;

      updateTicker(null);

      return;

    }


    const game =
      upcoming[0];

    const event =
      getEventName(
        getGameEventId(game)
      );


    const home =
      getGameHome(game);

    const away =
      getGameAway(game);


    container.innerHTML = `
      <div class="next-game-card">

        <div class="next-game-league">
          ${escapeHTML(event)}
        </div>

        <div class="next-game-teams">

          <strong>
            ${escapeHTML(home)}
          </strong>

          <span class="next-game-vs">
            VS
          </span>

          <strong>
            ${escapeHTML(away)}
          </strong>

        </div>

        <div class="next-game-time">
          ${escapeHTML(
            formatDate(
              getGameTime(game)
            )
          )}
        </div>

      ${renderProbableStarters(game)}

      </div>
    `;


    updateTicker(game);

  }


  function updateTicker(game) {

    const ticker =
      $("#tickerText");

    if (!ticker) {
      return;
    }

    if (!game) {

      ticker.textContent =
        t("nextGame.noGame");

      return;

    }

    ticker.textContent =
      `${getGameHome(game)}  VS  ${getGameAway(game)}  ·  ` +
      `${formatDate(getGameTime(game))}`;

  }


  /* ---------------------------------------------------------
     MATCH CENTER
     --------------------------------------------------------- */

  function renderGames() {

    const container =
      $("#gamesGrid");

    if (!container) {
      return;
    }


    const leagueFilter =
      $("#leagueFilter");

    const seasonFilter =
      $("#seasonFilter");

    const statusFilter =
      $("#statusFilter");


    const selectedEvent =
      leagueFilter?.value || "";

    const selectedSeason =
      seasonFilter?.value || "";

    const selectedStatus =
      statusFilter?.value || "";


    let games =
      Array.isArray(D.games)
        ? [...D.games]
        : [];


    /*
     * リーグ
     */
    if (selectedEvent) {

      games =
        games.filter(
          game =>
            String(
              getGameEventId(game)
            ) === String(
              selectedEvent
            )
        );

    }


    /*
     * シーズン
     */
    if (selectedSeason) {
      games = games.filter(game => String(game.seasonId || "") === String(selectedSeason));
    }


    /*
     * ステータス
     */
    if (selectedStatus === "finished") {

      games =
        games.filter(
          game => isFinished(game)
        );

    } else if (
      selectedStatus === "upcoming"
    ) {

      games = games.filter(game => !isFinished(game) && !isCancelled(game));

    }


    games.sort(
      sortByTimeAscending
    );


    const count =
      $("#gamesCount");

    if (count) {
      count.textContent =
        String(games.length);
    }


    if (!games.length) {

      container.innerHTML = `
        <div class="empty-state">
          ${escapeHTML(
            t("matchCenter.noGames")
          )}
        </div>
      `;

      return;

    }


    container.innerHTML =
      games
        .map(
          game =>
            createGameCard(game)
        )
        .join("");

  }


  function createGameCard(game) {

    const event =
　    getEventName(
       getGameEventId(game)
      );

    const home =
      getGameHome(game);

    const away =
      getGameAway(game);

    const homeScore =
      getHomeScore(game);

    const awayScore =
      getAwayScore(game);

    const finished =
      isFinished(game);

    const statusClass =
      isLive(game) ? "live" :
      isCancelled(game) ? "cancelled" :
      finished ? "finished" : "upcoming";

    const statusLabel = getGameStatusLabel(game);

    const round =
      displayText(
        game?.round,
        ""
      );

    const gameId =
      game?.id ?? "";

    return `
      <a
        class="game-card"
        href="game.html?id=${encodeURIComponent(gameId)}"
      >

        <div class="game-card-top">

          <span class="game-league">
            ${escapeHTML(event)}
          </span>

          <span class="game-status ${statusClass}">
            ${escapeHTML(statusLabel)}
          </span>

        </div>


        <div class="game-date">
          ${escapeHTML(
            formatDate(
              getGameTime(game)
            )
          )}
        </div>


        <div class="game-teams">

          <div class="game-team home-team">
            <strong>
              ${escapeHTML(home)}
            </strong>
          </div>


          <div class="game-score">

            <span>
              ${escapeHTML(
                String(homeScore)
              )}
            </span>

            <small>–</small>

            <span>
              ${escapeHTML(
                String(awayScore)
              )}
            </span>

          </div>


          <div class="game-team away-team">
            <strong>
              ${escapeHTML(away)}
            </strong>
          </div>

        </div>


        ${
          round
            ? `
              <div class="game-round">
                ${escapeHTML(round)}
              </div>
            `
            : ""
        }


        <div class="game-card-detail-link">

          ${
            currentLang === "ja"
              ? "試合詳細を見る →"
              : currentLang === "ko"
              ? "경기 상세 보기 →"
              : currentLang === "zh"
              ? "查看賽事詳情 →"
              : "VIEW GAME DETAILS →"
          }

        </div>

      </a>
    `;

  }


  /* ---------------------------------------------------------
     STANDINGS
     --------------------------------------------------------- */

  function getStandingsForEvent(id) {

    const standings =
      D.standings || {};


    if (
      Array.isArray(
        standings[id]
      )
    ) {

      return standings[id];

    }


    if (
      id === "current" &&
      Array.isArray(
        standings.current
      )
    ) {

      return standings.current;

    }


    if (
      Array.isArray(standings)
    ) {

      return standings;

    }


    return [];

  }


  function renderStandings() {
    const body = $("#standingsBody");
    if (!body) return;

    const select = $("#standingsLeague");
    let rows = [];

    if (Array.isArray(databaseStandings)) {
      const selectedSeason = select?.value || "";
      rows = databaseStandings
        .filter(row => (row.event_key || row.season_id) === selectedSeason)
        .map(row => ({
          team: row.team_name,
          teamId: row.team_id,
          headToHeadRecords: row.head_to_head_records || {},
          played: Number(row.played || 0),
          wins: Number(row.wins || 0),
          losses: Number(row.losses || 0),
          draws: Number(row.draws || 0),
          winRate: Number(row.win_pct || 0),
          runsFor: Number(row.runs_for || 0),
          runsAgainst: Number(row.runs_against || 0),
          points: Number(row.points || 0),
          rankingMethod: row.ranking_method || "win_pct",
          tieBreakerOrder: Array.isArray(row.tie_breaker_order) ? row.tie_breaker_order : ["head_to_head", "run_diff", "runs_for"],
          runDiff: Number(row.run_diff || 0)
        }))
        ;

      if (Array.isArray(databaseStandings)) {
        const primaryValue = team =>
          (team.rankingMethod || "win_pct") === "points"
            ? team.points
            : team.winRate;
        rows.sort((a, b) => primaryValue(b) - primaryValue(a));

        const orderedRows = [];
        for (let start = 0; start < rows.length;) {
          const primary = primaryValue(rows[start]);
          let end = start + 1;
          while (end < rows.length && primaryValue(rows[end]) === primary) end++;

          const tiedGroup = rows.slice(start, end);
          const order = Array.isArray(tiedGroup[0]?.tieBreakerOrder) && tiedGroup[0].tieBreakerOrder.length
            ? tiedGroup[0].tieBreakerOrder
            : ["head_to_head", "run_diff", "runs_for"];

          const groupHeadToHeadPct = team => {
            let wins = 0;
            let losses = 0;
            for (const opponent of tiedGroup) {
              if (opponent.teamId === team.teamId) continue;
              const record = team.headToHeadRecords?.[String(opponent.teamId)];
              wins += Number(record?.wins || 0);
              losses += Number(record?.losses || 0);
            }
            return wins + losses > 0 ? wins / (wins + losses) : 0;
          };

          tiedGroup.sort((a, b) => {
            for (const criterion of order) {
              let difference = 0;
              if (criterion === "head_to_head") {
                difference = groupHeadToHeadPct(b) - groupHeadToHeadPct(a);
              } else if (criterion === "run_diff") {
                difference = b.runDiff - a.runDiff;
              } else if (criterion === "runs_for") {
                difference = b.runsFor - a.runsFor;
              }
              if (difference !== 0) return difference;
            }
            return String(a.team).localeCompare(String(b.team));
          });

          orderedRows.push(...tiedGroup);
          start = end;
        }
        rows = orderedRows;
      }
    } else {
      const events = getEvents().filter(event =>
        Array.isArray(D.standings?.[event.id])
      );
      const selectedEvent = select?.value || events[0]?.id || "";
      if (select && !select.value && events.length) select.value = events[0].id;
      rows = getStandingsForEvent(selectedEvent);
    }

    if (!rows.length) {
      body.innerHTML = `
        <tr>
          <td colspan="11" class="empty-state">
            ${escapeHTML(t("standings.noData"))}
          </td>
        </tr>
      `;
      return;
    }

    body.innerHTML = rows
      .map((team, index) => createStandingRow(team, index))
      .join("");
  }

  function createStandingRow(
    team,
    index
  ) {

    const name =
      displayText(
        team?.team ??
        team?.name ??
        team?.teamName,
        "-"
      );


    const games =
      team?.played ??
      team?.games ??
      team?.gp ??
      0;


    const wins =
      team?.wins ??
      team?.w ??
      0;


    const losses =
      team?.losses ??
      team?.l ??
      0;

    const draws =
      team?.draws ??
      team?.d ??
      0;


    const runScored =
      team?.runsFor ??
      team?.runsScored ??
      team?.rs ??
      0;

    const runAllowed =
      team?.runsAgainst ??
      team?.runsAllowed ??
      team?.ra ??
      0;

    let winRate =
      team?.winRate ??
      team?.pct ??
      team?.percentage;


    if (
      winRate === undefined &&
      Number(games) > 0
    ) {

      winRate =
        Number(wins) /
        Number(games);

    }


    let winRateText =
      "-";


    if (
      winRate !== undefined &&
      winRate !== null &&
      winRate !== ""
    ) {

      const n =
        Number(winRate);

      if (
        Number.isFinite(n)
      ) {

        winRateText =
          n <= 1
            ? n.toFixed(3).replace(/^0/, "")
            : n.toFixed(3);

      } else {

        winRateText =
          String(winRate);

      }

    }


    const diff =
      Number(runScored) -
      Number(runAllowed);


    return `
      <tr>

        <td class="standing-rank">
          ${index + 1}
        </td>

        <td class="standing-team">
          ${escapeHTML(name)}
        </td>

        <td>
          ${escapeHTML(
            String(games)
          )}
        </td>

        <td>
          ${escapeHTML(
            String(wins)
          )}
        </td>

        <td>
          ${escapeHTML(
            String(losses)
          )}
        </td>

        <td>
          ${escapeHTML(
            String(draws)
          )}
        </td>

        <td>
          ${escapeHTML(
            String(team?.points ?? "-")
          )}
        </td>

        <td>
          ${escapeHTML(
            String(winRateText)
          )}
        </td>

        <td>
          ${escapeHTML(
            String(runScored)
          )}
        </td>

        <td>
          ${escapeHTML(
            String(runAllowed)
          )}
        </td>

        <td>
          ${escapeHTML(
            String(diff)
          )}
        </td>

      </tr>
    `;

  }


  async function setupStandingsFilter() {
    const select = $("#standingsLeague");
    if (!select) return;
    const previous = select.value;
    try {
      const response = await fetch(SUPABASE_URL + "/rest/v1/ahba_event_standings?select=season_id,tournament_id,event_key,event_name,event_type,league_id,league_name,season_name,team_id,team_name,played,wins,losses,draws,win_pct,runs_for,runs_against,run_diff,points,ranking_method,tie_breaker_order,head_to_head_records&order=event_type.asc,event_name.asc,team_name.asc", { headers: { apikey: SUPABASE_PUBLISHABLE_KEY } });
      if (!response.ok) throw new Error("HTTP " + response.status);
      const rows = await response.json();
      if (!Array.isArray(rows)) throw new Error("Invalid standings response");
      databaseStandings = rows;
      let seasonMetadata = [];
      try {
        const seasonResponse = await fetch(SUPABASE_URL + "/rest/v1/seasons?select=id,is_current,is_archived,start_date&is_published=eq.true&order=start_date.desc", { headers: { apikey: SUPABASE_PUBLISHABLE_KEY } });
        if (seasonResponse.ok) { const metadata = await seasonResponse.json(); if (Array.isArray(metadata)) seasonMetadata = metadata; }
      } catch (metadataError) { console.warn("Could not load season labels.", metadataError); }
      const metadataById = new Map(seasonMetadata.map(season => [season.id, season]));
      const groups = Array.from(new Map(rows.map(row => [row.event_key || row.season_id, { event_key: row.event_key || row.season_id, event_type: row.event_type || "league", event_name: row.event_name || row.season_name, league_name: row.league_name, season_name: row.season_name, ranking_method: row.ranking_method, ...(metadataById.get(row.season_id) || {}) }])).values());
      groups.sort((a,b) => { if (a.event_type !== b.event_type) return a.event_type === "league" ? -1 : 1; if (!!a.is_current !== !!b.is_current) return a.is_current ? -1 : 1; if (!!a.is_archived !== !!b.is_archived) return a.is_archived ? 1 : -1; return String(a.event_name || "").localeCompare(String(b.event_name || "")); });
      select.replaceChildren();
      if (!groups.length) { const option=document.createElement("option"); option.value=""; option.textContent=t("standings.noData"); select.appendChild(option); }
      else {
        groups.forEach(group => { const option=document.createElement("option"); option.value=group.event_key; if (group.event_type === "tournament") option.textContent=group.event_name+" · TOURNAMENT"+(group.ranking_method==="points"?" · PTS":" · PCT"); else { const statusLabel=group.is_archived?" · "+t("standings.archivedSeasonTag"):group.is_current?" · "+t("standings.currentSeasonTag"):""; option.textContent=group.league_name+" · "+group.season_name+statusLabel+(group.ranking_method==="points"?" · PTS":" · PCT"); } select.appendChild(option); });
        const preferred=groups.find(group=>group.is_current&&group.event_type==="league")||groups[0];
        select.value=groups.some(group=>group.event_key===previous)?previous:preferred.event_key;
      }
      if (select.dataset.standingsBound !== "true") { select.dataset.standingsBound = "true"; select.addEventListener("change", renderStandings); }
      renderStandings(); return;
    } catch (error) { console.warn("Could not load database standings; using static data.", error); databaseStandings = null; }
    const events = getEvents().filter(event => Array.isArray(D.standings?.[event.id]));
    select.innerHTML = events.map(event => `<option value="${escapeHTML(event.id)}">${escapeHTML(displayText(event.name,event.id))}</option>`).join("");
    if (events.some(event => event.id === previous)) select.value = previous; else if (events.length) select.value = events[0].id;
    if (select.dataset.standingsBound !== "true") { select.dataset.standingsBound = "true"; select.addEventListener("change", renderStandings); }
    renderStandings();
  }
  /* ---------------------------------------------------------
     PLAYER RANKINGS
     --------------------------------------------------------- */

  let playerRankingSeasons = [];
  let playerRankingEvents = [];
  let playerRankingCategories = [];
  let playerRankingRows = [];
  let playerRankingRequest = 0;
  let playerRankingMessageKey = "standings.playerNoData";
  let playerProfileRequest = 0;
  let playerProfileCompareRequest = 0;
  let playerProfileContext = null;

  function setPlayerRankingMessage(key) {
    playerRankingMessageKey = key || "";
    const node = $("#playerRankingsMessage");
    if (node) node.textContent = key ? t(key) : "";
  }

  function refreshPlayerRankingSeasonLabels() {
    const select = $("#playerRankingsSeason");
    if (!select) return;
    playerRankingSeasons.forEach(season => {
      const option = Array.from(select.options).find(item => item.value === season.id);
      if (!option) return;
      const status = season.is_archived ? " · " + t("standings.archivedSeasonTag") : season.is_current ? " · " + t("standings.currentSeasonTag") : "";
      option.textContent = season.name + status;
    });
    const eventSelect = $("#playerRankingsEvent");
    if (eventSelect?.options?.length) eventSelect.options[0].textContent = currentLang === "ja" ? "すべてのリーグ" : currentLang === "ko" ? "모든 리그" : currentLang === "zh" ? "所有聯賽" : "All Leagues";
    if (playerRankingMessageKey) setPlayerRankingMessage(playerRankingMessageKey);
  }

  function renderPlayerRankings() {
    const body = $("#playerRankingsBody");
    if (!body) return;
    if (!playerRankingRows.length) {
      body.innerHTML = '<tr><td colspan="4" class="empty-state">' + escapeHTML(t(playerRankingMessageKey || "standings.playerNoData")) + '</td></tr>';
      return;
    }
    const category = playerRankingCategories.find(item => item.id === $("#playerRankingsCategory")?.value);
    const decimals = Math.max(0, Math.min(6, Number(category?.decimal_places || 0)));
    const suffix = category?.value_suffix || "";
    body.innerHTML = playerRankingRows.map(row => {
      const numericValue = Number(row.value);
      const value = Number.isFinite(numericValue) ? numericValue.toFixed(decimals) + suffix : "-";
      const teamName = row.teams?.name || "-";
      const teamId = row.team_id || "";
      const playerName = row.players?.display_name || row.player_name || "";
      const playerId = row.player_id || "";
      const playerButton = '<button type="button" class="player-profile-trigger" data-player-profile="true" data-player-id="' + escapeHTML(playerId) + '" data-player-name="' + escapeHTML(playerName) + '" data-team-id="' + escapeHTML(teamId) + '">' + escapeHTML(playerName) + '</button>';
      return '<tr><td>' + escapeHTML(row.rank_order) + '</td><td>' + playerButton + '</td><td>' + escapeHTML(teamName) + '</td><td>' + escapeHTML(value) + '</td></tr>';
    }).join("");
  }

  async function loadPlayerRankingRows() {
    const body = $("#playerRankingsBody");
    const categorySelect = $("#playerRankingsCategory");
    if (!body || !categorySelect) return;
    const category = playerRankingCategories.find(item => item.id === categorySelect.value);
    const requestId = ++playerRankingRequest;
    playerRankingRows = [];
    if (!category) {
      const seasonId = $("#playerRankingsSeason")?.value || "";
      setPlayerRankingMessage(seasonId ? "standings.playerNoCategories" : "standings.playerNoSeasons");
      renderPlayerRankings();
      return;
    }
    setPlayerRankingMessage("standings.playerLoading");
    renderPlayerRankings();
    try {
      const params = new URLSearchParams({
        select: "player_id,player_name,team_id,value,rank_order,teams(name),players(display_name)",
        category_id: "eq." + category.id,
        order: "rank_order.asc,value.desc",
        limit: String(Math.max(1, Math.min(100, Number(category.display_limit || 10))))
      });
      const response = await fetch(SUPABASE_URL + "/rest/v1/player_rankings?" + params.toString(), {
        headers: { apikey: SUPABASE_PUBLISHABLE_KEY }
      });
      if (!response.ok) throw new Error("HTTP " + response.status);
      const rows = await response.json();
      if (requestId !== playerRankingRequest) return;
      playerRankingRows = Array.isArray(rows) ? rows : [];
      setPlayerRankingMessage(playerRankingRows.length ? "" : "standings.playerNoData");
    } catch (error) {
      if (requestId !== playerRankingRequest) return;
      console.warn("Could not load player rankings.", error);
      playerRankingRows = [];
      setPlayerRankingMessage("standings.playerLoadError");
    }
    renderPlayerRankings();
  }

  async function openPlayerProfile(playerName, teamId, playerId = "") {
    const dialog = $("#playerProfileDialog");
    const body = $("#playerProfileBody");
    const status = $("#playerProfileStatus");
    const title = $("#playerProfileName");
    const meta = $("#playerProfileMeta");
    const requestId = ++playerProfileRequest;
    playerProfileCompareRequest++;
    playerProfileContext = null;
    const seasonId = $("#playerRankingsSeason")?.value || "";
    const season = playerRankingSeasons.find(item => item.id === seasonId);
    const categories = playerRankingCategories.filter(item => item.season_id === seasonId);
    if (!dialog || !body || !status || !title || !meta || !season || !categories.length) return;
    title.textContent = playerName;
    const currentRow = playerRankingRows.find(row => playerId ? row.player_id === playerId : row.player_name === playerName && (row.team_id || "") === (teamId || ""));
    meta.textContent = t("standings.playerProfileSeason") + ": " + season.name + " · " +
      t("standings.playerProfileTeam") + ": " + (currentRow?.teams?.name || "-");
    status.textContent = t("standings.playerProfileLoading");
    body.innerHTML = "";
    if (!dialog.open) dialog.showModal();
    try {
      const params = new URLSearchParams({
        select: "category_id,value,rank_order",
        category_id: "in.(" + categories.map(item => item.id).join(",") + ")",
        order: "rank_order.asc"
      });
      if (playerId) params.set("player_id", "eq." + playerId);
      else { params.set("player_name", "eq." + playerName); params.set("team_id", teamId ? "eq." + teamId : "is.null"); }
      const response = await fetch(SUPABASE_URL + "/rest/v1/player_rankings?" + params.toString(), {
        headers: { apikey: SUPABASE_PUBLISHABLE_KEY }
      });
      if (!response.ok) throw new Error("HTTP " + response.status);
      const rows = await response.json();
      if (!dialog.open || requestId !== playerProfileRequest) return;
      const categoryById = new Map(categories.map(item => [item.id, item]));
      const ordered = (Array.isArray(rows) ? rows : []).sort((a, b) =>
        Number(categoryById.get(a.category_id)?.sort_order || 0) - Number(categoryById.get(b.category_id)?.sort_order || 0)
      );
      playerProfileContext = { playerName, playerId, teamId, season, categories, currentRows: ordered };
      const compareSelect = $("#playerProfileCompareSeason");
      if (compareSelect) {
        const previousSeasons = playerRankingSeasons.filter(item =>
          item.id !== seasonId && item.league_id === season.league_id
        );
        compareSelect.replaceChildren();
        previousSeasons.forEach(item => {
          const option = document.createElement("option");
          option.value = item.id;
          option.textContent = item.name;
          compareSelect.appendChild(option);
        });
        compareSelect.disabled = previousSeasons.length === 0;
        if (previousSeasons.length) compareSelect.value = previousSeasons[0].id;
      }
      if (!ordered.length) status.textContent = t("standings.playerProfileNoData");
      else status.textContent = "";
      body.innerHTML = ordered.map(row => {
        const category = categoryById.get(row.category_id);
        if (!category) return "";
        const decimals = Math.max(0, Math.min(6, Number(category.decimal_places || 0)));
        const numericValue = Number(row.value);
        const value = Number.isFinite(numericValue) ? numericValue.toFixed(decimals) + (category.value_suffix || "") : "-";
        return '<tr><td>' + escapeHTML(category.label) + '</td><td>' + escapeHTML(row.rank_order) + '</td><td>' + escapeHTML(value) + '</td></tr>';
      }).join("");
      await loadPlayerProfileComparison();
    } catch (error) {
      console.warn("Could not load player profile.", error);
      status.textContent = t("standings.playerProfileError");
    }
  }

  async function loadPlayerProfileComparison() {
    const select = $("#playerProfileCompareSeason");
    const status = $("#playerProfileCompareStatus");
    const body = $("#playerProfileCompareBody");
    if (!select || !status || !body || !playerProfileContext) return;
    const context = playerProfileContext;
    const requestId = ++playerProfileCompareRequest;
    const compareSeasonId = select.value;
    const previousCategories = playerRankingCategories.filter(item => item.season_id === compareSeasonId);
    body.innerHTML = "";
    if (!compareSeasonId || !previousCategories.length) {
      status.textContent = t("standings.playerProfileCompareNoSeason");
      return;
    }
    status.textContent = t("standings.playerProfileCompareLoading");
    try {
      const params = new URLSearchParams({
        select: "category_id,value,rank_order",
        category_id: "in.(" + previousCategories.map(item => item.id).join(",") + ")",
        order: "rank_order.asc"
      });
      if (context.playerId) params.set("player_id", "eq." + context.playerId);
      else params.set("player_name", "eq." + context.playerName);
      const response = await fetch(SUPABASE_URL + "/rest/v1/player_rankings?" + params.toString(), {
        headers: { apikey: SUPABASE_PUBLISHABLE_KEY }
      });
      if (!response.ok) throw new Error("HTTP " + response.status);
      const rows = await response.json();
      if (requestId !== playerProfileCompareRequest || !$("#playerProfileDialog")?.open) return;
      const oldCategories = new Map(previousCategories.map(item => [item.category_key, item]));
      const newCategories = new Map(context.categories.map(item => [item.category_key, item]));
      const oldRows = new Map();
      (Array.isArray(rows) ? rows : []).forEach(row => {
        const category = previousCategories.find(item => item.id === row.category_id);
        if (category) oldRows.set(category.category_key, row);
      });
      const newRows = new Map();
      context.currentRows.forEach(row => {
        const category = context.categories.find(item => item.id === row.category_id);
        if (category) newRows.set(category.category_key, row);
      });
      const keys = [...new Set([...oldCategories.keys(), ...newCategories.keys()])];
      const comparable = keys.filter(key => oldRows.has(key) || newRows.has(key));
      if (!comparable.length) {
        status.textContent = t("standings.playerProfileCompareNoData");
        return;
      }
      const valueText = (row, category) => {
        if (!row || !category) return "-";
        const n = Number(row.value);
        const decimals = Math.max(0, Math.min(6, Number(category.decimal_places || 0)));
        return Number.isFinite(n) ? n.toFixed(decimals) + (category.value_suffix || "") : "-";
      };
      const rankText = row => row ? String(row.rank_order) : "-";
      const movementText = (oldRow, newRow) => {
        if (!oldRow || !newRow) return "-";
        const delta = Number(oldRow.rank_order) - Number(newRow.rank_order);
        if (!Number.isFinite(delta) || delta === 0) return "—";
        return (delta > 0 ? "▲ " : "▼ ") + Math.abs(delta);
      };
      body.innerHTML = comparable.map(key => {
        const oldCategory = oldCategories.get(key);
        const newCategory = newCategories.get(key);
        const oldRow = oldRows.get(key);
        const newRow = newRows.get(key);
        return "<tr><td>" + escapeHTML(newCategory?.label || oldCategory?.label || key) +
          "</td><td>" + escapeHTML(rankText(oldRow)) +
          "</td><td>" + escapeHTML(valueText(oldRow, oldCategory)) +
          "</td><td>" + escapeHTML(rankText(newRow)) +
          "</td><td>" + escapeHTML(valueText(newRow, newCategory)) +
          "</td><td>" + escapeHTML(movementText(oldRow, newRow)) + "</td></tr>";
      }).join("");
      status.textContent = "";
    } catch (error) {
      if (requestId !== playerProfileCompareRequest) return;
      console.warn("Could not load past-season player comparison.", error);
      status.textContent = t("standings.playerProfileError");
    }
  }

  function populatePlayerRankingCategories(preferredId = "") {
    const select = $("#playerRankingsCategory");
    if (!select) return;
    const seasonId = $("#playerRankingsSeason")?.value || "";
    const categories = playerRankingCategories
      .filter(category => category.season_id === seasonId)
      .sort((a, b) => Number(a.sort_order || 0) - Number(b.sort_order || 0));
    select.replaceChildren();
    categories.forEach(category => {
      const option = document.createElement("option");
      option.value = category.id;
      option.textContent = category.label;
      select.appendChild(option);
    });
    if (categories.some(category => category.id === preferredId)) {
      select.value = preferredId;
    } else if (categories.length) {
      select.value = categories[0].id;
    }
    select.disabled = categories.length === 0;
    return categories.length;
  }

  async function setupPlayerRankings() {
    const eventSelect = $("#playerRankingsEvent");
    const seasonSelect = $("#playerRankingsSeason");
    const categorySelect = $("#playerRankingsCategory");
    if (!eventSelect || !seasonSelect || !categorySelect) return;
    try {
      const [seasonResponse, categoryResponse] = await Promise.all([
        fetch(SUPABASE_URL + "/rest/v1/seasons?select=id,name,league_id,is_current,is_archived,start_date,leagues(name)&is_published=eq.true&order=start_date.desc", { headers: { apikey: SUPABASE_PUBLISHABLE_KEY } }),
        fetch(SUPABASE_URL + "/rest/v1/ranking_categories?select=id,season_id,category_key,label,sort_order,display_limit,decimal_places,value_suffix&enabled=eq.true&order=sort_order.asc", { headers: { apikey: SUPABASE_PUBLISHABLE_KEY } })
      ]);
      if (!seasonResponse.ok) throw new Error("Season request failed: " + seasonResponse.status);
      if (!categoryResponse.ok) throw new Error("Category request failed: " + categoryResponse.status);
      const [seasons, categories] = await Promise.all([seasonResponse.json(), categoryResponse.json()]);
      const allowedSeasonIds = new Set((Array.isArray(categories) ? categories : []).map(item => item.season_id));
      playerRankingCategories = Array.isArray(categories) ? categories : [];
      playerRankingSeasons = (Array.isArray(seasons) ? seasons : [])
        .filter(season => allowedSeasonIds.has(season.id) && season.league_id)
        .sort((a, b) => {
          if (!!a.is_current !== !!b.is_current) return a.is_current ? -1 : 1;
          if (!!a.is_archived !== !!b.is_archived) return a.is_archived ? 1 : -1;
          return String(b.start_date || "").localeCompare(String(a.start_date || ""));
        });
      const previousEvent = eventSelect.value;
      playerRankingEvents = Array.from(new Map(playerRankingSeasons.map(season => [
        String(season.league_id),
        { id: String(season.league_id), name: season.leagues?.name || String(season.league_id) }
      ])).values()).sort((a,b) => String(a.name).localeCompare(String(b.name)));
      eventSelect.replaceChildren();
      const allEventOption = document.createElement("option");
      allEventOption.value = "";
      allEventOption.textContent = currentLang === "ja" ? "すべてのリーグ" : currentLang === "ko" ? "모든 리그" : currentLang === "zh" ? "所有聯賽" : "All Leagues";
      eventSelect.appendChild(allEventOption);
      playerRankingEvents.forEach(event => {
        const option = document.createElement("option");
        option.value = event.id;
        option.textContent = event.name;
        eventSelect.appendChild(option);
      });
      if (playerRankingEvents.some(event => event.id === previousEvent)) eventSelect.value = previousEvent;
      else eventSelect.value = "";
      const previousSeason = seasonSelect.value;
      const filteredSeasons = playerRankingSeasons.filter(season => !eventSelect.value || String(season.league_id) === String(eventSelect.value));
      seasonSelect.replaceChildren();
      filteredSeasons.forEach(season => {
        const option = document.createElement("option");
        option.value = season.id;
        seasonSelect.appendChild(option);
      });
      if (filteredSeasons.some(season => season.id === previousSeason)) {
        seasonSelect.value = previousSeason;
      } else if (filteredSeasons.length) {
        const current = filteredSeasons.find(season => season.is_current);
        seasonSelect.value = (current || filteredSeasons[0]).id;
      }
      eventSelect.disabled = playerRankingEvents.length === 0;
      seasonSelect.disabled = filteredSeasons.length === 0;
      refreshPlayerRankingSeasonLabels();
      populatePlayerRankingCategories(categorySelect.value);
      if (eventSelect.dataset.rankingBound !== "true") {
        eventSelect.dataset.rankingBound = "true";
        eventSelect.addEventListener("change", () => {
          const filtered = playerRankingSeasons.filter(season => !eventSelect.value || String(season.league_id) === String(eventSelect.value));
          const previous = seasonSelect.value;
          seasonSelect.replaceChildren();
          filtered.forEach(season => { const option=document.createElement("option"); option.value=season.id; seasonSelect.appendChild(option); });
          if (filtered.some(season=>season.id===previous)) seasonSelect.value=previous;
          else if (filtered.length) seasonSelect.value=(filtered.find(season=>season.is_current)||filtered[0]).id;
          seasonSelect.disabled=!filtered.length;
          refreshPlayerRankingSeasonLabels();
          populatePlayerRankingCategories();
          loadPlayerRankingRows();
        });
      }
      if (seasonSelect.dataset.rankingBound !== "true") {
        seasonSelect.dataset.rankingBound = "true";
        seasonSelect.addEventListener("change", () => { populatePlayerRankingCategories(); loadPlayerRankingRows(); });
      }
      if (categorySelect.dataset.rankingBound !== "true") {
        categorySelect.dataset.rankingBound = "true";
        categorySelect.addEventListener("change", loadPlayerRankingRows);
      }
      const rankingBody = $("#playerRankingsBody");
      if (rankingBody && rankingBody.dataset.profileBound !== "true") {
        rankingBody.dataset.profileBound = "true";
        rankingBody.addEventListener("click", event => {
          const trigger = event.target.closest("[data-player-profile='true']");
          if (trigger) openPlayerProfile(trigger.dataset.playerName || "", trigger.dataset.teamId || "", trigger.dataset.playerId || "");
        });
      }
      const profileDialog = $("#playerProfileDialog");
      if (profileDialog && profileDialog.dataset.bound !== "true") {
        profileDialog.dataset.bound = "true";
        profileDialog.addEventListener("close", () => { playerProfileRequest++; playerProfileCompareRequest++; playerProfileContext = null; });
      }
      const compareSeasonSelect = $("#playerProfileCompareSeason");
      if (compareSeasonSelect && compareSeasonSelect.dataset.bound !== "true") {
        compareSeasonSelect.dataset.bound = "true";
        compareSeasonSelect.addEventListener("change", loadPlayerProfileComparison);
      }
      const profileClose = $("#playerProfileClose");
      if (profileClose && profileClose.dataset.bound !== "true") {
        profileClose.dataset.bound = "true";
        profileClose.addEventListener("click", () => { playerProfileRequest++; $("#playerProfileDialog")?.close(); });
      }
      await loadPlayerRankingRows();
    } catch (error) {
      console.warn("Could not initialize player rankings.", error);
      playerRankingSeasons = [];
      playerRankingCategories = [];
      playerRankingRows = [];
      eventSelect.replaceChildren();
      seasonSelect.replaceChildren();
      categorySelect.replaceChildren();
      eventSelect.disabled = true;
      seasonSelect.disabled = true;
      categorySelect.disabled = true;
      setPlayerRankingMessage("standings.playerLoadError");
      renderPlayerRankings();
    }
  }

  /* ---------------------------------------------------------
     SCHEDULE
     --------------------------------------------------------- */

  function renderSchedule() {

    const container =
      $("#scheduleList");

    if (!container) {
      return;
    }


    const games =
      Array.isArray(D.games)
        ? [...D.games]
        : [];


    let filtered =
      games.filter(
        game =>
          currentScheduleStatus === "finished"
            ? isFinished(game)
            : !isFinished(game)
      );


    if (
      currentScheduleStatus ===
      "finished"
    ) {

      filtered.sort(
        sortByTimeDescending
      );

    } else {

      filtered.sort(
        sortByTimeAscending
      );

    }


    /*
     * カウント
     */
    const upcomingCount =
      games.filter(
        game => !isFinished(game)
      ).length;


    const finishedCount =
      games.filter(
        game => isFinished(game)
      ).length;


    const upcomingEl =
      $("#scheduleUpcomingCount");

    const finishedEl =
      $("#scheduleFinishedCount");


    if (upcomingEl) {
      upcomingEl.textContent =
        String(upcomingCount);
    }


    if (finishedEl) {
      finishedEl.textContent =
        String(finishedCount);
    }


    if (!filtered.length) {

      container.innerHTML = `
        <div class="empty-state">
          ${escapeHTML(
            t("schedule.noGames")
          )}
        </div>
      `;

      return;

    }


    container.innerHTML =
      filtered
        .map(
          game =>
            createScheduleItem(game)
        )
        .join("");

  }


  function createScheduleItem(game) {

    const event =
      getEventName(
        getGameEventId(game)
      );


    const home =
      getGameHome(game);

    const away =
      getGameAway(game);


    const finished =
      isFinished(game);


    const round =
      displayText(
        game?.round,
        ""
      );


    const homeScore =
      getHomeScore(game);

    const awayScore =
      getAwayScore(game);


    return `
      <article class="schedule-item">

        <div class="schedule-date">
          ${escapeHTML(
            formatDate(
              getGameTime(game),
              currentZone
            )
          )}
        </div>


        <div class="schedule-main">

          <div class="schedule-league">
            ${escapeHTML(event)}
          </div>
          ${getEventDescription(getGameEventId(game)) ? '<div class="schedule-event-description">' + escapeHTML(getEventDescription(getGameEventId(game))) + '</div>' : ""}


          <div class="schedule-match">

            <strong>
              ${escapeHTML(home)}
            </strong>

            <span class="schedule-vs">

              ${
                finished
                  ? `${escapeHTML(
                      String(homeScore)
                    )} – ${escapeHTML(
                      String(awayScore)
                    )}`
                  : "VS"
              }

            </span>

            <strong>
              ${escapeHTML(away)}
            </strong>

          </div>


          ${
            round
              ? `
                <div class="schedule-round">
                  ${escapeHTML(round)}
                </div>
              `
              : ""
          }

        </div>


        <div class="schedule-status ${
          finished
            ? "finished"
            : "upcoming"
        }">

          ${
            finished
              ? escapeHTML(
                  t(
                    "scheduleStatus.finished"
                  )
                )
              : escapeHTML(
                  t(
                    "scheduleStatus.upcoming"
                  )
                )
          }

        </div>

      </article>
    `;

  }


  function setupScheduleTabs() {

    const upcoming =
      $("#scheduleUpcomingTab");

    const finished =
      $("#scheduleFinishedTab");


    const tabs =
      [
        upcoming,
        finished
      ].filter(Boolean);


    tabs.forEach(
      tab => {

        /*
         * duplicate listener 防止
         */
        if (
          tab.dataset.scheduleBound ===
          "true"
        ) {
          return;
        }

        tab.dataset.scheduleBound =
          "true";


        tab.addEventListener(
          "click",
          () => {

            currentScheduleStatus =
              tab.dataset.scheduleStatus ||
              "upcoming";


            tabs.forEach(
              item => {

                item.classList.toggle(
                  "active",
                  item === tab
                );

              }
            );


            renderSchedule();

          }
        );

      }
    );


    /*
     * 初期状態
     */
    tabs.forEach(
      tab => {

        tab.classList.toggle(
          "active",
          (
            tab.dataset.scheduleStatus ||
            "upcoming"
          ) ===
          currentScheduleStatus
        );

      }
    );

  }


  function setupTimezoneTabs() {

    const tabs =
      $$("[data-zone]");


    tabs.forEach(
      tab => {

        if (
          tab.dataset.zoneBound ===
          "true"
        ) {
          return;
        }

        tab.dataset.zoneBound =
          "true";


        tab.addEventListener(
          "click",
          () => {

            currentZone =
              tab.dataset.zone ||
              "Asia/Tokyo";


            tabs.forEach(
              item => {

                item.classList.toggle(
                  "active",
                  item === tab
                );

              }
            );


            updateClock();

            renderSchedule();

          }
        );

      }
    );


    /*
     * 東京を初期選択
     */
    tabs.forEach(
      tab => {

        tab.classList.toggle(
          "active",
          tab.dataset.zone ===
          currentZone
        );

      }
    );

  }


/* ---------------------------------------------------------
   AHBA NOTICES
   --------------------------------------------------------- */

function renderNotices() {
  const container = $("#noticesList");
  if (!container) return;

  const notices = Array.isArray(D.notices)
    ? [...D.notices]
        .filter(n => n && n.id && n.title && n.published !== false)
        .sort((a, b) =>
          String(b.date || "").localeCompare(String(a.date || ""))
        )
        .slice(0, 3)
    : [];

  if (!notices.length) {
    container.innerHTML = `
      <div class="empty-state">
        ${escapeHTML(t("notices.noNotices"))}
      </div>
    `;
    return;
  }

  container.innerHTML = notices
    .map(createNoticeCard)
    .join("");
}


function createNoticeCard(notice) {
  const title = displayText(notice.title, "");
  const category = displayText(notice.category, "INFO");

  const issuer = displayText(
    notice.issuer?.name ?? notice.department,
    "AHBA"
  );

  const date = String(notice.date || "-").replace(/-/g, ".");

  const categoryClass = String(category)
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, "");

  return `
    <article class="notice-item notice-title-only">
      <div class="notice-list-content">

        <div class="home-news-meta">

          <span class="news-category category-${escapeHTML(categoryClass)}">
            ${escapeHTML(category)}
          </span>

          <span class="home-news-date">
            <span class="news-meta-label">
              ${escapeHTML(t("notices.date"))}
            </span>
            <strong>${escapeHTML(date)}</strong>
          </span>

          <span class="home-news-issuer">
            <span class="news-meta-label">
              ${escapeHTML(t("notices.issuer"))}
            </span>
            <strong>${escapeHTML(issuer)}</strong>
          </span>

        </div>

        <a
          class="notice-title-link"
          href="./notice.html?id=${encodeURIComponent(notice.id)}"
        >
          ${escapeHTML(title)}
          <span aria-hidden="true">→</span>
        </a>

      </div>
    </article>
  `;
}

   
  /* ---------------------------------------------------------
     LEAGUES
     --------------------------------------------------------- */

  function renderLeagues() {

    const container =
      $("#leagueCards");

    if (!container) {
      return;
    }


    const leagues =
      Array.isArray(D.leagues)
        ? D.leagues.filter(Boolean)
        : [];


    if (!leagues.length) {

      container.innerHTML = `
        <div class="empty-state">
          ${escapeHTML(
            t("leagues.noLeagues")
          )}
        </div>
      `;

      return;

    }


    container.innerHTML =
      leagues
        .map(
          league =>
            createLeagueCard(
              league
            )
        )
        .join("");

  }


  function createLeagueCard(
    league
  ) {

    const name =
      displayText(
        league.name,
        league.id
      );


    const region =
      displayText(
        league.region,
        ""
      );


    const teams =
      Array.isArray(
        league.teams
      )
        ? league.teams.length
        : 0;


    const description =
      displayText(
        league.description,
        ""
      );


    return `
      <article class="league-card">

        <div class="league-code">
          ${escapeHTML(
            league.id
          )}
        </div>


        <h3>
          ${escapeHTML(name)}
        </h3>


        ${
          description
            ? `
              <p>
                ${escapeHTML(
                  description
                )}
              </p>
            `
            : ""
        }


        <div class="league-card-meta">

          ${
            region
              ? `
                <div>
                  <span>
                    ${escapeHTML(
                      t("leagues.region")
                    )}
                  </span>

                  <strong>
                    ${escapeHTML(region)}
                  </strong>
                </div>
              `
              : ""
          }


          <div>
            <span>
              ${escapeHTML(
                t("leagues.teams")
              )}
            </span>

            <strong>
              ${teams}
            </strong>
          </div>

        </div>


        <a
          class="league-card-link"
          href="league.html?id=${encodeURIComponent(
            league.id
          )}"
        >
          ${escapeHTML(
            t("leagues.view")
          )}
        </a>

      </article>
    `;

  }


  /* ---------------------------------------------------------
     FILTER EVENTS
     --------------------------------------------------------- */

  function setupFilters() {

    const leagueFilter =
      $("#leagueFilter");

    const statusFilter =
      $("#statusFilter");


    if (leagueFilter) {

      leagueFilter.addEventListener(
        "change",
        () => {
          updateFilterTexts();
          renderGames();
        }
      );

    }


    if (statusFilter) {

      statusFilter.addEventListener(
        "change",
        renderGames
      );

    }

    const seasonFilter = $("#seasonFilter");
    if (seasonFilter) seasonFilter.addEventListener("change", renderGames);

  }


  /* ---------------------------------------------------------
     LANGUAGE EVENTS
     --------------------------------------------------------- */

  function setupLanguageButtons() {

    $$(
      ".language-switcher button, " +
      ".header-language button, " +
      "[data-lang]"
    )
      .forEach(button => {

        if (
          button.dataset.languageBound ===
          "true"
        ) {
          return;
        }


        button.dataset.languageBound =
          "true";


        button.addEventListener(
          "click",
          () => {

            const lang =
              button.dataset.lang;


            if (
              !translations[lang]
            ) {
              return;
            }


            currentLang =
              lang;


            localStorage.setItem(
              "asiaHCBBLanguage",
              currentLang
            );


            applyLanguage();

          }
        );

      });

  }


  /* ---------------------------------------------------------
     PUBLIC GAMES FROM SUPABASE
     --------------------------------------------------------- */


  async function loadPublicNews() {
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
      renderNotices();
    } catch (error) {
      console.warn("Public news could not be loaded; using legacy data:", error);
    }
  }

  async function loadPublicLeagues() {
    try {
      const params = new URLSearchParams({ select: "id,name,short_name,region,description,public_info,is_published,status", is_published: "eq.true", order: "name.asc" });
      const response = await fetch(`${SUPABASE_URL}/rest/v1/leagues?${params.toString()}`, {
        headers: { apikey: SUPABASE_PUBLISHABLE_KEY, Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}` }
      });
      if (!response.ok) throw new Error(`Supabase leagues request failed: ${response.status}`);
      const rows = await response.json();
      const legacy = new Map((Array.isArray(D.leagues) ? D.leagues : []).map(item => [String(item.id), item]));
      const ids = rows.map(row => row.id).filter(Boolean);
      let teamRows = [];
      if (ids.length) {
        const teamParams = new URLSearchParams({
          select: "id,league_id,name,short_name,is_active",
          is_active: "eq.true",
          league_id: `in.(${ids.map(id => JSON.stringify(String(id))).join(",")})`,
          order: "name.asc"
        });
        const teamResponse = await fetch(`${SUPABASE_URL}/rest/v1/teams?${teamParams.toString()}`, {
          headers: { apikey: SUPABASE_PUBLISHABLE_KEY, Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}` }
        });
        if (!teamResponse.ok) throw new Error(`Supabase teams request failed: ${teamResponse.status}`);
        teamRows = await teamResponse.json();
      }
      const byLeague = new Map();
      teamRows.forEach(team => {
        const key = String(team.league_id);
        if (!byLeague.has(key)) byLeague.set(key, []);
        byLeague.get(key).push({ id: team.id, name: team.name, country: "" });
      });
      D.leagues = rows.map(row => {
        const fallback = legacy.get(String(row.id)) || {};
        const info = row.public_info && typeof row.public_info === "object" ? row.public_info : {};
        const hasInfo = Object.keys(info).length > 0;
        const discord = info.discord && typeof info.discord === "object" ? info.discord : {};
        const dbTeams = byLeague.get(String(row.id)) || [];
        return {
          ...fallback, id: row.id,
          name: hasInfo ? (row.name || fallback.name || row.id) : (fallback.name || row.name || row.id),
          region: row.region || fallback.region || "",
          description: info.description && typeof info.description === "object"
            ? info.description
            : (row.description || fallback.description || ""),
          country: info.country || fallback.country || row.region || "",
          timezone: info.timezone || fallback.timezone || "Asia/Tokyo",
          matchSchedule: Array.isArray(info.matchSchedule) ? info.matchSchedule : (fallback.matchSchedule || []),
          owner: info.owner || fallback.owner || "",
          discord: { ...(fallback.discord || {}), ...discord },
          teams: dbTeams.length ? dbTeams : (fallback.teams || [])
        };
      });
      renderLeagues();
    } catch (error) {
      console.warn("Public league data could not be loaded; using legacy data:", error);
    }
  }


  async function loadPublicGames() {
    try {
      const baseSelect = "id,league_id,season_id,tournament_id,scheduled_at,status,home_score,away_score,counts_for_standings,detail,home:teams!games_home_team_id_fkey(name),away:teams!games_away_team_id_fkey(name)";
      const seasonSelect = baseSelect + ",season:seasons!inner(name,is_published),league:leagues(name,is_published)";
      const tournamentSelect = baseSelect + ",tournament:tournaments!inner(name,description,is_published)";
      const headers = {
        apikey: SUPABASE_PUBLISHABLE_KEY,
        Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`
      };

      // League games and tournament games are fetched separately.
      // PostgREST cannot reliably apply an OR filter across two embedded relations.
      const seasonParams = new URLSearchParams({
        select: seasonSelect,
        "season.is_published": "eq.true",
        league_id: "not.is.null",
        tournament_id: "is.null",
        order: "scheduled_at.asc.nullslast"
      });
      const tournamentParams = new URLSearchParams({
        select: tournamentSelect,
        "tournament.is_published": "eq.true",
        tournament_id: "not.is.null",
        order: "scheduled_at.asc.nullslast"
      });

      const [seasonResponse, tournamentResponse] = await Promise.all([
        fetch(`${SUPABASE_URL}/rest/v1/games?${seasonParams.toString()}`, { method: "GET", headers }),
        fetch(`${SUPABASE_URL}/rest/v1/games?${tournamentParams.toString()}`, { method: "GET", headers })
      ]);

      if (!seasonResponse.ok) throw new Error(`Published season games request failed: ${seasonResponse.status}`);
      if (!tournamentResponse.ok) throw new Error(`Published tournament games request failed: ${tournamentResponse.status}`);

      const [seasonRows, tournamentRows] = await Promise.all([
        seasonResponse.json(),
        tournamentResponse.json()
      ]);
      const rows = [...(seasonRows || []), ...(tournamentRows || [])]
        .sort((a, b) => new Date(a.scheduled_at || 0) - new Date(b.scheduled_at || 0));

      const eventMap = new Map();
      rows.forEach(row => {
        if (row.tournament_id) {
          eventMap.set(String(row.tournament_id), {
            id: row.tournament_id,
            name: row.tournament?.name || row.tournament_id,
            description: row.tournament?.description || "",
            type: "tournament"
          });
        } else if (row.season_id) {
          const eventId = row.league_id;
          eventMap.set(String(eventId), {
            id: eventId,
            name: row.league?.name || eventId,
            description: "",
            type: "league"
          });
        }
      });
      databaseEvents = Array.from(eventMap.values());

      databaseGames = rows.map(row => {
        const isTournament = !!row.tournament_id;
        const eventId = isTournament ? row.tournament_id : row.league_id;
        return {
          id: row.id,
          eventId,
          eventName: isTournament
            ? (row.tournament?.name || row.tournament_id)
            : (row.league?.name || row.league_id),
          leagueId: row.league_id,
          tournamentId: row.tournament_id,
          seasonId: row.season_id,
          type: isTournament ? "tournament" : "league",
          time: row.scheduled_at,
          home: row.home?.name || "—",
          away: row.away?.name || "—",
          homeScore: row.home_score,
          awayScore: row.away_score,
          status: String(row.status || "scheduled").toLowerCase(),
          round: row.detail?.round || row.detail?.roundTitle || "",
          seasonName: row.season?.name || "",
          countsForStandings: row.counts_for_standings,
          detail: row.detail || null,
          source: "supabase"
        };
      });

      // Prefer Admin-managed records; keep legacy fixtures until the migration imports them.
      D.games = databaseGames.length ? databaseGames : (Array.isArray(D.games) ? D.games : []);

      updateFilterTexts();
      renderNextGame();
      renderGames();
    } catch (error) {
      console.warn("Public game data could not be loaded:", error);
    }
  }

  /* ---------------------------------------------------------
     INIT
     --------------------------------------------------------- */

  function init() {

    /*
     * データ確認
     */
    if (
      !Array.isArray(D.leagues)
    ) {
      D.leagues = [];
    }


    if (!Array.isArray(D.games)) D.games = [];


    if (
      !D.standings ||
      typeof D.standings !== "object"
    ) {
      D.standings = {};
    }


   if (!Array.isArray(D.events)) {
　　  D.events = [];
　　}


    /*
     * 各種セットアップ
     */
    setupLanguageButtons();

    setupFilters();

    setupStandingsFilter();
    setupPlayerRankings();


    /*
     * 初回描画
     */
    updateFilterTexts();

    applyLanguage();
     
    renderNextGame();

    renderGames();

    loadPublicLeagues();

    loadPublicGames();

    renderStandings();

    renderLeagues();

    renderNotices();

    loadPublicNews();


    /*
     * 時計
     */
    updateClock();

    setInterval(
      updateClock,
      1000
    );

  }


  /*
   * DOM準備完了後に実行
   */
  if (
    document.readyState ===
    "loading"
  ) {

    document.addEventListener(
      "DOMContentLoaded",
      init
    );

  } else {

    init();

  }

})();
