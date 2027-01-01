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
  let currentGameView = "current";
  let gamesPage = 1;
  const gamesPageSize = 6;
  let publicHeroSlides = null;

  /* ---------------------------------------------------------
     STATE
     --------------------------------------------------------- */

  let currentLang =
    localStorage.getItem("asiaHCBBLanguage") || "en";

  let currentZone = window.AHBA_TIMEZONE?.getTimeZone()
    || Intl.DateTimeFormat().resolvedOptions().timeZone
    || "Asia/Tokyo";


  /* ---------------------------------------------------------
     TRANSLATIONS
     --------------------------------------------------------- */

  const translations = {

    ja: {

      nav: {
        games: "試合情報",
        matchList: "試合一覧",
        standings: "順位表",
        playerRankings: "個人順位",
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
　　　　  title: "TODAY'S GAMES",
        upcomingTitle: "次回の試合"
　　　　},

　　　　games: {
　　　　  eyebrow: "MATCH CENTER",
　　　　  title: "試合結果・予定"
　　　　},

　　　　filter: {
　　　　  all: "すべての試合",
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
        eyebrow: "TODAY'S GAMES",
        noGame: "本日の試合予定はありません",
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
　　　　  allStatus: "すべての試合",
　　　　  upcoming: "予定",
        finished: "終了",
　　　　  noGames: "表示できる試合がありません",
        search: "検索", searchPlaceholder: "試合・チーム・選手を検索",
        currentGames: "現行シーズン", pastGames: "過去シーズン", previousPage: "前へ", nextPage: "次へ"
　　　　},

      standings: {
　　　　  eyebrow: "STANDINGS",
　　　　  title: "順位表",
        eventFilter: "リーグ・大会",
        seasonFilter: "シーズン",
　　　　  rank: "#",
　　　　  team: "チーム",
　　　　  games: "試合",
　　　　  wins: "勝",
　　　　  losses: "敗",
        draws: "分",
        points: "勝ち点",
　　　　  pct: "PCT",
        gb: "GB",
　　　　  runsScored: "RS",
　　　　  runsAllowed: "RA",
　　　　  diff: "DIFF",
　　　　  noData: "順位表のデータがありません",
        currentSeasonTag: "現行",
        archivedSeasonTag: "アーカイブ",
        playerTitle: "個人順位",
        playerEyebrow: "PLAYER RANKINGS",
        playerEvent: "リーグ・大会",
        playerSeason: "シーズン",
        playerCategory: "成績カテゴリ",
        playerRank: "順位",
        playerName: "選手",
        playerTeam: "チーム",
        playerValue: "記録",
playerNoData: "表示できる個人順位がありません",
        playerSelectEvent: "リーグ・大会を選択してください",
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
        playerLoading: "個人順位を読み込んでいます…",
        playerLoadError: "個人順位を読み込めませんでした。時間をおいて再度お試しください"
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
        newsMore: "すべてのお知らせを見る →", matchListMore: "全試合をリストで見る →", guide: "GUIDE / ご利用案内", tickerLoading: "データを読み込んでいます…",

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
        matchList: "경기 목록",
        standings: "순위표",
        playerRankings: "개인 순위",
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
　　　　  title: "TODAY'S GAMES",
        upcomingTitle: "다음 경기"
　　　　},

　　　　games: {
　　　　  eyebrow: "MATCH CENTER",
　　　　  title: "경기 결과·예정"
　　　　},

　　　　filter: {
　　　　  all: "모든 경기",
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
        eyebrow: "TODAY'S GAMES",
        noGame: "오늘 예정된 경기가 없습니다",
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
        allStatus: "모든 경기",
        upcoming: "예정",
        finished: "종료",
        noGames: "표시할 경기가 없습니다",
        search: "검색", searchPlaceholder: "경기·팀·선수 검색",
        currentGames: "현재 시즌", pastGames: "지난 시즌", previousPage: "이전", nextPage: "다음"
      },

      standings: {
　　　　  eyebrow: "STANDINGS",
　　　　  title: "순위표",
        eventFilter: "리그·대회",
        seasonFilter: "시즌",
　　　　  rank: "순위",
　　　　  team: "팀",
　　　　  games: "경기",
　　　　  wins: "승",
　　　　  losses: "패",
        draws: "무",
        points: "승점",
　　　　  pct: "승률",
        gb: "게임차",
　　　　  runsScored: "득점",
　　　　  runsAllowed: "실점",
　　　　  diff: "득실차",
　　　　  noData: "순위표 데이터가 없습니다",
        currentSeasonTag: "현재",
        archivedSeasonTag: "보관됨",
        playerTitle: "개인 순위",
        playerEyebrow: "PLAYER RANKINGS",
        playerEvent: "리그·대회",
        playerSeason: "시즌",
        playerCategory: "기록 항목",
        playerRank: "순위",
        playerName: "선수",
        playerTeam: "팀",
        playerValue: "기록",
playerNoData: "표시할 개인 기록이 없습니다",
        playerSelectEvent: "리그·대회를 선택해 주세요",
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
        newsMore: "모든 공지 보기 →", matchListMore: "전체 경기를 목록으로 보기 →", guide: "GUIDE / 이용 안내", tickerLoading: "데이터를 불러오는 중…",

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
        matchList: "MATCH LIST",
        standings: "STANDINGS",
        playerRankings: "PLAYER RANKINGS",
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
　　　　  title: "TODAY'S GAMES",
        upcomingTitle: "UPCOMING GAMES"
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
        eyebrow: "TODAY'S GAMES",
        noGame: "There are no games scheduled for today.",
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
        allStatus: "All Games",
        upcoming: "Upcoming",
        finished: "Finished",
        noGames: "No games to display.",
        search: "Search", searchPlaceholder: "Search games, teams or players",
        currentGames: "Current Season", pastGames: "Past Seasons", previousPage: "Previous", nextPage: "Next"
      },

      standings: {
　　　　  eyebrow: "STANDINGS",
　　　　  title: "Standings",
        eventFilter: "League / Tournament",
        seasonFilter: "Season",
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
        playerSelectEvent: "Select a league or tournament first.",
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
        newsMore: "View all news →", matchListMore: "View all matches as a list →", guide: "GUIDE / User Guide", tickerLoading: "Loading data…",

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
        matchList: "比賽列表",
        standings: "積分榜",
        playerRankings: "個人排名",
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
        title: "TODAY'S GAMES",
        upcomingTitle: "即將舉行的賽事"
      },

      games: {
        eyebrow: "MATCH CENTER",
        title: "比賽結果與賽程"
      },

      filter: {
        all: "所有比賽",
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
        eyebrow: "TODAY'S GAMES",
        noGame: "今天沒有預定的比賽",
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
        allStatus: "所有比賽",
        upcoming: "即將進行",
        finished: "已結束",
        noGames: "沒有可顯示的比賽",
        search: "搜尋", searchPlaceholder: "搜尋比賽、球隊或選手",
        currentGames: "目前賽季", pastGames: "過往賽季", previousPage: "上一頁", nextPage: "下一頁"
      },

      standings: {
        eyebrow: "STANDINGS",
        title: "積分榜",
        eventFilter: "聯賽／大會",
        seasonFilter: "賽季",
        rank: "排名",
        team: "球隊",
        games: "場",
        wins: "勝",
        losses: "負",
        draws: "和",
        points: "積分",
        pct: "勝率",
        gb: "勝差",
        gb: "GB",
        runsScored: "得分",
        runsAllowed: "失分",
        diff: "淨勝分",
        noData: "暫無積分榜資料",
        currentSeasonTag: "目前",
        archivedSeasonTag: "已封存",
        playerTitle: "個人排名",
        playerEyebrow: "PLAYER RANKINGS",
        playerEvent: "聯賽／大會",
        playerSeason: "賽季",
        playerCategory: "成績項目",
        playerRank: "排名",
        playerName: "選手",
        playerTeam: "球隊",
        playerValue: "數值",
playerNoData: "目前沒有可顯示的個人排名",
        playerSelectEvent: "請先選擇聯賽或大會",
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
        playerLoading: "正在載入個人排名…",
        playerLoadError: "無法載入個人排名，請稍後再試"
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
        newsMore: "查看所有公告 →", matchListMore: "以列表查看所有比賽 →", guide: "GUIDE / 使用指南", tickerLoading: "正在載入資料…",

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


  function getGameLocation(game) {
    return displayText(
      game?.detail?.gameLocation ??
      game?.detail?.location ??
      game?.gameLocation ??
      game?.game_location,
      ""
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

  window.addEventListener("ahba-timezone-change", () => {
    currentZone = window.AHBA_TIMEZONE?.getTimeZone() || currentZone;
    renderNextGame();
    renderGames();
    if (typeof renderSchedule === "function") renderSchedule();
  });

  function applyLanguage() {

    document.documentElement.lang =
      currentLang;

    const gameSearch = $("#gameSearch");
    if (gameSearch) {
      const searchLabel = t("matchCenter.searchPlaceholder");
      gameSearch.placeholder = searchLabel;
      gameSearch.setAttribute("aria-label", searchLabel);
    }

    /*
     * 言語ごとの標準タイムゾーン
     */
    const languageZones = {

      ja: "Asia/Tokyo",

      ko: "Asia/Seoul",

      en: "America/New_York",

      zh: "Asia/Taipei"

    };


    currentZone = window.AHBA_TIMEZONE?.getTimeZone()
      || currentZone
      || languageZones[currentLang]
      || "Asia/Tokyo";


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
    populatePlayerRankingCategories($("#playerRankingsCategory")?.value || "");
    renderPlayerRankings();
    updatePublicHeroSlideText();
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
        (!selectedEvent || String(getGameEventId(game)) === String(selectedEvent)) &&
        (currentGameView === "archive" ? !isCurrentMatchCenterGame(game) : isCurrentMatchCenterGame(game))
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

   
  function getDateKeyInZone(value, zone = currentZone) {
    const date = value instanceof Date ? value : new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    try { const parts = new Intl.DateTimeFormat("en-CA", { timeZone: zone, year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(date); const part = type => parts.find(item => item.type === type)?.value || ""; return `${part("year")}-${part("month")}-${part("day")}`; }
    catch { return date.toISOString().slice(0, 10); }
  }
  function isCurrentMatchCenterGame(game) {
    if (game?.seasonId) {
      if (typeof game.seasonIsCurrent === "boolean" || typeof game.seasonIsArchived === "boolean") {
        return game.seasonIsCurrent === true && game.seasonIsArchived !== true;
      }
      return true;
    }
    if (game?.tournamentId) {
      const today = getDateKeyInZone(new Date());
      const tournamentEnd = game.tournamentEndDate ? String(game.tournamentEndDate).slice(0, 10) : "";
      if (tournamentEnd) return tournamentEnd >= today;
      const gameDate = getDateKeyInZone(getGameTime(game));
      return !!gameDate && gameDate >= today;
    }
    return true;
  }


  function heroSlideText(value) {
    if (value && typeof value === "object") return value[currentLang] || value.ja || value.en || value.ko || value.zh || "";
    return value || "";
  }
  function escapeHeroText(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[character]));
  }
  function safeHeroSlideLink(value) {
    const link = String(value || "#").trim();
    if (link.startsWith("#")) return link;
    if (link.startsWith("/") && !link.startsWith("//")) return link;
    try { const parsed = new URL(link, location.origin); if (parsed.protocol === "https:") return parsed.href; } catch (_) {}
    return "#";
  }
  function heroSlideArtMarkup(variant, eyebrow, design = {}) {
    const kicker = escapeHeroText(eyebrow || "ASIA HCBB");
    if (variant === "match") return '<div class="hero-slide-art hero-slide-art--match" aria-hidden="true"><span class="hero-art-kicker">' + kicker + '</span><strong>GAME<br><em>ON.</em></strong><div class="hero-art-score"><span>HOME</span><b>VS</b><span>AWAY</span></div></div>';
    if (variant === "league") return '<div class="hero-slide-art hero-slide-art--league" aria-hidden="true"><span class="hero-art-kicker">' + kicker + '</span><strong>ONE<br><em>ALLIANCE.</em></strong><div class="hero-art-map"><span>JP</span><span>KR</span><span>TW</span><span>ASIA</span></div></div>';
    if (variant === "custom") {
      const customHeading = escapeHeroText(String(design.custom_heading || "AHBA").slice(0,30));
      const customHighlight = escapeHeroText(String(design.custom_highlight || "FEATURE.").slice(0,30));
      const customSubtitle = escapeHeroText(String(design.custom_subtitle || "COMMUNITY / COMPETITION / CONNECTION").slice(0,100));
      return '<div class="hero-slide-art hero-slide-art--custom" aria-hidden="true"><span class="hero-art-kicker">' + kicker + '</span><strong>' + customHeading + '<br><em>' + customHighlight + '</em></strong><span class="hero-art-sub">' + customSubtitle + '</span></div>';
    }
    return '<div class="hero-slide-art hero-slide-art--identity" aria-hidden="true"><span class="hero-art-kicker">' + kicker + '</span><strong>AHBA</strong><span class="hero-art-sub">ASIA HCBB<br>BASEBALL ALLIANCE</span><span class="hero-art-orbit"></span></div>';
  }
  function updatePublicHeroSlideText() {
    if (!Array.isArray(publicHeroSlides)) return;
    const carousel = $(".hero-carousel");
    if (!carousel) return;
    publicHeroSlides.forEach((row,index) => {
      const slide = carousel.querySelector('[data-hero-slide="' + index + '"]');
      if (!slide) return;
      const eyebrow=slide.querySelector("[data-hero-eyebrow]"), title=slide.querySelector("[data-hero-title]"), description=slide.querySelector("[data-hero-description]"), link=slide.querySelector("[data-hero-link]");
      const design = row.design_settings && typeof row.design_settings === "object" ? row.design_settings : {};
      const accent = /^#[0-9a-f]{6}$/i.test(design.accent_color || "") ? design.accent_color : "#55d8ff";
      slide.style.setProperty("--hero-accent-color", accent);
      slide.style.setProperty("--hero-title-size", Math.min(76, Math.max(32, Number(design.title_size) || 64)) + "px");
      slide.style.setProperty("--hero-overlay-opacity", String(Math.min(90, Math.max(25, Number(design.overlay_opacity) || 78)) / 100));
      slide.style.backgroundPosition = ({center:"center",top:"center top",bottom:"center bottom",left:"left center",right:"right center"}[design.background_position] || "center");
      slide.classList.toggle("hero-text-centered", design.alignment === "center");
      if (eyebrow) eyebrow.textContent=heroSlideText(row.eyebrow);
      if (title) title.textContent=heroSlideText(row.title);
      if (description) description.textContent=heroSlideText(row.description);
      if (link) link.textContent=heroSlideText(row.link_label) || (row.linked_news_id ? ({ja:"記事を読む",ko:"기사 읽기",en:"Read article",zh:"閱讀文章"}[currentLang] || "記事を読む") : "");
    });
  }
  function renderPublicHeroSlides() {
    const carousel=$(".hero-carousel");
    if(!carousel||!Array.isArray(publicHeroSlides))return;
    if(!publicHeroSlides.length){carousel.hidden=true;return;}
    carousel.hidden=false;
    const track=carousel.querySelector(".hero-carousel-track"), dots=carousel.querySelector(".hero-carousel-dots");
    if(!track||!dots)return;
    if(carousel.dataset.heroDynamicReady!=="true"){
      track.innerHTML=publicHeroSlides.map((row,index)=>{
        const variant=["identity","match","league","custom"].includes(row.variant)?row.variant:"identity";
        const heading=index===0?"h1":"h2";
        return '<article class="hero-slide hero-slide--'+variant+'" data-hero-slide="'+index+'" aria-hidden="'+(index===0?"false":"true")+'"><div class="hero-slide-copy"><div class="eyebrow" data-hero-eyebrow></div><'+heading+' data-hero-title></'+heading+'><p data-hero-description></p><a class="btn primary" data-hero-link href="'+escapeHeroText(safeHeroSlideLink(row.link_url))+'"></a></div>'+heroSlideArtMarkup(variant,heroSlideText(row.eyebrow),row.design_settings || {})+'<span class="hero-slide-index" aria-hidden="true">'+String(index+1).padStart(2,"0")+' <i>/ '+String(publicHeroSlides.length).padStart(2,"0")+'</i></span></article>';
      }).join("");
      dots.replaceChildren();
      publicHeroSlides.forEach((row,index)=>{
        const button=document.createElement("button");
        button.type="button";button.dataset.heroDot=String(index);button.setAttribute("aria-label","スライド "+(index+1)+" を表示");button.setAttribute("aria-pressed",index===0?"true":"false");
        if(index===0)button.classList.add("is-active");
        dots.appendChild(button);
      });
      const controls=carousel.querySelector(".hero-carousel-controls");
      if(controls)controls.hidden=publicHeroSlides.length<2;
      publicHeroSlides.forEach((row,index)=>{
        if(!row.image_url)return;
        let imageUrl="";
        try{const parsed=new URL(String(row.image_url),location.origin);if(parsed.protocol==="https:")imageUrl=parsed.href;}catch(_){}
        if(!imageUrl)return;
        const slide=track.querySelector('[data-hero-slide="'+index+'"]');
        if(slide){slide.classList.add("has-background-image");slide.style.backgroundImage="url("+JSON.stringify(imageUrl)+")";}
      });
      carousel.dataset.heroDynamicReady="true";
    }
    updatePublicHeroSlideText();
  }
  async function loadPublicHeroSlides() {
    try{
      const params=new URLSearchParams({select:"id,sort_order,variant,eyebrow,title,description,link_label,link_url,linked_news_id,image_url,design_settings,is_active",is_active:"eq.true",order:"sort_order.asc,created_at.asc"});
      const response=await fetch(SUPABASE_URL+"/rest/v1/hero_slides?"+params.toString(),{headers:{apikey:SUPABASE_PUBLISHABLE_KEY,Authorization:"Bearer "+SUPABASE_PUBLISHABLE_KEY}});
      if(!response.ok)throw new Error("Hero slide request failed: "+response.status);
      const rows=await response.json();
      let publishedNewsIds=new Set();
      try {
        const publishedNewsResponse=await fetch(SUPABASE_URL+"/rest/v1/news_articles?"+new URLSearchParams({select:"id",published:"eq.true"}).toString(),{headers:{apikey:SUPABASE_PUBLISHABLE_KEY,Authorization:"Bearer "+SUPABASE_PUBLISHABLE_KEY}});
        if(publishedNewsResponse.ok){
          const publishedNews=await publishedNewsResponse.json();
          publishedNewsIds=new Set((Array.isArray(publishedNews)?publishedNews:[]).map(article=>String(article.id)));
        }
      } catch(newsError) {
        console.warn("Published news status could not be checked for hero slides:",newsError);
      }
      publicHeroSlides=(Array.isArray(rows)?rows:[]).map(row=>{
        if(!row.linked_news_id)return row;
        return {...row,link_url:publishedNewsIds.has(String(row.linked_news_id))?"./notice.html?id="+encodeURIComponent(row.linked_news_id):"#"};
      });
      renderPublicHeroSlides();
    }catch(error){publicHeroSlides=null;console.warn("Public hero slides could not be loaded; using built-in slides:",error);}
  }

  function setupHeroCarousel() {
    const carousel = $(".hero-carousel");
    if (!carousel || carousel.dataset.carouselReady === "true") return;
    const slides = Array.from(carousel.querySelectorAll("[data-hero-slide]"));
    const dots = Array.from(carousel.querySelectorAll("[data-hero-dot]"));
    const previous = carousel.querySelector("[data-hero-prev]");
    const next = carousel.querySelector("[data-hero-next]");
    if (!slides.length) return;
    if (slides.length === 1) {
      slides[0].classList.add("is-active");
      slides[0].setAttribute("aria-hidden","false");
      const controls = carousel.querySelector(".hero-carousel-controls");
      if (controls) controls.hidden = true;
      carousel.dataset.carouselReady = "true";
      return;
    }

    let activeIndex = 0;
    let timer = null;
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    const showSlide = (index) => {
      activeIndex = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        const active = i === activeIndex;
        slide.classList.toggle("is-active", active);
        slide.setAttribute("aria-hidden", active ? "false" : "true");
      });
      dots.forEach((dot, i) => {
        const active = i === activeIndex;
        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-pressed", active ? "true" : "false");
      });
    };
    const stopAuto = () => {
      if (timer) window.clearInterval(timer);
      timer = null;
    };
    const startAuto = () => {
      stopAuto();
      if (reducedMotion || document.hidden) return;
      timer = window.setInterval(() => showSlide(activeIndex + 1), 6500);
    };

    dots.forEach((dot, i) => dot.addEventListener("click", () => {
      showSlide(i);
      startAuto();
    }));
    previous?.addEventListener("click", () => {
      showSlide(activeIndex - 1);
      startAuto();
    });
    next?.addEventListener("click", () => {
      showSlide(activeIndex + 1);
      startAuto();
    });
    carousel.addEventListener("mouseenter", stopAuto);
    carousel.addEventListener("mouseleave", startAuto);
    carousel.addEventListener("focusin", stopAuto);
    carousel.addEventListener("focusout", event => {
      if (!carousel.contains(event.relatedTarget)) startAuto();
    });
    document.addEventListener("visibilitychange", startAuto);

    carousel.dataset.carouselReady = "true";
    showSlide(0);
    startAuto();
  }

  function renderNextGame() {
    const container = $("#nextGame");
    if (!container) return;

    // Today's Games must contain only games on the viewer's current calendar date.
    const todayKey = getDateKeyInZone(new Date());
    const todayGames = (Array.isArray(D.games) ? D.games : [])
      .filter(game => !isCancelled(game))
      .filter(game => getDateKeyInZone(getGameTime(game)) === todayKey)
      .sort(sortByTimeAscending);

    const heading = document.querySelector(".next-card > .section-mini");
    if (heading) heading.textContent = t("next.title");

    if (!todayGames.length) {
      container.innerHTML = `<div class="next-game-empty">${escapeHTML(t("nextGame.noGame"))}</div>`;
      updateTicker([]);
      return;
    }

    container.innerHTML = todayGames.map(game => {
      const showScore = isFinished(game) || isLive(game);
      const score = showScore
        ? `<div class="next-game-score"><span>${escapeHTML(getHomeScore(game))}</span><b>:</b><span>${escapeHTML(getAwayScore(game))}</span></div>`
        : `<span class="next-game-vs">VS</span>`;
      return `
        <a class="next-game-card" href="game.html?id=${encodeURIComponent(game.id || "")}" aria-label="${escapeHTML(getGameHome(game) + " vs " + getGameAway(game) + " - " + formatDate(getGameTime(game)))}">
          <div class="next-game-card-meta"><div class="next-game-league">${escapeHTML(getEventName(getGameEventId(game)))}</div><span class="next-game-status ${isFinished(game) ? "finished" : isLive(game) ? "live" : "upcoming"}">${escapeHTML(getGameStatusLabel(game))}</span></div>
          <div class="next-game-teams"><strong>${escapeHTML(getGameHome(game))}</strong>${score}<strong>${escapeHTML(getGameAway(game))}</strong></div>
          <div class="next-game-time">${escapeHTML(formatDate(getGameTime(game)))}</div>
          ${getGameLocation(game) ? `<div class="next-game-server"><span class="game-server">${escapeHTML(getGameLocation(game))}</span></div>` : ""}
          ${renderProbableStarters(game)}
        </a>`;
    }).join("");

    updateTicker(todayGames);
  }
  function updateTicker(games) {
    const ticker=$("#tickerText");if(!ticker)return;
    if(!Array.isArray(games)||!games.length){ticker.textContent=t("nextGame.noGame");return;}
    const first=games[0], countLabel=games.length>1?` · ${games.length} GAMES`:"";
    ticker.textContent=`${getGameHome(first)} VS ${getGameAway(first)} · ${formatDate(getGameTime(first))}${countLabel}`;
  }

  /* ---------------------------------------------------------
     MATCH CENTER
     --------------------------------------------------------- */

  function renderGames() {
    const container = $("#gamesGrid");
    if (!container) return;
    const leagueFilter = $("#leagueFilter"), seasonFilter = $("#seasonFilter"), statusFilter = $("#statusFilter");
    const selectedEvent = leagueFilter?.value || "", selectedSeason = seasonFilter?.value || "", selectedStatus = statusFilter?.value || "";
    const searchQuery = ($("#gameSearch")?.value || "").trim().toLocaleLowerCase();
    let games = (Array.isArray(D.games) ? [...D.games] : [])
      .filter(game => currentGameView === "archive" ? !isCurrentMatchCenterGame(game) : isCurrentMatchCenterGame(game));
    if (selectedEvent) games = games.filter(game => String(getGameEventId(game)) === String(selectedEvent));
    if (selectedSeason) games = games.filter(game => String(game.seasonId || "") === String(selectedSeason));
    if (selectedStatus === "finished") games = games.filter(game => isFinished(game));
    else if (selectedStatus === "upcoming") games = games.filter(game => !isFinished(game) && !isCancelled(game));
    if (searchQuery) {
      games = games.filter(game => {
        const searchableText = [
          getGameHome(game),
          getGameAway(game),
          game?.seasonName || "",
          game?.round || "",
          game?.detail?.round || "",
          game?.detail?.roundTitle || "",
          JSON.stringify(game || {})
        ].join(" ").toLocaleLowerCase();
        return searchableText.includes(searchQuery);
      });
    }
    games.sort(sortByTimeAscending);
    const count = $("#gamesCount");
    if (count) count.textContent = String(games.length);
    const pagination = $("#gamesPagination");
    if (!games.length) {
      container.innerHTML = `<div class="empty-state">${escapeHTML(t("matchCenter.noGames"))}</div>`;
      if (pagination) pagination.innerHTML = "";
      gamesPage = 1;
      return;
    }
    const totalPages = Math.max(1, Math.ceil(games.length / gamesPageSize));
    gamesPage = Math.min(Math.max(1, gamesPage), totalPages);
    const start = (gamesPage - 1) * gamesPageSize;
    container.innerHTML = games.slice(start, start + gamesPageSize).map(createGameCard).join("");
    if (pagination) {
      pagination.innerHTML = totalPages > 1 ? `
        <button type="button" class="games-page-button" data-games-page="${gamesPage - 1}" ${gamesPage <= 1 ? "disabled" : ""}>${escapeHTML(t("matchCenter.previousPage"))}</button>
        <span class="games-page-count">${gamesPage} / ${totalPages}</span>
        <button type="button" class="games-page-button" data-games-page="${gamesPage + 1}" ${gamesPage >= totalPages ? "disabled" : ""}>${escapeHTML(t("matchCenter.nextPage"))}</button>
      ` : "";
    }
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

    const gameLocation = getGameLocation(game);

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

        ${gameLocation ? `
          <span class="game-server">${escapeHTML(gameLocation)}</span>
        ` : ""}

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
    const body=$("#standingsBody"); if(!body)return;
    const eventSelect=$("#standingsEvent"), seasonSelect=$("#standingsSeason");
    let rows=[];
    if(Array.isArray(databaseStandings)){
      const [type,id]=(eventSelect?.value||"").split(":",2), seasonId=seasonSelect?.value||"";
      rows=databaseStandings.filter(row=>type==="league"
        ? row.event_type==="league"&&String(row.league_id)===id&&String(row.season_id)===seasonId
        : type==="tournament"&&row.event_type==="tournament"&&String(row.tournament_id)===id
      ).map(row=>({
        team:row.team_name,teamId:row.team_id,headToHeadRecords:row.head_to_head_records||{},
        played:Number(row.played||0),wins:Number(row.wins||0),losses:Number(row.losses||0),draws:Number(row.draws||0),
        winRate:Number(row.win_pct||0),runsFor:Number(row.runs_for||0),runsAgainst:Number(row.runs_against||0),
        points:Number(row.points||0),rankingMethod:row.ranking_method||"win_pct",
        tieBreakerOrder:Array.isArray(row.tie_breaker_order)?row.tie_breaker_order:["head_to_head","run_diff","runs_for"],
        runDiff:Number(row.run_diff||0)
      }));
      const primary=t=>(t.rankingMethod||"win_pct")==="points"?t.points:t.winRate;
      rows.sort((a,b)=>primary(b)-primary(a));
      const ordered=[];
      for(let start=0;start<rows.length;){
        const p=primary(rows[start]);let end=start+1;while(end<rows.length&&primary(rows[end])===p)end++;
        const group=rows.slice(start,end),order=Array.isArray(group[0]?.tieBreakerOrder)&&group[0].tieBreakerOrder.length?group[0].tieBreakerOrder:["head_to_head","run_diff","runs_for"];
        const h2h=t=>{let w=0,l=0;for(const opponent of group){if(opponent.teamId===t.teamId)continue;const rec=t.headToHeadRecords?.[String(opponent.teamId)];w+=Number(rec?.wins||0);l+=Number(rec?.losses||0);}return w+l?w/(w+l):0;};
        group.sort((a,b)=>{for(const c of order){let d=0;if(c==="head_to_head")d=h2h(b)-h2h(a);else if(c==="run_diff")d=b.runDiff-a.runDiff;else if(c==="runs_for")d=b.runsFor-a.runsFor;if(d)return d;}return String(a.team).localeCompare(String(b.team));});
        ordered.push(...group);start=end;
      }
      rows=ordered;
    }else{const [fallbackType,fallbackId]=(eventSelect?.value||"").split(":",2);rows=fallbackType==="league"?getStandingsForEvent(fallbackId):[];}
    const selectedMethod=rows[0]?.rankingMethod||"win_pct";
    const pointsHeader=$("#standingsPointsHeader");
    if(pointsHeader) pointsHeader.style.display=selectedMethod==="points"?"":"none";
    if(!rows.length){body.innerHTML='<tr><td colspan="12" class="empty-state">'+escapeHTML(t("standings.noData"))+'</td></tr>';return;}
    const leader=rows[0]||null;
    body.innerHTML=rows.map((team,index)=>{
      const gamesBehind=leader?((Number(leader.wins||0)-Number(team.wins||0))+(Number(team.losses||0)-Number(leader.losses||0)))/2:0;
      return createStandingRow({...team,gamesBehind},index);
    }).join("");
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

        <td style="${(team?.rankingMethod||"win_pct")==="points"?"":"display:none"}">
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
          ${escapeHTML(index===0?"-":Number(team?.gamesBehind||0).toFixed(1))}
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
    const eventSelect=$("#standingsEvent"),seasonSelect=$("#standingsSeason");
    if(!eventSelect||!seasonSelect)return;
    const prevEvent=eventSelect.value,prevSeason=seasonSelect.value;
    try{
      const [res,leagueResponse,seasonResponse]=await Promise.all([
        fetch(SUPABASE_URL+"/rest/v1/ahba_event_standings?select=season_id,tournament_id,event_key,event_name,event_type,league_id,league_name,season_name,team_id,team_name,played,wins,losses,draws,win_pct,runs_for,runs_against,run_diff,points,ranking_method,tie_breaker_order,head_to_head_records&order=event_type.asc,event_name.asc,team_name.asc",{headers:{apikey:SUPABASE_PUBLISHABLE_KEY}}),
        fetch(SUPABASE_URL+"/rest/v1/leagues?select=id,is_published,ranking_method&is_published=eq.true",{headers:{apikey:SUPABASE_PUBLISHABLE_KEY}}),
        fetch(SUPABASE_URL+"/rest/v1/seasons?select=id,league_id,name,is_archived,standings_mode,manual_standings,games_per_team&is_published=eq.true",{headers:{apikey:SUPABASE_PUBLISHABLE_KEY}})
      ]);
      if(!res.ok)throw new Error("Standings request failed: "+res.status);
      if(!leagueResponse.ok)throw new Error("Published leagues request failed: "+leagueResponse.status);
      if(!seasonResponse.ok)throw new Error("Published seasons request failed: "+seasonResponse.status);
      const [rows,leagueRows,seasonRows]=await Promise.all([res.json(),leagueResponse.json(),seasonResponse.json()]);
      if(!Array.isArray(rows)||!Array.isArray(leagueRows)||!Array.isArray(seasonRows))throw new Error("Invalid standings, league or season response");
      const publishedLeagueIds=new Set(leagueRows.map(league=>String(league.id)));
      const leagueMap=new Map(leagueRows.map(league=>[String(league.id),league]));
      const publishedSeasonIds=new Set(seasonRows.map(season=>String(season.id)));
      const manualSeasonIds=new Set(seasonRows.filter(season=>season.standings_mode==="manual").map(season=>String(season.id)));
      const publishedAutomaticRows=rows.filter(row=>
        row.event_type==="tournament" ||
        (row.event_type==="league" && publishedLeagueIds.has(String(row.league_id)) && publishedSeasonIds.has(String(row.season_id)) && !manualSeasonIds.has(String(row.season_id)))
      );
      const seasonsWithStandings=new Set(publishedAutomaticRows
        .filter(row=>row.event_type==="league"&&Number(row.played||0)>0)
        .map(row=>String(row.season_id)));
      const tournamentsWithStandings=new Set(publishedAutomaticRows
        .filter(row=>row.event_type==="tournament"&&Number(row.played||0)>0)
        .map(row=>String(row.tournament_id)));
      const automaticRows=publishedAutomaticRows.filter(row=>
        row.event_type==="league"
          ? seasonsWithStandings.has(String(row.season_id))
          : tournamentsWithStandings.has(String(row.tournament_id))
      );
      const manualRows=seasonRows.filter(season=>season.standings_mode==="manual"&&publishedLeagueIds.has(String(season.league_id))).flatMap(season=>{
        const league=leagueMap.get(String(season.league_id));
        return (Array.isArray(season.manual_standings)?season.manual_standings:[]).map(item=>{
          const played=Number(item.played||0),wins=Number(item.wins||0),losses=Number(item.losses||0),draws=Number(item.draws||0);
          const winPct=item.win_pct!==undefined?Number(item.win_pct||0):(wins+losses? wins/(wins+losses):0);
          const runsFor=Number(item.runs_for||0),runsAgainst=Number(item.runs_against||0);
          return {season_id:season.id,tournament_id:null,event_key:"league:"+season.league_id,event_name:league?.name||season.league_id,event_type:"league",league_id:season.league_id,league_name:league?.name||season.league_id,season_name:season.name,team_id:item.team_id||null,team_name:item.team_name||item.name||"—",played,wins,losses,draws,win_pct:winPct,runs_for:runsFor,runs_against:runsAgainst,run_diff:runsFor-runsAgainst,points:Number(item.points||0),ranking_method:league?.ranking_method||"win_pct",tie_breaker_order:[],head_to_head_records:{}};
        });
      });
      const visibleRows=[...automaticRows,...manualRows];
      databaseStandings=visibleRows;
      const events=new Map();
      visibleRows.forEach(row=>{const key=row.event_type==="tournament"?"tournament:"+row.tournament_id:"league:"+row.league_id;if(!events.has(key))events.set(key,{value:key,type:row.event_type==="tournament"?"tournament":"league",id:row.event_type==="tournament"?row.tournament_id:row.league_id,name:row.event_type==="tournament"?row.event_name:row.league_name});});
      const list=Array.from(events.values()).sort((a,b)=>a.type===b.type?String(a.name).localeCompare(String(b.name)):a.type==="league"?-1:1);
      eventSelect.replaceChildren();list.forEach(e=>{const o=document.createElement("option");o.value=e.value;o.textContent=e.name||e.id;eventSelect.appendChild(o);});
      if(list.some(e=>e.value===prevEvent))eventSelect.value=prevEvent;else if(list.length)eventSelect.value=list[0].value;
      const fillSeasons=()=>{
        const [type,id]=(eventSelect.value||"").split(":",2),seasonRows=type==="league"?visibleRows.filter(r=>r.event_type==="league"&&String(r.league_id)===id):[];
        const map=new Map(seasonRows.map(r=>[String(r.season_id),r.season_name]));
        seasonSelect.replaceChildren();
        if(type==="league"){
          Array.from(map.entries()).sort((a,b)=>String(a[1]).localeCompare(String(b[1]))).forEach(([sid,name])=>{const o=document.createElement("option");o.value=sid;o.textContent=name||sid;seasonSelect.appendChild(o);});
          if(map.has(prevSeason))seasonSelect.value=prevSeason;else if(map.size)seasonSelect.value=map.keys().next().value;
          seasonSelect.disabled=!map.size;
        }else{
          const o=document.createElement("option");o.value="";o.textContent=({ja:"大会にシーズンはありません",ko:"대회에는 시즌이 없습니다",en:"Tournaments have no seasons",zh:"大會沒有賽季"})[currentLang];seasonSelect.appendChild(o);seasonSelect.disabled=true;
        }
      };
      fillSeasons();
      if(eventSelect.dataset.standingsBound!=="true"){eventSelect.dataset.standingsBound="true";eventSelect.addEventListener("change",()=>{fillSeasons();renderStandings();});}
      if(seasonSelect.dataset.standingsBound!=="true"){seasonSelect.dataset.standingsBound="true";seasonSelect.addEventListener("change",renderStandings);}
      renderStandings();return;
    }catch(error){console.warn("Could not load database standings; using static data.",error);databaseStandings=null;}
    const events=getEvents().filter(e=>Array.isArray(D.standings?.[e.id]));
    eventSelect.replaceChildren();events.forEach(e=>{const o=document.createElement("option");o.value="league:"+e.id;o.textContent=displayText(e.name,e.id);eventSelect.appendChild(o);});
    seasonSelect.replaceChildren();const o=document.createElement("option");o.value="";o.textContent=t("standings.noData");seasonSelect.appendChild(o);seasonSelect.disabled=true;
    if(events.some(e=>"league:"+e.id===prevEvent))eventSelect.value=prevEvent;else if(events.length)eventSelect.value="league:"+events[0].id;
    if(eventSelect.dataset.standingsBound!=="true"){eventSelect.dataset.standingsBound="true";eventSelect.addEventListener("change",renderStandings);}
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
    if (eventSelect?.options?.length) eventSelect.options[0].textContent = ({ja:"リーグ・大会を選択",ko:"리그·대회 선택",en:"Select a league or tournament",zh:"選擇聯賽或大會"})[currentLang];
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
      setPlayerRankingMessage($("#playerRankingsEvent")?.value ? "standings.playerNoCategories" : "standings.playerSelectEvent");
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
        return '<tr><td>' + escapeHTML(rankingCategoryDisplayName(category)) + '</td><td>' + escapeHTML(row.rank_order) + '</td><td>' + escapeHTML(value) + '</td></tr>';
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

  function rankingCategoryDisplayName(category) {
    let labels = {};
    if (category?.label && typeof category.label === "object") labels = category.label;
    else if (typeof category?.label === "string") {
      try { const parsed = JSON.parse(category.label); if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) labels = parsed; else labels = { ja: category.label }; }
      catch (_) { labels = { ja: category.label }; }
    }
    const standard = {
      ja: {games_played:"試合数",plate_appearances:"打席",at_bats:"打数",runs:"得点",hits:"安打",doubles:"二塁打",triples:"三塁打",home_runs:"本塁打",runs_batted_in:"打点",stolen_bases:"盗塁",batting_average:"打率",on_base_percentage:"出塁率",slugging_percentage:"長打率",ops:"OPS",wins:"勝利",losses:"敗戦",saves:"セーブ",holds:"ホールド",strikeouts:"奪三振",earned_run_average:"防御率",whip:"WHIP",innings_pitched:"投球回",walks:"与四球",hits_allowed:"被安打"},
      en: {games_played:"Games Played",plate_appearances:"Plate Appearances",at_bats:"At Bats",runs:"Runs",hits:"Hits",doubles:"Doubles",triples:"Triples",home_runs:"Home Runs",runs_batted_in:"Runs Batted In",stolen_bases:"Stolen Bases",batting_average:"Batting Average",on_base_percentage:"On-Base Percentage",slugging_percentage:"Slugging Percentage",ops:"OPS",wins:"Wins",losses:"Losses",saves:"Saves",holds:"Holds",strikeouts:"Strikeouts",earned_run_average:"Earned Run Average",whip:"WHIP",innings_pitched:"Innings Pitched",walks:"Walks",hits_allowed:"Hits Allowed"},
      ko: {games_played:"경기 수",plate_appearances:"타석",at_bats:"타수",runs:"득점",hits:"안타",doubles:"2루타",triples:"3루타",home_runs:"홈런",runs_batted_in:"타점",stolen_bases:"도루",batting_average:"타율",on_base_percentage:"출루율",slugging_percentage:"장타율",ops:"OPS",wins:"승리",losses:"패배",saves:"세이브",holds:"홀드",strikeouts:"탈삼진",earned_run_average:"평균자책점",whip:"WHIP",innings_pitched:"투구 이닝",walks:"볼넷",hits_allowed:"피안타"},
      zh: {games_played:"出賽數",plate_appearances:"打席",at_bats:"打數",runs:"得分",hits:"安打",doubles:"二壘安打",triples:"三壘安打",home_runs:"全壘打",runs_batted_in:"打點",stolen_bases:"盜壘",batting_average:"打擊率",on_base_percentage:"上壘率",slugging_percentage:"長打率",ops:"OPS",wins:"勝場",losses:"敗場",saves:"救援成功",holds:"中繼成功",strikeouts:"三振",earned_run_average:"防禦率",whip:"WHIP",innings_pitched:"投球局數",walks:"四壞球",hits_allowed:"被安打"}
    };
    return labels[currentLang] || standard[currentLang]?.[category?.category_key] || labels.ja || labels.en || category?.label || "";
  }

  function populatePlayerRankingCategories(preferredId="") {
    const select=$("#playerRankingsCategory"),eventSelect=$("#playerRankingsEvent"),seasonSelect=$("#playerRankingsSeason");
    if(!select||!eventSelect||!seasonSelect)return 0;
    const event=playerRankingEvents.find(e=>e.id===eventSelect.value);
    const cats=playerRankingCategories.filter(c=>event?.type==="tournament"
      ?String(c.tournament_id)===String(event.id)
      :event?.type==="league"&&String(c.season_id)===String(seasonSelect.value)
    ).sort((a,b)=>Number(a.sort_order||0)-Number(b.sort_order||0));
    select.replaceChildren();cats.forEach(c=>{const o=document.createElement("option");o.value=c.id;o.textContent=rankingCategoryDisplayName(c);select.appendChild(o);});
    if(cats.some(c=>c.id===preferredId))select.value=preferredId;else if(cats.length)select.value=cats[0].id;
    select.disabled=!cats.length;return cats.length;
  }

  async function setupPlayerRankings() {
    const eventSelect=$("#playerRankingsEvent"),seasonSelect=$("#playerRankingsSeason"),categorySelect=$("#playerRankingsCategory");
    if(!eventSelect||!seasonSelect||!categorySelect)return;
    const prompts={ja:"リーグ・大会を選択",ko:"리그·대회 선택",en:"Select a league or tournament",zh:"選擇聯賽或大會"};
    const noSeason={ja:"大会にはシーズンがありません",ko:"대회에는 시즌이 없습니다",en:"Tournaments have no seasons",zh:"大會沒有賽季"};
    const fillSeason=()=>{
      const event=playerRankingEvents.find(e=>e.id===eventSelect.value),previous=seasonSelect.value;
      seasonSelect.replaceChildren();
      if(event?.type==="league"){
        const seasons=playerRankingSeasons.filter(s=>String(s.league_id)===String(event.id));
        seasons.forEach(s=>{const o=document.createElement("option");o.value=s.id;seasonSelect.appendChild(o);});
        if(seasons.some(s=>s.id===previous))seasonSelect.value=previous;
        else if(seasons.length){const cur=seasons.find(s=>s.is_current);seasonSelect.value=(cur||seasons[0]).id;}
        seasonSelect.disabled=!seasons.length;
      }else{
        const o=document.createElement("option");o.value="";o.textContent=event?.type==="tournament"?noSeason[currentLang]:"—";seasonSelect.appendChild(o);seasonSelect.disabled=true;
      }
      refreshPlayerRankingSeasonLabels();
    };
    try{
      const [sr,tr,cr,pr]=await Promise.all([
        fetch(SUPABASE_URL+"/rest/v1/seasons?select=id,name,league_id,is_current,is_archived,start_date,leagues(name)&is_published=eq.true&order=start_date.desc",{headers:{apikey:SUPABASE_PUBLISHABLE_KEY}}),
        fetch(SUPABASE_URL+"/rest/v1/tournaments?select=id,name&is_published=eq.true&order=name.asc",{headers:{apikey:SUPABASE_PUBLISHABLE_KEY}}),
        fetch(SUPABASE_URL+"/rest/v1/ranking_categories?select=id,season_id,tournament_id,category_key,label,sort_order,display_limit,decimal_places,value_suffix&enabled=eq.true&order=sort_order.asc",{headers:{apikey:SUPABASE_PUBLISHABLE_KEY}}),
        fetch(SUPABASE_URL+"/rest/v1/player_rankings?select=category_id",{headers:{apikey:SUPABASE_PUBLISHABLE_KEY}})
      ]);
      if(!sr.ok)throw new Error("Season request failed: "+sr.status);if(!tr.ok)throw new Error("Tournament request failed: "+tr.status);if(!cr.ok)throw new Error("Category request failed: "+cr.status);if(!pr.ok)throw new Error("Player ranking data request failed: "+pr.status);
      const [seasons,tournaments,cats,rankingRows]=await Promise.all([sr.json(),tr.json(),cr.json(),pr.json()]);
      const populatedCategoryIds=new Set((Array.isArray(rankingRows)?rankingRows:[]).map(row=>String(row.category_id)));
      playerRankingCategories=(Array.isArray(cats)?cats:[]).filter(category=>populatedCategoryIds.has(String(category.id)));
      const rankedSeasonIds=new Set(playerRankingCategories.map(category=>String(category.season_id||"")).filter(Boolean));
      const rankedTournamentIds=new Set(playerRankingCategories.map(category=>String(category.tournament_id||"")).filter(Boolean));
      playerRankingSeasons=(Array.isArray(seasons)?seasons:[]).filter(s=>s.league_id&&rankedSeasonIds.has(String(s.id))).sort((a,b)=>{if(!!a.is_current!==!!b.is_current)return a.is_current?-1:1;if(!!a.is_archived!==!!b.is_archived)return a.is_archived?1:-1;return String(b.start_date||"").localeCompare(String(a.start_date||""));});
      const leagues=Array.from(new Map(playerRankingSeasons.map(s=>[String(s.league_id),{id:String(s.league_id),name:s.leagues?.name||String(s.league_id),type:"league"}])).values());
      const tourneys=(Array.isArray(tournaments)?tournaments:[]).filter(t=>rankedTournamentIds.has(String(t.id))).map(t=>({id:String(t.id),name:t.name,type:"tournament"}));
      playerRankingEvents=[...leagues,...tourneys].sort((a,b)=>a.type===b.type?String(a.name).localeCompare(String(b.name)):a.type==="league"?-1:1);
      const previous=eventSelect.value;eventSelect.replaceChildren();
      const placeholder=document.createElement("option");placeholder.value="";placeholder.textContent=prompts[currentLang];eventSelect.appendChild(placeholder);
      playerRankingEvents.forEach(e=>{const o=document.createElement("option");o.value=e.id;o.textContent=e.name+(e.type==="tournament"?" · TOURNAMENT":"");eventSelect.appendChild(o);});
      eventSelect.value=playerRankingEvents.some(e=>e.id===previous)?previous:"";
      fillSeason();populatePlayerRankingCategories(categorySelect.value);
      if(eventSelect.dataset.rankingBound!=="true"){eventSelect.dataset.rankingBound="true";eventSelect.addEventListener("change",()=>{fillSeason();populatePlayerRankingCategories();loadPlayerRankingRows();});}
      if(seasonSelect.dataset.rankingBound!=="true"){seasonSelect.dataset.rankingBound="true";seasonSelect.addEventListener("change",()=>{populatePlayerRankingCategories();loadPlayerRankingRows();});}
      if(categorySelect.dataset.rankingBound!=="true"){categorySelect.dataset.rankingBound="true";categorySelect.addEventListener("change",loadPlayerRankingRows);}
      const body=$("#playerRankingsBody");
      if(body&&body.dataset.profileBound!=="true"){body.dataset.profileBound="true";body.addEventListener("click",e=>{const trigger=e.target.closest("[data-player-profile='true']");if(trigger)openPlayerProfile(trigger.dataset.playerName||"",trigger.dataset.teamId||"",trigger.dataset.playerId||"");});}
      const dialog=$("#playerProfileDialog");
      if(dialog&&dialog.dataset.bound!=="true"){dialog.dataset.bound="true";dialog.addEventListener("close",()=>{playerProfileRequest++;playerProfileCompareRequest++;playerProfileContext=null;});}
      const compare=$("#playerProfileCompareSeason");
      if(compare&&compare.dataset.bound!=="true"){compare.dataset.bound="true";compare.addEventListener("change",loadPlayerProfileComparison);}
      const close=$("#playerProfileClose");
      if(close&&close.dataset.bound!=="true"){close.dataset.bound="true";close.addEventListener("click",()=>{playerProfileRequest++;$("#playerProfileDialog")?.close();});}
      await loadPlayerRankingRows();
    }catch(error){
      console.warn("Could not initialize player rankings.",error);
      playerRankingSeasons=[];playerRankingEvents=[];playerRankingCategories=[];playerRankingRows=[];
      eventSelect.replaceChildren();seasonSelect.replaceChildren();categorySelect.replaceChildren();
      eventSelect.disabled=true;seasonSelect.disabled=true;categorySelect.disabled=true;
      setPlayerRankingMessage("standings.playerLoadError");renderPlayerRankings();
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
    const leagueFilter = $("#leagueFilter"), statusFilter = $("#statusFilter"), seasonFilter = $("#seasonFilter");
    const gameViewTabs = $("#gameViewTabs"), pagination = $("#gamesPagination");
    const searchInput = $("#gameSearch");
    if (searchInput) {
      searchInput.addEventListener("input", () => {
        gamesPage = 1;
        renderGames();
      });
    }
    if (gameViewTabs) {
      gameViewTabs.addEventListener("click", event => {
        const button = event.target.closest("[data-game-view]");
        if (!button) return;
        currentGameView = button.dataset.gameView === "archive" ? "archive" : "current";
        gamesPage = 1;
        gameViewTabs.querySelectorAll("[data-game-view]").forEach(item => {
          const active = item.dataset.gameView === currentGameView;
          item.classList.toggle("active", active);
          item.setAttribute("aria-pressed", active ? "true" : "false");
        });
        updateFilterTexts();
        renderGames();
      });
    }
    if (pagination) {
      pagination.addEventListener("click", event => {
        const button = event.target.closest("[data-games-page]");
        if (!button || button.disabled) return;
        gamesPage = Number(button.dataset.gamesPage) || 1;
        renderGames();
        $("#games")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
    if (leagueFilter) leagueFilter.addEventListener("change", () => {
      gamesPage = 1;
      updateFilterTexts();
      renderGames();
    });
    if (statusFilter) statusFilter.addEventListener("change", () => { gamesPage = 1; renderGames(); });
    if (seasonFilter) seasonFilter.addEventListener("change", () => { gamesPage = 1; renderGames(); });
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
      // Render league records immediately; team data is supplementary and must not block league cards.
      D.leagues = rows.map(row => {
        const fallback = legacy.get(String(row.id)) || {};
        const info = row.public_info && typeof row.public_info === "object" ? row.public_info : {};
        const discord = info.discord && typeof info.discord === "object" ? info.discord : {};
        return {
          ...fallback, id: row.id,
          name: row.name || fallback.name || row.id,
          region: row.region || fallback.region || "",
          description: info.description && typeof info.description === "object"
            ? info.description
            : (row.description || fallback.description || ""),
          country: info.country || fallback.country || row.region || "",
          timezone: info.timezone || fallback.timezone || "Asia/Tokyo",
          matchSchedule: Array.isArray(info.matchSchedule) ? info.matchSchedule : (fallback.matchSchedule || []),
          owner: info.owner || fallback.owner || "",
          discord: { ...(fallback.discord || {}), ...discord },
          teams: fallback.teams || []
        };
      });
      renderLeagues();

      const ids = rows.map(row => row.id).filter(Boolean);
      if (ids.length) {
        try {
          const seasonParams = new URLSearchParams({
            select: "id,league_id,is_current,is_archived,end_date",
            league_id: `in.(${ids.map(id => JSON.stringify(String(id))).join(",")})`,
            is_published: "eq.true"
          });
          const seasonResponse = await fetch(`${SUPABASE_URL}/rest/v1/seasons?${seasonParams.toString()}`, {
            headers: { apikey: SUPABASE_PUBLISHABLE_KEY, Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}` }
          });
          if (!seasonResponse.ok) throw new Error(`Supabase seasons request failed: ${seasonResponse.status}`);
          const seasonRows = await seasonResponse.json();
          const today = new Date().toISOString().slice(0, 10);
          const currentSeasonIds = seasonRows.filter(season => season.is_current && !season.is_archived && (!season.end_date || season.end_date >= today)).map(season => season.id);
          const countByLeague = new Map();
          if (currentSeasonIds.length) {
            const membershipParams = new URLSearchParams({
              select: "season_id,team_id",
              season_id: `in.(${currentSeasonIds.map(id => JSON.stringify(String(id))).join(",")})`
            });
            const membershipResponse = await fetch(`${SUPABASE_URL}/rest/v1/season_teams?${membershipParams.toString()}`, {
              headers: { apikey: SUPABASE_PUBLISHABLE_KEY, Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}` }
            });
            if (!membershipResponse.ok) throw new Error(`Supabase season teams request failed: ${membershipResponse.status}`);
            const memberships = await membershipResponse.json();
            const leagueBySeason = new Map(seasonRows.map(season => [String(season.id), String(season.league_id)]));
            memberships.forEach(link => {
              const leagueId = leagueBySeason.get(String(link.season_id));
              if (leagueId) countByLeague.set(leagueId, (countByLeague.get(leagueId) || 0) + 1);
            });
          }
          D.leagues = D.leagues.map(league => ({
            ...league,
            teams: Array.from({ length: countByLeague.get(String(league.id)) || 0 }, (_, index) => ({ id: `current-${league.id}-${index}` }))
          }));
          renderLeagues();
        } catch (teamError) {
          console.warn("Public league cards loaded, but current-season team counts could not be refreshed:", teamError);
        }
      }
    } catch (error) {
      console.warn("Public league data could not be loaded; using legacy data:", error);
    }
  }


  async function loadPublicGames() {
    try {
      const baseSelect = "id,league_id,season_id,tournament_id,scheduled_at,status,home_score,away_score,counts_for_standings,detail,home:teams!games_home_team_id_fkey(name),away:teams!games_away_team_id_fkey(name)";
      const seasonSelect = baseSelect + ",season:seasons!inner(name,is_published,is_current,is_archived,end_date),league:leagues(name,is_published)";
      const tournamentSelect = baseSelect + ",tournament:tournaments!inner(name,description,is_published,end_date)";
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
      const allDatabaseRows = [...(seasonRows || []), ...(tournamentRows || [])];
      const hasDatabaseGameRecords = allDatabaseRows.length > 0;
      const rows = allDatabaseRows
        .filter(row => row.detail?._ahba_hidden !== true)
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
          seasonIsCurrent: typeof row.season?.is_current === "boolean" ? (row.season.is_current && !row.season?.is_archived && (!row.season?.end_date || row.season.end_date >= new Date().toISOString().slice(0, 10))) : undefined,
          seasonIsArchived: typeof row.season?.is_archived === "boolean" ? (row.season.is_archived || (!!row.season?.end_date && row.season.end_date < new Date().toISOString().slice(0, 10))) : undefined,
          tournamentEndDate: row.tournament?.end_date || "",
          countsForStandings: row.counts_for_standings,
          detail: row.detail || null,
          source: "supabase"
        };
      });

      // Once Admin-managed records exist, they remain authoritative even when all are hidden.
      // Use legacy fixtures only before any published database game records exist.
      D.games = hasDatabaseGameRecords ? databaseGames : (Array.isArray(D.games) ? D.games : []);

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
    loadPublicHeroSlides().finally(setupHeroCarousel);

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
    // Refresh public game states while the page is open; the database scheduler
    // changes scheduled -> live -> final independently of browser sessions.
    window.setInterval(() => {
      if (document.visibilityState === "visible") loadPublicGames();
    }, 60000);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") loadPublicGames();
    });

    renderStandings();

    renderLeagues();

    renderNotices();

    loadPublicNews();


    /*
     * 時計
     */
    // The shared header script owns the clock and its one-second refresh.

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
