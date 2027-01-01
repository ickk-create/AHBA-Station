(() => {
  "use strict";

  // ======================================
  // SUPABASE CONFIGURATION
  // ======================================

  const SUPABASE_URL =
    "https://lirtzfvxyejztnqtojor.supabase.co";

  const SUPABASE_PUBLISHABLE_KEY =
    "sb_publishable_hAu9Emc4Zh-YX0CPf7PwTQ_RW_tK9oe";


  // ======================================
  // TRANSLATIONS
  // ======================================

  const dictionaries = {
    ja: {
      publicSite:"公式サイト",
      welcome:"リーグ運営を、<br><span>ひとつの司令室から。</span>",
      intro:"AHBAおよび各リーグの情報を、安全に管理するための運営者専用ポータルです。",
      signIn:"管理者ログイン",
      signInDescription:"登録済みの管理者アカウントでログインしてください。",
      email:"メールアドレス",
      password:"パスワード",
      login:"ログイン",
      authorizedOnly:"許可された管理者のみアクセスできます。",
      dashboard:"ダッシュボード",
      dashboardIntro:"リーグ運営に関する管理機能へアクセスできます。",
      logout:"ログアウト",
      systemReady:"管理システムに接続しています",
      managementMenu:"MANAGEMENT MENU",
      overview:"運営概要",
      overviewDesc:"リーグ・シーズンの状況",
      leagues:"リーグ管理",
      leaguesDesc:"リーグ・チーム・シーズン",
      games:"試合管理",
      gamesDesc:"試合日程・結果の登録",
      rankings:"順位・個人成績",
      rankingsDesc:"自動順位表・手入力ランキング",
      news:"ニュース管理",
      newsDesc:"お知らせ・記事の管理",
      overviewPanelTitle:"運営概要",overviewPanelDesc:"公式サイトに公開されているリーグ・チーム・試合・ニュースの状況を確認します。",overviewReload:"再読み込み",overviewClose:"閉じる",overviewLoading:"集計しています...",overviewError:"運営情報を取得できませんでした: ",overviewMetricLeagues:"公開リーグ数",overviewMetricTeams:"公開リーグの有効チーム数",overviewMetricSeasons:"公開シーズン数",overviewMetricScheduled:"公開予定試合数",overviewMetricFinal:"公開終了試合数",overviewMetricPublishedNews:"公開ニュース数",
      newsPanelTitle:"ニュース管理",newsPanelDesc:"公式サイトのお知らせを追加・編集・公開します。",newsReload:"再読み込み",newsClose:"閉じる",newsLoading:"ニュースを読み込んでいます...",newsLoadError:"ニュースを読み込めませんでした: ",newsDate:"掲載日",newsCategory:"カテゴリ",newsIssuer:"発信元",newsTitle:"タイトル",newsBody:"本文",newsImages:"画像（1行に1つ）",newsImageChoose:"画像を選択",newsImageUploading:"画像をアップロードしています...",newsImageUploaded:"画像を追加しました。",newsImageUploadError:"画像をアップロードできませんでした: ",newsImageHelp:"画像URLまたは images/news 内のファイル名・パスを1行ずつ入力します。画像選択から直接アップロードできます。",newsPublished:"公開する",newsActions:"操作",newsStatusPublished:"公開中",newsStatusDraft:"非公開",newsNew:"ニュースを新規作成",newsEdit:"ニュースを編集",newsSave:"ニュースを保存",newsCancel:"編集をキャンセル",newsDelete:"削除",newsDeleteConfirm:"このニュースを削除しますか？",newsNoRecords:"ニュースはまだありません。",newsSaved:"ニュースを保存しました。",newsDeleted:"ニュースを削除しました。",newsSaveError:"ニュースを保存できませんでした: ",newsDeleteError:"ニュースを削除できませんでした: ",newsValidation:"日本語のタイトルと本文を入力してください。",newsCategorySelectLabel:"カテゴリを選択",newsCategoryOther:"その他",newsIssuerSelectLabel:"掲載先・発信元を選択",newsIssuerHelp:"AHBAを選ぶと全体ニュース、リーグを選ぶとそのリーグ専用ニュースとして掲載されます。",newsImagesPlaceholder:"画像URLまたはパスを1行ずつ入力",newsDateRequired:"掲載日を入力してください。",newsSaving:"ニュースを保存しています...",newsSavingButton:"保存中...",newsExistingSuffix:"（既存データ）",
      adminAccounts:"管理者アカウント",
      adminAccountsDesc:"アカウント・担当リーグ・権限",
      loginFailed:"ログインできませんでした。メールアドレスとパスワードを確認してください。",
      loginRateLimited:"ログイン試行が続いたため、一時的に制限しています。あと{seconds}秒お待ちください。",
      loginCooldownEnded:"ログイン制限が解除されました。再度ログインできます。",
      notConfigured:"SupabaseのPublishable Keyが設定されていません。",
      profileMissing:"このアカウントには管理者権限が登録されていません。",
      inactive:"この管理者アカウントは現在無効です。",
      loadFailed:"管理者情報を読み込めませんでした。",
      modulePending:"この管理機能は次の制作段階で接続します。",
      adminAccountsRestricted:"管理者アカウントの管理はSUPER ADMINのみ利用できます。",
      gamesPanelTitle: "試合管理",
      gamesPanelDesc: "担当リーグの試合日程・結果を管理します。",
      gameLeague: "リーグ",
      gameSeason: "シーズン",
      gameDate: "試合日時",
      gameHomeTeam: "ホームチーム",
      gameAwayTeam: "ビジターチーム",
      gameStatus: "試合状態",
      gameStatusScheduled: "予定",
      gameStatusLive: "試合中",
      gameStatusFinal: "終了",
      gameStatusCancelled: "中止",
      gameForfeitType: "没収試合（人数不足）", gameForfeitNone: "通常試合", gameForfeitHomeShort: "ホームチームの人数不足", gameForfeitAwayShort: "ビジターチームの人数不足", gameForfeitBothShort: "両チームの人数不足", gameForfeitHelp: "人数不足を選ぶと、得点を自動設定して試合を終了します。",
      gameVisibility: "公開状態", gameVisible: "公開中", gameHidden: "非表示", gameHide: "非表示にする", gameShow: "再表示", gameDelete: "試合を削除", gameHideConfirm: "この試合を公式サイトで非表示にしますか？管理画面から再表示できます。", gameShowConfirm: "この試合を公式サイトに再表示しますか？", gameDeleteConfirm: "この試合を完全に削除します。この操作は元に戻せません。削除しますか？", gameVisibilitySaved: "試合の公開状態を変更しました。", gameDeleted: "試合を削除しました。", gameDeleteError: "試合を削除できませんでした: ", gameVisibilityError: "公開状態を変更できませんでした: ",
      gameHomeScore: "ホーム得点",
      gameAwayScore: "ビジター得点",
      gameCountsForStandings: "順位表に反映する", gameDetailJson:"試合詳細データ（JSON）", gameDetailJsonHelp:"スコアボードの各回得点、スタメン・控え、勝敗・セーブ・ホールド、本塁打、予告先発、試合メモを編集できます。空欄なら詳細情報は未設定になります。",
      gameCreate: "試合を登録",
      gameSave: "変更を保存",
      gameCancelEdit: "編集をキャンセル",
      gameReload: "再読み込み",
      gameClose: "閉じる",
      gameLoading: "試合情報を読み込んでいます...",
      gameLoadError: "試合情報を取得できませんでした: ",
      gameSaveError: "試合情報を保存できませんでした: ",
      gameSaved: "試合情報を保存しました。",
      gameNoRecords: "このシーズンの試合はありません。",
      gameSelectTeams: "ホームとビジターに異なるチームを選択してください。",
      gameFinalScoreRequired: "試合終了の場合は両チームの得点を入力してください。",
      gamePermissionDenied: "試合管理の権限がありません。",
      gameCount: "{count}件の試合",
       rankingsPanelTitle: "個人成績ランキング管理", rankingsPanelDesc: "リーグのシーズンまたは大会ごとに成績カテゴリと選手記録を登録・編集します。",
       rankingCompetitionType: "対象区分", rankingTournament: "大会", rankingLeague: "リーグ", rankingSeason: "シーズン", rankingCategory: "成績カテゴリ", rankingReload: "再読み込み", rankingClose: "閉じる",
       rankingCategoryTitle: "成績カテゴリ管理", rankingKey: "カテゴリキー（英数字）", rankingLabel: "表示名", rankingSort: "表示順", rankingLimit: "表示件数", rankingDecimals: "小数点以下", rankingSuffix: "単位・接尾辞", rankingEnabled: "公開対象にする", rankingCategorySave: "カテゴリを保存", rankingCategoryNew: "カテゴリを新規登録", rankingCategoryEdit: "カテゴリを編集", rankingNoCategories: "カテゴリがありません。",
       rankingRecordsTitle: "選手記録管理", rankingPlayer: "選手名", rankingTeam: "チーム", rankingValue: "記録", rankingOrder: "順位", rankingRecordSave: "選手記録を保存", rankingRecordNew: "選手記録を新規登録", rankingRecordEdit: "選手記録を編集", rankingNoRecords: "このカテゴリに選手記録はありません。", rankingSaved: "ランキングを保存しました。", rankingDeleted: "選手記録を削除しました。", rankingDeleteConfirm: "この選手記録を削除しますか？", rankingLoadError: "ランキングを読み込めませんでした: ", rankingSaveError: "ランキングを保存できませんでした: ", rankingDeleteError: "選手記録を削除できませんでした: ", rankingKeyError: "カテゴリキーは英小文字・数字・ハイフン・アンダースコアで入力してください。", rankingPermissionDenied: "個人成績ランキングを管理する権限がありません。", rankingSelectSeason: "先にシーズンを選択してください。", rankingSelectCategory: "成績カテゴリを選択してください。", rankingInvalidValue: "記録は数値で入力してください。", rankingInvalidOrder: "順位は1以上の整数で入力してください。",
      gameEdit: "試合情報を編集",
      gameIncluded: "反映する",
      gameExcluded: "反映しない",
      rankingMethod: "順位決定方式",
      rankingWinPct: "勝率方式",
      rankingPoints: "勝ち点方式",
      winPoints: "勝利時の勝ち点",
      drawPoints: "引分時の勝ち点",
      lossPoints: "敗戦時の勝ち点",
      tieBreakerHelp: "同率時に優先する項目を上から選択してください。直接対決は同率チーム同士の対戦結果を比較します。",
      tieBreakerFirst: "第1優先", tieBreakerSecond: "第2優先", tieBreakerThird: "第3優先", tieHeadToHead: "直接対決", tieRunDiff: "得失点差", tieRunsFor: "総得点", tieNone: "使用しない",
    },

    en: {
      publicSite:"Public Site",
      welcome:"League operations,<br><span>from one command center.</span>",
      intro:"A secure administration portal for AHBA and its member leagues.",
      signIn:"Administrator Sign In",
      signInDescription:"Sign in with your registered administrator account.",
      email:"Email address",
      password:"Password",
      login:"Sign In",
      authorizedOnly:"Access is restricted to authorized administrators.",
      dashboard:"Dashboard",
      dashboardIntro:"Access tools for league operations.",
      logout:"Sign Out",
      systemReady:"Administration system connected",
      managementMenu:"MANAGEMENT MENU",
      overview:"Overview",
      overviewDesc:"League and season status",
      leagues:"League & Tournament Management",
      leaguesDesc:"Leagues, teams and seasons",
      games:"Game Management",
      gamesDesc:"Schedules and game results",
      rankings:"Standings & Rankings",
      rankingsDesc:"Automatic standings and manual player rankings",
      news:"News Management",
      newsDesc:"Notices and articles",
      overviewPanelTitle:"Operations Overview",overviewPanelDesc:"Review leagues, teams, games, and news currently visible on the public website.",overviewReload:"Refresh",overviewClose:"Close",overviewLoading:"Calculating overview...",overviewError:"Could not load overview: ",overviewMetricLeagues:"Published Leagues",overviewMetricTeams:"Active Teams in Published Leagues",overviewMetricSeasons:"Published Seasons",overviewMetricScheduled:"Scheduled Games in Published Seasons",overviewMetricFinal:"Completed Games in Published Seasons",overviewMetricPublishedNews:"Published News",
      newsPanelTitle:"News Management",newsPanelDesc:"Create, edit, and publish notices on the official website.",newsReload:"Refresh",newsClose:"Close",newsLoading:"Loading news...",newsLoadError:"Could not load news: ",newsDate:"Date",newsCategory:"Category",newsIssuer:"Issued by",newsTitle:"Title",newsBody:"Body",newsImages:"Images (one per line)",newsImageChoose:"Choose image",newsImageUploading:"Uploading image...",newsImageUploaded:"Image added.",newsImageUploadError:"Could not upload image: ",newsImageHelp:"Enter image URLs or paths under images/news, one per line. You can also upload an image directly.",newsPublished:"Publish",newsActions:"Actions",newsStatusPublished:"Published",newsStatusDraft:"Draft",newsNew:"Create News Article",newsEdit:"Edit News Article",newsSave:"Save News",newsCancel:"Cancel Edit",newsDelete:"Delete",newsDeleteConfirm:"Delete this news article?",newsNoRecords:"No news articles yet.",newsSaved:"News article saved.",newsDeleted:"News article deleted.",newsSaveError:"Could not save news: ",newsDeleteError:"Could not delete news: ",newsValidation:"Enter a Japanese title and body in the Japanese fields.",newsCategorySelectLabel:"Select a category",newsCategoryOther:"Other",newsIssuerSelectLabel:"Select destination / issuer",newsIssuerHelp:"Choose AHBA for site-wide news, or a league for news shown only on that league page.",newsImagesPlaceholder:"Enter one image URL or path per line",newsDateRequired:"Please select a publication date.",newsSaving:"Saving news...",newsSavingButton:"Saving...",newsExistingSuffix:" (existing data)",
      adminAccounts:"Admin Accounts",
      adminAccountsDesc:"Accounts, league assignments and roles",
      loginFailed:"Sign-in failed. Check your email and password.",
      loginRateLimited:"Too many login attempts. Please wait {seconds} seconds before trying again.",
      loginCooldownEnded:"The temporary login restriction has ended. You can sign in again.",
      notConfigured:"Supabase Publishable Key is not configured.",
      profileMissing:"No administrator role is assigned to this account.",
      inactive:"This administrator account is inactive.",
      loadFailed:"Could not load administrator details.",
      modulePending:"This module will be connected in a later development step.",
      adminAccountsRestricted:"Only the SUPER ADMIN can manage administrator accounts.",
      gamesPanelTitle: "Game Management",
      gamesPanelDesc: "Manage schedules and results for your assigned leagues.",
      gameLeague: "League",
      gameSeason: "Season",
      gameDate: "Date & Time",
      gameHomeTeam: "Home Team",
      gameAwayTeam: "Away Team",
      gameStatus: "Game Status",
      gameStatusScheduled: "Scheduled",
      gameStatusLive: "Live",
      gameStatusFinal: "Final",
      gameStatusCancelled: "Cancelled",
      gameForfeitType: "Forfeit (insufficient players)", gameForfeitNone: "Regular game", gameForfeitHomeShort: "Home team short", gameForfeitAwayShort: "Away team short", gameForfeitBothShort: "Both teams short", gameForfeitHelp: "Selecting a shortage automatically sets the score and marks the game as final.",
      gameVisibility: "Visibility", gameVisible: "Visible", gameHidden: "Hidden", gameHide: "Hide", gameShow: "Show again", gameDelete: "Delete Game", gameHideConfirm: "Hide this game from the public website? You can show it again from the admin panel.", gameShowConfirm: "Show this game on the public website again?", gameDeleteConfirm: "Permanently delete this game? This action cannot be undone. Continue?", gameVisibilitySaved: "Game visibility updated.", gameDeleted: "Game deleted.", gameDeleteError: "Could not delete game: ", gameVisibilityError: "Could not update game visibility: ",
      gameHomeScore: "Home Score",
      gameAwayScore: "Away Score",
      gameCountsForStandings: "Count toward standings", gameDetailJson:"Game Details (JSON)", gameDetailJsonHelp:"Edit inning-by-inning runs, lineups and bench, pitching decisions, home runs, probable starters, and game notes. Leave blank if no details are available.",
      gameCreate: "Add Game",
      gameSave: "Save Changes",
      gameCancelEdit: "Cancel Edit",
      gameReload: "Refresh",
      gameClose: "Close",
      gameLoading: "Loading games...",
      gameLoadError: "Could not load games: ",
      gameSaveError: "Could not save game: ",
      gameSaved: "Game saved.",
      gameNoRecords: "No games in this season.",
      gameSelectTeams: "Choose two different teams for home and away.",
      gameFinalScoreRequired: "Enter both scores when a game is final.",
      gamePermissionDenied: "You do not have permission to manage games.",
      gameCount: "{count} games",
       rankingsPanelTitle: "Player Rankings Management", rankingsPanelDesc: "Create and edit statistical categories and player records for league seasons or tournaments.",
       rankingCompetitionType: "Competition", rankingTournament: "Tournament", rankingLeague: "League", rankingSeason: "Season", rankingCategory: "Category", rankingReload: "Refresh", rankingClose: "Close",
       rankingCategoryTitle: "Category Management", rankingKey: "Category key (ASCII)", rankingLabel: "Display name", rankingSort: "Display order", rankingLimit: "Display limit", rankingDecimals: "Decimal places", rankingSuffix: "Unit / suffix", rankingEnabled: "Include in public rankings", rankingCategorySave: "Save Category", rankingCategoryNew: "Create Category", rankingCategoryEdit: "Edit Category", rankingNoCategories: "No categories yet.",
       rankingRecordsTitle: "Player Records", rankingPlayer: "Player name", rankingTeam: "Team", rankingValue: "Value", rankingOrder: "Rank", rankingRecordSave: "Save Player Record", rankingRecordNew: "Add Player Record", rankingRecordEdit: "Edit Player Record", rankingNoRecords: "No player records in this category.", rankingSaved: "Ranking saved.", rankingDeleted: "Player record deleted.", rankingDeleteConfirm: "Delete this player record?", rankingLoadError: "Could not load rankings: ", rankingSaveError: "Could not save ranking: ", rankingDeleteError: "Could not delete player record: ", rankingKeyError: "Use lowercase ASCII letters, numbers, hyphens, or underscores for the category key.", rankingPermissionDenied: "You do not have permission to manage player rankings.", rankingSelectSeason: "Select a season first.", rankingSelectCategory: "Select a category.", rankingInvalidValue: "Enter a numeric value.", rankingInvalidOrder: "Rank must be a positive integer.",
      gameEdit: "Edit Game",
      gameIncluded: "Included",
      gameExcluded: "Excluded",
      rankingMethod: "Standings Method",
      rankingWinPct: "Win Percentage",
      rankingPoints: "Points",
      winPoints: "Points for a Win",
      drawPoints: "Points for a Draw",
      lossPoints: "Points for a Loss",
      tieBreakerHelp: "Choose tie-break criteria in priority order. Head-to-head compares the results between the tied teams.",
      tieBreakerFirst: "Priority 1", tieBreakerSecond: "Priority 2", tieBreakerThird: "Priority 3", tieHeadToHead: "Head-to-head", tieRunDiff: "Run differential", tieRunsFor: "Runs scored", tieNone: "Not used",
    },

    ko: {
      publicSite:"공식 사이트",
      welcome:"리그 운영을,<br><span>하나의 컨트롤 센터에서.</span>",
      intro:"AHBA 및 각 리그 정보를 안전하게 관리하는 운영자 전용 포털입니다.",
      signIn:"관리자 로그인",
      signInDescription:"등록된 관리자 계정으로 로그인하세요.",
      email:"이메일 주소",
      password:"비밀번호",
      login:"로그인",
      authorizedOnly:"승인된 관리자만 접근할 수 있습니다.",
      dashboard:"대시보드",
      dashboardIntro:"리그 운영 관리 기능에 접근할 수 있습니다.",
      logout:"로그아웃",
      systemReady:"관리 시스템에 연결되었습니다",
      managementMenu:"MANAGEMENT MENU",
      overview:"운영 개요",
      overviewDesc:"리그 및 시즌 현황",
      leagues:"리그·대회 관리",
      leaguesDesc:"리그·팀·시즌",
      games:"경기 관리",
      gamesDesc:"경기 일정 및 결과 등록",
      rankings:"순위 및 개인 기록",
      rankingsDesc:"자동 순위표 및 수동 선수 랭킹",
      news:"뉴스 관리",
      newsDesc:"공지 및 기사 관리",
      overviewPanelTitle:"운영 개요",overviewPanelDesc:"공식 사이트에 공개된 리그·팀·경기·뉴스 현황을 확인합니다.",overviewReload:"새로고침",overviewClose:"닫기",overviewLoading:"현황을 집계하고 있습니다...",overviewError:"운영 정보를 불러오지 못했습니다: ",overviewMetricLeagues:"공개 리그 수",overviewMetricTeams:"공개 리그의 활성 팀 수",overviewMetricSeasons:"공개 시즌 수",overviewMetricScheduled:"공개 시즌의 예정 경기 수",overviewMetricFinal:"공개 시즌의 종료 경기 수",overviewMetricPublishedNews:"공개 뉴스 수",
      newsPanelTitle:"뉴스 관리",newsPanelDesc:"공식 사이트의 공지사항을 추가·수정·공개합니다.",newsReload:"새로고침",newsClose:"닫기",newsLoading:"뉴스를 불러오는 중...",newsLoadError:"뉴스를 불러오지 못했습니다: ",newsDate:"게시일",newsCategory:"카테고리",newsIssuer:"발신처",newsTitle:"제목",newsBody:"본문",newsImages:"이미지 (한 줄에 하나씩)",newsImageChoose:"이미지 선택",newsImageUploading:"이미지를 업로드하는 중...",newsImageUploaded:"이미지가 추가되었습니다.",newsImageUploadError:"이미지를 업로드할 수 없습니다: ",newsImageHelp:"이미지 URL 또는 경로를 한 줄씩 입력하세요. 이미지 선택으로 직접 업로드할 수도 있습니다.",newsPublished:"공개",newsActions:"작업",newsStatusPublished:"공개 중",newsStatusDraft:"비공개",newsNew:"새 뉴스 작성",newsEdit:"뉴스 수정",newsSave:"뉴스 저장",newsCancel:"수정 취소",newsDelete:"삭제",newsDeleteConfirm:"이 뉴스를 삭제하시겠습니까?",newsNoRecords:"등록된 뉴스가 없습니다.",newsSaved:"뉴스를 저장했습니다.",newsDeleted:"뉴스를 삭제했습니다.",newsSaveError:"뉴스 저장 실패: ",newsDeleteError:"뉴스 삭제 실패: ",newsValidation:"일본어 입력란에 제목과 본문을 입력하세요.",newsCategorySelectLabel:"카테고리 선택",newsCategoryOther:"기타",newsIssuerSelectLabel:"게시 위치·발신처 선택",newsIssuerHelp:"AHBA를 선택하면 전체 뉴스, 리그를 선택하면 해당 리그 전용 뉴스로 게시됩니다.",newsImagesPlaceholder:"이미지 URL 또는 경로를 한 줄에 하나씩 입력하세요",newsDateRequired:"게시일을 선택하세요.",newsSaving:"뉴스를 저장하고 있습니다...",newsSavingButton:"저장 중...",newsExistingSuffix:" (기존 데이터)",
      adminAccounts:"관리자 계정",
      adminAccountsDesc:"계정·담당 리그·권한",
      loginFailed:"로그인에 실패했습니다. 이메일과 비밀번호를 확인하세요.",
      loginRateLimited:"로그인 시도가 많아 일시적으로 제한되었습니다. {seconds}초 후 다시 시도해 주세요.",
      loginCooldownEnded:"로그인 제한이 해제되었습니다. 다시 로그인할 수 있습니다.",
      notConfigured:"Supabase Publishable Key가 설정되지 않았습니다.",
      profileMissing:"이 계정에 관리자 권한이 등록되어 있지 않습니다.",
      inactive:"이 관리자 계정은 비활성 상태입니다.",
      loadFailed:"관리자 정보를 불러오지 못했습니다.",
      modulePending:"이 기능은 다음 개발 단계에서 연결됩니다.",
      adminAccountsRestricted:"관리자 계정 관리는 SUPER ADMIN만 사용할 수 있습니다.",
      gamesPanelTitle: "경기 관리",
      gamesPanelDesc: "담당 리그의 경기 일정과 결과를 관리합니다.",
      gameLeague: "리그",
      gameSeason: "시즌",
      gameDate: "경기 날짜 및 시간",
      gameHomeTeam: "홈팀",
      gameAwayTeam: "원정팀",
      gameStatus: "경기 상태",
      gameStatusScheduled: "예정",
      gameStatusLive: "진행 중",
      gameStatusFinal: "종료",
      gameStatusCancelled: "취소",
      gameForfeitType: "몰수 경기 (선수 부족)", gameForfeitNone: "일반 경기", gameForfeitHomeShort: "홈팀 선수 부족", gameForfeitAwayShort: "원정팀 선수 부족", gameForfeitBothShort: "양 팀 선수 부족", gameForfeitHelp: "선수 부족을 선택하면 점수가 자동 설정되고 경기가 종료됩니다.",
      gameVisibility: "공개 상태", gameVisible: "공개 중", gameHidden: "숨김", gameHide: "숨기기", gameShow: "다시 표시", gameDelete: "경기 삭제", gameHideConfirm: "이 경기를 공식 사이트에서 숨길까요? 관리자 화면에서 다시 표시할 수 있습니다.", gameShowConfirm: "이 경기를 공식 사이트에 다시 표시할까요?", gameDeleteConfirm: "이 경기를 완전히 삭제합니다. 이 작업은 되돌릴 수 없습니다. 삭제할까요?", gameVisibilitySaved: "경기 공개 상태를 변경했습니다.", gameDeleted: "경기를 삭제했습니다.", gameDeleteError: "경기를 삭제하지 못했습니다: ", gameVisibilityError: "공개 상태를 변경하지 못했습니다: ",
      gameHomeScore: "홈팀 점수",
      gameAwayScore: "원정팀 점수",
      gameCountsForStandings: "순위표에 반영", gameDetailJson:"경기 상세 데이터 (JSON)", gameDetailJsonHelp:"이닝별 득점, 선발·벤치 명단, 승패·세이브·홀드, 홈런, 예상 선발 투수 및 경기 메모를 편집할 수 있습니다. 비워 두면 상세 정보가 설정되지 않습니다.",
      gameCreate: "경기 등록",
      gameSave: "변경 사항 저장",
      gameCancelEdit: "수정 취소",
      gameReload: "새로고침",
      gameClose: "닫기",
      gameLoading: "경기 정보를 불러오는 중...",
      gameLoadError: "경기 정보를 불러오지 못했습니다: ",
      gameSaveError: "경기를 저장하지 못했습니다: ",
      gameSaved: "경기가 저장되었습니다.",
      gameNoRecords: "이 시즌에 등록된 경기가 없습니다.",
      gameSelectTeams: "홈팀과 원정팀은 서로 다른 팀이어야 합니다.",
      gameFinalScoreRequired: "경기 종료 시 양 팀의 점수를 입력하세요.",
      gamePermissionDenied: "경기 관리 권한이 없습니다.",
      gameCount: "경기 {count}개",
       rankingsPanelTitle: "개인 기록 순위 관리", rankingsPanelDesc: "리그 시즌 또는 대회별 기록 항목과 선수 기록을 등록·수정합니다.",
       rankingCompetitionType: "대상 구분", rankingTournament: "대회", rankingLeague: "리그", rankingSeason: "시즌", rankingCategory: "기록 항목", rankingReload: "새로고침", rankingClose: "닫기",
       rankingCategoryTitle: "기록 항목 관리", rankingKey: "항목 키(영문·숫자)", rankingLabel: "표시 이름", rankingSort: "표시 순서", rankingLimit: "표시 개수", rankingDecimals: "소수 자릿수", rankingSuffix: "단위", rankingEnabled: "공개 순위에 표시", rankingCategorySave: "항목 저장", rankingCategoryNew: "새 항목 등록", rankingCategoryEdit: "항목 수정", rankingNoCategories: "등록된 항목이 없습니다.",
       rankingRecordsTitle: "선수 기록 관리", rankingPlayer: "선수명", rankingTeam: "팀", rankingValue: "기록", rankingOrder: "순위", rankingRecordSave: "선수 기록 저장", rankingRecordNew: "선수 기록 추가", rankingRecordEdit: "선수 기록 수정", rankingNoRecords: "이 항목에 선수 기록이 없습니다.", rankingSaved: "순위를 저장했습니다.", rankingDeleted: "선수 기록을 삭제했습니다.", rankingDeleteConfirm: "이 선수 기록을 삭제할까요?", rankingLoadError: "순위를 불러오지 못했습니다: ", rankingSaveError: "순위를 저장하지 못했습니다: ", rankingDeleteError: "선수 기록을 삭제하지 못했습니다: ", rankingKeyError: "항목 키는 영문 소문자·숫자·하이픈·밑줄로 입력하세요.", rankingPermissionDenied: "개인 기록 순위를 관리할 권한이 없습니다.", rankingSelectSeason: "먼저 시즌을 선택하세요.", rankingSelectCategory: "기록 항목을 선택하세요.", rankingInvalidValue: "숫자를 입력하세요.", rankingInvalidOrder: "순위는 1 이상의 정수여야 합니다.",
      gameEdit: "경기 수정",
      gameIncluded: "반영",
      gameExcluded: "미반영",
      rankingMethod: "순위 결정 방식",
      rankingWinPct: "승률 방식",
      rankingPoints: "승점 방식",
      winPoints: "승리 승점",
      drawPoints: "무승부 승점",
      lossPoints: "패배 승점",
      tieBreakerHelp: "동률일 때 적용할 항목을 우선순위 순서로 선택하세요. 상대 전적은 동률 팀 간 경기 결과를 비교합니다.",
      tieBreakerFirst: "1순위", tieBreakerSecond: "2순위", tieBreakerThird: "3순위", tieHeadToHead: "상대 전적", tieRunDiff: "득실차", tieRunsFor: "총 득점", tieNone: "사용 안 함",
    },

    zh: {
      publicSite:"官方網站",
      welcome:"聯盟營運，<br><span>從單一指揮中心開始。</span>",
      intro:"安全管理 AHBA 及各聯盟資訊的專用管理入口。",
      signIn:"管理員登入",
      signInDescription:"請使用已註冊的管理員帳戶登入。",
      email:"電子郵件",
      password:"密碼",
      login:"登入",
      authorizedOnly:"僅限獲授權的管理員存取。",
      dashboard:"管理總覽",
      dashboardIntro:"進入聯盟營運管理功能。",
      logout:"登出",
      systemReady:"管理系統已連線",
      managementMenu:"MANAGEMENT MENU",
      overview:"營運概況",
      overviewDesc:"聯盟與賽季狀態",
      leagues:"聯盟與盃賽管理",
      leaguesDesc:"聯盟、球隊與賽季",
      games:"比賽管理",
      gamesDesc:"賽程與比賽結果登錄",
      rankings:"排名與個人成績",
      rankingsDesc:"自動積分榜與手動球員排名",
      news:"新聞管理",
      newsDesc:"公告與文章管理",
      overviewPanelTitle:"營運概況",overviewPanelDesc:"查看官方網站已公開的聯盟、球隊、賽事與公告狀況。",overviewReload:"重新載入",overviewClose:"關閉",overviewLoading:"正在統計資料...",overviewError:"無法取得營運資訊：",overviewMetricLeagues:"公開聯盟數",overviewMetricTeams:"公開聯盟的啟用球隊數",overviewMetricSeasons:"公開賽季數",overviewMetricScheduled:"公開賽季的預定比賽數",overviewMetricFinal:"公開賽季的已結束比賽數",overviewMetricPublishedNews:"公開公告數",
      newsPanelTitle:"新聞管理",newsPanelDesc:"新增、編輯並發布官方網站公告。",newsReload:"重新載入",newsClose:"關閉",newsLoading:"正在載入公告...",newsLoadError:"無法載入公告：",newsDate:"發布日期",newsCategory:"類別",newsIssuer:"發布方",newsTitle:"標題",newsBody:"內文",newsImages:"圖片（每行一個）",newsImageChoose:"選擇圖片",newsImageUploading:"正在上傳圖片...",newsImageUploaded:"已新增圖片。",newsImageUploadError:"無法上傳圖片：",newsImageHelp:"每行輸入圖片網址或路徑，也可以直接選擇圖片上傳。",newsPublished:"公開",newsActions:"操作",newsStatusPublished:"公開中",newsStatusDraft:"未公開",newsNew:"新增公告",newsEdit:"編輯公告",newsSave:"儲存公告",newsCancel:"取消編輯",newsDelete:"刪除",newsDeleteConfirm:"確定要刪除此公告嗎？",newsNoRecords:"目前沒有公告。",newsSaved:"公告已儲存。",newsDeleted:"公告已刪除。",newsSaveError:"無法儲存公告：",newsDeleteError:"無法刪除公告：",newsValidation:"請在日文欄位輸入標題與內文。",newsCategorySelectLabel:"選擇類別",newsCategoryOther:"其他",newsIssuerSelectLabel:"選擇刊登位置・發布方",newsIssuerHelp:"選擇 AHBA 會刊登為全站新聞；選擇聯盟則只顯示於該聯盟頁面。",newsImagesPlaceholder:"每行輸入一個圖片網址或路徑",newsDateRequired:"請選擇發布日期。",newsSaving:"正在儲存公告...",newsSavingButton:"儲存中...",newsExistingSuffix:"（既有資料）",
      adminAccounts:"管理員帳戶",
      adminAccountsDesc:"帳戶、負責聯盟與權限",
      loginFailed:"登入失敗。請確認電子郵件與密碼。",
      loginRateLimited:"登入嘗試次數過多，已暫時限制。請等待 {seconds} 秒後再試。",
      loginCooldownEnded:"登入限制已解除，可以再次登入。",
      notConfigured:"尚未設定 Supabase Publishable Key。",
      profileMissing:"此帳戶尚未設定管理員權限。",
      inactive:"此管理員帳戶目前已停用。",
      loadFailed:"無法讀取管理員資料。",
      modulePending:"此管理功能將於後續開發階段連接。",
      adminAccountsRestricted:"只有 SUPER ADMIN 可以管理管理員帳戶。",
      gamesPanelTitle: "比賽管理",
      gamesPanelDesc: "管理負責聯盟的賽程與比賽結果。",
      gameLeague: "聯盟",
      gameSeason: "賽季",
      gameDate: "比賽日期與時間",
      gameHomeTeam: "主隊",
      gameAwayTeam: "客隊",
      gameStatus: "比賽狀態",
      gameStatusScheduled: "預定",
      gameStatusLive: "進行中",
      gameStatusFinal: "已結束",
      gameStatusCancelled: "取消",
      gameForfeitType: "棄權賽（人數不足）", gameForfeitNone: "一般比賽", gameForfeitHomeShort: "主隊人數不足", gameForfeitAwayShort: "客隊人數不足", gameForfeitBothShort: "雙方人數不足", gameForfeitHelp: "選擇人數不足後會自動設定比分並結束比賽。",
      gameVisibility: "公開狀態", gameVisible: "公開中", gameHidden: "隱藏", gameHide: "設為隱藏", gameShow: "重新公開", gameDelete: "刪除賽事", gameHideConfirm: "要在官方網站隱藏這場比賽嗎？可從管理畫面重新公開。", gameShowConfirm: "要在官方網站重新公開這場比賽嗎？", gameDeleteConfirm: "將永久刪除此場比賽，且無法復原。確定刪除嗎？", gameVisibilitySaved: "已更新賽事公開狀態。", gameDeleted: "已刪除賽事。", gameDeleteError: "無法刪除賽事：", gameVisibilityError: "無法更新公開狀態：",
      gameHomeScore: "主隊得分",
      gameAwayScore: "客隊得分",
      gameCountsForStandings: "計入排名", gameDetailJson:"賽事詳細資料（JSON）", gameDetailJsonHelp:"可編輯各局得分、先發與替補名單、勝敗／救援／中繼、本壘打、預定先發投手及賽事備註。留空則不設定詳細資料。",
      gameCreate: "新增比賽",
      gameSave: "儲存變更",
      gameCancelEdit: "取消編輯",
      gameReload: "重新載入",
      gameClose: "關閉",
      gameLoading: "正在載入比賽資料...",
      gameLoadError: "無法載入比賽資料：",
      gameSaveError: "無法儲存比賽：",
      gameSaved: "比賽已儲存。",
      gameNoRecords: "此賽季尚無比賽。",
      gameSelectTeams: "主隊與客隊必須是不同球隊。",
      gameFinalScoreRequired: "比賽結束時請輸入雙方得分。",
      gamePermissionDenied: "您沒有比賽管理權限。",
      gameCount: "共 {count} 場比賽",
       rankingsPanelTitle: "個人成績排名管理", rankingsPanelDesc: "依聯盟賽季或大會新增及編輯成績項目與選手紀錄。",
       rankingCompetitionType: "對象類型", rankingTournament: "大會", rankingLeague: "聯盟", rankingSeason: "賽季", rankingCategory: "成績項目", rankingReload: "重新載入", rankingClose: "關閉",
       rankingCategoryTitle: "成績項目管理", rankingKey: "項目代碼（英數）", rankingLabel: "顯示名稱", rankingSort: "顯示順序", rankingLimit: "顯示筆數", rankingDecimals: "小數位數", rankingSuffix: "單位／後綴", rankingEnabled: "納入公開排名", rankingCategorySave: "儲存項目", rankingCategoryNew: "新增項目", rankingCategoryEdit: "編輯項目", rankingNoCategories: "尚無成績項目。",
       rankingRecordsTitle: "選手紀錄管理", rankingPlayer: "選手姓名", rankingTeam: "球隊", rankingValue: "數值", rankingOrder: "排名", rankingRecordSave: "儲存選手紀錄", rankingRecordNew: "新增選手紀錄", rankingRecordEdit: "編輯選手紀錄", rankingNoRecords: "此項目尚無選手紀錄。", rankingSaved: "排名已儲存。", rankingDeleted: "選手紀錄已刪除。", rankingDeleteConfirm: "要刪除此選手紀錄嗎？", rankingLoadError: "無法載入排名：", rankingSaveError: "無法儲存排名：", rankingDeleteError: "無法刪除選手紀錄：", rankingKeyError: "項目代碼請使用英文小寫、數字、連字號或底線。", rankingPermissionDenied: "您沒有管理個人成績排名的權限。", rankingSelectSeason: "請先選擇賽季。", rankingSelectCategory: "請選擇成績項目。", rankingInvalidValue: "請輸入數值。", rankingInvalidOrder: "排名必須是大於 0 的整數。",
      gameEdit: "編輯比賽",
      gameIncluded: "計入",
      gameExcluded: "不計入",
      rankingMethod: "排名方式",
      rankingWinPct: "勝率制",
      rankingPoints: "積分制",
      winPoints: "勝利積分",
      drawPoints: "平局積分",
      lossPoints: "敗北積分",
      tieBreakerHelp: "請依優先順序選擇同分時的排名依據。直接對戰比較同分隊伍彼此的比賽結果。",
      tieBreakerFirst: "優先順序 1", tieBreakerSecond: "優先順序 2", tieBreakerThird: "優先順序 3", tieHeadToHead: "直接對戰", tieRunDiff: "得失分差", tieRunsFor: "總得分", tieNone: "不使用",
    }
  };



  let lang = localStorage.getItem("ahbaAdminLanguage") || "en";
  const t = (key) =>
    dictionaries[lang][key] || dictionaries.ja[key] || key;

  const featureTranslations = {
    ja: {
      leagueOpsTitle:"担当リーグ運営",leagueOpsDesc:"担当リーグのチーム・シーズン情報を管理します。",leagueSelect:"管理対象リーグ",reload:"再読み込み",close:"閉じる",teamManagement:"チーム管理",seasonManagement:"シーズン管理",teamName:"チーム名",shortName:"略称",status:"状態",actions:"操作",active:t("active"),inactive:t("inactive"),edit:t("edit"),saveChanges:t("saveChanges"),teamNew:t("teamNew"),teamEdit:t("teamEdit"),teamCreate:t("teamCreate"),cancel:t("cancel"),activeTeam:"有効なチーム",seasonName:"シーズン名",seasonArchived:"アーカイブ済みにする",archived:"終了済み",seasonPeriod:"期間",startDate:"開始日",endDate:"終了日",currentSeason:"現行シーズン",publishSeason:"公式サイトに公開する",seasonNew:t("seasonNew"),seasonEdit:t("seasonEdit"),seasonCreate:t("seasonCreate"),current:t("current"),published:t("published"),unpublished:t("unpublished"),unset:t("unset"),rangeSeparator:" ～ ",rosterStaffTitle:"選手名簿・スタッフ管理（シーズン別）",rosterStaffDesc:"チームとシーズンを選択して登録します。選手・スタッフがいない場合は空欄のままで問題ありません。",teamSelect:"チーム",seasonSelect:"シーズン",players:"選手名簿",staff:"スタッフ情報",jersey:"背番号",playerName:"選手名",position:"ポジション",nationality:"国籍",batting:"打席",throwing:"投球",unsetOption:t("unset"),right:"右",left:"左",switch:"両",playerProfile:"プロフィール",playerActive:"現役・登録中",playerAdd:t("playerAdd"),playerEdit:t("playerEdit"),playerCreate:t("playerCreate"),staffName:"氏名",staffRole:"役職名（自由記述）",staffAssignment:"担当",staffProfile:"プロフィール",staffActive:t("active"),staffAdd:t("staffAdd"),staffEdit:t("staffEdit"),staffCreate:t("staffCreate"),managerPlaceholder:"役職名を自由に入力",assignmentPlaceholder:"例：投手、打撃、守備・走塁",positionPlaceholder:"例：投手、捕手、内野手",rosterEmptyAllowed:"未登録でも問題ありません。",loadingLeague:t("loadingLeague"),loadingRecords:t("loadingRecords"),loadingRoster:t("loadingRoster"),selectTeamSeason:t("selectTeamSeason"),noAssignedLeagues:t("noAssignedLeagues"),noManageableLeagues:t("noManageableLeagues"),noPermission:t("noPermission"),loadError:"情報を取得できませんでした: ",leagueLoadError:"リーグ一覧を取得できませんでした: ",teamSeasonCount:"チーム {teams}件・シーズン {seasons}件を表示しています。",playerCount:"選手 {players}名・スタッフ {staff}名。未登録でも問題ありません。",registered:t("registered"),notRegistered:t("notRegistered"),retired:t("retired"),deletePlayerConfirm:" を名簿から削除しますか？",deleteStaffConfirm:" をスタッフ一覧から削除しますか？",delete:t("delete"),savePlayerError:"選手情報を保存できませんでした: ",saveStaffError:"スタッフ情報を保存できませんでした: ",saveTeamError:"チームを保存できませんでした: ",saveSeasonError:"シーズンを保存できませんでした: ",deleteError:"削除できませんでした: ",dateOrderError:t("dateOrderError"),noRecords:"情報がありません。"
    },
    en: {
      leagueOpsTitle:"Assigned Tournament & League Operations",leagueOpsDesc:"Manage teams and seasons in your assigned leagues.",leagueSelect:"League to manage",reload:"Refresh",close:"Close",teamManagement:"Team Management",seasonManagement:"Season Management",teamName:"Team Name",shortName:"Short Name",status:"Status",actions:"Actions",active:"Active",inactive:"Inactive",edit:"Edit",saveChanges:"Save Changes",teamNew:"Register a New Team",teamEdit:"Edit Team",teamCreate:"Create Team",cancel:"Cancel",activeTeam:"Active team",seasonName:"Season Name",seasonArchived:"Archive this season",archived:"Archived",seasonPeriod:"Period",startDate:"Start Date",endDate:"End Date",currentSeason:"Current Season",publishSeason:"Publish on public website",seasonNew:"Register a New Season",seasonEdit:"Edit Season",seasonCreate:"Create Season",current:"Current",published:"Published",unpublished:"Unpublished",unset:"Not set",rangeSeparator:" – ",rosterStaffTitle:"Roster & Staff (by Season)",rosterStaffDesc:"Choose a team and season to manage its records. Rosters and staff lists may be left empty.",teamSelect:"Team",seasonSelect:"Season",players:"Player Roster",staff:"Staff",jersey:"No.",playerName:"Player Name",position:"Position",nationality:"Nationality",batting:"Bats",throwing:"Throws",unsetOption:"Not set",right:"Right",left:"Left",switch:"Switch",playerProfile:"Profile",playerActive:"Active player",playerAdd:"Add Player",playerEdit:"Edit Player",playerCreate:"Save Player",staffName:"Name",staffRole:"Role Title (Free Text)",staffAssignment:"Assignment",staffProfile:"Profile",staffActive:"Currently active",staffAdd:"Add Staff Member",staffEdit:"Edit Staff Member",staffCreate:"Save Staff Member",managerPlaceholder:"Enter any role title",assignmentPlaceholder:"e.g. Pitching, Hitting, Fielding",positionPlaceholder:"e.g. Pitcher, Catcher, Infielder",rosterEmptyAllowed:"Empty lists are allowed.",loadingLeague:"Loading assigned leagues...",loadingRecords:"Loading teams and seasons...",loadingRoster:"Loading roster and staff...",selectTeamSeason:"Please select a team and season.",noAssignedLeagues:"No leagues are assigned to this account.",noManageableLeagues:"No manageable leagues found.",noPermission:"You do not have permission to manage league operations.",loadError:"Could not load records: ",leagueLoadError:"Could not load leagues: ",teamSeasonCount:"Showing {teams} teams and {seasons} seasons.",playerCount:"{players} players · {staff} staff. Empty lists are allowed.",registered:"Active",notRegistered:"Inactive",retired:"Former",deletePlayerConfirm:" — remove this player from the roster?",deleteStaffConfirm:" — remove this staff member?",delete:"Delete",savePlayerError:"Could not save player: ",saveStaffError:"Could not save staff member: ",saveTeamError:"Could not save team: ",saveSeasonError:"Could not save season: ",deleteError:"Could not delete: ",dateOrderError:"The end date must be on or after the start date.",noRecords:"No records found."
    },
    ko: {
      leagueOpsTitle:"담당 리그·대회 운영",leagueOpsDesc:"담당 리그의 팀과 시즌 정보를 관리합니다.",leagueSelect:"관리할 리그",reload:"새로고침",close:"닫기",teamManagement:"팀 관리",seasonManagement:"시즌 관리",teamName:"팀명",shortName:"약칭",status:"상태",actions:"작업",active:"활성",inactive:"비활성",edit:"수정",saveChanges:"변경 사항 저장",teamNew:"새 팀 등록",teamEdit:"팀 정보 수정",teamCreate:"팀 등록",cancel:"취소",activeTeam:"활성 팀",seasonName:"시즌명",seasonArchived:"시즌 보관 처리",archived:"종료됨",seasonPeriod:"기간",startDate:"시작일",endDate:"종료일",currentSeason:"현재 시즌",publishSeason:"공식 사이트에 공개",seasonNew:"새 시즌 등록",seasonEdit:"시즌 정보 수정",seasonCreate:"시즌 등록",current:"현재",published:"공개",unpublished:"비공개",unset:"미설정",rangeSeparator:" ~ ",rosterStaffTitle:"선수 명단 및 스태프 관리 (시즌별)",rosterStaffDesc:"팀과 시즌을 선택해 정보를 관리합니다. 선수나 스태프가 없어도 비워 둘 수 있습니다.",teamSelect:"팀",seasonSelect:"시즌",players:"선수 명단",staff:"스태프 정보",jersey:"등번호",playerName:"선수명",position:"포지션",nationality:"국적",batting:"타격",throwing:"투구",unsetOption:"미설정",right:"우투/우타",left:"좌투/좌타",switch:"양타",playerProfile:"프로필",playerActive:"등록 중인 선수",playerAdd:"선수 추가",playerEdit:"선수 정보 수정",playerCreate:"선수 등록",staffName:"이름",staffRole:"직책명 (자유 입력)",staffAssignment:"담당",staffProfile:"프로필",staffActive:"재직 중",staffAdd:"스태프 추가",staffEdit:"스태프 정보 수정",staffCreate:"스태프 등록",managerPlaceholder:"직책명을 자유롭게 입력",assignmentPlaceholder:"예: 투수, 타격, 수비·주루",positionPlaceholder:"예: 투수, 포수, 내야수",rosterEmptyAllowed:"등록하지 않아도 됩니다.",loadingLeague:"담당 리그를 불러오는 중...",loadingRecords:"팀 및 시즌 정보를 불러오는 중...",loadingRoster:"선수 명단 및 스태프 정보를 불러오는 중...",selectTeamSeason:"팀과 시즌을 선택하세요.",noAssignedLeagues:"담당 리그가 지정되어 있지 않습니다.",noManageableLeagues:"관리할 수 있는 리그가 없습니다.",noPermission:"리그 운영 관리 권한이 없습니다.",loadError:"정보를 불러오지 못했습니다: ",leagueLoadError:"리그 목록을 불러오지 못했습니다: ",teamSeasonCount:"팀 {teams}개 · 시즌 {seasons}개 표시 중",playerCount:"선수 {players}명 · 스태프 {staff}명. 미등록 가능.",registered:"등록 중",notRegistered:"미등록",retired:"퇴임",deletePlayerConfirm:" 선수를 명단에서 삭제할까요?",deleteStaffConfirm:" 스태프를 목록에서 삭제할까요?",delete:"삭제",savePlayerError:"선수 정보를 저장하지 못했습니다: ",saveStaffError:"스태프 정보를 저장하지 못했습니다: ",saveTeamError:"팀을 저장하지 못했습니다: ",saveSeasonError:"시즌을 저장하지 못했습니다: ",deleteError:"삭제하지 못했습니다: ",dateOrderError:"종료일은 시작일 이후여야 합니다.",noRecords:"정보가 없습니다."
    },
    zh: {
      leagueOpsTitle:"負責聯盟與盃賽營運",leagueOpsDesc:"管理所負責聯盟的球隊與賽季資訊。",leagueSelect:"管理聯盟",reload:"重新載入",close:"關閉",teamManagement:"球隊管理",seasonManagement:"賽季管理",teamName:"球隊名稱",shortName:"簡稱",status:"狀態",actions:"操作",active:"啟用",inactive:"停用",edit:"編輯",saveChanges:"儲存變更",teamNew:"新增球隊",teamEdit:"編輯球隊資料",teamCreate:"建立球隊",cancel:"取消",activeTeam:"啟用中的球隊",seasonName:"賽季名稱",seasonArchived:"封存此賽季",archived:"已結束",seasonPeriod:"期間",startDate:"開始日期",endDate:"結束日期",currentSeason:"目前賽季",publishSeason:"於官方網站公開",seasonNew:"新增賽季",seasonEdit:"編輯賽季資料",seasonCreate:"建立賽季",current:"目前",published:t("published"),unpublished:"未公開",unset:t("unset"),rangeSeparator:" ～ ",rosterStaffTitle:"球員名單與工作人員管理（依賽季）",rosterStaffDesc:"選擇球隊與賽季後管理資料。沒有球員或工作人員時可保持空白。",teamSelect:"球隊",seasonSelect:"賽季",players:"球員名單",staff:"工作人員資訊",jersey:"背號",playerName:"球員姓名",position:"守備位置",nationality:"國籍",batting:"打擊",throwing:"投球",unsetOption:t("unset"),right:"右",left:"左",switch:"左右開弓",playerProfile:"個人簡介",playerActive:"現役／登錄中",playerAdd:"新增球員",playerEdit:"編輯球員資料",playerCreate:"登錄球員",staffName:"姓名",staffRole:"職稱（自由填寫）",staffAssignment:"負責項目",staffProfile:"個人簡介",staffActive:t("active"),staffAdd:"新增工作人員",staffEdit:"編輯工作人員資料",staffCreate:"登錄工作人員",managerPlaceholder:"可自由輸入職稱",assignmentPlaceholder:"例如：投手、打擊、守備與跑壘",positionPlaceholder:"例如：投手、捕手、內野手",rosterEmptyAllowed:"可以不登錄任何資料。",loadingLeague:"正在載入負責的聯盟...",loadingRecords:"正在載入球隊與賽季資訊...",loadingRoster:"正在載入球員名單與工作人員資訊...",selectTeamSeason:"請選擇球隊與賽季。",noAssignedLeagues:"此帳戶尚未指派任何聯盟。",noManageableLeagues:"沒有可管理的聯盟。",noPermission:"沒有聯盟營運管理權限。",loadError:"無法取得資料：",leagueLoadError:"無法取得聯盟列表：",teamSeasonCount:"目前顯示 {teams} 支球隊、{seasons} 個賽季。",playerCount:"球員 {players} 人・工作人員 {staff} 人。可留空。",registered:"登錄中",notRegistered:"未登錄",retired:"已卸任",deletePlayerConfirm:" 要從球員名單中刪除嗎？",deleteStaffConfirm:" 要從工作人員列表中刪除嗎？",delete:"刪除",savePlayerError:"無法儲存球員資料：",saveStaffError:"無法儲存工作人員資料：",saveTeamError:"無法儲存球隊：",saveSeasonError:"無法儲存賽季：",deleteError:"無法刪除：",dateOrderError:"結束日期必須晚於或等於開始日期。",noRecords:"沒有資料。"
    }
  };
  Object.keys(featureTranslations).forEach(language => Object.assign(dictionaries[language], featureTranslations[language]));
  const tournamentTranslations = {
    ja:{tournamentManagementTitle:"大会管理",tournamentManagementDesc:"登録済み大会の確認と、新しい大会の登録・編集を行います。",tournamentCreateHeading:"大会を新規登録",tournamentPeriod:"開催期間",tournamentVisibility:"公開状態",tournamentActions:"操作",tournamentNameLabel:"大会名",tournamentDescription:"大会説明",tournamentDiscordServerId:"DiscordサーバーID",tournamentDiscordUrl:"Discordサーバーリンク",tournamentStartDate:"開始日",tournamentEndDate:"終了日",tournamentPublished:"公式サイトに公開する",tournamentCreateButton:"大会を登録",tournamentEditHeading:"大会情報を編集",tournamentUpdateButton:"変更を保存",tournamentRankingHeading:"順位表・順位決定設定",tieBreakerHeading:"同率時の順位決定順",tournamentRankingDesc:"この大会の順位表で使用する計算方法と同率時の順位決定順を設定します。",tournamentLoadError:"大会一覧を読み込めませんでした: ",tournamentNoRecords:"大会はまだ登録されていません。",tournamentCount:"登録済み大会：{count}件",tournamentDateError:"終了日は開始日以降にしてください。",tournamentSaved:"大会情報を保存しました。",tournamentSaveError:"大会情報を保存できませんでした: ",tournamentDiscordUrlError:"Discordリンクはhttps://から始まるURLを入力してください。",cancelLeagueEdit:"編集をキャンセル"},
    en:{tournamentManagementTitle:"Tournament Management",tournamentManagementDesc:"View, register, and edit tournaments.",tournamentCreateHeading:"Register a New Tournament",tournamentPeriod:"Period",tournamentVisibility:"Visibility",tournamentActions:"Actions",tournamentNameLabel:"Tournament Name",tournamentDescription:"Tournament Description",tournamentDiscordServerId:"Discord Server ID",tournamentDiscordUrl:"Discord Server Link",tournamentStartDate:"Start Date",tournamentEndDate:"End Date",tournamentPublished:"Publish on official site",tournamentCreateButton:"Register Tournament",tournamentEditHeading:"Edit Tournament",tournamentUpdateButton:"Save Changes",tournamentRankingHeading:"Standings & Ranking Rules",tieBreakerHeading:"Tie-break Order",tournamentRankingDesc:"Configure the calculation method and tie-break order for this tournament's standings.",tournamentLoadError:"Could not load tournaments: ",tournamentNoRecords:"No tournaments have been registered yet.",tournamentCount:"Registered tournaments: {count}",tournamentDateError:"The end date must be on or after the start date.",tournamentSaved:"Tournament details saved.",tournamentSaveError:"Could not save tournament: ",tournamentDiscordUrlError:"Enter a Discord URL beginning with https://.",cancelLeagueEdit:"Cancel Edit"},
    ko:{tournamentManagementTitle:"대회 관리",tournamentManagementDesc:"등록된 대회를 확인하고 새 대회를 등록하거나 수정합니다.",tournamentCreateHeading:"새 대회 등록",tournamentPeriod:"개최 기간",tournamentVisibility:"공개 상태",tournamentActions:"작업",tournamentNameLabel:"대회명",tournamentDescription:"대회 설명",tournamentDiscordServerId:"Discord 서버 ID",tournamentDiscordUrl:"Discord 서버 링크",tournamentStartDate:"시작일",tournamentEndDate:"종료일",tournamentPublished:"공식 사이트에 공개",tournamentCreateButton:"대회 등록",tournamentEditHeading:"대회 정보 수정",tournamentUpdateButton:"변경 사항 저장",tournamentRankingHeading:"순위표 및 순위 결정 설정",tieBreakerHeading:"동률 시 순위 결정 순서",tournamentRankingDesc:"대회 순위표의 계산 방식과 동률 시 순위 결정 순서를 설정합니다.",tournamentLoadError:"대회 목록을 불러오지 못했습니다: ",tournamentNoRecords:"등록된 대회가 없습니다.",tournamentCount:"등록된 대회: {count}개",tournamentDateError:"종료일은 시작일 이후여야 합니다.",tournamentSaved:"대회 정보가 저장되었습니다.",tournamentSaveError:"대회 정보를 저장하지 못했습니다: ",tournamentDiscordUrlError:"https://로 시작하는 Discord URL을 입력하세요.",cancelLeagueEdit:"수정 취소"},
    zh:{tournamentManagementTitle:"盃賽管理",tournamentManagementDesc:"查看、登錄及編輯已建立的盃賽。",tournamentCreateHeading:"新增盃賽",tournamentPeriod:"舉辦期間",tournamentVisibility:"公開狀態",tournamentActions:"操作",tournamentNameLabel:"盃賽名稱",tournamentDescription:"盃賽說明",tournamentDiscordServerId:"Discord 伺服器 ID",tournamentDiscordUrl:"Discord 伺服器連結",tournamentStartDate:"開始日期",tournamentEndDate:"結束日期",tournamentPublished:"於官方網站公開",tournamentCreateButton:"登錄盃賽",tournamentEditHeading:"編輯盃賽資訊",tournamentUpdateButton:"儲存變更",tournamentRankingHeading:"積分榜與排名設定",tieBreakerHeading:"同分時的排名順序",tournamentRankingDesc:"設定此盃賽積分榜的計算方式與同分時的排名順序。",tournamentLoadError:"無法載入盃賽：",tournamentNoRecords:"尚未登錄任何盃賽。",tournamentCount:"已登錄盃賽：{count} 項",tournamentDateError:"結束日期必須在開始日期之後。",tournamentSaved:"盃賽資訊已儲存。",tournamentSaveError:"無法儲存盃賽資訊：",tournamentDiscordUrlError:"請輸入以 https:// 開頭的 Discord 連結。",cancelLeagueEdit:"取消編輯"}
  };
  Object.keys(tournamentTranslations).forEach(language=>Object.assign(dictionaries[language],tournamentTranslations[language]));
  const extendedTranslations = {"ja":{"adminFallback":"管理者","communicationCardDesc":"管理者間メッセージ・グループ連絡","commTitle":"管理者メッセージ","commDesc":"AHBA管理者間の連絡・情報共有","refreshConversations":"会話を更新","enableNotifications":"通知を有効にする","notificationsOptional":"ブラウザ通知は任意です。","directChat":"＋ 個人チャット","groupChat":"＋ グループ作成","noConversationsLoaded":"会話を読み込んでいません。","selectConversation":"会話を選択してください","messagesAppearHere":"メッセージがここに表示されます。","addMember":"メンバー追加","selectConversationLeft":"左側から会話を選択してください。","messagePlaceholder":"メッセージを入力...","send":"送信","directChatHeading":"個人チャットを開始","recipientAdmin":"相手の管理者","start":"開始","groupChatHeading":"グループチャットを作成","groupName":"グループ名","groupNamePlaceholder":"例：AHBA運営本部","participants":"参加メンバー","multipleAdmins":"複数の管理者を選択できます。","create":"作成","addGroupMemberHeading":"グループメンバーを追加","adminToAdd":"追加する管理者","noConversations":"会話はまだありません。","groupChatLabel":"グループチャット","directChatLabel":"個人チャット","notificationsUnsupported":"このブラウザは通知に対応していません。","notificationsEnabled":"ブラウザ通知は有効です。","notificationsEnabledButton":"通知は有効です","notificationsBlocked":"通知がブロックされています。ブラウザのサイト設定から許可してください。","notificationsTurnedOn":"ブラウザ通知を有効にしました。","notificationsNotAllowed":"通知は許可されませんでした。","notificationsFailed":"通知の設定に失敗しました。","loadingMessages":"メッセージを読み込んでいます...","conversationNotFound":"会話情報が見つかりません。","noMessages":"メッセージはまだありません。","selectRecipient":"相手の管理者を選択してください。","directReady":"個人チャットを準備しました。","enterGroupName":"グループ名を入力してください。","selectOneMember":"参加メンバーを1人以上選択してください。","groupCreated":"グループを作成しました。","selectAdminToAdd":"追加する管理者を選択してください。","memberAdded":"メンバーを追加しました。","connecting":"接続しています...","communicationFailed":"通信に失敗しました。","leaguePanelTitle":"リーグ管理","leaguePanelDesc":"リーグ基本情報の登録・編集・公開状態を管理します。","leagueIdHelp":"リーグID（登録後は変更できません）","leagueName":"リーグ名","leagueShortName":"略称","leagueRegion":"地域","leagueDescription":"説明","leagueStatus":"運営状態","preparing":"準備中","operating":"運用中","suspended":"停止中","publishOfficial":"公式サイトに公開する","leagueCreate":"リーグを登録","leagueEditHeading":"リーグ情報を編集","leagueNewHeading":"リーグを新規登録","cancelLeagueEdit":"編集をキャンセル","leagueIdPlaceholder":"例：ABC","leagueLoading":"リーグ一覧を読み込んでいます...","leagueNoRecords":"登録されているリーグはありません。","leagueCount":"{count}件のリーグを表示しています。","leaguePermission":"リーグ基本情報を管理できるのはSUPER ADMINのみです。","operationDenied":"この操作を実行する権限がありません。","enterLeagueName":"リーグ名を入力してください。","saving":"保存しています...","leagueSaved":"リーグ情報を保存しました。","leagueSaveFailed":"保存できませんでした: ","unknownError":"不明なエラー","leagueColumnId":"リーグID","leagueColumnName":"リーグ名","leagueColumnShort":"略称","leagueColumnRegion":"地域","leagueColumnStatus":"状態","leagueColumnPublished":"公開","leagueColumnActions":"操作","leagueLoadError":"リーグ一覧を取得できませんでした: "},"en":{"adminFallback":"Administrator","communicationCardDesc":"Messages and group communication for administrators","commTitle":"Administrator Messages","commDesc":"Communication and information sharing among AHBA administrators","refreshConversations":"Refresh conversations","enableNotifications":"Enable notifications","notificationsOptional":"Browser notifications are optional.","directChat":"＋ Direct chat","groupChat":"＋ Create group","noConversationsLoaded":"No conversations loaded.","selectConversation":"Select a conversation","messagesAppearHere":"Messages will appear here.","addMember":"Add member","selectConversationLeft":"Select a conversation from the left.","messagePlaceholder":"Type a message...","send":"Send","directChatHeading":"Start a direct chat","recipientAdmin":"Administrator","start":"Start","groupChatHeading":"Create a group chat","groupName":"Group name","groupNamePlaceholder":"e.g. AHBA Operations","participants":"Participants","multipleAdmins":"You can select multiple administrators.","create":"Create","addGroupMemberHeading":"Add group members","adminToAdd":"Administrator to add","noConversations":"No conversations yet.","groupChatLabel":"Group chat","directChatLabel":"Direct chat","notificationsUnsupported":"This browser does not support notifications.","notificationsEnabled":"Browser notifications are enabled.","notificationsEnabledButton":"Notifications enabled","notificationsBlocked":"Notifications are blocked. Allow them in your browser's site settings.","notificationsTurnedOn":"Browser notifications have been enabled.","notificationsNotAllowed":"Notification permission was not granted.","notificationsFailed":"Could not update notification settings.","loadingMessages":"Loading messages...","conversationNotFound":"Conversation not found.","noMessages":"No messages yet.","selectRecipient":"Select an administrator.","directReady":"Direct chat is ready.","enterGroupName":"Enter a group name.","selectOneMember":"Select at least one participant.","groupCreated":"Group created.","selectAdminToAdd":"Select an administrator to add.","memberAdded":"Member added.","connecting":"Connecting...","communicationFailed":"Communication failed.","leaguePanelTitle":"League Management","leaguePanelDesc":"Create and edit league details and manage publication settings.","leagueIdHelp":"League ID (cannot be changed after creation)","leagueName":"League Name","leagueShortName":"Short Name","leagueRegion":"Region","leagueDescription":"Description","leagueStatus":"Status","preparing":"Preparing","operating":"Active","suspended":"Suspended","publishOfficial":"Publish on the official website","leagueCreate":"Create League","leagueEditHeading":"Edit League Details","leagueNewHeading":"Register a New League","cancelLeagueEdit":"Cancel Editing","leagueIdPlaceholder":"e.g. ABC","leagueLoading":"Loading league list...","leagueNoRecords":"No leagues have been registered.","leagueCount":"Showing {count} leagues.","leaguePermission":"Only SUPER ADMIN can manage league details.","operationDenied":"You do not have permission to perform this action.","enterLeagueName":"Enter a league name.","saving":"Saving...","leagueSaved":"League details saved.","leagueSaveFailed":"Could not save: ","unknownError":"Unknown error","leagueColumnId":"League ID","leagueColumnName":"League Name","leagueColumnShort":"Short Name","leagueColumnRegion":"Region","leagueColumnStatus":"Status","leagueColumnPublished":"Published","leagueColumnActions":"Actions","leagueLoadError":"Could not load leagues: "},"ko":{"adminFallback":"관리자","communicationCardDesc":"관리자 간 메시지 및 그룹 연락","commTitle":"관리자 메시지","commDesc":"AHBA 관리자 간 연락 및 정보 공유","refreshConversations":"대화 새로고침","enableNotifications":"알림 활성화","notificationsOptional":"브라우저 알림은 선택 사항입니다.","directChat":"＋ 개인 채팅","groupChat":"＋ 그룹 만들기","noConversationsLoaded":"대화를 불러오지 않았습니다.","selectConversation":"대화를 선택하세요","messagesAppearHere":"메시지가 여기에 표시됩니다.","addMember":"멤버 추가","selectConversationLeft":"왼쪽에서 대화를 선택하세요.","messagePlaceholder":"메시지를 입력하세요...","send":"전송","directChatHeading":"개인 채팅 시작","recipientAdmin":"상대 관리자","start":"시작","groupChatHeading":"그룹 채팅 만들기","groupName":"그룹 이름","groupNamePlaceholder":"예: AHBA 운영 본부","participants":"참가자","multipleAdmins":"여러 관리자를 선택할 수 있습니다.","create":"만들기","addGroupMemberHeading":"그룹 멤버 추가","adminToAdd":"추가할 관리자","noConversations":"아직 대화가 없습니다.","groupChatLabel":"그룹 채팅","directChatLabel":"개인 채팅","notificationsUnsupported":"이 브라우저는 알림을 지원하지 않습니다.","notificationsEnabled":"브라우저 알림이 활성화되어 있습니다.","notificationsEnabledButton":"알림 활성화됨","notificationsBlocked":"알림이 차단되었습니다. 브라우저 사이트 설정에서 허용하세요.","notificationsTurnedOn":"브라우저 알림을 활성화했습니다.","notificationsNotAllowed":"알림 권한이 허용되지 않았습니다.","notificationsFailed":"알림 설정에 실패했습니다.","loadingMessages":"메시지를 불러오는 중...","conversationNotFound":"대화 정보를 찾을 수 없습니다.","noMessages":"아직 메시지가 없습니다.","selectRecipient":"상대 관리자를 선택하세요.","directReady":"개인 채팅이 준비되었습니다.","enterGroupName":"그룹 이름을 입력하세요.","selectOneMember":"참가자를 한 명 이상 선택하세요.","groupCreated":"그룹이 생성되었습니다.","selectAdminToAdd":"추가할 관리자를 선택하세요.","memberAdded":"멤버가 추가되었습니다.","connecting":"연결 중...","communicationFailed":"통신에 실패했습니다.","leaguePanelTitle":"리그 관리","leaguePanelDesc":"리그 기본 정보를 등록·수정하고 공개 상태를 관리합니다.","leagueIdHelp":"리그 ID (등록 후 변경할 수 없습니다)","leagueName":"리그명","leagueShortName":"약칭","leagueRegion":"지역","leagueDescription":"설명","leagueStatus":"운영 상태","preparing":"준비 중","operating":"운영 중","suspended":"중지됨","publishOfficial":"공식 사이트에 공개","leagueCreate":"리그 등록","leagueEditHeading":"리그 정보 수정","leagueNewHeading":"새 리그 등록","cancelLeagueEdit":"수정 취소","leagueIdPlaceholder":"예: ABC","leagueLoading":"리그 목록을 불러오는 중...","leagueNoRecords":"등록된 리그가 없습니다.","leagueCount":"리그 {count}개 표시 중","leaguePermission":"리그 기본 정보 관리는 SUPER ADMIN만 가능합니다.","operationDenied":"이 작업을 수행할 권한이 없습니다.","enterLeagueName":"리그명을 입력하세요.","saving":"저장 중...","leagueSaved":"리그 정보가 저장되었습니다.","leagueSaveFailed":"저장하지 못했습니다: ","unknownError":"알 수 없는 오류","leagueColumnId":"리그 ID","leagueColumnName":"리그명","leagueColumnShort":"약칭","leagueColumnRegion":"지역","leagueColumnStatus":"상태","leagueColumnPublished":"공개","leagueColumnActions":"작업","leagueLoadError":"리그 목록을 불러오지 못했습니다: "},"zh":{"adminFallback":"管理員","communicationCardDesc":"管理員間訊息與群組聯絡","commTitle":"管理員訊息","commDesc":"AHBA 管理員之間的聯絡與資訊共享","refreshConversations":"重新整理對話","enableNotifications":"啟用通知","notificationsOptional":"瀏覽器通知為選用功能。","directChat":"＋ 個人聊天","groupChat":"＋ 建立群組","noConversationsLoaded":"尚未載入對話。","selectConversation":"請選擇對話","messagesAppearHere":"訊息將顯示於此。","addMember":"新增成員","selectConversationLeft":"請從左側選擇對話。","messagePlaceholder":"輸入訊息...","send":"傳送","directChatHeading":"開始個人聊天","recipientAdmin":"對方管理員","start":"開始","groupChatHeading":"建立群組聊天","groupName":"群組名稱","groupNamePlaceholder":"例如：AHBA 營運總部","participants":"參與成員","multipleAdmins":"可以選擇多位管理員。","create":"建立","addGroupMemberHeading":"新增群組成員","adminToAdd":"要新增的管理員","noConversations":"目前尚無對話。","groupChatLabel":"群組聊天","directChatLabel":"個人聊天","notificationsUnsupported":"此瀏覽器不支援通知。","notificationsEnabled":"瀏覽器通知已啟用。","notificationsEnabledButton":"通知已啟用","notificationsBlocked":"通知已遭封鎖。請至瀏覽器網站設定中允許通知。","notificationsTurnedOn":"已啟用瀏覽器通知。","notificationsNotAllowed":"未獲得通知權限。","notificationsFailed":"無法更新通知設定。","loadingMessages":"正在載入訊息...","conversationNotFound":"找不到對話資訊。","noMessages":"目前尚無訊息。","selectRecipient":"請選擇對方管理員。","directReady":"個人聊天已準備就緒。","enterGroupName":"請輸入群組名稱。","selectOneMember":"請至少選擇一位參與成員。","groupCreated":"群組已建立。","selectAdminToAdd":"請選擇要新增的管理員。","memberAdded":"已新增成員。","connecting":"正在連線...","communicationFailed":"通訊失敗。","leaguePanelTitle":"聯盟管理","leaguePanelDesc":"新增、編輯聯盟基本資訊並管理公開狀態。","leagueIdHelp":"聯盟 ID（建立後無法變更）","leagueName":"聯盟名稱","leagueShortName":"簡稱","leagueRegion":"地區","leagueDescription":"說明","leagueStatus":"營運狀態","preparing":"準備中","operating":"營運中","suspended":"已停用","publishOfficial":"於官方網站公開","leagueCreate":"建立聯盟","leagueEditHeading":"編輯聯盟資訊","leagueNewHeading":"新增聯盟","cancelLeagueEdit":"取消編輯","leagueIdPlaceholder":"例如：ABC","leagueLoading":"正在載入聯盟列表...","leagueNoRecords":"目前沒有已登錄的聯盟。","leagueCount":"目前顯示 {count} 個聯盟。","leaguePermission":"只有 SUPER ADMIN 可以管理聯盟基本資訊。","operationDenied":"您沒有權限執行此操作。","enterLeagueName":"請輸入聯盟名稱。","saving":"儲存中...","leagueSaved":"聯盟資訊已儲存。","leagueSaveFailed":"無法儲存：","unknownError":"未知錯誤","leagueColumnId":"聯盟 ID","leagueColumnName":"聯盟名稱","leagueColumnShort":"簡稱","leagueColumnRegion":"地區","leagueColumnStatus":"狀態","leagueColumnPublished":"公開","leagueColumnActions":"操作","leagueLoadError":"無法載入聯盟列表："}};
  Object.assign(extendedTranslations.ja,{globalPlayers:"選手マスター",globalPlayersDesc:"AHBA共通の選手情報・選手ID管理",globalPlayersTitle:"選手マスター管理",globalPlayersHelp:"選手IDを全リーグ・全チーム・全シーズンで共通利用します。削除せず、引退・登録解除は無効化してください。",globalPlayerName:"選手名",globalPlayerId:"選手ID",globalPlayerNationality:"国籍",globalPlayerStatus:"状態",globalPlayerFormerNames:"旧姓・別名（カンマまたは改行区切り）",globalPlayerProfile:"プロフィール",globalPlayerActive:"有効な選手",globalPlayerNew:"選手を新規登録",globalPlayerSave:"選手を保存",globalPlayerEdit:"選手情報を編集",globalPlayerSaved:"選手マスターを保存しました。",globalPlayerLoadError:"選手マスターを読み込めませんでした: ",globalPlayerSaveError:"選手情報を保存できませんでした: ",globalPlayerNone:"選手マスターに登録されている選手はいません。",globalPlayerInactive:"無効",globalPlayerActiveStatus:"有効",linkGlobalPlayer:"AHBA共通選手との紐付け",noGlobalPlayerLink:"— 紐付けなし（従来方式） —",globalPlayerPermission:"選手マスターを管理できるのはSUPER ADMIN / AHBA ADMINのみです。"});
  Object.assign(extendedTranslations.en,{globalPlayers:"Player Master",globalPlayersDesc:"AHBA-wide player identities and IDs",globalPlayersTitle:"Global Player Master",globalPlayersHelp:"A player ID is shared across all leagues, teams, and seasons. Deactivate retired players instead of deleting them.",globalPlayerName:"Player name",globalPlayerId:"Player ID",globalPlayerNationality:"Nationality",globalPlayerStatus:"Status",globalPlayerFormerNames:"Former / alternate names (comma or line separated)",globalPlayerProfile:"Profile",globalPlayerActive:"Active player",globalPlayerNew:"Register player",globalPlayerSave:"Save player",globalPlayerEdit:"Edit player",globalPlayerSaved:"Player master saved.",globalPlayerLoadError:"Could not load players: ",globalPlayerSaveError:"Could not save player: ",globalPlayerNone:"No players are registered.",globalPlayerInactive:"Inactive",globalPlayerActiveStatus:"Active",linkGlobalPlayer:"Link to AHBA global player",noGlobalPlayerLink:"— No link (legacy mode) —",globalPlayerPermission:"Only SUPER ADMIN / AHBA ADMIN can manage the player master."});
  Object.assign(extendedTranslations.ko,{globalPlayers:"선수 마스터",globalPlayersDesc:"AHBA 공통 선수 정보 및 선수 ID 관리",globalPlayersTitle:"글로벌 선수 마스터 관리",globalPlayersHelp:"선수 ID는 모든 리그·팀·시즌에서 공통으로 사용합니다. 삭제하지 말고 은퇴 선수는 비활성화하세요.",globalPlayerName:"선수명",globalPlayerId:"선수 ID",globalPlayerNationality:"국적",globalPlayerStatus:"상태",globalPlayerFormerNames:"이전 이름·별칭 (쉼표 또는 줄바꿈)",globalPlayerProfile:"프로필",globalPlayerActive:"활성 선수",globalPlayerNew:"선수 등록",globalPlayerSave:"선수 저장",globalPlayerEdit:"선수 정보 수정",globalPlayerSaved:"선수 마스터를 저장했습니다.",globalPlayerLoadError:"선수 목록을 불러오지 못했습니다: ",globalPlayerSaveError:"선수 정보를 저장하지 못했습니다: ",globalPlayerNone:"등록된 선수가 없습니다.",globalPlayerInactive:"비활성",globalPlayerActiveStatus:"활성",linkGlobalPlayer:"AHBA 공통 선수 연결",noGlobalPlayerLink:"— 연결 안 함 (기존 방식) —",globalPlayerPermission:"SUPER ADMIN / AHBA ADMIN만 선수 마스터를 관리할 수 있습니다."});
  Object.assign(extendedTranslations.zh,{globalPlayers:"球員主檔",globalPlayersDesc:"AHBA 共用球員資料與球員 ID 管理",globalPlayersTitle:"全球球員主檔管理",globalPlayersHelp:"球員 ID 在所有聯盟、球隊及賽季共用。請停用退役球員，不要刪除。",globalPlayerName:"球員姓名",globalPlayerId:"球員 ID",globalPlayerNationality:"國籍",globalPlayerStatus:"狀態",globalPlayerFormerNames:"舊名／別名（以逗號或換行分隔）",globalPlayerProfile:"個人簡介",globalPlayerActive:"有效球員",globalPlayerNew:"新增球員",globalPlayerSave:"儲存球員",globalPlayerEdit:"編輯球員資料",globalPlayerSaved:"已儲存球員主檔。",globalPlayerLoadError:"無法載入球員：",globalPlayerSaveError:"無法儲存球員資料：",globalPlayerNone:"目前沒有已登錄的球員。",globalPlayerInactive:"停用",globalPlayerActiveStatus:"啟用",linkGlobalPlayer:"連結 AHBA 共用球員",noGlobalPlayerLink:"— 不連結（舊資料模式） —",globalPlayerPermission:"僅 SUPER ADMIN / AHBA ADMIN 可管理球員主檔。"});
  const gameDetailEditorTranslations = {
    ja: {gameDetailHeading:"試合詳細",gameDetailHelp:"必要な項目だけ入力できます。空欄の項目は公開ページに表示されません。",gameDetailScoreboard:"スコアボード・各回得点",gameAwayInnings:"ビジター（先攻）の各回得点",gameHomeInnings:"ホーム（後攻）の各回得点",gameInningsHelp:"各回の得点をカンマ区切りで入力します。0は無得点、×は攻撃なし、1×はサヨナラ（1得点）です。x／1xでも入力できます。",gameAwayHits:"ビジターの安打数",gameHomeHits:"ホームの安打数",gameAwayErrors:"ビジターの失策数",gameHomeErrors:"ホームの失策数",gameHitErrorHelp:"安打数・失策数を入力します。未記録の場合は空欄にします。",gameDetailLineups:"スタメン・控え",gameDhEnabled:"DH制を使用",gameStarters:"スタメン（1行に1人）",gameBench:"控え選手（1行に1人）",gameLineupHelp:"「選手名, 守備位置」の形式で入力します。守備位置は省略できます。",gameDetailPitching:"投手記録",gamePitchWin:"勝利投手",gamePitchLoss:"敗戦投手",gamePitchSave:"セーブ",gamePitchHolds:"ホールド（1行に1人）",gameDetailHomeRuns:"本塁打",gameHomeRunsHelp:"1行に1本：「home または away, 回, 選手名, 打点」",gameDetailProbable:"予告先発",gamePitcherName:"投手名",gamePitcherHand:"投球腕（例：RHP / LHP）",gameDetailNotes:"試合メモ・多言語",gameAddPitchHold:"ホールド投手を追加",gameSelectPlayer:"選手を選択"},
    en: {gameDetailHeading:"Game Details",gameDetailHelp:"Fill in only the sections you need. Empty sections will not appear on the public page.",gameDetailScoreboard:"Scoreboard / Inning Runs",gameAwayInnings:"Away team inning runs",gameHomeInnings:"Home team inning runs",gameInningsHelp:"Enter inning runs separated by commas. Use 0 for no runs, × for a skipped bottom half, or 1× for a walk-off with one run. x / 1x are also accepted.",gameAwayHits:"Away team hits",gameHomeHits:"Home team hits",gameAwayErrors:"Away team errors",gameHomeErrors:"Home team errors",gameHitErrorHelp:"Enter hits and errors. Leave a field blank if it was not recorded.",gameDetailLineups:"Starting Lineups & Bench",gameDhEnabled:"Designated hitter (DH)",gameStarters:"Starting lineup (one player per line)",gameBench:"Bench (one player per line)",gameLineupHelp:"Enter each player as “Player name, Position”. Position is optional.",gameDetailPitching:"Pitching Decisions",gamePitchWin:"Winning pitcher",gamePitchLoss:"Losing pitcher",gamePitchSave:"Save",gamePitchHolds:"Holds (one player per line)",gameDetailHomeRuns:"Home Runs",gameHomeRunsHelp:"One per line: “home or away, inning, player, RBI”",gameDetailProbable:"Probable Starters",gamePitcherName:"Pitcher",gamePitcherHand:"Throwing hand (e.g. RHP / LHP)",gameDetailNotes:"Game Notes / Languages",gameAddPitchHold:"Add hold pitcher",gameSelectPlayer:"Select a player"},
    ko: {gameDetailHeading:"경기 상세 정보",gameDetailHelp:"필요한 항목만 입력하세요. 비어 있는 항목은 공개 페이지에 표시되지 않습니다.",gameDetailScoreboard:"스코어보드 / 이닝별 득점",gameAwayInnings:"원정팀 이닝별 득점",gameHomeInnings:"홈팀 이닝별 득점",gameInningsHelp:"이닝별 득점을 쉼표로 구분해 입력하세요. 0은 무득점, ×는 말 공격 없음, 1×는 끝내기(1득점)입니다. x / 1x도 입력할 수 있습니다.",gameAwayHits:"원정팀 안타",gameHomeHits:"홈팀 안타",gameAwayErrors:"원정팀 실책",gameHomeErrors:"홈팀 실책",gameHitErrorHelp:"안타와 실책 수를 입력하세요. 기록이 없으면 비워 두세요.",gameDetailLineups:"선발 라인업 및 벤치",gameDhEnabled:"지명타자(DH) 제도 사용",gameStarters:"선발 명단 (한 줄에 한 명)",gameBench:"벤치 선수 (한 줄에 한 명)",gameLineupHelp:"“선수명, 포지션” 형식으로 입력하세요. 포지션은 생략할 수 있습니다.",gameDetailPitching:"투수 기록",gamePitchWin:"승리 투수",gamePitchLoss:"패전 투수",gamePitchSave:"세이브",gamePitchHolds:"홀드 (한 줄에 한 명)",gameDetailHomeRuns:"홈런",gameHomeRunsHelp:"한 줄에 하나: “home 또는 away, 이닝, 선수명, 타점”",gameDetailProbable:"예고 선발",gamePitcherName:"투수명",gamePitcherHand:"투구 손 (예: RHP / LHP)",gameDetailNotes:"경기 메모 / 다국어",gameAddPitchHold:"홀드 투수 추가",gameSelectPlayer:"선수 선택"},
    zh: {gameDetailHeading:"賽事詳細資料",gameDetailHelp:"只需填寫需要的項目。空白項目不會顯示於公開頁面。",gameDetailScoreboard:"記分板／各局得分",gameAwayInnings:"客隊各局得分",gameHomeInnings:"主隊各局得分",gameInningsHelp:"以逗號分隔各局得分。0代表無得分，×代表下半局未進攻，1×代表再見勝（得1分）；也可輸入 x／1x。",gameAwayHits:"客隊安打數",gameHomeHits:"主隊安打數",gameAwayErrors:"客隊失誤數",gameHomeErrors:"主隊失誤數",gameHitErrorHelp:"請輸入安打數與失誤數；沒有紀錄時請留空。",gameDetailLineups:"先發陣容與替補",gameDhEnabled:"使用指定打擊制（DH）",gameStarters:"先發名單（每行一位）",gameBench:"替補球員（每行一位）",gameLineupHelp:"格式為「球員姓名, 守備位置」，守備位置可省略。",gameDetailPitching:"投手紀錄",gamePitchWin:"勝投",gamePitchLoss:"敗投",gamePitchSave:"救援成功",gamePitchHolds:"中繼成功（每行一位）",gameDetailHomeRuns:"全壘打",gameHomeRunsHelp:"每行一支：「home 或 away, 局數, 球員姓名, 打點」",gameDetailProbable:"預定先發投手",gamePitcherName:"投手姓名",gamePitcherHand:"投球慣用手（例：RHP / LHP）",gameDetailNotes:"賽事備註／多語言",gameAddPitchHold:"新增中繼投手",gameSelectPlayer:"選擇球員"}
  };
  Object.keys(gameDetailEditorTranslations).forEach(language => Object.assign(extendedTranslations[language], gameDetailEditorTranslations[language]));
  const gameStructuredInputTranslations = {
    ja:{gameAddPlayer:"選手を追加",gameAddHomeRun:"本塁打を追加",gameLineupHelp:"選手名とポジションをそれぞれ入力してください。ポジションは省略できます。",gameCompetitionType:"登録する試合の種類",gameLeagueSectionTitle:"リーグ戦の登録",gameTournamentSectionTitle:"大会・親善試合の登録",gameTeamSourceLeague:"対象リーグ（チーム選択用）",gameHomeRunsHelp:"チーム・イニング・選手名・打点をそれぞれ選択／入力してください。",gameDetailBattery:"バッテリー",gameBatteryOverride:"バッテリーを個別に指定する",gameBatteryPitcher:"投手",gameBatteryCatcher:"捕手",gameBatteryHelp:"個別指定を有効にすると、スタメンの守備位置からの自動表示より優先されます。"},
    en:{gameAddPlayer:"Add player",gameAddHomeRun:"Add home run",gameLineupHelp:"Enter player name and position in separate fields. Position is optional.",gameCompetitionType:"Game category",gameLeagueSectionTitle:"League game setup",gameTournamentSectionTitle:"Tournament / Friendly setup",gameTeamSourceLeague:"League for team selection",gameHomeRunsHelp:"Select the team and enter inning, player name, and RBI separately.",gameDetailBattery:"Battery",gameBatteryOverride:"Set battery manually",gameBatteryPitcher:"Pitcher",gameBatteryCatcher:"Catcher",gameBatteryHelp:"When enabled, this takes priority over the battery inferred from starting lineup positions."},
    ko:{gameAddPlayer:"선수 추가",gameAddHomeRun:"홈런 추가",gameLineupHelp:"선수 이름과 포지션을 각각 입력하세요. 포지션은 선택 사항입니다.",gameCompetitionType:"경기 종류",gameLeagueSectionTitle:"리그 경기 등록",gameTournamentSectionTitle:"대회 / 친선 경기 등록",gameTeamSourceLeague:"팀 선택용 리그",gameHomeRunsHelp:"팀을 선택하고 이닝, 선수명, 타점을 각각 입력하세요.",gameDetailBattery:"배터리",gameBatteryOverride:"배터리 직접 지정",gameBatteryPitcher:"투수",gameBatteryCatcher:"포수",gameBatteryHelp:"직접 지정을 사용하면 선발 라인업의 수비 위치에서 자동으로 표시되는 정보보다 우선합니다."},
    zh:{gameAddPlayer:"新增球員",gameAddHomeRun:"新增全壘打",gameLineupHelp:"請分別輸入球員姓名與守備位置。守備位置可留空。",gameCompetitionType:"賽事類別",gameLeagueSectionTitle:"聯盟賽設定",gameTournamentSectionTitle:"盃賽／友誼賽設定",gameTeamSourceLeague:"用於選擇球隊的聯盟",gameHomeRunsHelp:"請選擇球隊，並分別輸入局數、球員姓名及打點。",gameDetailBattery:"投捕搭檔",gameBatteryOverride:"手動指定投捕搭檔",gameBatteryPitcher:"投手",gameBatteryCatcher:"捕手",gameBatteryHelp:"啟用手動指定後，將優先於依先發陣容守備位置自動顯示的資料。"}
  };
  Object.keys(gameStructuredInputTranslations).forEach(language => Object.assign(extendedTranslations[language], gameStructuredInputTranslations[language]));
  const gameTournamentTranslations = {
    ja:{gamesPanelDesc:"リーグ戦・大会の試合日程、結果、詳細情報を管理します。",gameCompetitionColumn:"シーズン／大会",gameCompetitionType:"試合区分",gameCompetitionLeague:"リーグ",gameCompetitionTournament:"大会",gameTeamSourceLeague:"チーム所属リーグ（管理用）",gameTournament:"大会",gameTournamentNew:"新しい大会名（新規登録時）",gameTournamentHelp:"既存大会を選ぶか、新しい大会名を入力してください。大会はリーグ順位表・シーズンとは独立して管理されます。",gameTournamentChooseOrCreate:"大会を選択するか、新しい大会名を入力してください。"},
    en:{gamesPanelDesc:"Manage schedules, results, and details for league games and tournaments.",gameCompetitionColumn:"Season / Tournament",gameCompetitionType:"Competition Type",gameCompetitionLeague:"League",gameCompetitionTournament:"Tournament",gameTeamSourceLeague:"Team Source (admin scope)",gameTournament:"Tournament",gameTournamentNew:"New Tournament Name",gameTournamentHelp:"Choose an existing tournament or enter a new name. Tournaments are managed independently from league standings and seasons.",gameTournamentChooseOrCreate:"Select a tournament or enter a new tournament name."},
    ko:{gamesPanelDesc:"리그 경기와 대회의 일정, 결과 및 상세 정보를 관리합니다.",gameCompetitionColumn:"시즌 / 대회",gameCompetitionType:"경기 구분",gameCompetitionLeague:"리그",gameCompetitionTournament:"대회",gameTeamSourceLeague:"팀 소속 리그 (관리용)",gameTournament:"대회",gameTournamentNew:"새 대회 이름",gameTournamentHelp:"기존 대회를 선택하거나 새 이름을 입력하세요. 대회는 리그 순위 및 시즌과 별도로 관리됩니다.",gameTournamentChooseOrCreate:"대회를 선택하거나 새 대회 이름을 입력하세요."},
    zh:{gamesPanelDesc:"管理聯盟賽與各項賽事的賽程、結果及詳細資料。",gameCompetitionColumn:"賽季／賽事",gameCompetitionType:"賽事類型",gameCompetitionLeague:"聯盟",gameCompetitionTournament:"盃賽",gameTeamSourceLeague:"球隊所屬聯盟（管理用）",gameTournament:"賽事",gameTournamentNew:"新賽事名稱",gameTournamentHelp:"選擇既有賽事或輸入新名稱。賽事將獨立於聯盟排名與賽季管理。",gameTournamentChooseOrCreate:"請選擇賽事或輸入新賽事名稱。"}
  };
  Object.keys(gameTournamentTranslations).forEach(language => Object.assign(extendedTranslations[language], gameTournamentTranslations[language]));
  Object.keys(extendedTranslations).forEach(language => Object.assign(dictionaries[language], extendedTranslations[language]));

  const passwordManagementTranslations = {
    ja: {
      email: "AHBAログインID",
      forgotPasswordHelp: "パスワードの初期設定・再設定は、専用ページから行えます。", passwordSetupLink: "初期設定・再設定はこちら",
      accountCardTitle: "マイアカウント", accountCardDesc: "ログイン情報・パスワード変更",
      accountTitle: "マイアカウント", accountDesc: "自分の管理者ログイン情報とパスワードを管理します。",
      accountLoginIdLabel: "AHBAログインID：", changePasswordHeading: "パスワード変更",
      currentPasswordLabel: "現在のパスワード", newPasswordLabel: "新しいパスワード（12文字以上）",
      confirmNewPasswordLabel: "新しいパスワード（確認）", changePasswordButton: "パスワードを変更",
      changingPassword: "変更しています...", passwordTooShort: "新しいパスワードは12文字以上にしてください。",
      passwordMismatch: "新しいパスワードが一致しません。", passwordCurrentRequired: "現在のパスワードを入力してください。", passwordCurrentIncorrect: "現在のパスワードが正しくありません。", passwordSame: "新しいパスワードには、現在と異なるものを設定してください。", passwordChangeRateLimited: "試行回数が多いため、一時的に制限しています。あと{seconds}秒お待ちください。",
      passwordChangeSuccess: "パスワードを変更しました。新しいパスワードで再度ログインしてください。",
      passwordChangeFailed: "パスワードを変更できませんでした。現在のパスワードを確認してください。",
      issueRecoveryLink: "再設定コード発行", issuingRecoveryLink: "発行しています...", recoveryLinkConfirm: "にパスワード再設定コードを発行しますか？",
      recoveryLinkFailed: "再設定コードを発行できませんでした。",
      recoveryLinkIssued: "再設定コードを発行しました。本人にのみDiscordのDMで送信してください。",
      recoveryLinkLabel: "パスワード再設定コード（本人にのみ共有）", copyRecoveryLink: "コードをコピー",
      recoveryLinkCopied: "コピーしました", recoveryLinkCopyManual: "コードを選択しました。手動でコピーしてください。",
      recoveryLinkWarning: "コードは本人にのみDiscordのDMで送信してください。第三者に共有しないでください。"
    },
    en: {
      email: "AHBA Login ID", forgotPasswordHelp: "Set or reset your password on the dedicated page.", passwordSetupLink: "Initial setup / Reset password",
      accountCardTitle: "My Account", accountCardDesc: "Login information and password",
      accountTitle: "My Account", accountDesc: "Manage your administrator login information and password.",
      accountLoginIdLabel: "AHBA Login ID:", changePasswordHeading: "Change Password",
      currentPasswordLabel: "Current password", newPasswordLabel: "New password (12 characters or more)",
      confirmNewPasswordLabel: "Confirm new password", changePasswordButton: "Change password",
      changingPassword: "Changing...", passwordTooShort: "Your new password must be at least 12 characters.",
      passwordMismatch: "The new passwords do not match.", passwordCurrentRequired: "Enter your current password.", passwordCurrentIncorrect: "Your current password is incorrect.", passwordSame: "Choose a new password different from your current one.", passwordChangeRateLimited: "Too many attempts. Please wait {seconds} seconds.",
      passwordChangeSuccess: "Password changed. Please sign in again with your new password.",
      passwordChangeFailed: "Could not change the password. Check your current password.",
      issueRecoveryLink: "Issue reset code", issuingRecoveryLink: "Issuing...", recoveryLinkConfirm: " — issue a password reset code?",
      recoveryLinkFailed: "Could not issue the reset code.",
      recoveryLinkIssued: "Reset code issued. Send it only to the administrator through Discord DM.",
      recoveryLinkLabel: "Password reset code (share only with the account owner)", copyRecoveryLink: "Copy code",
      recoveryLinkCopied: "Copied", recoveryLinkCopyManual: "The code is selected. Please copy it manually.",
      recoveryLinkWarning: "Send this code only to the account owner through Discord DM. Do not share it with anyone else."
    },
    ko: {
      email: "AHBA 로그인 ID", forgotPasswordHelp: "전용 페이지에서 비밀번호를 설정하거나 재설정할 수 있습니다.", passwordSetupLink: "초기 설정 / 비밀번호 재설정",
      accountCardTitle: "내 계정", accountCardDesc: "로그인 정보 및 비밀번호 변경",
      accountTitle: "내 계정", accountDesc: "관리자 로그인 정보와 비밀번호를 관리합니다.",
      accountLoginIdLabel: "AHBA 로그인 ID:", changePasswordHeading: "비밀번호 변경",
      currentPasswordLabel: "현재 비밀번호", newPasswordLabel: "새 비밀번호 (12자 이상)",
      confirmNewPasswordLabel: "새 비밀번호 확인", changePasswordButton: "비밀번호 변경",
      changingPassword: "변경 중...", passwordTooShort: "새 비밀번호는 12자 이상이어야 합니다.",
      passwordMismatch: "새 비밀번호가 일치하지 않습니다.", passwordCurrentRequired: "현재 비밀번호를 입력하세요.", passwordCurrentIncorrect: "현재 비밀번호가 올바르지 않습니다.", passwordSame: "현재 비밀번호와 다른 새 비밀번호를 설정하세요.", passwordChangeRateLimited: "시도가 너무 많습니다. {seconds}초 후 다시 시도하세요.",
      passwordChangeSuccess: "비밀번호가 변경되었습니다. 새 비밀번호로 다시 로그인하세요.",
      passwordChangeFailed: "비밀번호를 변경할 수 없습니다. 현재 비밀번호를 확인하세요.",
      issueRecoveryLink: "재설정 코드 발급", issuingRecoveryLink: "발급 중...", recoveryLinkConfirm: " 계정의 비밀번호 재설정 코드를 발급할까요?",
      recoveryLinkFailed: "재설정 코드를 발급하지 못했습니다.",
      recoveryLinkIssued: "재설정 코드가 발급되었습니다. Discord DM으로 본인에게만 보내세요.",
      recoveryLinkLabel: "비밀번호 재설정 코드 (본인에게만 공유)", copyRecoveryLink: "코드 복사",
      recoveryLinkCopied: "복사됨", recoveryLinkCopyManual: "코드를 선택했습니다. 직접 복사해 주세요.",
      recoveryLinkWarning: "코드는 Discord DM으로 본인에게만 보내세요. 다른 사람과 공유하지 마세요."
    },
    zh: {
      email: "AHBA 登录 ID", forgotPasswordHelp: "请前往专用页面设置或重设密码。", passwordSetupLink: "初次设置／重设密码",
      accountCardTitle: "我的账户", accountCardDesc: "登录信息与密码管理",
      accountTitle: "我的账户", accountDesc: "管理自己的管理员登录信息和密码。",
      accountLoginIdLabel: "AHBA 登录 ID：", changePasswordHeading: "修改密码",
      currentPasswordLabel: "当前密码", newPasswordLabel: "新密码（至少12个字符）",
      confirmNewPasswordLabel: "确认新密码", changePasswordButton: "修改密码",
      changingPassword: "正在修改...", passwordTooShort: "新密码至少需要12个字符。",
      passwordMismatch: "两次输入的新密码不一致。", passwordCurrentRequired: "请输入当前密码。", passwordCurrentIncorrect: "当前密码不正确。", passwordSame: "请设置一个与当前密码不同的新密码。", passwordChangeRateLimited: "尝试次数过多，请等待 {seconds} 秒后再试。",
      passwordChangeSuccess: "密码已修改。请使用新密码重新登录。",
      passwordChangeFailed: "无法修改密码，请检查当前密码。",
      issueRecoveryLink: "生成重設代碼", issuingRecoveryLink: "正在生成...", recoveryLinkConfirm: "：確定產生密碼重設代碼嗎？",
      recoveryLinkFailed: "無法產生重設代碼。",
      recoveryLinkIssued: "重設代碼已產生。請僅透過 Discord 私訊傳送給本人。",
      recoveryLinkLabel: "密碼重設代碼（僅分享給本人）", copyRecoveryLink: "複製代碼",
      recoveryLinkCopied: "已複製", recoveryLinkCopyManual: "已選取代碼，請手動複製。",
      recoveryLinkWarning: "请仅通过 Discord 私信将代码发送给本人。不要与他人分享。"
    }
  };
  Object.keys(passwordManagementTranslations).forEach(language =>
    Object.assign(dictionaries[language], passwordManagementTranslations[language])
  );

  // ======================================

  const superAdminLoginIdTranslations = {
  "ja": {
    "superAdminLoginIdHeading": "SUPER ADMINログインIDの変更",
    "superAdminLoginIdDesc": "現在のGmailログインIDをAHBA専用IDに変更します。変更後はメールを受信できません。パスワード再設定はDiscord経由で行います。",
    "superAdminLoginIdPassword": "現在のパスワード",
    "superAdminLoginIdButton": "ログインIDを変更",
    "superAdminLoginIdWorking": "変更しています...",
    "superAdminLoginIdConfirm": "SUPER ADMINのログインIDを superadmin@auth.ahba.invalid に変更します。よろしいですか？",
    "superAdminLoginIdSuccess": "ログインIDを変更しました。新しいIDで再ログインしてください。",
    "superAdminLoginIdIncorrect": "現在のパスワードが正しくありません。",
    "superAdminLoginIdTaken": "変更先のログインIDは既に使用されています。",
    "superAdminLoginIdFailure": "ログインIDを変更できませんでした。時間をおいて再度お試しください。"
  },
  "en": {
    "superAdminLoginIdHeading": "Change SUPER ADMIN Login ID",
    "superAdminLoginIdDesc": "Replace the current Gmail login with the AHBA-only ID. This ID cannot receive email; password recovery will remain available through Discord.",
    "superAdminLoginIdPassword": "Current password",
    "superAdminLoginIdButton": "Change login ID",
    "superAdminLoginIdWorking": "Changing...",
    "superAdminLoginIdConfirm": "Change the SUPER ADMIN login ID to superadmin@auth.ahba.invalid?",
    "superAdminLoginIdSuccess": "Login ID changed. Please sign in again using the new ID.",
    "superAdminLoginIdIncorrect": "The current password is incorrect.",
    "superAdminLoginIdTaken": "The target login ID is already in use.",
    "superAdminLoginIdFailure": "Could not change the login ID. Please try again later."
  },
  "ko": {
    "superAdminLoginIdHeading": "SUPER ADMIN 로그인 ID 변경",
    "superAdminLoginIdDesc": "현재 Gmail 로그인 ID를 AHBA 전용 ID로 변경합니다. 이 ID는 이메일을 받을 수 없으며 비밀번호 재설정은 Discord를 통해 진행합니다.",
    "superAdminLoginIdPassword": "현재 비밀번호",
    "superAdminLoginIdButton": "로그인 ID 변경",
    "superAdminLoginIdWorking": "변경 중...",
    "superAdminLoginIdConfirm": "SUPER ADMIN 로그인 ID를 superadmin@auth.ahba.invalid로 변경할까요?",
    "superAdminLoginIdSuccess": "로그인 ID가 변경되었습니다. 새 ID로 다시 로그인하세요.",
    "superAdminLoginIdIncorrect": "현재 비밀번호가 올바르지 않습니다.",
    "superAdminLoginIdTaken": "변경할 로그인 ID가 이미 사용 중입니다.",
    "superAdminLoginIdFailure": "로그인 ID를 변경하지 못했습니다. 나중에 다시 시도하세요."
  },
  "zh": {
    "superAdminLoginIdHeading": "變更 SUPER ADMIN 登入 ID",
    "superAdminLoginIdDesc": "將目前的 Gmail 登入 ID 改為 AHBA 專用 ID。此 ID 無法接收電子郵件，密碼重設仍透過 Discord 進行。",
    "superAdminLoginIdPassword": "目前密碼",
    "superAdminLoginIdButton": "變更登入 ID",
    "superAdminLoginIdWorking": "正在變更...",
    "superAdminLoginIdConfirm": "要將 SUPER ADMIN 登入 ID 變更為 superadmin@auth.ahba.invalid 嗎？",
    "superAdminLoginIdSuccess": "登入 ID 已變更。請使用新 ID 重新登入。",
    "superAdminLoginIdIncorrect": "目前密碼不正確。",
    "superAdminLoginIdTaken": "目標登入 ID 已被使用。",
    "superAdminLoginIdFailure": "無法變更登入 ID，請稍後再試。"
  }
};
  Object.keys(superAdminLoginIdTranslations).forEach(language =>
    Object.assign(dictionaries[language], superAdminLoginIdTranslations[language])
  );

  // APPLICATION
  // ======================================

  let client = null;
  let currentProfile = null;
  let currentLoginId = "";
  let adminCaptchaToken = "";
  let loginCooldownUntil = 0;
  let loginCooldownInterval = null;

  const $ = (id) => document.getElementById(id);

  // Cloudflare Turnstile callbacks (called by the widget in admin.html).
  window.ahbaTurnstileSuccess = (token) => {
    adminCaptchaToken = token;
  };

  window.ahbaTurnstileExpired = () => {
    adminCaptchaToken = "";
  };

    // ======================================
  // ADMIN ROLE HELPERS
  // ======================================

  const VALID_ADMIN_ROLES = [
    "super_admin",
    "ahba_admin",
    "league_admin"
  ];

  function getAdminRoles(admin) {
    const roles = Array.isArray(admin?.roles)
      ? admin.roles
      : [admin?.role];

    return [...new Set(
      roles.filter(role => VALID_ADMIN_ROLES.includes(role))
    )];
  }

  function getPrimaryRole(roles) {
    if (roles.includes("super_admin")) return "super_admin";
    if (roles.includes("ahba_admin")) return "ahba_admin";
    if (roles.includes("league_admin")) return "league_admin";
    return null;
  }

  function formatAdminRoles(roles) {
    return roles
      .map(role => role.replaceAll("_", " ").toUpperCase())
      .join(" + ");
  }



  // Supplemental translations for Admin Page sections that are not bound to data-i18n.
  const adminUiTranslations = {
    ja: {
      publicSite:"公式サイト",loginIntroTitle:"リーグ運営を、<br><span>ひとつの司令室から。</span>",loginIntroDesc:"AHBAおよび各リーグの情報を、安全に管理するための運営者専用ポータルです。",
      regionHelp:"国は所属国、地域は活動エリア・地理的な区分です。複数国にまたがる場合は地域を広域で設定できます。",leagueDescriptions:"リーグ紹介文（多言語）",country:"国・国名",timezone:"タイムゾーン（IANA形式）",schedule:"試合日程（1行に1日・時刻）",scheduleHelp:"曜日は Monday〜Sunday、時刻は24時間表記（HH:MM）で入力してください。",owner:"運営者・オーナー",discordUrl:"Discord招待URL",discordCode:"Discordサーバーコード",
      rankingSettingsTitle:"順位決定方式・勝ち点設定（新規作成／編集）",rankingSettingsHelp:"既存リーグを編集する場合も、ここで順位決定方式と勝ち点を変更できます。",tieBreakerTitle:"同率時の順位決定順",operationRankingHelp:"選択中の担当リーグについて、順位表の計算方法と勝ち点を設定します。",
      teamName:"チーム名",shortName:"略称",seasonName:"シーズン名",period:"期間",current:"現行",published:"公開",status:"状態",actions:"操作",jersey:"背番号",playerName:"選手名",position:"ポジション",
      adminCreateTitle:"管理者アカウントの新規登録",adminCreateDesc:"登録後、初期設定コードを本人へDiscordのDMで送信してください。",close:"閉じる",loginId:"AHBAログインID",displayName:"表示名（Robloxユーザー名）",adminRoles:"管理者権限（複数選択可）",assignedLeagues:"担当大会・リーグ（LEAGUE ADMINのみ）",loadingLeagues:"リーグ一覧を読み込んでいます...",createAdmin:"管理者アカウントを作成",setupLink:"初期設定コード／トークン（本人にのみ共有）",copyLink:"コードをコピー",setupWarning:"コードは本人にのみDiscordのDMで送信してください。第三者に共有しないでください。有効期限はSupabase Authの設定に従います。",
      adminListTitle:"管理者一覧",adminListDesc:"登録されている管理者アカウントと担当リーグを確認できます。",refresh:"再読み込み",loginIdColumn:"ログインID",displayNameColumn:"表示名",roleColumn:"権限",leagueColumn:"担当リーグ",statusColumn:"状態",actionsColumn:"操作",
      auditTitle:"管理者操作履歴",auditDesc:"管理者アカウントに関する操作の記録を確認できます。",auditLoading:"操作履歴を読み込んでいません。",keyword:"キーワード検索",actorTarget:"操作者・対象者の名前",actionType:"操作種別",allActions:"すべての操作",adminCreated:"管理者作成",adminUpdated:"管理者情報編集",accountDisabled:"アカウント停止",accountEnabled:"アカウント再有効化",dateFrom:"期間（開始日）",dateTo:"期間（終了日）",reset:"条件をリセット",dateTime:"日時",actor:"操作者",action:"操作",target:"対象",changes:"変更内容",
      authAuditTitle:"ログイン履歴・認証記録",authAuditDesc:"管理者のログイン・ログアウト・認証イベントを確認できます。",authAuditLoading:"認証履歴を読み込んでいません。",loginNamePlaceholder:"ログインID・表示名",eventType:"イベント種別",allEvents:"すべてのイベント",login:"ログイン",loginFailed:"ログイン失敗",logout:"ログアウト",tokenRefreshed:"トークン更新",tokenRevoked:"トークン失効",event:"イベント",authMethod:"認証方式",
      editAdminTitle:"管理者情報の編集",loginIdImmutable:"AHBAログインID（変更不可）",cancel:"キャンセル",save:"変更を保存",roleHelp:"管理者権限（複数選択可）",leagueAssignmentHelp:"担当リーグ（LEAGUE ADMINのみ）",
      positionPlaceholder:"例：投手、捕手、内野手",regionPlaceholder:"例：東アジア / 北米",countryPlaceholder:"例：韓国 / Korea",timezonePlaceholder:"例：Asia/Seoul",ownerPlaceholder:"例：League Owner"
    },
    en: {
      publicSite:"Official Website",loginIntroTitle:"League operations,<br><span>from one command center.</span>",loginIntroDesc:"A secure portal for managing AHBA and league information.",
      regionHelp:"Country indicates the league's home country; region describes its operating area or geographic scope. Use a broad region for leagues spanning multiple countries.",leagueDescriptions:"League Descriptions (Multilingual)",country:"Country",timezone:"Time Zone (IANA)",schedule:"Match Schedule (one day/time per line)",scheduleHelp:"Use weekday names Monday–Sunday and 24-hour time (HH:MM).",owner:"Owner / Operator",discordUrl:"Discord Invite URL",discordCode:"Discord Server Code",
      rankingSettingsTitle:"Standings & Points Settings (Create / Edit)",rankingSettingsHelp:"You can also change the standings method and points when editing an existing league.",tieBreakerTitle:"Tiebreaker Priority",operationRankingHelp:"Set the standings calculation method and points for the selected league.",
      teamName:"Team Name",shortName:"Short Name",seasonName:"Season Name",period:"Period",current:"Current",published:"Published",status:"Status",actions:"Actions",jersey:"No.",playerName:"Player Name",position:"Position",
      adminCreateTitle:"Create Administrator Account",adminCreateDesc:"After creating the account, send the initial setup link to the user via Discord DM.",close:"Close",loginId:"AHBA Login ID",displayName:"Display Name (Roblox Username)",adminRoles:"Administrator Roles (Select Multiple)",assignedLeagues:"Assigned Leagues & Tournaments (LEAGUE ADMIN only)",loadingLeagues:"Loading leagues...",createAdmin:"Create Administrator Account",setupLink:"Initial Setup Code / Token (share only with the user)",copyLink:"Copy Code",setupWarning:"Send this code only to the account owner through Discord DM. Do not share it with anyone else. Its expiration follows Supabase Auth settings.",
      adminListTitle:"Administrator List",adminListDesc:"View registered administrator accounts and their assigned leagues.",refresh:"Refresh",loginIdColumn:"Login ID",displayNameColumn:"Display Name",roleColumn:"Role",leagueColumn:"Assigned Leagues",statusColumn:"Status",actionsColumn:"Actions",
      auditTitle:"Administrator Activity Log",auditDesc:"Review actions performed on administrator accounts.",auditLoading:"Activity logs have not been loaded.",keyword:"Keyword Search",actorTarget:"Actor or target name",actionType:"Action Type",allActions:"All Actions",adminCreated:"Administrator Created",adminUpdated:"Administrator Updated",accountDisabled:"Account Disabled",accountEnabled:"Account Re-enabled",dateFrom:"From",dateTo:"To",reset:"Reset Filters",dateTime:"Date & Time",actor:"Actor",action:"Action",target:"Target",changes:"Changes",
      authAuditTitle:"Login & Authentication History",authAuditDesc:"Review administrator login, logout, and authentication events.",authAuditLoading:"Authentication history has not been loaded.",loginNamePlaceholder:"Login ID or display name",eventType:"Event Type",allEvents:"All Events",login:"Login",loginFailed:"Login Failed",logout:"Logout",tokenRefreshed:"Token Refreshed",tokenRevoked:"Token Revoked",event:"Event",authMethod:"Authentication Method",
      editAdminTitle:"Edit Administrator",loginIdImmutable:"AHBA Login ID (cannot be changed)",cancel:"Cancel",save:"Save Changes",roleHelp:"Administrator Roles (Select Multiple)",leagueAssignmentHelp:"Assigned Leagues (LEAGUE ADMIN only)",
      positionPlaceholder:"e.g. Pitcher, Catcher, Infielder",regionPlaceholder:"e.g. East Asia / North America",countryPlaceholder:"e.g. Korea",timezonePlaceholder:"e.g. Asia/Seoul",ownerPlaceholder:"e.g. League Owner"
    },
    ko: {
      publicSite:"공식 사이트",loginIntroTitle:"리그 운영을,<br><span>하나의 관제실에서.</span>",loginIntroDesc:"AHBA 및 각 리그 정보를 안전하게 관리하는 운영자 전용 포털입니다.",
      regionHelp:"국가는 소속 국가를, 지역은 활동 범위와 지리적 구분을 의미합니다. 여러 국가에 걸친 리그는 넓은 지역으로 설정할 수 있습니다.",leagueDescriptions:"리그 소개 (다국어)",country:"국가",timezone:"시간대 (IANA 형식)",schedule:"경기 일정 (한 줄에 요일·시간)",scheduleHelp:"요일은 Monday~Sunday, 시간은 24시간제(HH:MM)로 입력하세요.",owner:"운영자 / 오너",discordUrl:"Discord 초대 URL",discordCode:"Discord 서버 코드",
      rankingSettingsTitle:"순위 결정 방식 및 승점 설정 (등록 / 수정)",rankingSettingsHelp:"기존 리그를 수정할 때도 순위 결정 방식과 승점을 변경할 수 있습니다.",tieBreakerTitle:"동률 시 순위 결정 순서",operationRankingHelp:"선택한 담당 리그의 순위표 계산 방식과 승점을 설정합니다.",
      teamName:"팀명",shortName:"약칭",seasonName:"시즌명",period:"기간",current:"현재",published:"공개",status:"상태",actions:"작업",jersey:"등번호",playerName:"선수명",position:"포지션",
      adminCreateTitle:"관리자 계정 등록",adminCreateDesc:"계정 생성 후 초기 설정 코드를 Discord DM으로 본인에게 보내세요.",close:"닫기",loginId:"AHBA 로그인 ID",displayName:"표시 이름 (Roblox 사용자명)",adminRoles:"관리자 권한 (복수 선택 가능)",assignedLeagues:"담당 리그·대회 (LEAGUE ADMIN만)",loadingLeagues:"리그 목록을 불러오는 중...",createAdmin:"관리자 계정 만들기",setupLink:"초기 설정 코드 / 토큰 (본인에게만 공유)",copyLink:"코드 복사",setupWarning:"이 코드는 Discord DM으로 본인에게만 보내세요. 다른 사람과 공유하지 마세요. 만료 기간은 Supabase Auth 설정을 따릅니다.",
      adminListTitle:"관리자 목록",adminListDesc:"등록된 관리자 계정과 담당 리그를 확인할 수 있습니다.",refresh:"새로고침",loginIdColumn:"로그인 ID",displayNameColumn:"표시 이름",roleColumn:"권한",leagueColumn:"담당 리그",statusColumn:"상태",actionsColumn:"작업",
      auditTitle:"관리자 작업 기록",auditDesc:"관리자 계정과 관련된 작업 기록을 확인할 수 있습니다.",auditLoading:"작업 기록을 불러오지 않았습니다.",keyword:"키워드 검색",actorTarget:"작업자 또는 대상자 이름",actionType:"작업 유형",allActions:"모든 작업",adminCreated:"관리자 생성",adminUpdated:"관리자 정보 수정",accountDisabled:"계정 비활성화",accountEnabled:"계정 재활성화",dateFrom:"시작일",dateTo:"종료일",reset:"조건 초기화",dateTime:"일시",actor:"작업자",action:"작업",target:"대상",changes:"변경 내용",
      authAuditTitle:"로그인 및 인증 기록",authAuditDesc:"관리자의 로그인, 로그아웃 및 인증 이벤트를 확인할 수 있습니다.",authAuditLoading:"인증 기록을 불러오지 않았습니다.",loginNamePlaceholder:"로그인 ID 또는 표시 이름",eventType:"이벤트 유형",allEvents:"모든 이벤트",login:"로그인",loginFailed:"로그인 실패",logout:"로그아웃",tokenRefreshed:"토큰 갱신",tokenRevoked:"토큰 폐기",event:"이벤트",authMethod:"인증 방식",
      editAdminTitle:"관리자 정보 수정",loginIdImmutable:"AHBA 로그인 ID (변경 불가)",cancel:"취소",save:"변경 사항 저장",roleHelp:"관리자 권한 (복수 선택 가능)",leagueAssignmentHelp:"담당 리그 (LEAGUE ADMIN만)",
      positionPlaceholder:"예: 투수, 포수, 내야수",regionPlaceholder:"예: 동아시아 / 북미",countryPlaceholder:"예: 대한민국",timezonePlaceholder:"예: Asia/Seoul",ownerPlaceholder:"예: 리그 오너"
    },
    zh: {
      publicSite:"官方網站",loginIntroTitle:"聯盟營運，<br><span>從單一指揮中心開始。</span>",loginIntroDesc:"安全管理 AHBA 與各聯盟資訊的專用管理入口。",
      regionHelp:"國家代表聯盟所屬國，地區則代表活動範圍或地理區域。若聯盟跨越多國，可設定較廣泛的地區。",leagueDescriptions:"聯盟介紹（多語言）",country:"國家",timezone:"時區（IANA 格式）",schedule:"賽程（每行輸入一個星期與時間）",scheduleHelp:"星期請使用 Monday–Sunday，時間請使用 24 小時制（HH:MM）。",owner:"營運者／負責人",discordUrl:"Discord 邀請網址",discordCode:"Discord 伺服器代碼",
      rankingSettingsTitle:"排名方式與積分設定（新增／編輯）",rankingSettingsHelp:"編輯既有聯盟時，也可以在此修改排名方式與積分。",tieBreakerTitle:"同分時的排名優先順序",operationRankingHelp:"設定目前所選聯盟的排名計算方式與積分。",
      teamName:"球隊名稱",shortName:"簡稱",seasonName:"賽季名稱",period:"期間",current:"目前",published:"公開",status:"狀態",actions:"操作",jersey:"背號",playerName:"球員姓名",position:"守備位置",
      adminCreateTitle:"新增管理員帳戶",adminCreateDesc:"建立帳戶後，請透過 Discord 私訊將初始設定代碼傳送給本人。",close:"關閉",loginId:"AHBA 登入 ID",displayName:"顯示名稱（Roblox 使用者名稱）",adminRoles:"管理員權限（可複選）",assignedLeagues:"負責聯盟與盃賽（僅限 LEAGUE ADMIN）",loadingLeagues:"正在載入聯盟列表...",createAdmin:"建立管理員帳戶",setupLink:"初始設定代碼／權杖（僅供本人使用）",copyLink:"複製代碼",setupWarning:"請僅透過 Discord 私訊將代碼傳送給本人。請勿與他人分享。有效期限依 Supabase Auth 設定為準。",
      adminListTitle:"管理員列表",adminListDesc:"查看已登錄的管理員帳戶及其負責聯盟。",refresh:"重新載入",loginIdColumn:"登入 ID",displayNameColumn:"顯示名稱",roleColumn:"權限",leagueColumn:"負責聯盟",statusColumn:"狀態",actionsColumn:"操作",
      auditTitle:"管理員操作紀錄",auditDesc:"查看管理員帳戶相關操作的紀錄。",auditLoading:"尚未載入操作紀錄。",keyword:"關鍵字搜尋",actorTarget:"操作者或對象名稱",actionType:"操作類型",allActions:"所有操作",adminCreated:"建立管理員",adminUpdated:"編輯管理員資料",accountDisabled:"停用帳戶",accountEnabled:"重新啟用帳戶",dateFrom:"開始日期",dateTo:"結束日期",reset:"重設條件",dateTime:"日期與時間",actor:"操作者",action:"操作",target:"對象",changes:"變更內容",
      authAuditTitle:"登入與驗證紀錄",authAuditDesc:"查看管理員的登入、登出及驗證事件。",authAuditLoading:"尚未載入驗證紀錄。",loginNamePlaceholder:"登入 ID／顯示名稱",eventType:"事件類型",allEvents:"所有事件",login:"登入",loginFailed:"登入失敗",logout:"登出",tokenRefreshed:"權杖更新",tokenRevoked:"權杖撤銷",event:"事件",authMethod:"驗證方式",
      editAdminTitle:"編輯管理員資料",loginIdImmutable:"AHBA 登入 ID（無法變更）",cancel:"取消",save:"儲存變更",roleHelp:"管理員權限（可複選）",leagueAssignmentHelp:"負責聯盟（僅限 LEAGUE ADMIN）",
      positionPlaceholder:"例如：投手、捕手、內野手",regionPlaceholder:"例如：東亞／北美",countryPlaceholder:"例如：韓國",timezonePlaceholder:"例如：Asia/Seoul",ownerPlaceholder:"例如：League Owner"
    }
  };


  const adminRuntimeTranslations = {
    ja: {
      adminLoading:"管理者一覧を読み込んでいます...", adminLoadError:"読み込みに失敗しました。", noAdmins:"登録されている管理者はいません。", unavailable:"取得できません", adminLabel:"管理者",
      recordsCount:"{shown} 件 / 全 {total} 件", activityFetchError:"履歴の取得に失敗しました。",
      scheduleFormatError:"試合日程は「Tuesday 21:30」の形式で入力してください。", timezoneFormatError:"タイムゾーンは「Asia/Seoul」のような正しいIANA形式で入力してください。",
      discordUrlError:"Discord招待URLが正しくありません。", discordHttpsError:"Discord招待URLにはhttps://を使用してください。",
      tieRequired:"同率時の順位決定項目を1つ以上選択してください。", tieDuplicate:"同じ順位決定項目を重複して選択できません。",
      pointsRange:"勝ち点は0〜99の整数で入力してください。", tieInvalid:"同率時の順位決定項目を1つ以上、重複なく選択してください。",
      rankingSaved:"順位決定方式・勝ち点・同率時の順位決定順を保存しました。", seasonRequired:"シーズン名を入力してください。",
      saveResultMissing:"保存結果を確認できませんでした。", seasonSaved:"シーズン情報を保存しました。",
      dataFetchError:"情報を取得できませんでした: ", adminFetchError:"管理者情報取得エラー: ",
      inputCheck:"入力内容を確認してください。", chooseTeamAgain:"チームを選び直してください。", scoreRange:"0–999の整数で入力してください。",
      conversationUpdated:"会話を更新しました。", newMessage:"新しいメッセージがあります。", newMessageTitle:"新着メッセージ：{title}"
    },
    ja: {
      stop:"停止", enable:"有効化", processing:"処理中...", accountCount:"{count} 件の管理者アカウント",
      adminListError:"一覧を取得できませんでした。時間をおいて再度お試しください。",
      actionCreated:"管理者作成", actionUpdated:"管理者情報編集", actionDisabled:"アカウント停止", actionEnabled:"アカウント再有効化", recoveryGenerated:"パスワード再設定コード発行", passwordChanged:"管理者パスワード変更",
      unknown:"不明", noValue:"なし", detailDisplay:"表示名", detailRole:"権限", detailLeague:"リーグ", detailStatus:"状態",
      noAuditMatches:"条件に一致する操作履歴はありません。", auditLoading:"操作履歴を読み込んでいます...", auditLoadError:"操作履歴を取得できませんでした。",
      authLogin:"ログイン", authLoginFailed:"ログイン失敗", authLogout:"ログアウト", authTokenRefreshed:"トークン更新", authTokenRevoked:"トークン失効",
      noAuthMatches:"条件に一致する認証記録はありません。", authLoading:"認証履歴を読み込んでいます...", authLoadError:"認証履歴を取得できませんでした。",
      suspicious:"不審なログイン試行：直近5分以内に5回以上の失敗", failureCount:"{count}回",
      chooseRoleTitle:"権限を選択してください", chooseRoleText:"管理者権限を1つ以上選択してください。",
      chooseLeagueTitle:"担当リーグを選択してください", chooseLeagueText:"LEAGUE ADMINには担当リーグを1つ以上選択してください。",
      saving:"保存しています...", saveFailed:"保存に失敗しました。", saved:"変更を保存しました。", saveCouldNot:"保存できませんでした。",
      creating:"作成しています...", createFailed:"アカウントを作成できませんでした", setupLinkMissing:"有効な初期設定コードが返されませんでした。",
      created:"管理者アカウントを作成しました", communicationError:"通信エラー", processFailed:"処理に失敗しました。時間をおいて再度お試しください。",
      createButton:"管理者アカウントを作成", copied:"コピーしました", selectedCopy:"コードを選択しました。手動でコピーしてください。",
      statusConfirmEnable:"を有効化しますか？", statusConfirmStop:"を停止しますか？", statusChangeFailed:"状態の変更に失敗しました。", statusCouldNot:"状態を変更できませんでした。",
      roleDenied:"リーグ運営管理の権限がありません。", leagueLoadError:"リーグ一覧を取得できませんでした。",
      heroSlidesTitle:"スライダー管理",heroSlidesDesc:"トップページのスライドを追加・編集・並べ替えできます。",heroSlidesLoading:"スライドを読み込んでいます...",heroSlidesEmpty:"登録されているスライドはありません。",heroSlidesAdd:"スライドを追加",heroSlidesEdit:"編集",heroSlidesDelete:"削除",heroSlidesDeleteConfirm:"このスライドを削除しますか？",heroSlidesSaved:"スライドを保存しました。",heroSlidesSaveError:"スライドを保存できませんでした: ",heroSlidesDeleteError:"削除できませんでした: ",heroSlidesUpload:"画像をアップロード（8MBまで）",heroSlidesImageUrl:"画像URL（任意）",heroSlidesImageHelp:"画像を設定しない場合は、選択したデザインのグラフィックが表示されます。",heroSlidesOrder:"表示順",heroSlidesVariant:"デザイン",heroSlidesEyebrow:"小見出し",heroSlidesHeadline:"タイトル",heroSlidesDescription:"説明文",heroSlidesLinkLabel:"ボタンの文言",heroSlidesLinkUrl:"リンク先URL",heroSlidesActive:"トップページに表示する",heroSlidesSave:"スライドを保存",heroSlidesCancel:"編集をキャンセル",heroSlidesReload:"再読み込み",heroSlidesClose:"閉じる",heroSlidesInvalidImage:"JPEG・PNG・WebP・GIF形式で8MB以下の画像を使用してください。",heroSlidesInvalidUrl:"ページ内リンク、相対URL、またはhttps:// URLを入力してください。",heroSlidesNoPermission:"スライダーを管理する権限がありません。",heroSlidesMoveUp:"上へ",heroSlidesMoveDown:"下へ",heroSlidesStatus:"公開状態",heroSlidesPublished:"公開中",heroSlidesHidden:"非公開",heroSlidesNew:"スライドを新規作成"
    },
    en: {
      adminLoading:"Loading administrator list...", adminLoadError:"Could not load administrators.", noAdmins:"No administrators are registered.", unavailable:"Unavailable", adminLabel:"Administrator",
      recordsCount:"{shown} of {total} records", activityFetchError:"Could not retrieve the logs.",
      scheduleFormatError:"Enter the schedule in the format “Tuesday 21:30”.", timezoneFormatError:"Enter a valid IANA time zone, such as “Asia/Seoul”.",
      discordUrlError:"The Discord invite URL is invalid.", discordHttpsError:"Discord invite URLs must use https://.",
      tieRequired:"Select at least one tiebreaker.", tieDuplicate:"Do not select the same tiebreaker more than once.",
      pointsRange:"Enter whole-number points from 0 to 99.", tieInvalid:"Select at least one unique tiebreaker.",
      rankingSaved:"Standings method, points, and tiebreaker order saved.", seasonRequired:"Enter a season name.",
      saveResultMissing:"Could not verify the save result.", seasonSaved:"Season information saved.",
      dataFetchError:"Could not retrieve information: ", adminFetchError:"Administrator information error: ",
      inputCheck:"Please check your input.", chooseTeamAgain:"Please select the team again.", scoreRange:"Enter a whole number from 0 to 999.",
      conversationUpdated:"Conversation updated.", newMessage:"You have a new message.", newMessageTitle:"New message: {title}"
    },
    en: {
      stop:"Disable", enable:"Enable", processing:"Processing...", accountCount:"{count} administrator account(s)",
      adminListError:"Could not load the list. Please try again later.",
      actionCreated:"Administrator created", actionUpdated:"Administrator updated", actionDisabled:"Account disabled", actionEnabled:"Account re-enabled", recoveryGenerated:"Password reset code generated", passwordChanged:"Administrator password changed",
      unknown:"Unknown", noValue:"None", detailDisplay:"Display name", detailRole:"Role", detailLeague:"Leagues", detailStatus:"Status",
      noAuditMatches:"No activity logs match the selected filters.", auditLoading:"Loading activity logs...", auditLoadError:"Could not load activity logs.",
      authLogin:"Login", authLoginFailed:"Login failed", authLogout:"Logout", authTokenRefreshed:"Token refreshed", authTokenRevoked:"Token revoked",
      noAuthMatches:"No authentication records match the selected filters.", authLoading:"Loading authentication history...", authLoadError:"Could not load authentication history.",
      suspicious:"Suspicious login attempts: 5 or more failures in the last 5 minutes", failureCount:"{count} attempts",
      chooseRoleTitle:"Select a role", chooseRoleText:"Select at least one administrator role.",
      chooseLeagueTitle:"Select assigned leagues", chooseLeagueText:"LEAGUE ADMIN must be assigned at least one league.",
      saving:"Saving...", saveFailed:"Could not save changes.", saved:"Changes saved.", saveCouldNot:"Unable to save.",
      creating:"Creating...", createFailed:"Could not create the account", setupLinkMissing:"A valid initial setup code was not returned.",
      created:"Administrator account created", communicationError:"Communication error", processFailed:"The operation failed. Please try again later.",
      createButton:"Create Administrator Account", copied:"Copied", selectedCopy:"Code selected. Please copy it manually.",
      statusConfirmEnable:" — enable this account?", statusConfirmStop:" — disable this account?", statusChangeFailed:"Could not change the account status.", statusCouldNot:"Unable to change the status.",
      roleDenied:"You do not have permission to manage league operations.", leagueLoadError:"Could not load the league list."
    },
    ko: {
      adminLoading:"관리자 목록을 불러오는 중...", adminLoadError:"관리자 목록을 불러오지 못했습니다.", noAdmins:"등록된 관리자가 없습니다.", unavailable:"확인할 수 없음", adminLabel:"관리자",
      recordsCount:"전체 {total}개 중 {shown}개", activityFetchError:"기록을 가져오지 못했습니다.",
      scheduleFormatError:"일정은 “Tuesday 21:30” 형식으로 입력하세요.", timezoneFormatError:"“Asia/Seoul”과 같은 올바른 IANA 시간대를 입력하세요.",
      discordUrlError:"Discord 초대 URL이 올바르지 않습니다.", discordHttpsError:"Discord 초대 URL은 https://를 사용해야 합니다.",
      tieRequired:"동률 결정 항목을 하나 이상 선택하세요.", tieDuplicate:"동일한 동률 결정 항목을 중복 선택할 수 없습니다.",
      pointsRange:"승점은 0~99 사이의 정수로 입력하세요.", tieInvalid:"중복 없이 동률 결정 항목을 하나 이상 선택하세요.",
      rankingSaved:"순위 결정 방식, 승점 및 동률 결정 순서를 저장했습니다.", seasonRequired:"시즌명을 입력하세요.",
      saveResultMissing:"저장 결과를 확인할 수 없습니다.", seasonSaved:"시즌 정보를 저장했습니다.",
      dataFetchError:"정보를 가져오지 못했습니다: ", adminFetchError:"관리자 정보 오류: ",
      inputCheck:"입력 내용을 확인하세요.", chooseTeamAgain:"팀을 다시 선택하세요.", scoreRange:"0~999 사이의 정수를 입력하세요.",
      conversationUpdated:"대화가 업데이트되었습니다.", newMessage:"새 메시지가 있습니다.", newMessageTitle:"새 메시지: {title}"
    },
    ko: {
      stop:"정지", enable:"활성화", processing:"처리 중...", accountCount:"관리자 계정 {count}개",
      adminListError:"목록을 불러오지 못했습니다. 잠시 후 다시 시도하세요.",
      actionCreated:"관리자 생성", actionUpdated:"관리자 정보 수정", actionDisabled:"계정 정지", actionEnabled:"계정 재활성화", recoveryGenerated:"비밀번호 재설정 코드 발급", passwordChanged:"관리자 비밀번호 변경",
      unknown:"알 수 없음", noValue:"없음", detailDisplay:"표시 이름", detailRole:"권한", detailLeague:"리그", detailStatus:"상태",
      noAuditMatches:"조건에 맞는 작업 기록이 없습니다.", auditLoading:"작업 기록을 불러오는 중...", auditLoadError:"작업 기록을 불러오지 못했습니다.",
      authLogin:"로그인", authLoginFailed:"로그인 실패", authLogout:"로그아웃", authTokenRefreshed:"토큰 갱신", authTokenRevoked:"토큰 폐기",
      noAuthMatches:"조건에 맞는 인증 기록이 없습니다.", authLoading:"인증 기록을 불러오는 중...", authLoadError:"인증 기록을 불러오지 못했습니다.",
      suspicious:"의심스러운 로그인 시도: 최근 5분 동안 5회 이상 실패", failureCount:"{count}회",
      chooseRoleTitle:"권한을 선택하세요", chooseRoleText:"관리자 권한을 하나 이상 선택하세요.",
      chooseLeagueTitle:"담당 리그를 선택하세요", chooseLeagueText:"LEAGUE ADMIN은 담당 리그를 하나 이상 선택해야 합니다.",
      saving:"저장 중...", saveFailed:"변경 사항을 저장하지 못했습니다.", saved:"변경 사항을 저장했습니다.", saveCouldNot:"저장할 수 없습니다.",
      creating:"생성 중...", createFailed:"계정을 생성하지 못했습니다", setupLinkMissing:"유효한 초기 설정 코드가 반환되지 않았습니다.",
      created:"관리자 계정을 생성했습니다", communicationError:"통신 오류", processFailed:"작업에 실패했습니다. 잠시 후 다시 시도하세요.",
      createButton:"관리자 계정 만들기", copied:"복사 완료", selectedCopy:"코드를 선택했습니다. 직접 복사해 주세요.",
      statusConfirmEnable:" 계정을 활성화하시겠습니까?", statusConfirmStop:" 계정을 정지하시겠습니까?", statusChangeFailed:"계정 상태를 변경하지 못했습니다.", statusCouldNot:"상태를 변경할 수 없습니다.",
      roleDenied:"리그 운영 관리 권한이 없습니다.", leagueLoadError:"리그 목록을 불러오지 못했습니다."
    },
    zh: {
      adminLoading:"正在載入管理員列表...", adminLoadError:"無法載入管理員列表。", noAdmins:"目前沒有已註冊的管理員。", unavailable:"無法取得", adminLabel:"管理員",
      recordsCount:"共 {total} 筆，顯示 {shown} 筆", activityFetchError:"無法取得紀錄。",
      scheduleFormatError:"請使用「Tuesday 21:30」格式輸入賽程。", timezoneFormatError:"請輸入有效的 IANA 時區，例如「Asia/Seoul」。",
      discordUrlError:"Discord 邀請網址無效。", discordHttpsError:"Discord 邀請網址必須使用 https://。",
      tieRequired:"請至少選擇一項同分判定條件。", tieDuplicate:"不可重複選擇相同的同分判定條件。",
      pointsRange:"請輸入 0 至 99 的整數積分。", tieInvalid:"請至少選擇一項且不可重複的同分判定條件。",
      rankingSaved:"已儲存排名方式、積分及同分判定順序。", seasonRequired:"請輸入賽季名稱。",
      saveResultMissing:"無法確認儲存結果。", seasonSaved:"已儲存賽季資訊。",
      dataFetchError:"無法取得資訊：", adminFetchError:"管理員資訊錯誤：",
      inputCheck:"請檢查輸入內容。", chooseTeamAgain:"請重新選擇球隊。", scoreRange:"請輸入 0 至 999 的整數。",
      conversationUpdated:"對話已更新。", newMessage:"您有一則新訊息。", newMessageTitle:"新訊息：{title}"
    },
    zh: {
      stop:"停用", enable:"啟用", processing:"處理中...", accountCount:"{count} 個管理員帳戶",
      adminListError:"無法載入列表，請稍後再試。",
      actionCreated:"建立管理員", actionUpdated:"編輯管理員資料", actionDisabled:"停用帳戶", actionEnabled:"重新啟用帳戶", recoveryGenerated:"產生密碼重設代碼", passwordChanged:"變更管理員密碼",
      unknown:"未知", noValue:"無", detailDisplay:"顯示名稱", detailRole:"權限", detailLeague:"聯盟", detailStatus:"狀態",
      noAuditMatches:"沒有符合條件的操作紀錄。", auditLoading:"正在載入操作紀錄...", auditLoadError:"無法載入操作紀錄。",
      authLogin:"登入", authLoginFailed:"登入失敗", authLogout:"登出", authTokenRefreshed:"權杖更新", authTokenRevoked:"權杖撤銷",
      noAuthMatches:"沒有符合條件的驗證紀錄。", authLoading:"正在載入驗證紀錄...", authLoadError:"無法載入驗證紀錄。",
      suspicious:"可疑登入嘗試：最近 5 分鐘內失敗 5 次以上", failureCount:"{count} 次",
      chooseRoleTitle:"請選擇權限", chooseRoleText:"請至少選擇一項管理員權限。",
      chooseLeagueTitle:"請選擇負責聯盟", chooseLeagueText:"LEAGUE ADMIN 必須至少選擇一個負責聯盟。",
      saving:"正在儲存...", saveFailed:"無法儲存變更。", saved:"已儲存變更。", saveCouldNot:"無法儲存。",
      creating:"正在建立...", createFailed:"無法建立帳戶", setupLinkMissing:"未收到有效的初始設定代碼。",
      created:"已建立管理員帳戶", communicationError:"通訊錯誤", processFailed:"操作失敗，請稍後再試。",
      createButton:"建立管理員帳戶", copied:"已複製", selectedCopy:"已選取代碼，請手動複製。",
      statusConfirmEnable:"：確定要啟用此帳戶嗎？", statusConfirmStop:"：確定要停用此帳戶嗎？", statusChangeFailed:"無法變更帳戶狀態。", statusCouldNot:"無法變更狀態。",
      roleDenied:"您沒有管理聯盟營運的權限。", leagueLoadError:"無法載入聯盟列表。"
    }
  };
  function art(key, vars = {}) {
    const dictionary = adminRuntimeTranslations[lang] || adminRuntimeTranslations.ja;
    let value = dictionary[key] ?? adminRuntimeTranslations.ja[key] ?? key;
    Object.entries(vars).forEach(([name, replacement]) => {
      value = value.replaceAll("{" + name + "}", String(replacement));
    });
    return value;
  }


  const adminSectionTranslations = {
    ja: {
      leagueLoading:"リーグ一覧を読み込んでいます...", leagueCreate:"リーグを新規登録", regionExample:"例：東アジア / 北米",
      teamTitle:"チーム管理", teamCreate:"チームを新規登録", teamActive:"有効なチーム", teamSave:"チームを登録",
      seasonTitle:"シーズン管理", seasonCreate:"シーズンを新規登録", seasonStart:"開始日", seasonEnd:"終了日", seasonGamesPerTeam:"1チームあたりのシーズン試合数（任意）", currentSeason:"現行シーズン", publishSeason:"公式サイトに公開する", archiveSeason:"アーカイブ済みにする", seasonSave:"シーズンを登録",
      rosterTitle:"選手名簿・スタッフ管理（シーズン別）", rosterDesc:"チームとシーズンを選択して登録します。選手・スタッフがいない場合は空欄のままで問題ありません。",
      team:"チーム", season:"シーズン", playerRoster:"選手名簿", addPlayer:"選手を追加", playerNumber:"背番号", nationality:"国籍", batting:"打席", throwing:"投球", profile:"プロフィール", playerNotes:"備考", playerNotesPlaceholder:"運営用メモ・特記事項など", playerActive:"現役・登録中", playerSave:"選手を登録",
      staffInfo:"スタッフ情報", addStaff:"スタッフを追加", staffName:"氏名", staffRole:"役職名（自由記述）", staffAssignment:"担当", staffActive:"在任中", staffSave:"スタッフを登録",
      name:"氏名", role:"役職", assignment:"担当", number:"背番号", player:"選手名", position:"ポジション",
      teamHeaders:["チーム名","略称","状態","操作"], seasonHeaders:["シーズン名","期間","現行","公開","状態","操作"],
      playerHeaders:["背番号","選手名","ポジション","備考","状態","操作"], staffHeaders:["氏名","役職","担当","状態","操作"],
      rolePlaceholder:"役職名を自由に入力", assignmentPlaceholder:"例：投手、打撃、守備・走塁", teamOverviewLabel:"チーム紹介（4言語）", teamDiscordLabel:"チームDiscord招待URL", seasonTeamsTitle:"シーズン参加チーム", seasonTeamsDesc:"各シーズンに参加するチームを登録します。既存の選手・スタッフ名簿の紐付けは保持されます。", participationSeason:"対象シーズン", saveSeasonTeams:"参加チームを保存", leagueStaffTitle:"リーグスタッフ管理", leagueStaffDesc:"League staff are managed across the league and do not need to be reassigned each season.", leagueStaffAdd:"リーグスタッフを追加", leagueStaffEdit:"リーグスタッフを編集", leagueStaffName:"氏名", leagueStaffRole:"役職名（自由記述）", leagueStaffAssignment:"担当", leagueStaffSeason:"所属シーズン", leagueStaffProfile:"プロフィール・紹介", leagueStaffActive:"在任中", leagueStaffSave:"スタッフを登録", leagueStaffCancel:"キャンセル", leagueStaffCommon:"リーグ共通", leagueStaffHeaders:["氏名","役職名","担当","状態","操作"], leagueStaffRolePlaceholder:"役職名を自由に入力"
    },
    en: {
      leagueLoading:"Loading leagues...", leagueCreate:"Create League", regionExample:"e.g. East Asia / North America",
      teamTitle:"Team Management", teamCreate:"Add Team", teamActive:"Active Team", teamSave:"Save Team",
      seasonTitle:"Season Management", seasonCreate:"Create Season", seasonStart:"Start Date", seasonEnd:"End Date", seasonGamesPerTeam:"Season games per team (optional)", currentSeason:"Current Season", publishSeason:"Publish on Official Website", archiveSeason:"Archive this season", seasonSave:"Save Season",
      rosterTitle:"Roster & Staff Management (by Season)", rosterDesc:"Select a team and season to manage its roster. Leave the fields blank if no players or staff are available yet.",
      team:"Team", season:"Season", playerRoster:"Player Roster", addPlayer:"Add Player", playerNumber:"Jersey Number", nationality:"Nationality", batting:"Bats", throwing:"Throws", profile:"Profile", playerNotes:"Notes", playerNotesPlaceholder:"Internal notes or special remarks", playerActive:"Active / Registered", playerSave:"Save Player",
      staffInfo:"Staff Information", addStaff:"Add Staff Member", staffName:"Name", staffRole:"Role Title (Free Text)", staffAssignment:"Assignment", staffActive:"Active", staffSave:"Save Staff Member",
      name:"Name", role:"Role", assignment:"Assignment", number:"No.", player:"Player", position:"Position",
      teamHeaders:["Team Name","Short Name","Status","Actions"], seasonHeaders:["Season","Period","Current","Published","Status","Actions"],
      playerHeaders:["No.","Player","Position","Notes","Status","Actions"], staffHeaders:["Name","Role","Assignment","Status","Actions"],
      rolePlaceholder:"Enter any role title", assignmentPlaceholder:"e.g. Pitching, Hitting, Fielding / Baserunning", teamOverviewLabel:"Team Overview (4 languages)", teamDiscordLabel:"Team Discord Invite URL", seasonTeamsTitle:"Season Participants", seasonTeamsDesc:"Select the teams participating in each season. Existing roster links are preserved.", participationSeason:"Season", saveSeasonTeams:"Save Participating Teams", leagueStaffTitle:"League Staff Management", leagueStaffDesc:"리그 스태프는 리그 공통으로 관리되며 시즌마다 다시 지정할 필요가 없습니다.", leagueStaffAdd:"Add League Staff", leagueStaffEdit:"Edit League Staff", leagueStaffName:"Name", leagueStaffRole:"Role Title (Free Text)", leagueStaffAssignment:"Assignment", leagueStaffSeason:"Season", leagueStaffProfile:"Profile", leagueStaffActive:"Active", leagueStaffSave:"Save Staff", leagueStaffCancel:"Cancel", leagueStaffCommon:"League-wide", leagueStaffHeaders:["Name","Role Title","Assignment","Status","Actions"], leagueStaffRolePlaceholder:"Enter any role title"
    },
    ko: {
      leagueLoading:"리그 목록을 불러오는 중...", leagueCreate:"리그 신규 등록", regionExample:"예: 동아시아 / 북미",
      teamTitle:"팀 관리", teamCreate:"팀 신규 등록", teamActive:"활성 팀", teamSave:"팀 등록",
      seasonTitle:"시즌 관리", seasonCreate:"시즌 신규 등록", seasonStart:"시작일", seasonEnd:"종료일", seasonGamesPerTeam:"팀당 시즌 경기 수 (선택)", currentSeason:"현재 시즌", publishSeason:"공식 사이트에 공개", archiveSeason:"아카이브 처리", seasonSave:"시즌 등록",
      rosterTitle:"선수 명단 및 스태프 관리 (시즌별)", rosterDesc:"팀과 시즌을 선택해 등록하세요. 선수나 스태프가 아직 없다면 비워 두어도 됩니다.",
      team:"팀", season:"시즌", playerRoster:"선수 명단", addPlayer:"선수 추가", playerNumber:"등번호", nationality:"국적", batting:"타격", throwing:"투구", profile:"프로필", playerNotes:"비고", playerNotesPlaceholder:"운영 메모 또는 특이사항", playerActive:"현역 / 등록 중", playerSave:"선수 등록",
      staffInfo:"스태프 정보", addStaff:"스태프 추가", staffName:"이름", staffRole:"직책명 (자유 입력)", staffAssignment:"담당", staffActive:"재직 중", staffSave:"스태프 등록",
      name:"이름", role:"직책", assignment:"담당", number:"등번호", player:"선수명", position:"포지션",
      teamHeaders:["팀명","약칭","상태","작업"], seasonHeaders:["시즌명","기간","현재","공개","상태","작업"],
      playerHeaders:["등번호","선수명","포지션","비고","상태","작업"], staffHeaders:["이름","직책","담당","상태","작업"],
      rolePlaceholder:"직책명을 자유롭게 입력", assignmentPlaceholder:"예: 투수, 타격, 수비·주루", teamOverviewLabel:"팀 소개 (4개 언어)", teamDiscordLabel:"팀 Discord 초대 URL", seasonTeamsTitle:"시즌 참가 팀", seasonTeamsDesc:"각 시즌에 참가하는 팀을 등록합니다. 기존 선수 및 스태프 명단 연결은 유지됩니다.", participationSeason:"대상 시즌", saveSeasonTeams:"참가 팀 저장", leagueStaffTitle:"리그 스태프 관리", leagueStaffDesc:"聯賽工作人員由整個聯賽統一管理，無須每個賽季重新指派。", leagueStaffAdd:"리그 스태프 추가", leagueStaffEdit:"리그 스태프 수정", leagueStaffName:"이름", leagueStaffRole:"직책명 (자유 입력)", leagueStaffAssignment:"담당", leagueStaffSeason:"소속 시즌", leagueStaffProfile:"프로필 및 소개", leagueStaffActive:"재직 중", leagueStaffSave:"스태프 등록", leagueStaffCancel:"취소", leagueStaffCommon:"리그 공통", leagueStaffHeaders:["이름","직책명","담당","상태","작업"], leagueStaffRolePlaceholder:"직책명을 자유롭게 입력"
    },
    zh: {
      leagueLoading:"正在載入聯盟列表...", leagueCreate:"新增聯盟", regionExample:"例如：東亞／北美",
      teamTitle:"球隊管理", teamCreate:"新增球隊", teamActive:"啟用球隊", teamSave:"儲存球隊",
      seasonTitle:"賽季管理", seasonCreate:"新增賽季", seasonStart:"開始日期", seasonEnd:"結束日期", seasonGamesPerTeam:"每隊賽季預定場次（選填）", currentSeason:"目前賽季", publishSeason:"發布至官方網站", archiveSeason:"設為封存", seasonSave:"儲存賽季",
      rosterTitle:"球員名單與工作人員管理（依賽季）", rosterDesc:"選擇球隊與賽季後進行管理。若目前尚無球員或工作人員，可先留空。",
      team:"球隊", season:"賽季", playerRoster:"球員名單", addPlayer:"新增球員", playerNumber:"背號", nationality:"國籍", batting:"打擊", throwing:"投球", profile:"個人資料", playerNotes:"備註", playerNotesPlaceholder:"內部備註或特別事項", playerActive:"現役／已登錄", playerSave:"登錄球員",
      staffInfo:"工作人員資訊", addStaff:"新增工作人員", staffName:"姓名", staffRole:"職稱（自由填寫）", staffAssignment:"負責項目", staffActive:"在任中", staffSave:"登錄工作人員",
      name:"姓名", role:"職務", assignment:"負責項目", number:"背號", player:"球員姓名", position:"守備位置",
      teamHeaders:["球隊名稱","簡稱","狀態","操作"], seasonHeaders:["賽季名稱","期間","目前","公開","狀態","操作"],
      playerHeaders:["背號","球員姓名","守備位置","備註","狀態","操作"], staffHeaders:["姓名","職務","負責項目","狀態","操作"],
      rolePlaceholder:"可自由輸入職稱", assignmentPlaceholder:"例如：投手、打擊、守備／跑壘", teamOverviewLabel:"球隊介紹（4種語言）", teamDiscordLabel:"球隊 Discord 邀請網址", seasonTeamsTitle:"賽季參賽隊伍", seasonTeamsDesc:"設定各賽季的參賽隊伍，既有球員與工作人員名單關聯會保留。", participationSeason:"目標賽季", saveSeasonTeams:"儲存參賽隊伍", leagueStaffTitle:"聯賽工作人員管理", leagueStaffDesc:"リーグ運営スタッフはシーズン共通で管理されます。", leagueStaffAdd:"新增聯賽工作人員", leagueStaffEdit:"編輯聯賽工作人員", leagueStaffName:"姓名", leagueStaffRole:"職稱（自由填寫）", leagueStaffAssignment:"負責項目", leagueStaffSeason:"所屬賽季", leagueStaffProfile:"個人資料與介紹", leagueStaffActive:"在任中", leagueStaffSave:"儲存工作人員", leagueStaffCancel:"取消", leagueStaffCommon:"聯賽共通", leagueStaffHeaders:["姓名","職稱","負責項目","狀態","操作"], leagueStaffRolePlaceholder:"可自由輸入職稱"
    }
  };

  Object.assign(adminSectionTranslations.ja, {
    countryLabel:"国・国名", timezoneLabel:"タイムゾーン（IANA形式）", scheduleLabel:"試合日程（1行に1日・時刻）", ownerLabel:"運営者・オーナー", discordUrlLabel:"Discord招待URL", discordCodeLabel:"Roblox リーグサーバーコード",
    regionHelp:"国は所属国、地域は活動エリア・地理的な区分です。複数国にまたがる場合は地域を広域で設定できます。",
    descriptionHeading:"リーグ紹介文（多言語）", rankingHeading:"順位決定方式・勝ち点設定（新規作成／編集）", rankingHelp:"既存リーグを編集する場合も、ここで順位決定方式と勝ち点を変更できます。",
    tieHeading:"同率時の順位決定順", scheduleHelp:"曜日は Monday〜Sunday、時刻は24時間表記（HH:MM）で入力してください。",
    operationRankingHeading:"順位決定方式・勝ち点設定", operationRankingHelp:"選択中の担当リーグについて、順位表の計算方法と勝ち点を設定します。",
    leagueOpsRefresh:"再読み込み", close:"閉じる", cancel:"キャンセル",
    playerPositionPlaceholder:"例：投手、捕手、内野手", staffRolePlaceholder:"役職名を自由に入力", staffAssignmentPlaceholder:"例：投手、打撃、守備・走塁"
  });
  Object.assign(adminSectionTranslations.en, {
    countryLabel:"Country", timezoneLabel:"Time Zone (IANA)", scheduleLabel:"Match Schedule (one day/time per line)", ownerLabel:"League Owner", discordUrlLabel:"Discord Invite URL", discordCodeLabel:"Roblox League Server Code",
    regionHelp:"Country is the league's country of affiliation; region describes its operating area or geographic scope. For leagues spanning multiple countries, use a broader region.",
    descriptionHeading:"League Description (Multilingual)", rankingHeading:"Standings & Points Settings (Create / Edit)", rankingHelp:"You can also change the standings method and points while editing an existing league.",
    tieHeading:"Tiebreaker Order", scheduleHelp:"Use Monday–Sunday for weekdays and 24-hour time (HH:MM).",
    operationRankingHeading:"Standings & Points Settings", operationRankingHelp:"Set the standings calculation method and points for the selected league.",
    leagueOpsRefresh:"Refresh", close:"Close", cancel:"Cancel",
    playerPositionPlaceholder:"e.g. Pitcher, Catcher, Infielder", staffRolePlaceholder:"Enter any role title", staffAssignmentPlaceholder:"e.g. Pitching, Hitting, Fielding / Baserunning"
  });
  Object.assign(adminSectionTranslations.ko, {
    countryLabel:"국가", timezoneLabel:"시간대(IANA 형식)", scheduleLabel:"경기 일정(한 줄에 요일·시간)", ownerLabel:"운영자·오너", discordUrlLabel:"Discord 초대 URL", discordCodeLabel:"Roblox 리그 서버 코드",
    regionHelp:"국가는 소속 국가, 지역은 활동 범위와 지리적 구분을 의미합니다. 여러 국가에 걸친 경우 더 넓은 지역으로 설정할 수 있습니다.",
    descriptionHeading:"리그 소개문(다국어)", rankingHeading:"순위 결정 방식·승점 설정(신규 등록/수정)", rankingHelp:"기존 리그를 수정할 때도 여기에서 순위 결정 방식과 승점을 변경할 수 있습니다.",
    tieHeading:"동률 시 순위 결정 순서", scheduleHelp:"요일은 Monday~Sunday, 시간은 24시간 형식(HH:MM)으로 입력하세요.",
    operationRankingHeading:"순위 결정 방식·승점 설정", operationRankingHelp:"선택한 담당 리그의 순위표 계산 방식과 승점을 설정합니다.",
    leagueOpsRefresh:"새로고침", close:"닫기", cancel:"취소",
    playerPositionPlaceholder:"예: 투수, 포수, 내야수", staffRolePlaceholder:"직책명을 자유롭게 입력", staffAssignmentPlaceholder:"예: 투수, 타격, 수비·주루"
  });
  Object.assign(adminSectionTranslations.zh, {
    countryLabel:"國家", timezoneLabel:"時區（IANA 格式）", scheduleLabel:"賽程（每行輸入一個星期與時間）", ownerLabel:"營運者／負責人", discordUrlLabel:"Discord 邀請網址", discordCodeLabel:"Roblox 聯盟伺服器代碼",
    regionHelp:"國家代表所屬國，地區代表活動範圍與地理區域。若聯盟跨越多個國家，可設定較廣泛的地區。",
    descriptionHeading:"聯盟介紹（多語言）", rankingHeading:"排名方式與積分設定（新增／編輯）", rankingHelp:"編輯既有聯盟時，也可以在此變更排名方式與積分。",
    tieHeading:"同分時的排名判定順序", scheduleHelp:"星期請使用 Monday–Sunday，時間請使用 24 小時制（HH:MM）。",
    operationRankingHeading:"排名方式與積分設定", operationRankingHelp:"設定目前所選聯盟的排名計算方式與積分。",
    leagueOpsRefresh:"重新整理", close:"關閉", cancel:"取消",
    playerPositionPlaceholder:"例如：投手、捕手、內野手", staffRolePlaceholder:"可自由輸入職稱", staffAssignmentPlaceholder:"例如：投手、打擊、守備／跑壘"
  });

  Object.assign(adminSectionTranslations.ja, {
    adminCreateTitle:"管理者アカウントの新規登録", adminCreateDesc:"登録後、初期設定コードを本人へDiscordのDMで送信してください。",
    adminListTitle:"管理者一覧", adminListDesc:"登録されている管理者アカウントと担当リーグを確認できます。",
    auditTitle:"管理者操作履歴", auditDesc:"管理者アカウントに関する操作の記録を確認できます。",
    authTitle:"ログイン履歴・認証記録", authDesc:"管理者のログイン・ログアウト・認証イベントを確認できます。",
    loadingAudit:"操作履歴を読み込んでいません。", loadingAuth:"認証履歴を読み込んでいません。",
    keyword:"キーワード検索", actorTarget:"操作者・対象者の名前", actionType:"操作種別", eventType:"イベント種別",
    allActions:"すべての操作", adminCreated:"管理者作成", adminUpdated:"管理者情報編集", accountDisabled:"アカウント停止", accountEnabled:"アカウント再有効化",
    allEvents:"すべてのイベント", loginEvent:"ログイン", loginFailed:"ログイン失敗", logoutEvent:"ログアウト", tokenRefreshed:"トークン更新", tokenRevoked:"トークン失効",
    dateRangeStart:"期間（開始日）", dateRangeEnd:"期間（終了日）", resetFilters:"条件をリセット",
    adminHeaders:["ログインID","表示名","権限","担当リーグ","状態","操作"],
    auditHeaders:["日時","操作者","操作","対象","変更内容"],
    authHeaders:["日時","ログインID","表示名","権限","イベント","認証方式"],
    loginPlaceholder:"ログインID・表示名", editTitle:"管理者情報の編集", immutableLogin:"ログインIDは変更できません。",
    loginIdLabel:"AHBAログインID（変更不可）", displayNameLabel:"表示名（Robloxユーザー名）", roleLegend:"管理者権限（複数選択可）",
    assignedLeagueLegend:"担当リーグ（LEAGUE ADMINのみ）", saveChanges:"変更を保存",
    setupLinkLabel:"初期設定コード（本人にのみ共有）", setupWarning:"コードは本人にのみDiscordのDMで送信してください。第三者に共有しないでください。有効期限はSupabase Authの設定に従います。",
    copyLink:"コードをコピー", refresh:"再読み込み", close:"閉じる", cancel:"キャンセル"
  });
  Object.assign(adminSectionTranslations.en, {
    adminCreateTitle:"Create Administrator Account", adminCreateDesc:"After registration, send the initial setup link to the user via Discord DM.",
    adminListTitle:"Administrator List", adminListDesc:"View registered administrator accounts and their assigned leagues.",
    auditTitle:"Administrator Activity Log", auditDesc:"Review actions performed on administrator accounts.",
    authTitle:"Login History & Authentication Records", authDesc:"Review administrator login, logout, and authentication events.",
    loadingAudit:"Activity logs have not been loaded.", loadingAuth:"Authentication logs have not been loaded.",
    keyword:"Search by Keyword", actorTarget:"Operator or target name", actionType:"Action Type", eventType:"Event Type",
    allActions:"All Actions", adminCreated:"Administrator Created", adminUpdated:"Administrator Updated", accountDisabled:"Account Disabled", accountEnabled:"Account Re-enabled",
    allEvents:"All Events", loginEvent:"Login", loginFailed:"Login Failed", logoutEvent:"Logout", tokenRefreshed:"Token Refreshed", tokenRevoked:"Token Revoked",
    dateRangeStart:"From Date", dateRangeEnd:"To Date", resetFilters:"Reset Filters",
    adminHeaders:["Login ID","Display Name","Role","Assigned Leagues","Status","Actions"],
    auditHeaders:["Date & Time","Actor","Action","Target","Changes"],
    authHeaders:["Date & Time","Login ID","Display Name","Role","Event","Auth Method"],
    loginPlaceholder:"Login ID or display name", editTitle:"Edit Administrator", immutableLogin:"Login IDs cannot be changed.",
    loginIdLabel:"AHBA Login ID (Read-only)", displayNameLabel:"Display Name (Roblox Username)", roleLegend:"Administrator Roles (Select Multiple)",
    assignedLeagueLegend:"Assigned Leagues (LEAGUE ADMIN only)", saveChanges:"Save Changes",
    setupLinkLabel:"Initial Setup Code (Share Only with User)", setupWarning:"Send this code only to the account owner through Discord DM. Do not share it with anyone else. Expiration follows Supabase Auth settings.",
    copyLink:"Copy Code", refresh:"Refresh", close:"Close", cancel:"Cancel"
  });
  Object.assign(adminSectionTranslations.ko, {
    adminCreateTitle:"관리자 계정 신규 등록", adminCreateDesc:"등록 후 초기 설정 코드를 해당 사용자에게 Discord DM으로 보내세요.",
    adminListTitle:"관리자 목록", adminListDesc:"등록된 관리자 계정과 담당 리그를 확인할 수 있습니다.",
    auditTitle:"관리자 작업 기록", auditDesc:"관리자 계정과 관련된 작업 기록을 확인할 수 있습니다.",
    authTitle:"로그인 기록 및 인증 내역", authDesc:"관리자의 로그인, 로그아웃 및 인증 이벤트를 확인할 수 있습니다.",
    loadingAudit:"작업 기록을 불러오지 않았습니다.", loadingAuth:"인증 기록을 불러오지 않았습니다.",
    keyword:"키워드 검색", actorTarget:"작업자 또는 대상자 이름", actionType:"작업 유형", eventType:"이벤트 유형",
    allActions:"모든 작업", adminCreated:"관리자 생성", adminUpdated:"관리자 정보 수정", accountDisabled:"계정 비활성화", accountEnabled:"계정 재활성화",
    allEvents:"모든 이벤트", loginEvent:"로그인", loginFailed:"로그인 실패", logoutEvent:"로그아웃", tokenRefreshed:"토큰 갱신", tokenRevoked:"토큰 취소",
    dateRangeStart:"기간(시작일)", dateRangeEnd:"기간(종료일)", resetFilters:"조건 초기화",
    adminHeaders:["로그인 ID","표시 이름","권한","담당 리그","상태","작업"],
    auditHeaders:["일시","작업자","작업","대상","변경 내용"],
    authHeaders:["일시","로그인 ID","표시 이름","권한","이벤트","인증 방식"],
    loginPlaceholder:"로그인 ID 또는 표시 이름", editTitle:"관리자 정보 수정", immutableLogin:"로그인 ID는 변경할 수 없습니다.",
    loginIdLabel:"AHBA 로그인 ID(변경 불가)", displayNameLabel:"표시 이름(Roblox 사용자 이름)", roleLegend:"관리자 권한(복수 선택 가능)",
    assignedLeagueLegend:"담당 리그(LEAGUE ADMIN만)", saveChanges:"변경 사항 저장",
    setupLinkLabel:"초기 설정 코드(본인에게만 공유)", setupWarning:"이 링크를 제3자와 공유하지 마세요. 만료 기간은 Supabase Auth 설정을 따릅니다.",
    copyLink:"코드 복사", refresh:"새로고침", close:"닫기", cancel:"취소"
  });
  Object.assign(adminSectionTranslations.zh, {
    adminCreateTitle:"新增管理員帳戶", adminCreateDesc:"註冊後，請透過 Discord 私訊將初始設定代碼傳送給使用者。",
    adminListTitle:"管理員列表", adminListDesc:"查看已註冊的管理員帳戶及其負責的聯盟。",
    auditTitle:"管理員操作紀錄", auditDesc:"查看管理員帳戶相關操作紀錄。",
    authTitle:"登入紀錄與驗證事件", authDesc:"查看管理員登入、登出及驗證事件。",
    loadingAudit:"尚未載入操作紀錄。", loadingAuth:"尚未載入驗證紀錄。",
    keyword:"關鍵字搜尋", actorTarget:"操作者或目標名稱", actionType:"操作類型", eventType:"事件類型",
    allActions:"所有操作", adminCreated:"建立管理員", adminUpdated:"編輯管理員資料", accountDisabled:"停用帳戶", accountEnabled:"重新啟用帳戶",
    allEvents:"所有事件", loginEvent:"登入", loginFailed:"登入失敗", logoutEvent:"登出", tokenRefreshed:"更新權杖", tokenRevoked:"撤銷權杖",
    dateRangeStart:"期間（開始日期）", dateRangeEnd:"期間（結束日期）", resetFilters:"重設條件",
    adminHeaders:["登入 ID","顯示名稱","權限","負責聯盟","狀態","操作"],
    auditHeaders:["日期時間","操作者","操作","對象","變更內容"],
    authHeaders:["日期時間","登入 ID","顯示名稱","權限","事件","驗證方式"],
    loginPlaceholder:"登入 ID 或顯示名稱", editTitle:"編輯管理員資料", immutableLogin:"登入 ID 無法變更。",
    loginIdLabel:"AHBA 登入 ID（不可變更）", displayNameLabel:"顯示名稱（Roblox 使用者名稱）", roleLegend:"管理員權限（可複選）",
    assignedLeagueLegend:"負責聯盟（僅限 LEAGUE ADMIN）", saveChanges:"儲存變更",
    setupLinkLabel:"初始設定代碼（僅提供給本人）", setupWarning:"請勿將此連結分享給第三方。有效期限依 Supabase Auth 設定為準。",
    copyLink:"複製代碼", refresh:"重新整理", close:"關閉", cancel:"取消"
  });

  function applySupplementalAdminTranslations() {
    const d = adminUiTranslations[lang] || adminUiTranslations.en;

    const section = adminSectionTranslations[lang] || adminSectionTranslations.en;
    const staticSectionMap = {
      "#adminCreatePanel h2":"adminCreateTitle", "#adminCreatePanel .panel-heading .muted":"adminCreateDesc",
      "#adminListPanel h2":"adminListTitle", "#adminListPanel .panel-heading .muted":"adminListDesc",
      "#adminAuditPanel h2":"auditTitle", "#adminAuditPanel .panel-heading .muted":"auditDesc",
      "#adminAuthAuditPanel h2":"authTitle", "#adminAuthAuditPanel .panel-heading .muted":"authDesc",
      "#auditLogMessage":"loadingAudit", "#authAuditLogMessage":"loadingAuth",
      "label[for='auditKeyword']":"keyword", "label[for='auditActionFilter']":"actionType",
      "label[for='authAuditKeyword']":"keyword", "label[for='authAuditActionFilter']":"eventType",
      "#auditKeyword":"actorTarget", "#authAuditKeyword":"loginPlaceholder",
      "#resetAuditFilters":"resetFilters", "#resetAuthAuditFilters":"resetFilters",
      "#adminEditPanel h2":"editTitle", "#adminEditPanel .panel-heading .muted":"immutableLogin",
      "#adminEditForm label[for='editLoginId']":"loginIdLabel", "#adminEditForm label[for='editDisplayName']":"displayNameLabel",
      "#editAdminRolesField legend":"roleLegend", "#editLeagueAssignmentField legend":"assignedLeagueLegend",
      "#saveAdminEdit":"saveChanges"
    };
    Object.entries(staticSectionMap).forEach(([selector,key])=>{
      const node=document.querySelector(selector);
      if(node && section[key]) {
        if(node.tagName==="INPUT") node.placeholder=section[key];
        else node.textContent=section[key];
      }
    });
    const staticTables=[["#adminListBody","adminHeaders"],["#auditLogBody","auditHeaders"],["#authAuditLogBody","authHeaders"]];
    staticTables.forEach(([bodyId,key])=>{
      const body=document.querySelector(bodyId), table=body&&body.closest("table");
      if(table) Array.from(table.querySelectorAll("thead th")).forEach((th,i)=>{if(section[key]?.[i])th.textContent=section[key][i];});
    });
    const staticOptions=[
      ["#auditActionFilter",[["","allActions"],["user_created","adminCreated"],["user_updated","adminUpdated"],["user_disabled","accountDisabled"],["user_enabled","accountEnabled"]]],
      ["#authAuditActionFilter",[["","allEvents"],["login","loginEvent"],["login_failed","loginFailed"],["logout","logoutEvent"],["token_refreshed","tokenRefreshed"],["token_revoked","tokenRevoked"]]]
    ];
    staticOptions.forEach(([selector,items])=>{
      const select=document.querySelector(selector);
      if(select) items.forEach(([value,key])=>{const option=Array.from(select.options).find(item=>item.value===value);if(option&&section[key])option.textContent=section[key];});
    });

    const basicSectionMap = {
      "#teamNameLabel":"teamName", "#teamShortNameLabel":"shortName",
      "#seasonNameLabel":"seasonName", "#playerNameLabel":"playerName",
      "#playerPositionLabel":"position"
    };
    Object.entries(basicSectionMap).forEach(([selector,key])=>{
      const node=document.querySelector(selector);
      if(node && d[key]) node.textContent=d[key];
    });
    const sectionMap = {
      "#leagueManagementMessage":"leagueLoading", "#leagueFormHeading":"leagueCreate",
      "#teamManagementTitle":"teamTitle", "#teamFormHeading":"teamCreate", "#teamActiveLabel":"teamActive", "#saveTeamButton":"teamSave",
      "#seasonManagementTitle":"seasonTitle", "#seasonFormHeading":"seasonCreate", "#seasonStartDateLabel":"seasonStart", "#seasonEndDateLabel":"seasonEnd", "#seasonGamesPerTeamLabel":"seasonGamesPerTeam",
      "#seasonCurrentLabel":"currentSeason", "#seasonPublishedLabel":"publishSeason", "#seasonArchivedLabel":"archiveSeason", "#saveSeasonButton":"seasonSave",
      "#rosterStaffTitle":"rosterTitle", "#rosterStaffDesc":"rosterDesc", "#rosterTeamLabel":"team", "#rosterSeasonLabel":"season",
      "#playerSectionTitle":"playerRoster", "#playerFormHeading":"addPlayer", "#playerNumberLabel":"playerNumber", "#playerNationalityLabel":"nationality",
      "#playerBattingLabel":"batting", "#playerThrowingLabel":"throwing", "#playerProfileLabel":"profile", "#playerNotesLabel":"playerNotes", "#playerActiveLabel":"playerActive", "#savePlayerButton":"playerSave",
      "#staffSectionTitle":"staffInfo", "#staffFormHeading":"addStaff", "#staffNameLabel":"staffName", "#staffRoleLabel":"staffRole",
      "#staffAssignmentLabel":"staffAssignment", "#staffProfileLabel":"profile", "#staffActiveLabel":"staffActive", "#saveStaffButton":"staffSave", "#teamOverviewLabel":"teamOverviewLabel", "#teamDiscordUrlLabel":"teamDiscordLabel", "#seasonTeamsTitle":"seasonTeamsTitle", "#seasonTeamsDesc":"seasonTeamsDesc", "#participationSeasonLabel":"participationSeason", "#saveSeasonTeamsButton":"saveSeasonTeams", "#leagueStaffTitle":"leagueStaffTitle", "#leagueStaffDesc":"leagueStaffDesc", "#leagueStaffFormHeading":"leagueStaffAdd", "#leagueStaffNameLabel":"leagueStaffName", "#leagueStaffRoleLabel":"leagueStaffRole", "#leagueStaffAssignmentLabel":"leagueStaffAssignment", "#leagueStaffSeasonLabel":"leagueStaffSeason", "#leagueStaffProfileLabel":"leagueStaffProfile", "#leagueStaffActiveLabel":"leagueStaffActive", "#saveLeagueStaffButton":"leagueStaffSave", "#cancelLeagueStaffEdit":"leagueStaffCancel"
    };
    Object.entries(sectionMap).forEach(([selector,key]) => {
      const node=document.querySelector(selector);
      if(node && section[key]) node.textContent=section[key];
    });
    const extraSectionMap = {
      "#leagueForm label[for='leagueCountry']":"countryLabel",
      "#leagueForm label[for='leagueTimezone']":"timezoneLabel",
      "#leagueForm label[for='leagueMatchSchedule']":"scheduleLabel",
      "#leagueForm label[for='leagueOwner']":"ownerLabel",
      "#leagueForm label[for='leagueDiscordUrl']":"discordUrlLabel",
      "#leagueForm label[for='leagueDiscordCode']":"discordCodeLabel",
      "#leagueForm > .muted":"regionHelp",
      "#leagueForm > h4":"descriptionHeading",
      ".league-ranking-settings > h4":"rankingHeading",
      ".league-ranking-settings > p":"rankingHelp",
      ".tie-breaker-settings h4":"tieHeading",
      "#leagueOperationsPanel .league-ops-card > h3":"operationRankingHeading",
      "#leagueOperationsPanel .league-ops-card > p":"operationRankingHelp",
      "#refreshLeagueOperations":"leagueOpsRefresh",
      "#closeLeagueOperations":"close"
    };
    Object.entries(extraSectionMap).forEach(([selector,key])=>{
      const node=document.querySelector(selector);
      if(node && section[key]) node.textContent=section[key];
    });
    const sectionPlaceholders = [["#leagueRegion","regionExample"],["#staffRole","staffRolePlaceholder"],["#staffAssignment","staffAssignmentPlaceholder"],["#playerPosition","playerPositionPlaceholder"],["#playerNotes","playerNotesPlaceholder"],["#leagueStaffRole","leagueStaffRolePlaceholder"]];
    sectionPlaceholders.forEach(([selector,key])=>{const node=document.querySelector(selector);if(node&&section[key])node.placeholder=section[key];});
    const headerTables = [
      ["#teamManagementBody","teamHeaders"],["#seasonManagementBody","seasonHeaders"],
      ["#playerManagementBody","playerHeaders"],["#staffManagementBody","staffHeaders"],["#leagueStaffManagementBody","leagueStaffHeaders"]
    ];
    headerTables.forEach(([bodyId,key])=>{
      const body=document.querySelector(bodyId), table=body&&body.closest("table");
      if(table) Array.from(table.querySelectorAll("thead th")).forEach((th,i)=>{if(section[key]?.[i])th.textContent=section[key][i];});
    });

    const set = (selector, key, html = false) => {
      const node = document.querySelector(selector);
      if (node && d[key] !== undefined) html ? node.innerHTML = d[key] : node.textContent = d[key];
    };
    const idMap = {
      "#adminCreatePanel h2":"adminCreateTitle", "#adminCreatePanel .panel-heading .muted":"adminCreateDesc",
      "#closeAdminCreate":"close", "#adminCreateForm label[for='newLoginId']":"loginId",
      "#adminCreateForm label[for='newDisplayName']":"displayName", "#newAdminRolesField legend":"adminRoles",
      "#leagueAssignmentField legend":"assignedLeagues", "#leagueOptions":"loadingLeagues",
      "#createAdminButton":"createAdmin", "#adminCreateResult label[for='setupCodeOutput']":"setupLink",
      "#copySetupCode":"copyLink", "#adminCreateResult .muted":"setupWarning",
      "#adminListPanel h2":"adminListTitle", "#adminListPanel .panel-heading .muted":"adminListDesc",
      "#refreshAdminList":"refresh", "#adminAuditPanel h2":"auditTitle",
      "#adminAuditPanel .panel-heading .muted":"auditDesc", "#auditLogMessage":"auditLoading",
      "label[for='auditKeyword']":"keyword", "#auditKeyword":"actorTarget",
      "label[for='auditActionFilter']":"actionType", "#resetAuditFilters":"reset",
      "#adminAuthAuditPanel h2":"authAuditTitle", "#adminAuthAuditPanel .panel-heading .muted":"authAuditDesc",
      "#authAuditLogMessage":"authAuditLoading", "label[for='authAuditKeyword']":"keyword",
      "#authAuditKeyword":"loginNamePlaceholder", "label[for='authAuditActionFilter']":"eventType",
      "#resetAuthAuditFilters":"reset", "#adminEditPanel h2":"editAdminTitle",
      "#adminEditPanel .panel-heading .muted":"loginIdImmutable", "#closeAdminEdit":"cancel",
      "#adminEditForm label[for='editLoginId']":"loginIdImmutable",
      "#adminEditForm label[for='editDisplayName']":"displayName",
      "#editAdminRolesField legend":"roleHelp", "#editLeagueAssignmentField legend":"leagueAssignmentHelp",
      "#saveAdminEdit":"save", "#leagueForm .league-ranking-settings h4":"rankingSettingsTitle",
      "#leagueForm .league-ranking-settings > .muted":"rankingSettingsHelp",
      "#leagueForm .tie-breaker-settings h4":"tieBreakerTitle",
    };
    Object.entries(idMap).forEach(([selector,key]) => {
      const node=document.querySelector(selector);
      if(!node || d[key]===undefined) return;
      if(selector==="#leagueOptions" || selector==="#editLeagueOptions") return;
      if(node.tagName==="INPUT") node.placeholder=d[key]; else node.textContent=d[key];
    });
    set(".login-intro h1","loginIntroTitle",true);
    set(".login-intro .muted","loginIntroDesc");
    set("#leagueForm > p.muted","regionHelp");
    set("#leagueForm > h4","leagueDescriptions");
    set("#leagueCountry + label","country");
    set("label[for='leagueCountry']","country");
    set("label[for='leagueTimezone']","timezone");
    set("label[for='leagueMatchSchedule']","schedule");
    set("label[for='leagueOwner']","owner");
    set("label[for='leagueDiscordUrl']","discordUrl");
    set("label[for='leagueDiscordCode']","discordCode");
    set("#leagueForm > p.muted:nth-of-type(2)","scheduleHelp");
    set("#leagueOperationsPanel .league-ops-card > h3","rankingSettingsTitle");
    set("#leagueOperationsPanel .league-ops-card > p.muted","operationRankingHelp");
    set("#leagueOperationsPanel .tie-breaker-settings h4","tieBreakerTitle");
    const tableHeaders = [
      ["#adminListBody",["loginIdColumn","displayNameColumn","roleColumn","leagueColumn","statusColumn","actionsColumn"]],
      ["#auditLogBody",["dateTime","actor","action","target","changes"]],
      ["#authAuditLogBody",["dateTime","loginIdColumn","displayNameColumn","roleColumn","event","authMethod"]]
    ];
    tableHeaders.forEach(([bodyId,keys])=>{
      const body=document.querySelector(bodyId);
      const table=body && body.closest("table");
      if(table) Array.from(table.querySelectorAll("thead th")).forEach((th,i)=>{if(d[keys[i]])th.textContent=d[keys[i]];});
    });
    const optionGroups = [
      ["#auditActionFilter", [["","allActions"],["user_created","adminCreated"],["user_updated","adminUpdated"],["user_disabled","accountDisabled"],["user_enabled","accountEnabled"]]],
      ["#authAuditActionFilter", [["","allEvents"],["login","login"],["login_failed","loginFailed"],["logout","logout"],["token_refreshed","tokenRefreshed"],["token_revoked","tokenRevoked"]]]
    ];
    optionGroups.forEach(([selector,items])=>{
      const select=document.querySelector(selector);
      if(select) items.forEach(([value,key])=>{const option=Array.from(select.options).find(o=>o.value===value);if(option&&d[key])option.textContent=d[key];});
    });
    const placeholders = [["#leagueRegion","regionPlaceholder"],["#leagueCountry","countryPlaceholder"],["#leagueTimezone","timezonePlaceholder"],["#leagueOwner","ownerPlaceholder"],["#playerPosition","positionPlaceholder"]];
    placeholders.forEach(([selector,key])=>{const node=document.querySelector(selector);if(node&&d[key])node.placeholder=d[key];});
    // Keep the administrator assignment loading state localized without replacing loaded choices.
    ["#leagueOptions","#editLeagueOptions"].forEach(selector=>{const node=document.querySelector(selector);if(node&&node.childElementCount===0&&node.textContent.includes("読み込"))node.textContent=d.loadingLeagues;});
  }

  function applyLanguage() {
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach(node => {
      const key = node.dataset.i18n;
      const value = t(key);

      if (key === "welcome") {
        node.innerHTML = value;
      } else {
        node.textContent = value;
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(n=>n.placeholder=t(n.dataset.i18nPlaceholder));
    $("languageSelect").value = lang;
    applyLeagueOperationsLanguage();
    applyCommunicationLanguage();
    applySupplementalAdminTranslations();
    applyRankingCategoryLanguage();
    if ($("newsManagementPanel") && !$("newsManagementPanel").hidden) {
      renderNewsTable();
      if ($("newsFormHeading")) $("newsFormHeading").textContent = editingNewsId ? t("newsEdit") : t("newsNew");
      if ($("saveNewsButton")) $("saveNewsButton").textContent = editingNewsId ? t("saveChanges") : t("newsSave");
      if ($("cancelNewsEdit")) $("cancelNewsEdit").textContent = t("newsCancel");
      const categorySelect = $("newsCategorySelect");
      if (categorySelect) {
        const otherOption = Array.from(categorySelect.options).find(option => option.value === "OTHER");
        if (otherOption) otherOption.textContent = t("newsCategoryOther");
      }
    }
    if (client && currentProfile && $("leagueOperationsPanel") && !$("leagueOperationsPanel").hidden) loadLeagueOperationRecords();
    if (client && currentProfile && $("communicationPanel") && !$("communicationPanel").hidden) loadConversations();
  }



  function applyCommunicationLanguage() {
    const ids={closeCommunication:"close",refreshConversations:"refreshConversations",enableCommunicationNotifications:"enableNotifications",newDirectChat:"directChat",newGroupChat:"groupChat",addGroupMember:"addMember",sendMessageButton:"send",communicationNotificationStatus:"notificationsOptional"};
    Object.entries(ids).forEach(([id,key])=>{if($(id))$(id).textContent=t(key);});
    if(!activeConversationId){if($("chatTitle"))$("chatTitle").textContent=t("selectConversation");if($("chatSubtitle"))$("chatSubtitle").textContent=t("messagesAppearHere");}
    else if(activeConversation && $("chatSubtitle")) $("chatSubtitle").textContent = activeConversation.conversation_type === "group" ? t("groupChatLabel") : t("directChatLabel");
    const selectors={"#communicationPanel h2":"commTitle","#communicationPanel .panel-heading .muted":"commDesc","#conversationList .muted":"noConversationsLoaded","#messageList .muted":"selectConversationLeft","#directChatDialog h3":"directChatHeading","label[for='directRecipient']":"recipientAdmin","#cancelDirectChat":"cancel","#createDirectChat":"start","#groupChatDialog h3":"groupChatHeading","label[for='groupTitle']":"groupName","label[for='groupRecipients']":"participants","#groupChatDialog p":"multipleAdmins","#cancelGroupChat":"cancel","#createGroupChat":"create","#addMemberDialog h3":"addGroupMemberHeading","label[for='newGroupMember']":"adminToAdd","#cancelAddMember":"cancel","#confirmAddMember":"add"};
    Object.entries(selectors).forEach(([selector,key])=>{const n=document.querySelector(selector);if(n)n.textContent=t(key);});
    if($("messageInput"))$("messageInput").placeholder=t("messagePlaceholder");if($("groupTitle"))$("groupTitle").placeholder=t("groupNamePlaceholder");
  }

  function applyLeagueOperationsLanguage() {
    const map = {
      leagueOpsTitle:"leagueOpsTitle",leagueOpsDesc:"leagueOpsDesc",leagueSelect:"leagueSelect",
      refreshLeagueOperations:"reload",closeLeagueOperations:"close",teamManagementTitle:"teamManagement",
      seasonManagementTitle:"seasonManagement",teamNameLabel:"teamName",teamShortNameLabel:"shortName",
      teamStatusLabel:"status",teamActionsLabel:"actions",teamFormHeading:"teamNew",
      saveTeamButton:editingTeamId ? "saveChanges" : "teamCreate",cancelTeamEdit:"cancel",
      teamActiveLabel:"activeTeam",seasonCurrentLabel:"currentSeason",seasonPublishedLabel:"publishSeason",seasonArchivedLabel:"seasonArchived",seasonNameLabel:"seasonName",seasonStartDateLabel:"startDate",
      seasonEndDateLabel:"endDate",seasonCurrentLabel:"currentSeason",seasonPublishedLabel:"publishSeason",
      seasonFormHeading:"seasonNew",saveSeasonButton:editingSeasonId ? "saveChanges" : "seasonCreate",
      cancelSeasonEdit:"cancel",rosterStaffTitle:"rosterStaffTitle",rosterStaffDesc:"rosterStaffDesc",
      rosterTeamLabel:"teamSelect",rosterSeasonLabel:"seasonSelect",playerSectionTitle:"players",
      staffSectionTitle:"staff",playerNumberLabel:"jersey",playerNameLabel:"playerName",
      playerPositionLabel:"position",playerNationalityLabel:"nationality",playerBattingLabel:"batting",
      playerThrowingLabel:"throwing",playerProfileLabel:"playerProfile",playerActiveLabel:"playerActive",
      playerFormHeading:editingPlayerId ? "playerEdit" : "playerAdd",
      savePlayerButton:editingPlayerId ? "saveChanges" : "playerCreate",cancelPlayerEdit:"cancel",
      staffNameLabel:"staffName",staffRoleLabel:"staffRole",staffAssignmentLabel:"staffAssignment",
      staffProfileLabel:"staffProfile",staffActiveLabel:"staffActive",
      staffFormHeading:editingStaffId ? "staffEdit" : "staffAdd",
      saveStaffButton:editingStaffId ? "saveChanges" : "staffCreate",cancelStaffEdit:"cancel"
    };
    for (const [id,key] of Object.entries(map)) { const node=$(id); if(node) node.textContent=t(key); }
    const placeholders={playerPosition:"positionPlaceholder",staffRole:"managerPlaceholder",staffAssignment:"assignmentPlaceholder"};
    for(const [id,key] of Object.entries(placeholders)){const node=$(id);if(node)node.placeholder=t(key);}
    const batting=$("playerBatting"), throwing=$("playerThrowing");
    if(batting){const values=[["","unsetOption"],["R","right"],["L","left"],["S","switch"]];Array.from(batting.options).forEach((o,i)=>{if(values[i])o.textContent=t(values[i][1]);});}
    if(throwing){const values=[["","unsetOption"],["R","right"],["L","left"]];Array.from(throwing.options).forEach((o,i)=>{if(values[i])o.textContent=t(values[i][1]);});}
    const tableHeaders={
      teamManagementBody:["teamName","shortName","status","actions"],
      seasonManagementBody:["seasonName","seasonPeriod","current","published","archived","actions"],
      playerManagementBody:["jersey","playerName","position","status","actions"],
      staffManagementBody:["staffName","staffRole","staffAssignment","status","actions"]
    };
    for(const [bodyId,keys] of Object.entries(tableHeaders)){const body=$(bodyId);const head=body?.closest("table")?.querySelector("thead");if(head)Array.from(head.querySelectorAll("th")).forEach((th,i)=>{if(keys[i])th.textContent=t(keys[i]);});}
  }

  function showMessage(message) {
    $("loginMessage").textContent = message;
  }

  function showLoginCooldown(seconds) {
    const button = $("loginButton");
    const duration = Math.max(1, Math.ceil(Number(seconds) || 60));
    loginCooldownUntil = Date.now() + duration * 1000;

    if (loginCooldownInterval !== null) {
      window.clearInterval(loginCooldownInterval);
    }

    const updateCountdown = () => {
      const remaining = Math.max(
        0,
        Math.ceil((loginCooldownUntil - Date.now()) / 1000)
      );

      if (remaining <= 0) {
        window.clearInterval(loginCooldownInterval);
        loginCooldownInterval = null;
        loginCooldownUntil = 0;
        button.disabled = false;
        showMessage(t("loginCooldownEnded"));
        return;
      }

      button.disabled = true;
      showMessage(t("loginRateLimited").replace("{seconds}", String(remaining)));
    };

    updateCountdown();
    loginCooldownInterval = window.setInterval(updateCountdown, 1000);
  }


  function showLogin() {
    stopCommunicationPolling();
    $("accountPanel").hidden = true;
    $("loginView").hidden = false;
    $("dashboardView").hidden = true;
  }


  function showDashboard(profile, user) {
    // 初回ログイン時だけ管理モジュールを閉じる。定期的な権限再確認では
    // 開いている管理画面を維持する。
    if ($("dashboardView").hidden) {
      hideAdminPanels();
      hideAllAdminModulePanels();
    }
    currentProfile = profile;
    currentLoginId = user?.email || "";

    const roles = getAdminRoles(profile);

    $("loginView").hidden = true;
    $("dashboardView").hidden = false;

    const displayName =
      profile.display_name || user.email || "Administrator";

    $("userName").textContent = displayName;

    $("userInitial").textContent =
      displayName.trim().charAt(0).toUpperCase();

    $("userRole").textContent = formatAdminRoles(roles);

    $("accountLoginId").textContent = currentLoginId || "—";
    $("assignedScope").textContent =
      roles.includes("super_admin")
        ? "GLOBAL ACCESS"
        : roles.includes("league_admin")
          ? "LEAGUE ADMIN"
          : "AHBA";

    $("adminAccountsCard").hidden = !roles.includes("super_admin");
    $("superAdminLoginIdPanel").hidden = !roles.includes("super_admin");
    $("globalPlayersCard").hidden = !(roles.includes("super_admin") || roles.includes("ahba_admin") || roles.includes("league_admin"));
    $("overviewCard").hidden = !(roles.includes("super_admin") || roles.includes("ahba_admin"));
    $("newsManagementCard").hidden = !(roles.includes("super_admin") || roles.includes("ahba_admin"));
    loadGlobalPlayers();
  }

  async function loadAdminList() {
    const message = $("adminListMessage");
    const body = $("adminListBody");

    message.textContent = art("adminLoading");
    body.replaceChildren();

    try {
      const { data, error } = await client.functions.invoke(
        "admin-list-users",
        { body: {} }
      );

      if (error || !data?.success) {
        throw new Error(
          data?.error || error?.message || art("adminLoadError")
        );
      }

      const admins = data.admins || [];
      const adminIds = admins.map(admin => admin.id).filter(Boolean);
      const [profileResult, playerResult] = await Promise.all([
        adminIds.length ? client.from("profiles").select("id,player_id").in("id", adminIds) : Promise.resolve({data:[],error:null}),
        client.from("players").select("id,display_name,is_active,merged_into_player_id").order("display_name")
      ]);
      if (profileResult.error || playerResult.error) throw (profileResult.error || playerResult.error);
      const adminPlayerLinks = profileResult.data || [];
      const adminPlayerMap = new Map(adminPlayerLinks.map(row => [row.id, row.player_id]));
      const linkedPlayerOwners = new Map(adminPlayerLinks.filter(row => row.player_id).map(row => [row.player_id, row.id]));
      const adminPlayers = playerResult.data || [];

      if (admins.length === 0) {
        message.textContent = art("noAdmins");
        return;
      }

      for (const admin of admins) {
        const tr = document.createElement("tr");

        const values = [
          admin.login_id || art("unavailable"),
          admin.display_name || "—",
          formatAdminRoles(getAdminRoles(admin)),
          (admin.leagues || [])
            .map(league => league.short_name || league.name)
            .join(", ") || "—",
          admin.is_active ? t("active") : t("suspended")
        ];

        for (const value of values) {
          const td = document.createElement("td");
          td.textContent = value;
          tr.appendChild(td);
        }

        const statusCell = tr.children[4];
        statusCell.className = admin.is_active
          ? "admin-status-active"
          : "admin-status-inactive";

        const mappingCell = document.createElement("td");
        const playerSelect = document.createElement("select");
        playerSelect.className = "admin-inline-player-link";
        const noLink = document.createElement("option"); noLink.value = ""; noLink.textContent = "紐付けなし"; playerSelect.appendChild(noLink);
        const currentPlayerId = adminPlayerMap.get(admin.id) || "";
        for (const player of adminPlayers) {
          const owner = linkedPlayerOwners.get(player.id);
          if ((!player.is_active || player.merged_into_player_id) && owner !== admin.id) continue;
          const option = document.createElement("option"); option.value = player.id;
          option.textContent = player.display_name + "（" + player.id.slice(0,8) + "）";
          if (owner && owner !== admin.id) { option.disabled = true; option.textContent += "（他Adminに紐付け済み）"; }
          playerSelect.appendChild(option);
        }
        playerSelect.value = currentPlayerId;
        const savePlayerLink = document.createElement("button"); savePlayerLink.type = "button"; savePlayerLink.className = "outline-button"; savePlayerLink.textContent = "保存"; savePlayerLink.style.marginLeft = "6px";
        savePlayerLink.addEventListener("click", async () => {
          savePlayerLink.disabled = true;
          try {
            const {error} = await client.from("profiles").update({player_id: playerSelect.value || null}).eq("id", admin.id);
            if (error) throw error;
            await loadAdminList();
          } catch (error) { alert("Admin IDとPlayer IDを紐付けできませんでした: " + error.message); savePlayerLink.disabled = false; }
        });
        mappingCell.append(playerSelect, savePlayerLink);
        tr.appendChild(mappingCell);

        const actionCell = document.createElement("td");

        // 編集ボタン
        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.className = "outline-button";
        editButton.textContent = t("edit");
        editButton.addEventListener("click", () => openAdminEdit(admin));

        actionCell.appendChild(editButton);

        // SUPER ADMINによるパスワード再設定コード発行
        const recoveryButton = document.createElement("button");
        recoveryButton.type = "button";
        recoveryButton.className = "outline-button";
        recoveryButton.style.marginLeft = "6px";
        recoveryButton.textContent = t("issueRecoveryLink");
        recoveryButton.disabled = !admin.is_active;
        recoveryButton.addEventListener("click", async () => {
          const targetLabel = admin.display_name || admin.login_id || art("adminLabel");
          if (!window.confirm(targetLabel + t("recoveryLinkConfirm"))) return;
          recoveryButton.disabled = true;
          recoveryButton.textContent = t("issuingRecoveryLink");
          try {
            const { data, error } = await client.functions.invoke(
              "admin-generate-recovery",
              { body: { user_id: admin.id } }
            );
            if (error || !data?.success || !data?.recovery_code) {
              throw new Error(data?.error || error?.message || t("recoveryLinkFailed"));
            }
            $("adminRecoveryResultTitle").textContent = t("issueRecoveryLink");
            $("adminRecoveryResultText").textContent =
              (data.display_name || targetLabel) + " / " + data.login_id + " — " + t("recoveryLinkIssued");
            $("adminRecoveryCodeOutput").value = data.recovery_code;
            $("adminRecoveryResult").hidden = false;
            $("adminRecoveryResult").scrollIntoView({ behavior: "smooth", block: "nearest" });
          } catch (error) {
            console.error("Admin recovery link error:", error);
            alert(error.message || t("recoveryLinkFailed"));
          } finally {
            recoveryButton.disabled = !admin.is_active;
            recoveryButton.textContent = t("issueRecoveryLink");
          }
        });
        actionCell.appendChild(recoveryButton);

        // 有効・停止切り替えボタン
        const statusButton = document.createElement("button");
        statusButton.type = "button";
        statusButton.className = "outline-button";
        statusButton.style.marginLeft = "6px";
        statusButton.textContent = admin.is_active ? art("stop") : art("enable");

        // 自分自身は変更不可。SUPER ADMINの停止も不可。
        const adminRoles = getAdminRoles(admin);

        statusButton.disabled =
          admin.id === currentProfile.id ||
          (adminRoles.includes("super_admin") && admin.is_active);

        statusButton.addEventListener("click", async () => {
          const nextStatus = !admin.is_active;
          const actionName = nextStatus ? art("enable") : art("stop");

          if (!window.confirm(
            `${admin.display_name || admin.login_id}${nextStatus ? art("statusConfirmEnable") : art("statusConfirmStop")}`
          )) {
            return;
          }

          statusButton.disabled = true;
          statusButton.textContent = art("processing");

          try {
            const { data, error } =
              await client.functions.invoke("admin-set-user-status", {
                body: {
                  user_id: admin.id,
                  is_active: nextStatus
                }
              });

            if (error || !data?.success) {
              throw new Error(
                data?.error || error?.message || art("statusChangeFailed")
              );
            }

            await loadAdminList();

          } catch (error) {
            console.error("Admin status update error:", error);
            alert(error.message || art("statusCouldNot"));
            statusButton.disabled = false;
            statusButton.textContent = admin.is_active ? art("stop") : art("enable");
          }
        });

        actionCell.appendChild(statusButton);
        tr.appendChild(actionCell);
        body.appendChild(tr);
      }

      message.textContent = art("accountCount", { count: admins.length });
    } catch (error) {
      console.error("Admin list error:", error);
      message.textContent =
        art("adminListError");
    }
  }


  let auditLogs = [];

  function renderAuditLogs() {
    const body = $("auditLogBody");
    const message = $("auditLogMessage");

    const keyword = $("auditKeyword").value.trim().toLowerCase();
    const action = $("auditActionFilter").value;
    const dateFrom = $("auditDateFrom").value;
    const dateTo = $("auditDateTo").value;

    const actionNames = {
      user_created: art("actionCreated"),
      user_updated: art("actionUpdated"),
      user_disabled: art("actionDisabled"),
      user_enabled: art("actionEnabled"),
      password_recovery_code_generated: art("recoveryGenerated"),
      password_changed: art("passwordChanged")
    };

    const filteredLogs = auditLogs.filter(log => {
      const actor = (log.actor_display_name || art("unknown")).toLowerCase();
      const target = (log.target_display_name || art("unknown")).toLowerCase();

      const matchesKeyword =
        !keyword ||
        actor.includes(keyword) ||
        target.includes(keyword);

      const matchesAction = !action || log.action === action;

      const date = new Date(log.created_at);
      const localDate = [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, "0"),
        String(date.getDate()).padStart(2, "0")
      ].join("-");

      const matchesFrom = !dateFrom || localDate >= dateFrom;
      const matchesTo = !dateTo || localDate <= dateTo;

      return matchesKeyword && matchesAction && matchesFrom && matchesTo;
    });

    body.replaceChildren();

    for (const log of filteredLogs) {
      const tr = document.createElement("tr");
      const dateText = new Date(log.created_at).toLocaleString(({ja:"ja-JP",en:"en-US",ko:"ko-KR",zh:"zh-TW"})[lang] || "ja-JP");

      let details = "";

      if (log.action === "user_updated") {
        const oldData = log.details?.previous || {};
        const newData = log.details?.new || {};

        details =
          `表示名: ${oldData.display_name || "—"} → ${newData.display_name || "—"} / ` +
          `権限: ${oldData.role || "—"} → ${newData.role || "—"} / ` +
          `リーグ: ${(oldData.league_ids || []).join(", ") || art("noValue")} → ` +
          `${(newData.league_ids || []).join(", ") || art("noValue")}`;
      } else if (log.action === "user_created") {
        details =
          `表示名: ${log.details?.target_display_name || "—"} / ` +
          `権限: ${log.details?.target_role || "—"} / ` +
          `リーグ: ${(log.details?.league_ids || []).join(", ") || art("noValue")}`;
      } else if (
        log.action === "user_disabled" ||
        log.action === "user_enabled"
      ) {
        details =
          `状態: ${log.details?.previous_is_active ? t("active") : art("stop")} → ` +
          `${log.details?.new_is_active ? t("active") : art("stop")}`;
      }

      const values = [
        dateText,
        log.actor_display_name || art("unknown"),
        actionNames[log.action] || log.action,
        log.target_display_name || art("unknown"),
        details
      ];

      for (const value of values) {
        const td = document.createElement("td");
        td.textContent = value;
        tr.appendChild(td);
      }

      body.appendChild(tr);
    }

    message.textContent =
      art("recordsCount", { shown: filteredLogs.length, total: auditLogs.length });

    if (filteredLogs.length === 0) {
      message.textContent = art("noAuditMatches");
    }
  }

  async function loadAuditLogs() {
    const message = $("auditLogMessage");

    message.textContent = art("auditLoading");
    $("auditLogBody").replaceChildren();

    try {
      const { data, error } =
        await client.functions.invoke("admin-list-audit-logs", {
          body: {}
        });

      if (error || !data?.success) {
        throw new Error(
          data?.error || error?.message || art("activityFetchError")
        );
      }

      auditLogs = data.logs || [];
      renderAuditLogs();

    } catch (error) {
      console.error("Audit log error:", error);
      message.textContent = art("auditLoadError");
    }
  }

  let authAuditLogs = [];

  function renderAuthAuditLogs() {
    const body = $("authAuditLogBody");
    const message = $("authAuditLogMessage");

    const keyword = $("authAuditKeyword").value.trim().toLowerCase();
    const action = $("authAuditActionFilter").value;
    const dateFrom = $("authAuditDateFrom").value;
    const dateTo = $("authAuditDateTo").value;

    const actionNames = {
      login: art("authLogin"),
      login_failed: art("authLoginFailed"),
      logout: art("authLogout"),
      token_refreshed: art("authTokenRefreshed"),
      token_revoked: art("authTokenRevoked")
    };

    // 検索条件による絞り込み
    const filteredLogs = authAuditLogs.filter(log => {
      const loginId = (log.actor_username || "").toLowerCase();
      const displayName = (log.actor_display_name || "").toLowerCase();

      const matchesKeyword =
        !keyword ||
        loginId.includes(keyword) ||
        displayName.includes(keyword);

      const matchesAction =
        !action || log.action === action;

      const date = new Date(log.created_at);

      const localDate = [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, "0"),
        String(date.getDate()).padStart(2, "0")
      ].join("-");

      const matchesFrom = !dateFrom || localDate >= dateFrom;
      const matchesTo = !dateTo || localDate <= dateTo;

      return (
        matchesKeyword &&
        matchesAction &&
        matchesFrom &&
        matchesTo
      );
    });

    body.replaceChildren();

    // 履歴表示
    for (const log of filteredLogs) {
      const tr = document.createElement("tr");

      const values = [
        new Date(log.created_at).toLocaleString(({ja:"ja-JP",en:"en-US",ko:"ko-KR",zh:"zh-TW"})[lang] || "ja-JP"),
        log.actor_username || art("unknown"),
        log.actor_display_name || art("unknown"),
        (log.actor_role || art("unknown")).replaceAll("_", " ").toUpperCase(),
        actionNames[log.action] || log.action || "不明",
        log.provider || art("unknown")
      ];

      for (const value of values) {
        const td = document.createElement("td");
        td.textContent = value;
        tr.appendChild(td);
      }

      body.appendChild(tr);
    }

    // 不審なログイン試行の検出
    // 直近5分以内に同じIDで5回以上失敗した場合
    const now = Date.now();
    const fiveMinutes = 5 * 60 * 1000;

    const recentFailures = authAuditLogs.filter(log => {
      if (
        log.action !== "login_failed" ||
        !log.actor_username
      ) {
        return false;
      }

      const time = new Date(log.created_at).getTime();

      return (
        Number.isFinite(time) &&
        time >= now - fiveMinutes &&
        time <= now
      );
    });

    const failureCounts = new Map();

    for (const log of recentFailures) {
      const loginId = log.actor_username;

      failureCounts.set(
        loginId,
        (failureCounts.get(loginId) || 0) + 1
      );
    }

    const suspiciousAttempts = [...failureCounts.entries()]
      .filter(([, count]) => count >= 5);

    message.classList.toggle(
      "auth-warning",
      suspiciousAttempts.length > 0
    );

    const countText = filteredLogs.length === 0
      ? art("noAuthMatches")
      : art("recordsCount", { shown: filteredLogs.length, total: authAuditLogs.length });

    if (suspiciousAttempts.length > 0) {
      const warningText = suspiciousAttempts
        .map(([loginId, count]) => `${loginId}（${art("failureCount", { count })}）`)
        .join(" / ");

      message.textContent =
        `${countText} ｜ ⚠ 不審なログイン試行：直近5分以内に5回以上の失敗（${warningText}）`;
    } else {
      message.textContent = countText;
    }
  }

  async function loadAuthAuditLogs() {
    const message = $("authAuditLogMessage");

    message.textContent = art("authLoading");
    $("authAuditLogBody").replaceChildren();

    try {
      const { data, error } =
        await client.functions.invoke("admin-list-auth-logs", {
          body: {}
        });

      if (error || !data?.success) {
        throw new Error(
          data?.error || error?.message || art("activityFetchError")
        );
      }

      authAuditLogs = data.logs || [];
      renderAuthAuditLogs();

    } catch (error) {
      console.error("Auth audit log error:", error);
      message.textContent = art("authLoadError");
    }
  }

// ======================================
// AHBA COMMUNICATION
// ======================================

let communicationAdmins = [];
let communicationConversations = [];
let activeConversationId = null;
let activeConversation = null;
let communicationPollTimer = null;
let communicationNotificationSnapshotReady = false;
const lastKnownMessageIds = new Map();

async function communicationRequest(action, params = {}) {
  const { data, error } = await client.functions.invoke(
    "communication-api",
    {
      body: {
        action,
        ...params
      }
    }
  );

  if (error || !data?.success) {
    throw new Error(
      data?.error || error?.message || t("communicationFailed")
    );
  }

  return data;
}

function communicationStatus(message) {
  $("communicationMessage").textContent = message;
}

function getConversationMembers(conversation) {
  return conversation.members || [];
}

function getMemberName(member) {
  return (
    member.display_name ||
    member.profile?.display_name ||
    member.user?.display_name ||
    t("adminFallback")
  );
}

function getConversationTitle(conversation) {
  if (conversation.title) return conversation.title;

  const otherMembers = getConversationMembers(conversation)
    .filter(member =>
      (member.user_id || member.id) !== currentProfile.id
    );

  return otherMembers.map(getMemberName).join("、") ||
    t("directChatLabel");
}

function fillAdminSelect(selectId, excludeIds = []) {
  const select = $(selectId);
  select.replaceChildren();

  const available = communicationAdmins.filter(admin =>
    admin.id !== currentProfile.id &&
    !excludeIds.includes(admin.id)
  );

  for (const admin of available) {
    const option = document.createElement("option");
    option.value = admin.id;
    option.textContent =
      `${admin.display_name} (${admin.role.replaceAll("_", " ")})`;
    select.appendChild(option);
  }
}

async function loadCommunicationAdmins() {
  const data = await communicationRequest("list_admins");

  communicationAdmins = data.admins || [];

  fillAdminSelect("directRecipient");
  fillAdminSelect("groupRecipients");
}


async function loadConversations({ checkNotifications = false } = {}) {
  const list = $("conversationList");
  list.replaceChildren();

  const previousMessageIds = new Map(lastKnownMessageIds);
  const data = await communicationRequest("list_conversations");

  communicationConversations = data.conversations || [];

  for (const conversation of communicationConversations) {
    const latest =
      conversation.latest_message ||
      conversation.last_message ||
      null;

    if (latest?.id) {
      const previousId = previousMessageIds.get(conversation.id);

      if (
        checkNotifications &&
        communicationNotificationSnapshotReady &&
        previousId &&
        previousId !== latest.id &&
        latest.sender_id !== currentProfile.id
      ) {
        showCommunicationNotification(conversation, latest);
      }

      lastKnownMessageIds.set(conversation.id, latest.id);
    }
  }

  communicationNotificationSnapshotReady = true;

  if (communicationConversations.length === 0) {
    const empty = document.createElement("p");
    empty.className = "muted";
    empty.textContent = t("noConversations");
    list.appendChild(empty);
    return;
  }

  for (const conversation of communicationConversations) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "conversation-item";

    if (conversation.id === activeConversationId) {
      button.classList.add("active");
    }

    const heading = document.createElement("span");
    heading.className = "conversation-heading";

    const title = document.createElement("strong");
    title.textContent = getConversationTitle(conversation);
    heading.appendChild(title);

    const unreadCount = Number(conversation.unread_count || 0);

    if (unreadCount > 0) {
      const badge = document.createElement("span");
      badge.className = "conversation-unread-badge";
      badge.textContent = unreadCount > 99 ? "99+" : String(unreadCount);
      heading.appendChild(badge);
    }

    const preview = document.createElement("small");
    const latest =
      conversation.latest_message ||
      conversation.last_message ||
      null;

    preview.textContent = latest?.body || (
      conversation.conversation_type === "group"
        ? t("groupChatLabel")
        : t("directChatLabel")
    );

    button.append(heading, preview);

    button.addEventListener("click", () => {
      openCommunicationConversation(conversation.id);
    });

    list.appendChild(button);
  }
}

function showCommunicationNotification(conversation, message) {
  if (
    !("Notification" in window) ||
    Notification.permission !== "granted"
  ) {
    return;
  }

  const panelIsOpen = !$("communicationPanel").hidden;

  const isViewingThisConversation =
    panelIsOpen &&
    !document.hidden &&
    activeConversationId === conversation.id;

  if (isViewingThisConversation) {
    return;
  }

  const senderName =
    communicationAdmins.find(
      admin => admin.id === message.sender_id
    )?.display_name || t("adminFallback");

  const body = String(message.body || art("newMessage"));

  const notification = new Notification(
    art("newMessageTitle", { title: getConversationTitle(conversation) }),
    {
      body: `${senderName}: ${body.slice(0, 120)}`,
      tag: `ahba-communication-${conversation.id}`
    }
  );

  notification.onclick = () => {
    window.focus();

    openCommunication().then(() =>
      openCommunicationConversation(conversation.id)
    );

    notification.close();
  };
}

async function requestCommunicationNotifications() {
  const status = $("communicationNotificationStatus");
  const button = $("enableCommunicationNotifications");

  if (!("Notification" in window)) {
    status.textContent = t("notificationsUnsupported");
    return;
  }

  if (Notification.permission === "granted") {
    status.textContent = t("notificationsEnabled");
    button.textContent = t("notificationsEnabledButton");
    return;
  }

  if (Notification.permission === "denied") {
    status.textContent =
      t("notificationsBlocked");
    return;
  }

  try {
    const permission = await Notification.requestPermission();

    if (permission === "granted") {
      status.textContent = t("notificationsTurnedOn");
      button.textContent = t("notificationsEnabledButton");
    } else {
      status.textContent = t("notificationsNotAllowed");
    }
  } catch (error) {
    console.error("Notification permission error:", error);
    status.textContent = t("notificationsFailed");
  }
}

function startCommunicationPolling() {
  if (communicationPollTimer !== null) return;

  communicationPollTimer = window.setInterval(async () => {
    try {
      await loadConversations({ checkNotifications: true });

      if (
        activeConversationId &&
        !document.hidden &&
        !$("communicationPanel").hidden
      ) {
        await loadMessages(activeConversationId);

        await communicationRequest("mark_read", {
          conversation_id: activeConversationId
        });

        await loadConversations();
      }
    } catch (error) {
      console.error("Communication polling error:", error);
    }
  }, 30000);
}

function stopCommunicationPolling() {
  if (communicationPollTimer !== null) {
    window.clearInterval(communicationPollTimer);
    communicationPollTimer = null;
  }

  communicationNotificationSnapshotReady = false;
  lastKnownMessageIds.clear();
}

async function openCommunicationConversation(conversationId) {
  try {
    communicationStatus(t("loadingMessages"));

    activeConversationId = conversationId;

    activeConversation =
      communicationConversations.find(item => item.id === conversationId);

    if (!activeConversation) {
      throw new Error(t("conversationNotFound"));
    }

    $("chatTitle").textContent =
      getConversationTitle(activeConversation);

    $("chatSubtitle").textContent =
      activeConversation.conversation_type === "group"
        ? t("groupChatLabel")
        : t("directChatLabel");

    const isGroup =
      activeConversation.conversation_type === "group";

    const isOwner =
      activeConversation.created_by === currentProfile.id;

    $("addGroupMember").hidden = !(isGroup && isOwner);
    $("messageInput").disabled = false;
    $("sendMessageButton").disabled = false;

    await loadMessages(conversationId);
    await communicationRequest("mark_read", {
      conversation_id: conversationId
    });

    await loadConversations();

    communicationStatus("");

  } catch (error) {
    console.error("Open conversation error:", error);
    communicationStatus(error.message);
  }
}

async function loadMessages(conversationId) {
  const list = $("messageList");
  list.replaceChildren();

  const data = await communicationRequest("list_messages", {
    conversation_id: conversationId
  });

  const messages = data.messages || [];

  if (messages.length === 0) {
    const empty = document.createElement("p");
    empty.className = "muted";
    empty.textContent = t("noMessages");
    list.appendChild(empty);
    return;
  }

  for (const message of messages) {
    const item = document.createElement("div");

    const mine = message.sender_id === currentProfile.id;
    item.className = mine
      ? "message-item mine"
      : "message-item";

    const sender = document.createElement("div");
    sender.className = "message-meta";

    const senderName =
      message.sender?.display_name ||
      message.sender_display_name ||
      (mine ? currentProfile.display_name : t("adminFallback"));

    sender.textContent = senderName;

    const bubble = document.createElement("div");
    bubble.className = "message-bubble";
    bubble.textContent = message.body;

    const time = document.createElement("div");
    time.className = "message-time";
    time.textContent =
      new Date(message.created_at).toLocaleString(lang === "zh" ? "zh-TW" : lang === "ko" ? "ko-KR" : lang === "en" ? "en-US" : "ja-JP");

    item.append(sender, bubble, time);
    list.appendChild(item);
  }

  list.scrollTop = list.scrollHeight;
}

async function startDirectChat() {
  const recipientId = $("directRecipient").value;

  if (!recipientId) {
    communicationStatus(t("selectRecipient"));
    return;
  }

  try {
    await communicationRequest("create_direct", {
      target_user_id: recipientId
    });

    $("directChatDialog").hidden = true;

    await loadConversations();

    const conversation = communicationConversations.find(item =>
      item.conversation_type === "direct" &&
      getConversationMembers(item).some(member =>
        (member.user_id || member.id) === recipientId
      )
    );

    if (conversation) {
      await openCommunicationConversation(conversation.id);
    }

    communicationStatus(t("directReady"));

  } catch (error) {
    communicationStatus(error.message);
  }
}

async function startGroupChat() {
  const title = $("groupTitle").value.trim();

  const memberIds = Array.from(
    $("groupRecipients").selectedOptions
  ).map(option => option.value);

  if (!title) {
    communicationStatus(t("enterGroupName"));
    return;
  }

  if (memberIds.length < 1) {
    communicationStatus(t("selectOneMember"));
    return;
  }

  try {
    const data = await communicationRequest("create_group", {
      title,
      member_ids: memberIds
    });

    $("groupChatDialog").hidden = true;
    $("groupTitle").value = "";

    await loadConversations();

    const conversationId =
      data.conversation?.id ||
      data.conversation_id;

    if (conversationId) {
      await openCommunicationConversation(conversationId);
    }

    communicationStatus(t("groupCreated"));

  } catch (error) {
    communicationStatus(error.message);
  }
}

async function sendCommunicationMessage(event) {
  event.preventDefault();

  if (!activeConversationId) return;

  const input = $("messageInput");
  const body = input.value.trim();

  if (!body) return;

  const button = $("sendMessageButton");
  button.disabled = true;

  try {
    await communicationRequest("send_message", {
      conversation_id: activeConversationId,
      body
    });

    input.value = "";

    await loadMessages(activeConversationId);
    await loadConversations();

    communicationStatus("");

  } catch (error) {
    communicationStatus(error.message);

  } finally {
    button.disabled = false;
  }
}

async function addCommunicationMember() {
  if (!activeConversationId) return;

  const memberId = $("newGroupMember").value;

  if (!memberId) {
    communicationStatus(t("selectAdminToAdd"));
    return;
  }

  try {
    await communicationRequest("add_member", {
      conversation_id: activeConversationId,
      target_user_id: memberId
    });

    $("addMemberDialog").hidden = true;

    await loadConversations();
    await openCommunicationConversation(activeConversationId);

    communicationStatus(t("memberAdded"));

  } catch (error) {
    communicationStatus(error.message);
  }
}

async function openCommunication() {
  $("communicationPanel").hidden = false;
  $("adminListPanel").hidden = true;
  $("adminCreatePanel").hidden = true;
  $("adminAuditPanel").hidden = true;
  $("adminAuthAuditPanel").hidden = true;
  $("adminEditPanel").hidden = true;

  $("moduleNotice").hidden = true;

  try {
    communicationStatus(t("connecting"));

    await loadCommunicationAdmins();
    await loadConversations();
    startCommunicationPolling();

    const notificationButton = $("enableCommunicationNotifications");
    const notificationStatus = $("communicationNotificationStatus");

    if ("Notification" in window && Notification.permission === "granted") {
      notificationButton.textContent = t("notificationsEnabledButton");
      notificationStatus.textContent = t("notificationsEnabled");
    } else if ("Notification" in window && Notification.permission === "denied") {
      notificationStatus.textContent =
        t("notificationsBlocked");
    }

    communicationStatus("");


  } catch (error) {
    console.error("Communication initialization error:", error);
    communicationStatus(error.message);
  }

  $("communicationPanel").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}
  
      async function loadLeagueOptions() {
    const createContainer = $("leagueOptions");
    const editContainer = $("editLeagueOptions");
    if (!createContainer || !editContainer) return;

    createContainer.textContent = t("leagueLoading");
    editContainer.textContent = t("leagueLoading");

    try {
      const { data: leagues, error } = await client
        .from("leagues")
        .select("id, name, short_name, status")
        .order("name", { ascending: true });

      if (error) throw error;

      const renderOptions = (container, inputName) => {
        container.replaceChildren();
        if (!leagues || leagues.length === 0) {
          container.textContent = t("leagueNoRecords");
          return;
        }

        for (const league of leagues) {
          const label = document.createElement("label");
          const input = document.createElement("input");
          input.type = "checkbox";
          input.name = inputName;
          input.value = league.id;
          const name = league.short_name || league.name || league.id;
          label.append(input, document.createTextNode(" " + name));
          container.appendChild(label);
        }
      };

      renderOptions(createContainer, "leagueIds");
      renderOptions(editContainer, "editLeagueIds");
    } catch (error) {
      console.error("League options error:", error);
      createContainer.textContent = art("leagueLoadError");
      editContainer.textContent = art("leagueLoadError");
    }
  }

  function openAdminEdit(admin) {
    const roles = getAdminRoles(admin);

    $("editAdminUserId").value = admin.id;
    $("editLoginId").value = admin.login_id || "";
    $("editDisplayName").value = admin.display_name || "";

    document.querySelectorAll('input[name="editAdminRoles"]')
      .forEach(input => {
        input.checked = roles.includes(input.value);
        input.disabled = admin.id === currentProfile.id;
      });

    document.querySelectorAll('input[name="editLeagueIds"]')
      .forEach(input => {
        input.checked = (admin.leagues || []).some(
          league => league.id === input.value
        );
      });

    const isLeagueAdmin = roles.includes("league_admin");

    $("editLeagueAssignmentField").disabled = !isLeagueAdmin;

    if (!isLeagueAdmin) {
      document.querySelectorAll('input[name="editLeagueIds"]')
        .forEach(input => input.checked = false);
    }

    $("adminEditMessage").textContent = "";
    $("adminEditPanel").hidden = false;

    $("adminEditPanel").scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }
  

  // ======================================
  // LEAGUE MANAGEMENT (SUPER ADMIN)
  // ======================================

  let editingLeagueId = null;

  let newsManagedLeagueIds = [];
  function hasGlobalNewsPermission() {
    const roles = getAdminRoles(currentProfile);
    return roles.includes("super_admin") || roles.includes("ahba_admin");
  }
  function canManageNews() {
    return hasGlobalNewsPermission() ||
      (getAdminRoles(currentProfile).includes("league_admin") && newsManagedLeagueIds.length > 0);
  }

  function canManageLeagueDirectory() {
    return getAdminRoles(currentProfile).includes("super_admin");
  }

  let assignedLeagueIds = [];
  function canEditLeagueDetails(leagueId) {
    const roles = getAdminRoles(currentProfile);
    return roles.includes("super_admin") || (roles.includes("league_admin") && assignedLeagueIds.includes(leagueId));
  }

  function setLeagueMessage(message, isError = false) {
    const node = $("leagueManagementMessage");
    if (node) { node.textContent = message; node.dataset.state = isError ? "error" : "normal"; }
    if (getAdminRoles(currentProfile).includes("league_admin")) operationMessage(message, isError);
  }

  function resetLeagueForm() {
    editingLeagueId = null;
    $("leagueForm").reset();
    $("leagueId").disabled = false;
    $("leagueFormHeading").textContent = t("leagueNewHeading");
    $("saveLeagueButton").textContent = t("leagueCreate");
    $("cancelLeagueEdit").hidden = true;
  }

  function editLeagueRecord(league) {
    editingLeagueId = league.id;
    $("leagueId").value = league.id;
    $("leagueId").disabled = true;
    $("leagueName").value = league.name || "";
    $("leagueShortName").value = league.short_name || "";
    $("leagueRegion").value = league.region || "";
    const publicInfo = league.public_info && typeof league.public_info === "object" ? league.public_info : {};
    const localizedDescription = publicInfo.description && typeof publicInfo.description === "object"
      ? publicInfo.description
      : { ja: typeof league.description === "string" ? league.description : "" };
    $("leagueDescriptionJa").value = localizedDescription.ja || "";
    $("leagueDescriptionKo").value = localizedDescription.ko || "";
    $("leagueDescriptionEn").value = localizedDescription.en || "";
    $("leagueDescriptionZh").value = localizedDescription.zh || "";
    $("leagueCountry").value = publicInfo.country || "";
    $("leagueTimezone").value = publicInfo.timezone || "";
    $("leagueMatchSchedule").value = Array.isArray(publicInfo.matchSchedule)
      ? publicInfo.matchSchedule.map(item => item.day + " " + item.time).join("\n")
      : "";
    $("leagueOwner").value = publicInfo.owner || "";
    $("leagueWebsiteUrl").value = publicInfo.websiteUrl || publicInfo.website_url || "";
    $("leagueDiscordUrl").value = publicInfo.discord?.url || "";
    $("leagueDiscordCode").value = publicInfo.robloxLeagueServerCode || publicInfo.discord?.code || "";
    $("leagueRobloxCommunityUrl").value = publicInfo.robloxCommunity?.url || "";
    $("leagueStatus").value = league.status || "preparing";
    $("leaguePublished").checked = Boolean(league.is_published);
    $("leagueRankingMethod").value = league.ranking_method || "win_pct";
    $("leagueWinPoints").value = String(league.win_points ?? 3);
    $("leagueDrawPoints").value = String(league.draw_points ?? 1);
    $("leagueLossPoints").value = String(league.loss_points ?? 0);
    setTieBreakerOrder("leagueTieBreaker", league.tie_breaker_order);
    $("leagueFormHeading").textContent = t("leagueEditHeading");
    $("saveLeagueButton").textContent = t("saveChanges");
    $("cancelLeagueEdit").hidden = false;
    $("leagueForm").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function loadLeagueManagement() {
    if (!canManageLeagueDirectory()) {
      setLeagueMessage(t("leaguePermission"), true);
      return;
    }

    const body = $("leagueManagementBody");
    body.replaceChildren();
    setLeagueMessage(t("leagueLoading"));
    const { data, error } = await client
      .from("leagues")
      .select("id, name, short_name, region, description, public_info, status, is_published, ranking_method, win_points, draw_points, loss_points, tie_breaker_order")
      .order("name", { ascending: true });

    if (error) {
      console.error("League management load error:", error);
      setLeagueMessage(t("leagueLoadError") + error.message, true);
      return;
    }

    const visibleLeagues = (data || []).filter(league => league.id !== "international-friendly-2026");
    if (visibleLeagues.length === 0) {
      setLeagueMessage(t("leagueNoRecords"));
      return;
    }

    for (const league of visibleLeagues) {
      const row = document.createElement("tr");
      const values = [
        league.id,
        league.name,
        league.short_name || "—",
        league.region || "—",
        league.status === "active" ? t("operating") :
          league.status === "suspended" ? t("suspended") : t("preparing"),
        league.is_published ? t("published") : t("unpublished")
      ];

      for (const value of values) {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
      }

      const actionCell = document.createElement("td");
      const editButton = document.createElement("button");
      editButton.type = "button";
      editButton.className = "outline-button";
      editButton.textContent = t("edit");
      editButton.addEventListener("click", async () => {
        editLeagueRecord(league);
        const operationsPanel = $("leagueOperationsPanel");
        if (operationsPanel) operationsPanel.hidden = false;
        await loadLeagueOperations(league.id);
      });
      actionCell.appendChild(editButton);
      row.appendChild(actionCell);
      body.appendChild(row);
    }

    setLeagueMessage(t("leagueCount").replace("{count}", visibleLeagues.length));
  }

  let tournamentManagementCache = [];
  let editingTournamentId = null;
  function resetTournamentForm() {
    editingTournamentId = null;
    $("tournamentForm").reset();
    $("tournamentPublished").checked = true;
    $("tournamentRankingMethod").value = "win_pct";
    $("tournamentWinPoints").value = "3";
    $("tournamentDrawPoints").value = "1";
    $("tournamentLossPoints").value = "0";
    setTieBreakerOrder("tournamentTieBreaker", ["head_to_head", "run_diff", "runs_for"]);
    $("tournamentFormHeading").textContent = t("tournamentCreateHeading");
    $("saveTournamentButton").textContent = t("tournamentCreateButton");
    $("cancelTournamentEdit").hidden = true;
  }
  function parseTournamentDescriptions(value) {
    if (value && typeof value === "object") return { ja: value.ja || "", ko: value.ko || "", en: value.en || "", zh: value.zh || "" };
    if (typeof value === "string" && value.trim()) {
      try { const parsed = JSON.parse(value); if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) return { ja: parsed.ja || "", ko: parsed.ko || "", en: parsed.en || "", zh: parsed.zh || "" }; } catch (_) {}
      return { ja: value, ko: "", en: "", zh: "" };
    }
    return { ja: "", ko: "", en: "", zh: "" };
  }
  function editTournamentRecord(item) {
    editingTournamentId = item.id;
    $("tournamentName").value = item.name || "";
    const descriptions = parseTournamentDescriptions(item.description);
    $("tournamentDescriptionJa").value = descriptions.ja;
    $("tournamentDescriptionKo").value = descriptions.ko;
    $("tournamentDescriptionEn").value = descriptions.en;
    $("tournamentDescriptionZh").value = descriptions.zh;
    $("tournamentDiscordServerId").value = item.discord_server_id || "";
    $("tournamentDiscordUrl").value = item.discord_url || "";
    $("tournamentStartDate").value = item.start_date || "";
    $("tournamentEndDate").value = item.end_date || "";
    $("tournamentPublished").checked = !!item.is_published;
    $("tournamentRankingMethod").value = item.ranking_method || "win_pct";
    $("tournamentWinPoints").value = String(item.win_points ?? 3);
    $("tournamentDrawPoints").value = String(item.draw_points ?? 1);
    $("tournamentLossPoints").value = String(item.loss_points ?? 0);
    setTieBreakerOrder("tournamentTieBreaker", item.tie_breaker_order);
    $("tournamentFormHeading").textContent = t("tournamentEditHeading");
    $("saveTournamentButton").textContent = t("tournamentUpdateButton");
    $("cancelTournamentEdit").hidden = false;
    $("tournamentForm").scrollIntoView({behavior:"smooth",block:"start"});
  }
  async function loadTournamentManagement() {
    const msg = $("tournamentManagementMessage"), body = $("tournamentManagementBody");
    const {data,error} = await client.from("tournaments")
      .select("id,name,description,discord_server_id,discord_url,start_date,end_date,is_published,ranking_method,win_points,draw_points,loss_points,tie_breaker_order")
      .order("start_date",{ascending:false,nullsFirst:false}).order("name");
    body.replaceChildren();
    if(error){if(msg)msg.textContent=t("tournamentLoadError")+error.message;return;}
    tournamentManagementCache = data || [];
    for(const item of data||[]){
      const row=document.createElement("tr");
      const period=[item.start_date,item.end_date].filter(Boolean).join(" – ")||"—";
      [item.name,period,item.is_published?t("published"):t("unpublished")].forEach(value=>{
        const cell=document.createElement("td");cell.textContent=value;row.appendChild(cell);
      });
      const action=document.createElement("td"),edit=document.createElement("button");
      edit.type="button";edit.className="outline-button";edit.textContent=t("edit");
      edit.addEventListener("click",()=>editTournamentRecord(item));
      action.appendChild(edit);row.appendChild(action);body.appendChild(row);
    }
    fillTournamentTeamTournamentSelect();
    if(msg)msg.textContent=(data||[]).length?t("tournamentCount").replace("{count}",String(data.length)):t("tournamentNoRecords");
  }
  async function saveTournamentRecord(event) {
    event.preventDefault();
    if(!canManageLeagueDirectory()){$("tournamentManagementMessage").textContent=t("operationDenied");return;}
    const name=$("tournamentName").value.trim();
    const start=$("tournamentStartDate").value||null;
    const end=$("tournamentEndDate").value||null;
    const discordUrl=$("tournamentDiscordUrl").value.trim();
    if(!name)return;
    if(start&&end&&end<start){$("tournamentManagementMessage").textContent=t("tournamentDateError");return;}
    if(discordUrl){try{const parsed=new URL(discordUrl);if(parsed.protocol!=="https:")throw new Error();}catch{$("tournamentManagementMessage").textContent=t("tournamentDiscordUrlError");return;}}
    const tieBreakers=readTieBreakerOrder("tournamentTieBreaker");
    if(!tieBreakers.length||new Set(tieBreakers).size!==tieBreakers.length){$("tournamentManagementMessage").textContent=art("tieInvalid");return;}
    const payload={
      name,description:(() => {
        const descriptions = { ja: $("tournamentDescriptionJa").value.trim(), ko: $("tournamentDescriptionKo").value.trim(), en: $("tournamentDescriptionEn").value.trim(), zh: $("tournamentDescriptionZh").value.trim() };
        const filled = Object.fromEntries(Object.entries(descriptions).filter(([, value]) => value));
        return Object.keys(filled).length ? JSON.stringify(filled) : null;
      })(),
      discord_server_id:$("tournamentDiscordServerId").value.trim()||null,
      discord_url:discordUrl||null,start_date:start,end_date:end,
      is_published:$("tournamentPublished").checked,
      ranking_method:$("tournamentRankingMethod").value,
      win_points:Number($("tournamentWinPoints").value),
      draw_points:Number($("tournamentDrawPoints").value),
      loss_points:Number($("tournamentLossPoints").value),
      tie_breaker_order:tieBreakers
    };
    if(![payload.win_points,payload.draw_points,payload.loss_points].every(value=>Number.isInteger(value)&&value>=0&&value<=99)){
      $("tournamentManagementMessage").textContent=art("pointsRange");return;
    }
    const button=$("saveTournamentButton");button.disabled=true;
    try{
      const result=editingTournamentId
        ? await client.from("tournaments").update(payload).eq("id",editingTournamentId)
        : await client.from("tournaments").insert(payload);
      if(result.error)throw result.error;
      resetTournamentForm();
      await loadTournamentManagement();
      $("tournamentManagementMessage").textContent=t("tournamentSaved");
    }catch(error){$("tournamentManagementMessage").textContent=t("tournamentSaveError")+error.message;}
    finally{button.disabled=false;}
  }

  let editingTournamentTeamId=null, editingTournamentPlayerId=null, editingTournamentStaffId=null;
  let tournamentTeamsCache=[], tournamentPlayersCache=[], tournamentStaffCache=[];
  function tournamentTeamMessage(message,error=false){const n=$("tournamentTeamMessage");if(n){n.textContent=message||"";n.dataset.state=error?"error":"normal";}}
  function resetTournamentTeamForm(){editingTournamentTeamId=null;$("tournamentTeamForm").reset();$("tournamentTeamActive").checked=true;$("tournamentTeamFormHeading").textContent="大会チームを追加";$("saveTournamentTeam").textContent="チームを登録";$("cancelTournamentTeamEdit").hidden=true;}
  function resetTournamentPlayerForm(){editingTournamentPlayerId=null;["tournamentPlayerName","tournamentPlayerNumber","tournamentPlayerPosition","tournamentPlayerNationality","tournamentPlayerProfile","tournamentPlayerNotes"].forEach(id=>$(id).value="");$("tournamentPlayerBatting").value="";$("tournamentPlayerThrowing").value="";$("tournamentPlayerActive").checked=true;$("saveTournamentPlayer").textContent="選手を追加";$("cancelTournamentPlayerEdit").hidden=true;}
  function resetTournamentStaffForm(){editingTournamentStaffId=null;$("tournamentStaffPlayerSelect").value="";["tournamentStaffName","tournamentStaffRole","tournamentStaffAssignment","tournamentStaffProfile"].forEach(id=>$(id).value="");$("tournamentStaffSortOrder").value="1";$("tournamentStaffActive").checked=true;$("saveTournamentStaff").textContent="スタッフを追加";$("cancelTournamentStaffEdit").hidden=true;}
  function renderTournamentRows(bodyId,rows,values,editFn,deleteFn){const body=$(bodyId);body.replaceChildren();for(const item of rows){const tr=document.createElement("tr");values(item).forEach(v=>{const td=document.createElement("td");td.textContent=v??"—";tr.appendChild(td);});const td=document.createElement("td"),edit=document.createElement("button"),del=document.createElement("button");edit.type=del.type="button";edit.className=del.className="outline-button";edit.textContent=t("edit");del.textContent=t("delete");edit.addEventListener("click",()=>editFn(item));del.addEventListener("click",()=>deleteFn(item));td.append(edit,document.createTextNode(" "),del);tr.appendChild(td);body.appendChild(tr);}}
  function fillTournamentTeamTournamentSelect(){const s=$("tournamentTeamSelect"),prev=s.value;s.replaceChildren();for(const item of tournamentManagementCache){const o=document.createElement("option");o.value=item.id;o.textContent=item.name;s.appendChild(o);}if(tournamentManagementCache.some(x=>x.id===prev))s.value=prev;if(s.value)loadTournamentTeams();else{$("tournamentTeamsBody").replaceChildren();$("tournamentRosterTeamSelect").replaceChildren();$("tournamentPlayersBody").replaceChildren();$("tournamentStaffBody").replaceChildren();tournamentTeamMessage("先に大会を登録してください。");}}
  async function loadTournamentTeams(){const tournamentId=$("tournamentTeamSelect").value;const body=$("tournamentTeamsBody");body.replaceChildren();$("tournamentPlayersBody").replaceChildren();$("tournamentStaffBody").replaceChildren();if(!tournamentId){tournamentTeamMessage("大会を選択してください。");return;}const {data,error}=await client.from("teams").select("id,tournament_id,name,short_name,overview,discord_url,is_active").eq("tournament_id",tournamentId).order("name");if(error){tournamentTeamMessage("大会チームを読み込めませんでした: "+error.message,true);return;}tournamentTeamsCache=data||[];renderTournamentRows("tournamentTeamsBody",tournamentTeamsCache,t=>[t.name,t.short_name||"—",t.is_active?"有効":"無効"],t=>{editingTournamentTeamId=t.id;$("tournamentTeamName").value=t.name||"";$("tournamentTeamShortName").value=t.short_name||"";$("tournamentTeamOverview").value=t.overview||"";$("tournamentTeamDiscord").value=t.discord_url||"";$("tournamentTeamActive").checked=!!t.is_active;$("tournamentTeamFormHeading").textContent="大会チームを編集";$("saveTournamentTeam").textContent="変更を保存";$("cancelTournamentTeamEdit").hidden=false;$("tournamentTeamForm").scrollIntoView({behavior:"smooth",block:"start"});},async t=>{if(!window.confirm("このチームを削除しますか？関連する選手・スタッフや試合がある場合は削除できません。"))return;const r=await client.from("teams").delete().eq("id",t.id).eq("tournament_id",tournamentId);if(r.error)tournamentTeamMessage("削除できませんでした: "+r.error.message,true);else await loadTournamentTeams();});const s=$("tournamentRosterTeamSelect"),prev=s.value;s.replaceChildren();for(const team of tournamentTeamsCache){const o=document.createElement("option");o.value=team.id;o.textContent=team.name;s.appendChild(o);}if(tournamentTeamsCache.some(t=>t.id===prev))s.value=prev;if(s.value)await loadTournamentRoster();tournamentTeamMessage("大会専用チーム "+tournamentTeamsCache.length+"件");}
  async function saveTournamentTeamRecord(e){e.preventDefault();if(!canManageLeagueDirectory())return;const tournamentId=$("tournamentTeamSelect").value,name=$("tournamentTeamName").value.trim(),discord=$("tournamentTeamDiscord").value.trim();if(!tournamentId||!name){tournamentTeamMessage("大会とチーム名を入力してください。",true);return;}if(discord){try{if(new URL(discord).protocol!=="https:")throw 0;}catch{tournamentTeamMessage("Discordリンクはhttps://から入力してください。",true);return;}}const p={league_id:null,tournament_id:tournamentId,name,short_name:$("tournamentTeamShortName").value.trim()||null,overview:$("tournamentTeamOverview").value.trim()||null,discord_url:discord||null,is_active:$("tournamentTeamActive").checked};const r=editingTournamentTeamId?await client.from("teams").update({name:p.name,short_name:p.short_name,overview:p.overview,discord_url:p.discord_url,is_active:p.is_active}).eq("id",editingTournamentTeamId).eq("tournament_id",tournamentId):await client.from("teams").insert(p);if(r.error){tournamentTeamMessage("チームを保存できませんでした: "+r.error.message,true);return;}resetTournamentTeamForm();await loadTournamentTeams();}
  async function loadTournamentRoster(){if(!globalPlayers.length)await loadGlobalPlayers();const tournamentId=$("tournamentTeamSelect").value,teamId=$("tournamentRosterTeamSelect").value;$("tournamentPlayersBody").replaceChildren();$("tournamentStaffBody").replaceChildren();if(!tournamentId||!teamId)return;const [pr,sr]=await Promise.all([client.from("team_players").select("id,team_id,tournament_id,name,jersey_number,position,nationality,batting_hand,throwing_hand,profile,notes,is_active").eq("team_id",teamId).eq("tournament_id",tournamentId).order("sort_order").order("name"),client.from("team_staff").select("id,team_id,tournament_id,player_id,name,role_title,assignment,profile,is_active,sort_order").eq("team_id",teamId).eq("tournament_id",tournamentId).order("sort_order").order("name")]);if(pr.error||sr.error){tournamentTeamMessage("名簿を読み込めませんでした: "+(pr.error||sr.error).message,true);return;}tournamentPlayersCache=pr.data||[];tournamentStaffCache=sr.data||[];renderTournamentRows("tournamentPlayersBody",tournamentPlayersCache,p=>[p.jersey_number||"—",p.name,p.position||"—",p.is_active?"登録中":"非登録"],p=>{editingTournamentPlayerId=p.id;$("tournamentPlayerName").value=p.name||"";$("tournamentPlayerNumber").value=p.jersey_number||"";$("tournamentPlayerPosition").value=p.position||"";$("tournamentPlayerNationality").value=p.nationality||"";$("tournamentPlayerBatting").value=p.batting_hand||"";$("tournamentPlayerThrowing").value=p.throwing_hand||"";$("tournamentPlayerProfile").value=p.profile||"";$("tournamentPlayerNotes").value=p.notes||"";$("tournamentPlayerActive").checked=!!p.is_active;$("saveTournamentPlayer").textContent="変更を保存";$("cancelTournamentPlayerEdit").hidden=false;},async p=>{if(!window.confirm("この選手を削除しますか？"))return;const r=await client.from("team_players").delete().eq("id",p.id).eq("tournament_id",tournamentId);if(r.error)tournamentTeamMessage("選手を削除できませんでした: "+r.error.message,true);else await loadTournamentRoster();});renderTournamentRows("tournamentStaffBody",tournamentStaffCache,p=>[p.name,p.role_title||"—",p.assignment||"—",p.is_active?"登録中":"非登録"],p=>{editingTournamentStaffId=p.id;$("tournamentStaffPlayerSelect").value=p.player_id||"";$("tournamentStaffName").value=p.name||"";$("tournamentStaffRole").value=p.role_title||"";$("tournamentStaffSortOrder").value=String(p.sort_order??1);$("tournamentStaffAssignment").value=p.assignment||"";$("tournamentStaffProfile").value=p.profile||"";$("tournamentStaffActive").checked=!!p.is_active;$("saveTournamentStaff").textContent="変更を保存";$("cancelTournamentStaffEdit").hidden=false;},async p=>{if(!window.confirm("このスタッフを削除しますか？"))return;const r=await client.from("team_staff").delete().eq("id",p.id).eq("tournament_id",tournamentId);if(r.error)tournamentTeamMessage("スタッフを削除できませんでした: "+r.error.message,true);else await loadTournamentRoster();});}
  async function saveTournamentPlayerRecord(){const tournamentId=$("tournamentTeamSelect").value,teamId=$("tournamentRosterTeamSelect").value,name=$("tournamentPlayerName").value.trim();if(!tournamentId||!teamId||!name){tournamentTeamMessage("チームと選手名を入力してください。",true);return;}const p={team_id:teamId,season_id:null,tournament_id:tournamentId,name,jersey_number:$("tournamentPlayerNumber").value.trim()||null,position:$("tournamentPlayerPosition").value.trim()||null,nationality:$("tournamentPlayerNationality").value.trim()||null,batting_hand:$("tournamentPlayerBatting").value||null,throwing_hand:$("tournamentPlayerThrowing").value||null,profile:$("tournamentPlayerProfile").value.trim()||null,notes:$("tournamentPlayerNotes").value.trim()||null,is_active:$("tournamentPlayerActive").checked};const r=editingTournamentPlayerId?await client.from("team_players").update({name:p.name,jersey_number:p.jersey_number,position:p.position,nationality:p.nationality,batting_hand:p.batting_hand,throwing_hand:p.throwing_hand,profile:p.profile,notes:p.notes,is_active:p.is_active}).eq("id",editingTournamentPlayerId).eq("team_id",teamId).eq("tournament_id",tournamentId):await client.from("team_players").insert(p);if(r.error){tournamentTeamMessage("選手を保存できませんでした: "+r.error.message,true);return;}await loadGlobalPlayers();resetTournamentPlayerForm();await loadTournamentRoster();}
  async function saveTournamentStaffRecord(){const tournamentId=$("tournamentTeamSelect").value,teamId=$("tournamentRosterTeamSelect").value,playerId=$("tournamentStaffPlayerSelect").value||null,player=globalPlayers.find(item=>item.id===playerId),name=player?.display_name||$("tournamentStaffName").value.trim();if(!tournamentId||!teamId||!name){tournamentTeamMessage("チームとスタッフ氏名を入力してください。",true);return;}const p={team_id:teamId,season_id:null,tournament_id:tournamentId,player_id:playerId,name,role_title:$("tournamentStaffRole").value.trim()||null,assignment:$("tournamentStaffAssignment").value.trim()||null,profile:$("tournamentStaffProfile").value.trim()||null,sort_order:Math.max(0,Math.trunc(Number($("tournamentStaffSortOrder").value)||0)),is_active:$("tournamentStaffActive").checked};const r=editingTournamentStaffId?await client.from("team_staff").update({player_id:p.player_id,name:p.name,role_title:p.role_title,sort_order:p.sort_order,assignment:p.assignment,profile:p.profile,is_active:p.is_active}).eq("id",editingTournamentStaffId).eq("team_id",teamId).eq("tournament_id",tournamentId):await client.from("team_staff").insert(p);if(r.error){tournamentTeamMessage("スタッフを保存できませんでした: "+r.error.message,true);return;}await loadGlobalPlayers();resetTournamentStaffForm();await loadTournamentRoster();}

  function readLeaguePublicInfo() {
    const lines = $("leagueMatchSchedule").value.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
    const matchSchedule = [];
    for (const line of lines) {
      const match = line.match(/^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\s+([01]\d|2[0-3]):([0-5]\d)$/i);
      if (!match) throw new Error(art("scheduleFormatError"));
      matchSchedule.push({ day: match[1][0].toUpperCase() + match[1].slice(1).toLowerCase(), time: match[2] + ":" + match[3] });
    }
    const timezone = $("leagueTimezone").value.trim();
    if (timezone) {
      try { new Intl.DateTimeFormat("en-US", { timeZone: timezone }).format(new Date()); }
      catch { throw new Error(art("timezoneFormatError")); }
    }
    const websiteUrl = $("leagueWebsiteUrl").value.trim();
    if (websiteUrl) {
      let parsed;
      try { parsed = new URL(websiteUrl); } catch { throw new Error("公式サイトURLの形式を確認してください。"); }
      if (parsed.protocol !== "https:") throw new Error("公式サイトURLはhttps://から入力してください。");
    }
    const discordUrl = $("leagueDiscordUrl").value.trim();
    if (discordUrl) {
      let parsed;
      try { parsed = new URL(discordUrl); } catch { throw new Error(art("discordUrlError")); }
      if (parsed.protocol !== "https:") throw new Error(art("discordHttpsError"));
    }
    const robloxCommunityUrl = $("leagueRobloxCommunityUrl").value.trim();
    if (robloxCommunityUrl) {
      let parsed;
      try { parsed = new URL(robloxCommunityUrl); } catch { throw new Error("RobloxコミュニティURLの形式を確認してください。"); }
      if (parsed.protocol !== "https:" || !/(^|\.)roblox\.com$/i.test(parsed.hostname)) {
        throw new Error("Roblox公式サイトのHTTPS URLを入力してください。");
      }
    }
    return {
      country: $("leagueCountry").value.trim(), timezone, matchSchedule,
      description: {
        ja: $("leagueDescriptionJa").value.trim(),
        ko: $("leagueDescriptionKo").value.trim(),
        en: $("leagueDescriptionEn").value.trim(),
        zh: $("leagueDescriptionZh").value.trim()
      },
      owner: $("leagueOwner").value.trim(),
      websiteUrl: $("leagueWebsiteUrl").value.trim(),
      discord: { url: discordUrl },
      robloxLeagueServerCode: $("leagueDiscordCode").value.trim(),
      robloxCommunity: { url: robloxCommunityUrl }
    };
  }

  async function saveLeagueRecord(event) {
    event.preventDefault();

    if (editingLeagueId ? !canEditLeagueDetails(editingLeagueId) : !getAdminRoles(currentProfile).includes("super_admin")) {
      setLeagueMessage(t("operationDenied"), true);
      return;
    }

    const button = $("saveLeagueButton");
    const payload = {
      name: $("leagueName").value.trim(),
      short_name: $("leagueShortName").value.trim() || null,
      region: $("leagueRegion").value.trim() || null,
      description: $("leagueDescriptionJa").value.trim() || null,
      public_info: null,
      status: $("leagueStatus").value,
      is_published: $("leaguePublished").checked,
      ranking_method: $("leagueRankingMethod").value,
      win_points: Number($("leagueWinPoints").value),
      draw_points: Number($("leagueDrawPoints").value),
      loss_points: Number($("leagueLossPoints").value),
      tie_breaker_order: readTieBreakerOrder("leagueTieBreaker")
    };

    try {
      payload.public_info = readLeaguePublicInfo();
    } catch (error) {
      setLeagueMessage(error.message, true);
      return;
    }

    if (!payload.tie_breaker_order || payload.tie_breaker_order.length === 0) {
      setLeagueMessage(art("tieRequired"), true);
      return;
    }
    if (new Set(payload.tie_breaker_order).size !== payload.tie_breaker_order.length) {
      setLeagueMessage(art("tieDuplicate"), true);
      return;
    }

    if (![payload.win_points, payload.draw_points, payload.loss_points].every(value =>
      Number.isInteger(value) && value >= 0 && value <= 99
    )) {
      setLeagueMessage(t("winPoints") + " / " + t("drawPoints") + " / " + t("lossPoints") + ": 0〜99の整数を入力してください。", true);
      return;
    }

    if (!payload.name) {
      setLeagueMessage(t("enterLeagueName"), true);
      return;
    }

    if (!editingLeagueId) payload.id = $("leagueId").value.trim();

    const savedLeagueId = editingLeagueId;
    const isSuperAdminEditor = getAdminRoles(currentProfile).includes("super_admin");
    button.disabled = true;
    setLeagueMessage(t("saving"));

    try {
      const query = editingLeagueId
        ? client.from("leagues").update(payload).eq("id", editingLeagueId)
        : client.from("leagues").insert(payload);

      const { data: savedRow, error } = await query.select("id").maybeSingle();
      if (error) throw error;
      if (!savedRow?.id) throw new Error("保存対象が見つからないか、担当リーグの権限がありません。");

      resetLeagueForm();
      setLeagueMessage(t("leagueSaved"));
      if (isSuperAdminEditor) await loadLeagueManagement();
      else await loadLeagueOperations(savedLeagueId);
      await loadLeagueOptions();
    } catch (error) {
      console.error("League save error:", error);
      setLeagueMessage(t("leagueSaveFailed") + (error.message || t("unknownError")), true);
    } finally {
      button.disabled = false;
    }
  }



  let operationLeagues = [];
  let editingTeamId = null;
  let editingSeasonId = null;
  function canManageLeagueOperations() {
    const roles = getAdminRoles(currentProfile);
    return roles.includes("super_admin") || roles.includes("league_admin");
  }
  function operationMessage(message, error = false) {
    const node = $("leagueOperationsMessage");
    node.textContent = message;
    node.dataset.state = error ? "error" : "normal";
  }
  function resetTeamForm() {
    editingTeamId = null; $("teamForm").reset(); $("teamActive").checked = true; $("teamSeasonSelect").disabled = false;
    $("teamFormHeading").textContent = t("teamNew"); $("saveTeamButton").textContent = t("teamCreate"); $("cancelTeamEdit").hidden = true;
  }
  function resetSeasonForm() {
    editingSeasonId = null; $("seasonForm").reset(); $("seasonCurrent").disabled = false;
    $("seasonStandingsMode").value = "auto"; $("seasonGamesPerTeam").value = ""; $("seasonManualStandings").value = ""; $("seasonManualStandingsWrap").hidden = true;
    $("seasonFormHeading").textContent = t("seasonNew"); $("saveSeasonButton").textContent = t("seasonCreate"); $("cancelSeasonEdit").hidden = true;
  }
  function setLeagueOperationsView(view = "teams") {
    document.querySelectorAll("[data-league-ops-page]").forEach(node => { node.hidden = node.dataset.leagueOpsPage !== view; });
    document.querySelectorAll("[data-league-ops-view]").forEach(button => button.classList.toggle("is-active", button.dataset.leagueOpsView === view));
  }

  async function loadLeagueOperations(targetLeagueId = null) {
    if (!globalPlayers.length) await loadGlobalPlayers();
    if (!canManageLeagueOperations()) { operationMessage(t("noPermission"), true); return; }
    operationMessage(t("loadingLeague"));
    const isSuper = getAdminRoles(currentProfile).includes("super_admin");
    const assignedInfoPanel = $("assignedLeagueInfoPanel");
    if (assignedInfoPanel) assignedInfoPanel.hidden = isSuper;
    assignedLeagueIds = [];
    let query = client.from("leagues").select("id,name,short_name,region,description,public_info,status,is_published,ranking_method,win_points,draw_points,loss_points,tie_breaker_order").order("name");
    if (!isSuper) {
      const { data: assignments, error } = await client.from("league_admin_assignments").select("league_id").eq("user_id", currentProfile.id);
      if (error) { operationMessage(t("leagueLoadError") + error.message, true); return; }
      assignedLeagueIds = (assignments || []).map(x => x.league_id);
      if (!assignedLeagueIds.length) { $("operationLeagueSelect").replaceChildren(); operationMessage(t("noAssignedLeagues"), true); return; }
      query = query.in("id", assignedLeagueIds);
      const editor = $("assignedLeagueInfoEditor");
      if (editor && $("leagueForm").parentElement !== editor) editor.appendChild($("leagueForm"));
      $("leagueForm").hidden = false;
      $("leagueId").disabled = true;
      const leagueIdLabel = document.querySelector('label[for="leagueId"]');
      if (leagueIdLabel) leagueIdLabel.hidden = true;
      $("leagueId").hidden = true;
      const rankingSettings = $("leagueForm").querySelector(".league-ranking-settings");
      if (rankingSettings) rankingSettings.hidden = true;
      $("leagueFormHeading").textContent = "担当リーグ情報を編集";
      $("saveLeagueButton").textContent = "リーグ情報を保存";
      $("cancelLeagueEdit").hidden = true;
      setLeagueOperationsView("league");
    }
    const { data, error } = await query;
    if (error) { operationMessage("リーグ一覧を取得できませんでした: " + error.message, true); return; }
    // Tournament-only legacy entry: keep its historical records, but do not show it as a league.
    operationLeagues = (data || []).filter(league => league.id !== "international-friendly-2026");
    const select = $("operationLeagueSelect"), previous = select.value;
    select.replaceChildren();
    for (const league of operationLeagues) { const option = document.createElement("option"); option.value = league.id; option.textContent = league.name + " (" + league.id + ")"; select.appendChild(option); }
    if (targetLeagueId && operationLeagues.some(x => x.id === targetLeagueId)) select.value = targetLeagueId;
    else if (operationLeagues.some(x => x.id === previous)) select.value = previous;
    if (!operationLeagues.length) { operationMessage(t("noManageableLeagues"), true); return; }
    await loadLeagueOperationRecords();
  }
  async function loadLeagueOperationRecords() {
    const leagueId = $("operationLeagueSelect").value; if (!leagueId) return;
    operationMessage(t("loadingRecords"));
    const [tr, sr, lr] = await Promise.all([
      client.from("teams").select("id,league_id,name,short_name,overview,overview_translations,discord_url,is_active").eq("league_id", leagueId).order("name"),
      client.from("seasons").select("id,league_id,name,start_date,end_date,is_current,is_published,is_archived,standings_mode,manual_standings,games_per_team").eq("league_id", leagueId).order("start_date", {ascending:false}),
      client.from("leagues").select("id,name,short_name,region,description,public_info,status,is_published,ranking_method,win_points,draw_points,loss_points,tie_breaker_order").eq("id", leagueId).single()
    ]);
    if (tr.error || sr.error || lr.error) { operationMessage(t("loadError") + (tr.error || sr.error || lr.error).message, true); return; }
    operationTeams = tr.data || []; operationSeasons = sr.data || [];
    if (!getAdminRoles(currentProfile).includes("super_admin") && canEditLeagueDetails(leagueId)) editLeagueRecord(lr.data);
    const teamIds = operationTeams.map(team => team.id);
    const membershipResult = teamIds.length ? await client.from("season_teams").select("team_id,season_id").in("team_id", teamIds) : {data:[],error:null};
    if (membershipResult.error) { operationMessage(t("loadError") + membershipResult.error.message, true); return; }
    operationTeamSeasonMap = new Map();
    for (const membership of membershipResult.data || []) if (!operationTeamSeasonMap.has(membership.team_id)) operationTeamSeasonMap.set(membership.team_id, membership.season_id);
    const teamSeasonSelect = $("teamSeasonSelect"), previousTeamSeason = teamSeasonSelect.value;
    teamSeasonSelect.replaceChildren();
    for (const season of operationSeasons) { const option=document.createElement("option"); option.value=season.id; option.textContent=season.name; teamSeasonSelect.appendChild(option); }
    if (operationSeasons.some(season => season.id === previousTeamSeason)) teamSeasonSelect.value=previousTeamSeason;
    else if (operationSeasons.some(season => season.is_current)) teamSeasonSelect.value=operationSeasons.find(season => season.is_current).id;
    $("operationRankingMethod").value = lr.data.ranking_method || "win_pct";
    $("operationWinPoints").value = String(lr.data.win_points ?? 3);
    $("operationDrawPoints").value = String(lr.data.draw_points ?? 1);
    $("operationLossPoints").value = String(lr.data.loss_points ?? 0);
    setTieBreakerOrder("operationTieBreaker", lr.data.tie_breaker_order);
    const tb = $("teamManagementBody"); tb.replaceChildren();
    const seasonById = new Map((sr.data || []).map(season => [season.id, season]));
    const appendTeamSection = (heading, teams) => {
      if (!teams.length) return;
      const sectionRow = document.createElement("tr");
      const sectionCell = document.createElement("th");
      sectionCell.colSpan = 5;
      sectionCell.className = "team-list-section-heading";
      sectionCell.scope = "rowgroup";
      sectionCell.textContent = heading;
      sectionRow.appendChild(sectionCell);
      tb.appendChild(sectionRow);
      for (const team of teams) {
        const row = document.createElement("tr");
        const seasonId = operationTeamSeasonMap.get(team.id);
        const season = seasonById.get(seasonId);
        [team.name, team.short_name || "—", season?.name || "未所属", team.is_active ? t("active") : t("inactive")].forEach(value => {
          const cell = document.createElement("td"); cell.textContent = value; row.appendChild(cell);
        });
        const actionCell = document.createElement("td"), editButton = document.createElement("button");
        editButton.type = "button"; editButton.className = "outline-button"; editButton.textContent = t("edit");
        editButton.addEventListener("click", () => {
          editingTeamId = team.id;
          $("teamName").value = team.name || "";
          $("teamShortName").value = team.short_name || "";
          const overviewTranslations = team.overview_translations || {};
          $("teamOverviewJa").value = overviewTranslations.ja || team.overview || "";
          $("teamOverviewKo").value = overviewTranslations.ko || "";
          $("teamOverviewZh").value = overviewTranslations.zh || "";
          $("teamOverviewEn").value = overviewTranslations.en || "";
          $("teamDiscordUrl").value = team.discord_url || "";
          $("teamActive").checked = !!team.is_active;
          $("teamSeasonSelect").value = seasonId || $("teamSeasonSelect").value;
          $("teamSeasonSelect").disabled = !!seasonId;
          $("teamFormHeading").textContent = t("teamEdit");
          $("saveTeamButton").textContent = t("saveChanges");
          $("cancelTeamEdit").hidden = false;
          $("teamForm").scrollIntoView({behavior:"smooth",block:"start"});
        });
        actionCell.appendChild(editButton); row.appendChild(actionCell); tb.appendChild(row);
      }
    };
    const currentSeasons = (sr.data || []).filter(season => season.is_current && !season.is_archived);
    const historicalSeasons = (sr.data || []).filter(season => !currentSeasons.some(current => current.id === season.id));
    const assignedTeamIds = new Set();
    for (const season of currentSeasons) {
      const teams = (tr.data || []).filter(team => operationTeamSeasonMap.get(team.id) === season.id);
      teams.forEach(team => assignedTeamIds.add(team.id));
      appendTeamSection("現行シーズン · " + season.name, teams);
    }
    for (const season of historicalSeasons) {
      const teams = (tr.data || []).filter(team => operationTeamSeasonMap.get(team.id) === season.id);
      teams.forEach(team => assignedTeamIds.add(team.id));
      appendTeamSection((season.is_archived ? "過去シーズン" : "現行以外のシーズン") + " · " + season.name, teams);
    }
    appendTeamSection("シーズン未所属", (tr.data || []).filter(team => !assignedTeamIds.has(team.id)));
    const sb=$("seasonManagementBody"); sb.replaceChildren();
    for (const season of sr.data || []) {
      const row=document.createElement("tr"), period=(season.start_date||t("unset"))+" ～ "+(season.end_date||t("unset"));
      [season.name,period,season.is_current?t("current"):"—",season.is_published?t("published"):t("unpublished"),season.is_archived?t("archived"):"—"].forEach(v=>{const td=document.createElement("td");td.textContent=v;row.appendChild(td);});
      const td=document.createElement("td"),btn=document.createElement("button");btn.type="button";btn.className="outline-button";btn.textContent=t("edit");
      btn.addEventListener("click",()=>{editingSeasonId=season.id;$("seasonName").value=season.name||"";$("seasonStartDate").value=season.start_date||"";$("seasonEndDate").value=season.end_date||"";$("seasonCurrent").checked=!!season.is_current;$("seasonPublished").checked=!!season.is_published;$("seasonArchived").checked=!!season.is_archived;$("seasonCurrent").disabled=!!season.is_archived;$("seasonGamesPerTeam").value=season.games_per_team??"";$("seasonStandingsMode").value=season.standings_mode||"auto";$("seasonManualStandings").value=formatManualStandingsInput(season.manual_standings||[]);$("seasonManualStandingsWrap").hidden=$("seasonStandingsMode").value!=="manual";$("seasonFormHeading").textContent=t("seasonEdit");$("saveSeasonButton").textContent=t("saveChanges");$("cancelSeasonEdit").hidden=false;$("seasonForm").scrollIntoView({behavior:"smooth",block:"start"});});
      td.appendChild(btn);row.appendChild(td);sb.appendChild(row);
    }
    fillRosterSelect($("rosterSeasonSelect"), sr.data || [], x => x.name + (x.is_archived ? "（" + t("archived") + "）" : ""));
    const initialRosterSeason = $("rosterSeasonSelect").value;
    fillRosterSelect($("rosterTeamSelect"), (tr.data || []).filter(team => operationTeamSeasonMap.get(team.id) === initialRosterSeason), x => x.name);
    fillRosterSelect($("participationSeasonSelect"), sr.data || [], x => x.name + (x.is_archived ? "（" + t("archived") + "）" : ""));
    operationMessage(t("teamSeasonCount").replace("{teams}",(tr.data||[]).length).replace("{seasons}",(sr.data||[]).length));
    await Promise.all([loadRosterRecords(), loadSeasonTeamOptions(), loadLeagueStaffRecords()]);
  }

  function readTieBreakerOrder(prefix) {
    return [1, 2, 3]
      .map(index => $(prefix + index)?.value || "")
      .filter(Boolean);
  }

  function setTieBreakerOrder(prefix, order) {
    const values = Array.isArray(order) && order.length
      ? order
      : ["head_to_head", "run_diff", "runs_for"];
    [1, 2, 3].forEach((index, position) => {
      const select = $(prefix + index);
      if (select) select.value = values[position] || "";
    });
  }

  async function saveOperationRankingSettings() {
    const leagueId = $("operationLeagueSelect").value;
    if (!leagueId || !canManageLeagueOperations()) {
      operationMessage(t("operationDenied"), true);
      return;
    }

    const payload = {
      target_league_id: leagueId,
      target_ranking_method: $("operationRankingMethod").value,
      target_win_points: Number($("operationWinPoints").value),
      target_draw_points: Number($("operationDrawPoints").value),
      target_loss_points: Number($("operationLossPoints").value)
    };

    if (![payload.target_win_points, payload.target_draw_points, payload.target_loss_points].every(value =>
      Number.isInteger(value) && value >= 0 && value <= 99
    )) {
      operationMessage(art("pointsRange"), true);
      return;
    }

    const tieBreakers = readTieBreakerOrder("operationTieBreaker");
    if (!tieBreakers.length || new Set(tieBreakers).size !== tieBreakers.length) {
      operationMessage(art("tieInvalid"), true);
      return;
    }

    const button = $("saveOperationRankingSettings");
    button.disabled = true;
    try {
      const { error } = await client.rpc("update_league_ranking_settings", payload);
      if (error) throw error;
      const { error: tieError } = await client.rpc("update_league_tiebreakers", {
        target_league_id: leagueId,
        target_tie_breaker_order: tieBreakers
      });
      if (tieError) throw tieError;
      operationMessage(art("rankingSaved"));
    } catch (error) {
      console.error("Ranking settings save error:", error);
      operationMessage("順位設定を保存できませんでした: " + (error.message || t("unknownError")), true);
    } finally {
      button.disabled = false;
    }
  }

  async function saveTeamRecord(event) {
    event.preventDefault(); const leagueId=$("operationLeagueSelect").value;
    if(!leagueId||!canManageLeagueOperations()) return;
    const seasonId=$("teamSeasonSelect").value;
    const overviewTranslations={ja:$("teamOverviewJa").value.trim(),ko:$("teamOverviewKo").value.trim(),zh:$("teamOverviewZh").value.trim(),en:$("teamOverviewEn").value.trim()}; const payload={league_id:leagueId,name:$("teamName").value.trim(),short_name:$("teamShortName").value.trim()||null,overview:overviewTranslations.ja||null,overview_translations:overviewTranslations,discord_url:$("teamDiscordUrl").value.trim()||null,is_active:$("teamActive").checked};
    if(!payload.name||!seasonId){operationMessage("チーム名と所属シーズンを指定してください。",true);return;} const button=$("saveTeamButton");button.disabled=true;
    try {
      if(editingTeamId) {
        const result=await client.from("teams").update({name:payload.name,short_name:payload.short_name,overview:payload.overview,overview_translations:payload.overview_translations,discord_url:payload.discord_url,is_active:payload.is_active}).eq("id",editingTeamId).eq("league_id",leagueId);
        if(result.error)throw result.error;
        if(!operationTeamSeasonMap.has(editingTeamId)) { const linked=await client.from("season_teams").insert({team_id:editingTeamId,season_id:seasonId}); if(linked.error)throw linked.error; }
      } else {
        const created=await client.from("teams").insert(payload).select("id").single();
        if(created.error)throw created.error;
        const linked=await client.from("season_teams").insert({team_id:created.data.id,season_id:seasonId});
        if(linked.error)throw new Error("チームは登録されましたが、シーズンへの紐付けに失敗しました: "+linked.error.message);
      }
      resetTeamForm();await loadLeagueOperationRecords();
    } catch(error){operationMessage(t("saveTeamError")+error.message,true);} finally{button.disabled=false;}
  }
  function formatManualStandingsInput(rows) {
    return (Array.isArray(rows) ? rows : []).map(row => [
      row.team_name || row.name || "", row.played ?? 0, row.wins ?? 0, row.losses ?? 0,
      row.draws ?? 0, row.runs_for ?? 0, row.runs_against ?? 0,
      row.points === undefined || row.points === null ? "" : row.points
    ].join(" | ")).join("\n");
  }
  function parseManualStandingsInput(value) {
    const lines = String(value || "").split(/\r?\n/).map(line=>line.trim()).filter(Boolean);
    const rows = lines.map((line,index) => {
      const parts=line.split("|").map(part=>part.trim());
      if(parts.length<7||parts.length>8||!parts[0]) throw new Error("手動順位表の"+(index+1)+"行目を確認してください。項目は7〜8個必要です。");
      const nums=parts.slice(1).map(part=>part===""?null:Number(part));
      if(nums.some((number)=>number!==null&&(!Number.isFinite(number)||number<0))) throw new Error("手動順位表の"+(index+1)+"行目に不正な数値があります。");
      const [played,wins,losses,draws,runsFor,runsAgainst,points]=nums;
      if([played,wins,losses,draws,runsFor,runsAgainst].some(number=>number===null)) throw new Error("手動順位表の"+(index+1)+"行目に空欄の数値があります。");
      if(wins+losses+draws>played) throw new Error("手動順位表の"+(index+1)+"行目で勝敗・引分の合計が試合数を超えています。");
      return {team_name:parts[0],played,wins,losses,draws,runs_for:runsFor,runs_against:runsAgainst,points:points??0};
    });
    if(!rows.length) throw new Error("手動順位表を選択した場合は、少なくとも1チーム分のデータを入力してください。");
    return rows;
  }

  async function saveSeasonRecord(event) {
    event.preventDefault();
    const leagueId = $("operationLeagueSelect").value;
    if (!leagueId || !canManageLeagueOperations()) return;

    const name = $("seasonName").value.trim();
    const start = $("seasonStartDate").value || null;
    const end = $("seasonEndDate").value || null;
    const gamesPerTeamRaw = $("seasonGamesPerTeam").value.trim();
    const gamesPerTeam = gamesPerTeamRaw === "" ? null : Number(gamesPerTeamRaw);
    if (gamesPerTeam !== null && (!Number.isInteger(gamesPerTeam) || gamesPerTeam < 1 || gamesPerTeam > 999)) {
      operationMessage("シーズン試合数は1〜999の整数で入力してください。", true);
      return;
    }
    if (!name) {
      operationMessage(art("seasonRequired"), true);
      return;
    }
    if (start && end && start > end) {
      operationMessage(t("dateOrderError"), true);
      return;
    }

    const button = $("saveSeasonButton");
    button.disabled = true;
    try {
      const manualRows = $("seasonStandingsMode").value === "manual"
        ? parseManualStandingsInput($("seasonManualStandings").value)
        : [];
      const { data, error } = await client.rpc("save_league_season", {
        target_season_id: editingSeasonId,
        target_league_id: leagueId,
        target_name: name,
        target_start_date: start,
        target_end_date: end,
        target_is_current: $("seasonCurrent").checked,
        target_is_published: $("seasonPublished").checked,
        target_is_archived: $("seasonArchived").checked
      });
      if (error) throw error;
      if (!data) throw new Error(art("saveResultMissing"));
      const standingsUpdate = await client.from("seasons").update({
        standings_mode: $("seasonStandingsMode").value,
        manual_standings: manualRows,
        games_per_team: gamesPerTeam
      }).eq("id", data).eq("league_id", leagueId);
      if (standingsUpdate.error) throw standingsUpdate.error;
      resetSeasonForm();
      await loadLeagueOperationRecords();
      operationMessage(art("seasonSaved"));
    } catch (error) {
      console.error("Season save error:", error);
      operationMessage(t("saveSeasonError") + (error.message || t("unknownError")), true);
    } finally {
      button.disabled = false;
    }
  }

  let editingPlayerId = null;
  let editingPlayerContractId = null;
  let editingStaffId = null;
  let editingLeagueStaffId = null;
  let operationTeams = [];
  let operationTeamSeasonMap = new Map();
  let operationSeasons = [];
  let globalPlayers = [];
  let globalPlayerPositionOptions = [];
  let editingGlobalPlayerId = null;
  let selectedGlobalPlayerId = null;
  let currentPlayerDetailTab = "basic";
  let playerDetailCache = { affiliations: [], contracts: [], rankings: [], logs: [], positions: [] };
  let playerAuditRows = [];
  const canManageGlobalPlayers = () => {
    const roles = getAdminRoles(currentProfile);
    return roles.includes("super_admin") || roles.includes("ahba_admin");
  };
  const canViewGlobalPlayers = () => {
    const roles = getAdminRoles(currentProfile);
    return roles.includes("super_admin") || roles.includes("ahba_admin") || roles.includes("league_admin");
  };
  const isSuperAdmin = () => getAdminRoles(currentProfile).includes("super_admin");
  const playerStatusLabels = {
    active: "現役", retired: "引退", departed: "退団",
    contract_ended: "契約終了", other: "その他"
  };
  function globalPlayersMessage(message, error = false) {
    const node = $("globalPlayersMessage");
    if (node) { node.textContent = message || ""; node.dataset.state = error ? "error" : "normal"; }
  }
  function populateGlobalPlayerSelect(select, selectedId = "") {
    if (!select) return;
    select.replaceChildren();
    const none = document.createElement("option");
    none.value = ""; none.textContent = t("noGlobalPlayerLink"); select.appendChild(none);
    const sortedPlayers = globalPlayers
      .filter(player => !player.merged_into_player_id)
      .sort((a, b) => a.display_name.localeCompare(b.display_name, "en", {sensitivity:"base",numeric:true}) || a.id.localeCompare(b.id));
    for (const p of sortedPlayers) {
      const o = document.createElement("option");
      o.value = p.id;
      o.textContent = p.display_name + (p.is_active ? "" : " · " + t("globalPlayerInactive")) + " · " + p.id.slice(-6);
      o.dataset.searchText = [p.display_name, p.id, ...(p.former_names || [])].join(" ").normalize("NFKC").toLocaleLowerCase();
      select.appendChild(o);
    }
    if (selectedId && globalPlayers.some(p => p.id === selectedId)) select.value = selectedId;
    if (select.id === "playerGlobalSelect") filterGlobalPlayerOptions();
    else filterPlayerSelectOptions(select, $(select.id.replace(/Select$/, "Search")));
  }
  function filterPlayerSelectOptions(select, search) {
    if (!select || !search) return;
    const query = normalizedPlayerName(search.value);
    for (const option of select.options) {
      if (!option.value || option.value === select.value) { option.hidden = false; continue; }
      option.hidden = !!query && !normalizedPlayerName(option.dataset.searchText || option.textContent).includes(query);
    }
  }
  function filterGlobalPlayerOptions() {
    filterPlayerSelectOptions($("playerGlobalSelect"), $("playerGlobalSearch"));
  }
  function bindPlayerSelectSearch(searchId, selectId) {
    const search = $(searchId), select = $(selectId);
    if (!search || !select) return;
    search.addEventListener("input", () => filterPlayerSelectOptions(select, search));
    select.addEventListener("change", () => filterPlayerSelectOptions(select, search));
  }
  function syncGlobalPlayerName(selectId, inputId, nationalityInputId = null) {
    const select = $(selectId), input = $(inputId);
    if (!select || !input) return;
    const p = globalPlayers.find(x => x.id === select.value);
    if (p) { input.value = p.display_name; input.readOnly = true; }
    else input.readOnly = false;
    if (nationalityInputId) {
      const nationalityInput = $(nationalityInputId);
      if (nationalityInput) {
        nationalityInput.value = p?.nationality || "";
        nationalityInput.readOnly = !!p;
      }
    }
  }
  function normalizedPlayerName(value) {
    return String(value || "").normalize("NFKC").trim().toLocaleLowerCase().replace(/[\s　]+/g, "");
  }
  async function loadGlobalPlayerPositionOptions() {
    const { data, error } = await client.from("player_position_options")
      .select("id,position_key,label,sort_order,is_active")
      .order("sort_order").order("label");
    if (error) throw error;
    globalPlayerPositionOptions = data || [];
    renderPlayerPositionOptions();
    if ($("playerPositionOptions")) {
      const selected = [...$("playerPositionOptions").querySelectorAll('input[type="checkbox"]:checked')].map(input=>input.value);
      renderRosterPositionOptions(selected);
    }
  }
  function renderPlayerPositionOptions(selectedIds = []) {
    const host = $("globalPlayerPositionOptions");
    if (!host) return;
    host.replaceChildren();
    const active = globalPlayerPositionOptions.filter(x => x.is_active);
    if (!active.length) { host.textContent = "利用できる守備位置がありません。"; return; }
    for (const option of active) {
      const label = document.createElement("label");
      const input = document.createElement("input");
      input.type = "checkbox"; input.value = option.id; input.checked = selectedIds.includes(option.id);
      label.append(input, document.createTextNode(" " + option.label));
      host.appendChild(label);
    }
  }
  function populateStaffPlayerSelect(select, selectedId = "") {
    if (!select) return;
    const previous = selectedId || select.value || "";
    select.replaceChildren();
    const blank = document.createElement("option"); blank.value = ""; blank.textContent = "選択しない（氏名を直接入力）"; select.appendChild(blank);
    const sortedPlayers = globalPlayers
      .filter(p => p.is_active && !p.merged_into_player_id)
      .sort((a,b) => a.display_name.localeCompare(b.display_name,"en",{sensitivity:"base",numeric:true}) || a.id.localeCompare(b.id));
    for (const player of sortedPlayers) {
      const option = document.createElement("option");
      option.value = player.id;
      option.textContent = player.display_name + "（" + player.id.slice(0,8) + "）";
      option.dataset.searchText = [player.display_name,player.id,...(player.former_names||[])].join(" ");
      select.appendChild(option);
    }
    if ([...select.options].some(o => o.value === previous)) select.value = previous;
    const searchId = select.id.replace(/Select$/, "Search");
    filterPlayerSelectOptions(select, $(searchId));
  }

  async function loadGlobalPlayers() {
    if (!client) return;
    globalPlayersMessage("選手情報を読み込んでいます...");
    try {
      const [playersResult] = await Promise.all([
        client.from("players")
          .select("id,display_name,former_names,nationality,profile,is_active,merged_into_player_id,created_at,updated_at")
          .order("created_at", { ascending: false })
      ]);
      if (playersResult.error) throw playersResult.error;
      globalPlayers = playersResult.data || [];
      populateStaffPlayerSelect($("staffPlayerSelect"));
      populateStaffPlayerSelect($("leagueStaffPlayerSelect"));
      populateStaffPlayerSelect($("tournamentStaffPlayerSelect"));
      const a = $("playerGlobalSelect")?.value || "";
      const b = $("rankingGlobalPlayerSelect")?.value || "";
      populateGlobalPlayerSelect($("playerGlobalSelect"), a);
      populateGlobalPlayerSelect($("rankingGlobalPlayerSelect"), b);
      if (a) syncGlobalPlayerName("playerGlobalSelect", "playerName", "playerNationality");
      if (b) syncGlobalPlayerName("rankingGlobalPlayerSelect", "rankingPlayerName");
      await loadGlobalPlayerPositionOptions();
      renderGlobalPlayers();
      globalPlayersMessage(globalPlayers.length + "人の選手を読み込みました。");
    } catch (error) {
      globalPlayersMessage("選手マスターを読み込めませんでした: " + error.message, true);
    }
  }
  function getFilteredGlobalPlayers() {
    const query = normalizedPlayerName($("playerCenterSearch")?.value);
    const active = $("playerCenterActive")?.value || "all";
    return globalPlayers.filter(p => {
      const names = [p.display_name, p.id, p.nationality, ...(p.former_names || [])];
      const matchesQuery = !query || names.some(value => normalizedPlayerName(value).includes(query));
      const matchesActive = active === "all" || (active === "active" ? p.is_active : !p.is_active);
      const isVisibleIdentity = !p.merged_into_player_id || !!query;
      return isVisibleIdentity && matchesQuery && matchesActive;
    });
  }
  function renderGlobalPlayers() {
    const body = $("globalPlayersBody");
    if (!body) return;
    body.replaceChildren();
    const rows = getFilteredGlobalPlayers();
    const count = $("playerCenterCount");
    if (count) count.textContent = rows.length + " / " + globalPlayers.length + "人を表示";
    if (!rows.length) {
      const tr = document.createElement("tr"), td = document.createElement("td");
      td.colSpan = 5; td.textContent = globalPlayers.length ? "条件に一致する選手はいません。" : t("globalPlayerNone");
      tr.appendChild(td); body.appendChild(tr); return;
    }
    for (const p of rows) {
      const tr = document.createElement("tr");
      const values = [p.id, p.display_name, p.nationality || "—", p.is_active ? "有効" : "無効"];
      for (const value of values) { const td = document.createElement("td"); td.textContent = value; tr.appendChild(td); }
      const action = document.createElement("td");
      const detail = document.createElement("button");
      detail.type = "button"; detail.className = "outline-button"; detail.textContent = "詳細";
      detail.dataset.playerAction = "detail"; detail.dataset.playerId = p.id;
      action.append(detail);
      if (canManageGlobalPlayers()) {
        const edit = document.createElement("button");
        edit.type = "button"; edit.className = "outline-button"; edit.textContent = "編集";
        edit.dataset.playerAction = "edit"; edit.dataset.playerId = p.id;
        edit.disabled = !!p.merged_into_player_id;
        const toggle = document.createElement("button");
        toggle.type = "button"; toggle.className = "outline-button";
        toggle.textContent = p.is_active ? "無効化" : "有効化";
        toggle.disabled = !!p.merged_into_player_id;
        toggle.dataset.playerAction = "toggle"; toggle.dataset.playerId = p.id;
        action.append(document.createTextNode(" "), edit, document.createTextNode(" "), toggle);
      }
      tr.appendChild(action); body.appendChild(tr);
    }
  }
  function resetGlobalPlayerForm() {
    editingGlobalPlayerId = null;
    $("globalPlayerForm").reset();
    $("globalPlayerActive").checked = true;

    $("globalPlayerFormHeading").textContent = "選手を新規登録";
    $("saveGlobalPlayer").textContent = "選手情報を保存";
    $("globalPlayerForm").hidden = true;
    renderPlayerPositionOptions();
  }
  function openGlobalPlayerEditor(player = null) {
    if (!canManageGlobalPlayers()) return;
    resetGlobalPlayerForm();
    editingGlobalPlayerId = player?.id || null;
    $("globalPlayerFormHeading").textContent = player ? "選手情報を編集" : "選手を新規登録";
    $("globalPlayerName").value = player?.display_name || "";
    $("globalPlayerFormerNames").value = (player?.former_names || []).join("\\n");
    $("globalPlayerNationality").value = player?.nationality || "";
    $("globalPlayerProfile").value = player?.profile || "";

    $("globalPlayerActive").checked = player ? !!player.is_active : true;
    $("globalPlayerReason").value = "";
    const selected = playerDetailCache.positions.map(x => x.position_option_id);
    renderPlayerPositionOptions(player ? selected : []);
    $("globalPlayerForm").hidden = false;
    $("globalPlayerForm").scrollIntoView({ behavior: "smooth", block: "start" });
  }
  async function saveGlobalPlayer(event) {
    event.preventDefault();
    if (!canManageGlobalPlayers()) { globalPlayersMessage(t("globalPlayerPermission"), true); return; }
    const payload = {
      display_name: $("globalPlayerName").value.trim(),
      former_names: $("globalPlayerFormerNames").value.split(/[,\\n、]/).map(v => v.trim()).filter(Boolean),
      nationality: $("globalPlayerNationality").value.trim() || null,
      profile: $("globalPlayerProfile").value.trim() || null,
      is_active: $("globalPlayerActive").checked
    };
    if (!payload.display_name) return;
    const normalize = normalizedPlayerName;
    const duplicateMatches = globalPlayers.filter(p => !p.merged_into_player_id && p.id !== editingGlobalPlayerId && (
      [p.display_name, ...(p.former_names || [])].some(n => normalize(n) === normalize(payload.display_name)) ||
      payload.former_names.some(n =>
        [p.display_name, ...(p.former_names || [])].some(old => normalize(old) === normalize(n))
      )
    ));
    if (duplicateMatches.length) {
      const labels = duplicateMatches.map(p => p.display_name + " (" + p.id + ")").join("\\n");
      if (!window.confirm("同じ名前・旧姓・別名に一致する可能性のある選手がいます。自動統合は行いません。\n" + labels + "\nそれでも登録・保存しますか？")) return;
    }
    const button = $("saveGlobalPlayer");
    button.disabled = true;
    try {
      let result;
      if (editingGlobalPlayerId) {
        result = await client.from("players").update(payload).eq("id", editingGlobalPlayerId).select("id").single();
      } else {
        result = await client.from("players").insert(payload).select("id").single();
      }
      if (result.error) throw result.error;
      const playerId = result.data.id;
      const selectedPositions = [...$("globalPlayerPositionOptions").querySelectorAll('input[type="checkbox"]:checked')].map(x => x.value);
      const deleteResult = await client.from("player_positions").delete().eq("player_id", playerId);
      if (deleteResult.error) throw deleteResult.error;
      if (selectedPositions.length) {
        const insertResult = await client.from("player_positions").insert(selectedPositions.map(position_option_id => ({ player_id: playerId, position_option_id })));
        if (insertResult.error) throw insertResult.error;
      }
      const reason = $("globalPlayerReason").value.trim();
      if (reason) {
        const noteResult = await client.from("player_audit_logs").insert({
          player_id: playerId, actor_user_id: (await client.auth.getUser()).data.user?.id,
          action: "operation_reason", reason, details: { source: "player_center" }
        });
        if (noteResult.error) throw noteResult.error;
      }
      resetGlobalPlayerForm();
      await loadGlobalPlayers();
      if (selectedGlobalPlayerId === playerId) await openGlobalPlayerDetail(playerId);
      globalPlayersMessage("選手情報を保存しました。");
    } catch (error) {
      globalPlayersMessage("選手情報を保存できませんでした: " + error.message, true);
    } finally { button.disabled = false; }
  }
  function setPlayerCenterView(view) {
    const views = { list: "playerListView", audit: "playerAuditView", csv: "playerCsvView", master: "playerMasterView", detail: "playerDetailView" };
    Object.entries(views).forEach(([key, id]) => { $(id).hidden = key !== view; });
    document.querySelectorAll("[data-player-view]").forEach(btn => btn.classList.toggle("is-active", btn.dataset.playerView === view));
    if (view === "audit") loadPlayerAuditLogs();
    if (view === "master") loadPlayerPositionMaster();
    if (view === "csv") updatePlayerCsvPermission();
  }
  async function openGlobalPlayersManagement() {
    if (!canViewGlobalPlayers()) { globalPlayersMessage(t("globalPlayerPermission"), true); return; }
    hideAllAdminModulePanels();
    $("globalPlayersPanel").hidden = false;
    $("newGlobalPlayerButton").hidden = !canManageGlobalPlayers();
    $("playerCsvNav").hidden = !isSuperAdmin();
    $("playerMasterNav").hidden = !isSuperAdmin();
    const auditNav = document.querySelector('[data-player-view="audit"]');
    if (auditNav) auditNav.hidden = !canManageGlobalPlayers();
    setPlayerCenterView("list");
    resetGlobalPlayerForm();
    await loadGlobalPlayers();
    $("globalPlayersPanel").scrollIntoView({ behavior: "smooth", block: "start" });
  }
  async function openGlobalPlayerDetail(playerId) {
    const player = globalPlayers.find(p => p.id === playerId);
    if (!player) return;
    selectedGlobalPlayerId = playerId;
    currentPlayerDetailTab = "basic";
    $("playerDetailTitle").textContent = player.display_name;
    $("playerDetailId").textContent = "選手ID：" + player.id;
    $("playerDetailEditButton").hidden = !canManageGlobalPlayers() || !!player.merged_into_player_id;
    setPlayerCenterView("detail");
    $("playerDetailContent").textContent = "詳細情報を読み込んでいます...";
    try {
      const [positions, affiliations, contracts, rankings, logs, movements, teams, seasons] = await Promise.all([
        client.from("player_positions").select("position_option_id,player_position_options(label,position_key)").eq("player_id", playerId),
        client.from("team_players").select("id,team_id,season_id,name,jersey_number,position,nationality,batting_hand,throwing_hand,profile,notes,sort_order,is_active,created_at,team:teams(name,league_id),season:seasons(name,start_date,end_date,league_id)").eq("player_id", playerId).order("created_at", { ascending: false }),
        client.from("player_contracts").select("id,team_id,league_id,start_date,end_date,contract_status,notes,created_at,team:teams(name),league:leagues(name)").eq("player_id", playerId).order("start_date", { ascending: false }),
        client.from("player_rankings").select("id,player_name,team_id,value,rank_order,category:ranking_categories(label)").eq("player_id", playerId).order("rank_order"),
        client.from("player_audit_logs").select("id,action,reason,details,created_at,actor_user_id").eq("player_id", playerId).order("created_at", { ascending: false }).limit(100),
        client.from("player_movement_history").select("id,from_team_id,to_team_id,from_season_id,to_season_id,reason,draft_round,counterpart_team_id,effective_date,notes,created_at,from_team:teams!player_movement_history_from_team_id_fkey(name),to_team:teams!player_movement_history_to_team_id_fkey(name),counterpart_team:teams!player_movement_history_counterpart_team_id_fkey(name)").eq("player_id", playerId).order("effective_date", { ascending: false }),
        client.from("teams").select("id,name,league_id,is_active").eq("is_active", true).order("name"),
        client.from("seasons").select("id,name,league_id,start_date,end_date,is_current").order("start_date", { ascending: false })
      ]);
      const dataError = [positions, affiliations, contracts, rankings, logs, movements, teams, seasons].find(result => result.error);
      if (dataError) throw dataError.error;
      playerDetailCache = {
        positions: positions.data || [], affiliations: affiliations.data || [], contracts: contracts.data || [],
        rankings: rankings.data || [], logs: logs.data || [], movements: movements.data || [],
        teams: teams.data || [], seasons: seasons.data || []
      };
      renderPlayerDetailTab();
    } catch (error) {
      $("playerDetailContent").textContent = "詳細情報を読み込めませんでした: " + error.message;
    }
  }
  async function mergeGlobalPlayerIdentity(targetPlayerId, reason) {
    if (!canManageGlobalPlayers() || !selectedGlobalPlayerId || !targetPlayerId) return;
    const source=globalPlayers.find(p=>p.id===selectedGlobalPlayerId);
    const target=globalPlayers.find(p=>p.id===targetPlayerId);
    if(!source||!target)return;
    if(!window.confirm("「"+source.display_name+"」を「"+target.display_name+"」へ統合します。\n選手IDは削除せず、所属・成績・契約の紐付けを移します。\nこの操作を実行しますか？"))return;
    const {data,error}=await client.rpc("merge_player_identities",{
      source_player_id:source.id,target_player_id:target.id,operation_reason:reason||null
    });
    if(error){globalPlayersMessage("選手を統合できませんでした: "+error.message,true);return;}
    await loadGlobalPlayers();
    await openGlobalPlayerDetail(source.id);
    globalPlayersMessage("選手を統合しました。操作ID: "+data);
  }
  async function splitGlobalPlayerIdentity() {
    if(!canManageGlobalPlayers()||!selectedGlobalPlayerId)return;
    const source=globalPlayers.find(p=>p.id===selectedGlobalPlayerId);
    if(!source?.merged_into_player_id)return;
    const {data:operation,error:findError}=await client.from("player_identity_merge_operations")
      .select("id,target_player_id").eq("source_player_id",source.id).is("reversed_at",null)
      .order("created_at",{ascending:false}).limit(1).maybeSingle();
    if(findError){globalPlayersMessage("統合履歴を読み込めませんでした: "+findError.message,true);return;}
    if(!operation){globalPlayersMessage("有効な統合履歴が見つかりません。",true);return;}
    const reason=$("playerMergeReason")?.value.trim()||"";
    if(!window.confirm("「"+source.display_name+"」の統合を解除します。\n統合時に移した所属・成績・契約などの紐付けを復元します。\n実行しますか？"))return;
    const {error}=await client.rpc("split_player_identity_merge",{
      operation_id:operation.id,operation_reason:reason||null
    });
    if(error){globalPlayersMessage("統合を解除できませんでした: "+error.message,true);return;}
    await loadGlobalPlayers();
    await openGlobalPlayerDetail(source.id);
    globalPlayersMessage("選手の統合を解除しました。");
  }
  function renderPlayerDetailTab() {
    const player = globalPlayers.find(p => p.id === selectedGlobalPlayerId);
    const host = $("playerDetailContent");
    if (!player || !host) return;
    host.replaceChildren();
    document.querySelectorAll("[data-player-detail-tab]").forEach(btn => btn.classList.toggle("is-active", btn.dataset.playerDetailTab === currentPlayerDetailTab));
    const section = document.createElement("div"); section.className = "player-detail-section";
    const addLine = (label, value) => {
      const row = document.createElement("div"); row.className = "player-detail-row";
      const strong = document.createElement("strong"); strong.textContent = label;
      const span = document.createElement("span"); span.textContent = value || "—";
      row.append(strong, span); section.appendChild(row);
    };
    if (currentPlayerDetailTab === "basic") {
      addLine("選手名", player.display_name);
      addLine("選手ID", player.id);
      addLine("国籍", player.nationality);
      addLine("システム上の状態", player.is_active ? "有効" : "無効");
      addLine("旧姓・別名", (player.former_names || []).join("、"));
      addLine("守備位置", playerDetailCache.positions.map(x => x.player_position_options?.label).filter(Boolean).join("、"));
      addLine("プロフィール", player.profile);
      if(player.merged_into_player_id){
        const target=globalPlayers.find(p=>p.id===player.merged_into_player_id);
        addLine("統合状態","統合済み："+(target?.display_name||player.merged_into_player_id));
        const reasonLabel=document.createElement("label");reasonLabel.textContent="統合解除の理由（任意）";
        const reasonInput=document.createElement("textarea");reasonInput.id="playerMergeReason";reasonInput.rows=2;reasonInput.maxLength=1000;
        const split=document.createElement("button");split.type="button";split.className="outline-button";split.textContent="統合を解除";
        split.addEventListener("click",()=>splitGlobalPlayerIdentity());
        section.append(reasonLabel,reasonInput,split);
      }else{
        const mergeHeading=document.createElement("h4");mergeHeading.textContent="別の選手情報と統合";
        const mergeHelp=document.createElement("p");mergeHelp.className="muted";mergeHelp.textContent="統合先を選択してください。別人の可能性がある場合は実行しないでください。";
        const targetSelect=document.createElement("select");targetSelect.id="playerMergeTarget";
        const placeholder=document.createElement("option");placeholder.value="";placeholder.textContent="統合先の選手を選択";targetSelect.appendChild(placeholder);
        for(const candidate of globalPlayers){
          if(candidate.id===player.id||candidate.merged_into_player_id)continue;
          const option=document.createElement("option");option.value=candidate.id;option.textContent=candidate.display_name+" · "+candidate.id;
          targetSelect.appendChild(option);
        }
        const reasonLabel=document.createElement("label");reasonLabel.textContent="統合理由（任意）";
        const reasonInput=document.createElement("textarea");reasonInput.id="playerMergeReason";reasonInput.rows=2;reasonInput.maxLength=1000;
        const mergeButton=document.createElement("button");mergeButton.type="button";mergeButton.className="outline-button";mergeButton.textContent="選択した選手へ統合";
        mergeButton.addEventListener("click",()=>mergeGlobalPlayerIdentity(targetSelect.value,reasonInput.value.trim()));
        section.append(mergeHeading,mergeHelp,targetSelect,reasonLabel,reasonInput,mergeButton);
      }
      if(!player.merged_into_player_id){
        const edit = document.createElement("button"); edit.type = "button"; edit.className = "primary-button"; edit.textContent = "選手情報を編集";
        edit.addEventListener("click", () => openGlobalPlayerEditor(player));
        section.appendChild(edit);
      }
    } else if (currentPlayerDetailTab === "affiliations") {
      if (!playerDetailCache.affiliations.length) addLine("所属履歴", "紐付いた所属記録はありません。");
      for (const row of playerDetailCache.affiliations) {
        const period = row.season ? ((row.season.start_date || "開始日未設定") + " ～ " + (row.season.end_date || "終了日未設定")) : "期間情報なし";
        addLine((row.team?.name || "チーム未設定") + " / " + (row.season?.name || "シーズン未設定"),
          period + "・背番号 " + (row.jersey_number || "—") + "・守備位置 " + (row.position || "—") + "・" + (row.is_active ? "登録中" : "登録終了"));
      }
      if (playerDetailCache.movements.length) {
        const reasonLabels = {pre_sign:"Pre-sign",draft:"Draft",sign:"sign",waiver:"waiver",release:"release",remove:"remove",receive:"receive",trade:"Trade",suspended:"Suspended",free_agency:"FA移籍",contract_expired:"契約満了",retirement:"引退",other:"その他"};
        for (const movement of playerDetailCache.movements) {
          addLine("移籍履歴：" + (movement.reason==="draft"&&movement.draft_round ? "Draft（"+movement.draft_round+"巡目）" : (reasonLabels[movement.reason] || movement.reason)),
            (movement.from_team?.name || "所属なし") + " → " + (movement.to_team?.name || "退団") +
            " / " + movement.effective_date + (movement.counterpart_team?.name ? " / 相手：" + movement.counterpart_team.name : "") +
            (movement.notes ? " / " + movement.notes : ""));
        }
      }
    } else if (currentPlayerDetailTab === "contracts") {
      if (!playerDetailCache.contracts.length) addLine("契約履歴", "登録された契約履歴はありません。契約情報はリーグ側の選手名簿から登録できます。");
      for (const contract of playerDetailCache.contracts) {
        const statusLabel = {active:"契約中",ended:"契約終了",terminated:"途中終了",other:"その他"}[contract.contract_status] || contract.contract_status;
        addLine((contract.team?.name || "チーム未設定") + " / " + (contract.league?.name || "リーグ未設定"),
          (contract.start_date || "開始日未設定") + " ～ " + (contract.end_date || "終了日未設定") + " / " + statusLabel + (contract.notes ? " / " + contract.notes : ""));
      }
    } else if (currentPlayerDetailTab === "stats") {
      if (!playerDetailCache.rankings.length) addLine("成績", "この選手IDに紐付いたランキング記録はありません。");
      for (const row of playerDetailCache.rankings) addLine(row.category?.label || "成績", String(row.value) + "（順位 " + row.rank_order + "）");
    } else if (currentPlayerDetailTab === "logs") {
      if (!playerDetailCache.logs.length) addLine("操作履歴", "この選手の操作履歴はありません。");
      for (const row of playerDetailCache.logs) addLine(new Date(row.created_at).toLocaleString("ja-JP") + " / " + row.action, row.reason || JSON.stringify(row.details || {}));
    }
    host.appendChild(section);
  }
  async function loadPlayerAuditLogs() {
    if (!canManageGlobalPlayers()) return;
    const body = $("playerAuditBody"); body.replaceChildren();
    $("playerAuditMessage").textContent = "履歴を読み込んでいます...";
    let query = client.from("player_audit_logs").select("id,player_id,actor_user_id,action,reason,details,created_at").order("created_at", { ascending: false }).limit(500);
    const playerId = $("playerAuditIdFilter").value.trim();
    const actorId = $("playerAuditActorFilter").value.trim();
    const action = $("playerAuditActionFilter").value;
    const from = $("playerAuditFrom").value, to = $("playerAuditTo").value;
    if (playerId) query = query.eq("player_id", playerId);
    if (actorId) query = query.eq("actor_user_id", actorId);
    if (action) query = query.eq("action", action);
    if (from) query = query.gte("created_at", from + "T00:00:00+09:00");
    if (to) query = query.lte("created_at", to + "T23:59:59+09:00");
    const { data, error } = await query;
    if (error) { $("playerAuditMessage").textContent = "履歴を読み込めませんでした: " + error.message; return; }
    playerAuditRows = data || [];
    for (const row of playerAuditRows) {
      const tr = document.createElement("tr");
      const vals = [new Date(row.created_at).toLocaleString("ja-JP"), row.actor_user_id || "—", row.player_id || "—", row.action, row.reason || JSON.stringify(row.details || {})];
      vals.forEach(v => { const td = document.createElement("td"); td.textContent = String(v); tr.appendChild(td); });
      body.appendChild(tr);
    }
    $("playerAuditMessage").textContent = playerAuditRows.length + "件を表示（最新500件まで）";
  }
  async function loadPlayerPositionMaster() {
    await loadGlobalPlayerPositionOptions();
    const body = $("playerPositionOptionsBody"); body.replaceChildren();
    for (const option of globalPlayerPositionOptions) {
      const tr = document.createElement("tr");
      [option.label, option.position_key, option.is_active ? "有効" : "無効"].forEach(v => { const td = document.createElement("td"); td.textContent = v; tr.appendChild(td); });
      const td = document.createElement("td");
      const edit = document.createElement("button"); edit.type = "button"; edit.className = "outline-button"; edit.textContent = "名称変更";
      edit.disabled = !isSuperAdmin();
      edit.addEventListener("click", async () => {
        if (!isSuperAdmin()) return;
        const nextLabel = window.prompt("守備位置の表示名を入力してください。", option.label);
        if (nextLabel === null) return;
        const label = nextLabel.trim();
        if (!label || label === option.label) return;
        const duplicate = globalPlayerPositionOptions.some(item => item.id !== option.id && item.label.trim().toLocaleLowerCase() === label.toLocaleLowerCase());
        if (duplicate) { globalPlayersMessage("同じ表示名が既に登録されています。", true); return; }
        const { error } = await client.from("player_position_options").update({ label, updated_at: new Date().toISOString() }).eq("id", option.id);
        if (error) globalPlayersMessage(error.message, true); else { await loadPlayerPositionMaster(); globalPlayersMessage("守備位置名を変更しました。"); }
      });
      const toggle = document.createElement("button"); toggle.type = "button"; toggle.className = "outline-button";
      toggle.textContent = option.is_active ? "無効化" : "有効化";
      toggle.disabled = !isSuperAdmin();
      toggle.addEventListener("click", async () => {
        if (!isSuperAdmin() || !window.confirm(option.label + "を" + (option.is_active ? "無効化" : "有効化") + "しますか？")) return;
        const { error } = await client.from("player_position_options").update({ is_active: !option.is_active, updated_at: new Date().toISOString() }).eq("id", option.id);
        if (error) globalPlayersMessage(error.message, true); else await loadPlayerPositionMaster();
      });
      td.append(edit, document.createTextNode(" "), toggle); tr.appendChild(td); body.appendChild(tr);
    }
    $("playerMasterDenied").hidden = isSuperAdmin();
    $("playerPositionOptionForm").hidden = !isSuperAdmin();
    const issueBody=$("playerPositionMigrationIssuesBody");
    issueBody.replaceChildren();
    const issues=await client.from("player_position_migration_issues").select("id,team_player_id,original_value,created_at,resolved_at").is("resolved_at",null).order("created_at");
    if(issues.error){
      $("playerPositionMigrationIssuesMessage").textContent="未変換データを読み込めませんでした: "+issues.error.message;
    }else{
      for(const issue of issues.data||[]){
        const row=document.createElement("tr");
        [issue.original_value,issue.team_player_id,"未変換"].forEach(value=>{const cell=document.createElement("td");cell.textContent=value;row.appendChild(cell);});
        issueBody.appendChild(row);
      }
      $("playerPositionMigrationIssuesMessage").textContent=(issues.data||[]).length+"件の未変換データ";
    }
  }
  function updatePlayerCsvPermission() {
    const allowed = isSuperAdmin();
    $("playerCsvDenied").hidden = allowed;
    $("playerCsvControls").hidden = !allowed;
  }
  function csvCell(value) {
    const textValue = value === null || value === undefined ? "" : Array.isArray(value) ? value.join(" | ") : typeof value === "object" ? JSON.stringify(value) : String(value);
    return '"' + textValue.replace(/"/g, '""') + '"';
  }
  async function exportPlayerCsv() {
    if (!isSuperAdmin()) { $("playerCsvMessage").textContent = "CSV出力はSUPER ADMIN限定です。"; return; }
    const dataset = $("playerCsvDataset").value;
    const fields = [...$("playerCsvFields").querySelectorAll('input[type="checkbox"]:checked')].map(x => x.dataset.csvField);
    if (!fields.length) { $("playerCsvMessage").textContent = "出力項目を1つ以上選択してください。"; return; }
    let rows = [], source = [];
    if (dataset === "players") {
      source = getFilteredGlobalPlayers();
      const playerIds = source.map(p => p.id);
      const positionResult = playerIds.length
        ? await client.from("player_positions").select("player_id,player_position_options(label)").in("player_id", playerIds)
        : { data: [], error: null };
      if (positionResult.error) throw positionResult.error;
      const positionLabels = new Map();
      for (const item of positionResult.data || []) {
        if (!positionLabels.has(item.player_id)) positionLabels.set(item.player_id, []);
        if (item.player_position_options?.label) positionLabels.get(item.player_id).push(item.player_position_options.label);
      }
      rows = source.map(p => fields.map(field =>
        field === "is_active" ? (p[field] ? "有効" : "無効") :
        field === "positions" ? (positionLabels.get(p.id) || []).join("、") : p[field]
      ));
    } else if (dataset === "affiliations") {
      const ids = getFilteredGlobalPlayers().map(p => p.id);
      let query = client.from("team_players").select("player_id,name,jersey_number,position,nationality,is_active,created_at,team:teams(name),season:seasons(name,start_date,end_date)");
      if (ids.length) query = query.in("player_id", ids); else query = query.eq("player_id", "00000000-0000-0000-0000-000000000000");
      const result = await query.order("created_at", { ascending: false });
      if (result.error) throw result.error;
      source = result.data || [];
      rows = source.map(r => fields.map(field => field === "team" ? r.team?.name : field === "season" ? r.season?.name : field === "player_name" ? r.name : r[field]));
    } else if (dataset === "contracts") {
      const ids = getFilteredGlobalPlayers().map(p => p.id);
      let query = client.from("player_contracts").select("player_id,team_id,league_id,start_date,end_date,contract_status,notes,created_at,team:teams(name),league:leagues(name)");
      if (ids.length) query = query.in("player_id", ids); else query = query.eq("player_id", "00000000-0000-0000-0000-000000000000");
      const result = await query.order("start_date", { ascending: false });
      if (result.error) throw result.error;
      source = result.data || [];
      rows = source.map(r => fields.map(field => field === "team" ? r.team?.name : field === "league" ? r.league?.name : r[field]));
    } else {
      let auditQuery = client.from("player_audit_logs").select("player_id,actor_user_id,action,reason,details,created_at").order("created_at", { ascending: false }).limit(5000);
      const filteredIds = getFilteredGlobalPlayers().map(p => p.id);
      if (filteredIds.length) auditQuery = auditQuery.in("player_id", filteredIds);
      else if ($("playerCenterSearch").value || $("playerCenterActive").value !== "all") auditQuery = auditQuery.eq("player_id", "00000000-0000-0000-0000-000000000000");
      const result = await auditQuery;
      if (result.error) throw result.error;
      source = result.data || [];
      rows = source.map(r => fields.map(field => r[field]));
    }
    const csv = "\uFEFF" + [fields.join(","), ...rows.map(row => row.map(csvCell).join(","))].join("\r\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url;
    a.download = "ahba-player-" + dataset + "-" + new Date().toISOString().slice(0,10) + ".csv";
    document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
    const user = await client.auth.getUser();
    const log = await client.from("player_audit_logs").insert({
      actor_user_id: user.data.user?.id, action: "csv_export",
      details: { dataset, record_count: source.length, fields, filters: { search: $("playerCenterSearch").value, is_active: $("playerCenterActive").value } }
    });
    if (log.error) throw log.error;
    $("playerCsvMessage").textContent = source.length + "件をCSV出力しました。";
  }
  function rosterMessage(message, error = false) {
    const node = $("rosterMessage");
    node.textContent = message;
    node.dataset.state = error ? "error" : "normal";
  }
  function syncDraftRoundField(){const draft=$("playerAcquisitionType").value==="draft";$("draftRoundField").hidden=!draft;$("playerDraftRound").required=draft;if(!draft)$("playerDraftRound").value="";}

  function resetPlayerForm() {
    editingPlayerId = null; $("playerForm").reset(); $("playerActive").checked = true; $("playerNotes").value = ""; populateGlobalPlayerSelect($("playerGlobalSelect")); $("playerName").readOnly = false; $("playerNationality").readOnly = false;
    $("playerFormHeading").textContent = t("playerAdd"); $("savePlayerButton").textContent = t("playerCreate"); $("cancelPlayerEdit").hidden = true; $("playerAcquisitionType").value=""; $("playerDraftRound").value=""; syncDraftRoundField();
  }
  function resetStaffForm() {
    editingStaffId = null; $("staffForm").reset(); $("staffPlayerSelect").value = ""; $("staffActive").checked = true; $("staffSortOrder").value = "1";
    $("staffFormHeading").textContent = t("staffAdd"); $("saveStaffButton").textContent = t("staffCreate"); $("cancelStaffEdit").hidden = true;
  }
  function fillRosterSelect(select, rows, labelFn) {
    const previous = select.value; select.replaceChildren();
    for (const row of rows) {
      const option = document.createElement("option"); option.value = row.id; option.textContent = labelFn(row); select.appendChild(option);
    }
    if (rows.some(row => row.id === previous)) select.value = previous;
  }
  function renderRosterTransferForm(player, sourceTeamId, sourceSeasonId, sourceRow, leagueId) {
    const existing = sourceRow.nextElementSibling;
    if (existing?.dataset.transferForm === player.id) { existing.remove(); return; }
    document.querySelectorAll("[data-roster-transfer-form]").forEach(node => node.remove());
    const teams = operationTeams.filter(item => item.league_id === leagueId && item.is_active && item.id !== sourceTeamId);
    const seasons = operationSeasons.filter(item => item.league_id === leagueId);
    if (!teams.length || !seasons.length) { rosterMessage("同じリーグ内に移籍先チームまたはシーズンがありません。", true); return; }
    const row = document.createElement("tr");
    row.dataset.transferForm = player.id;
    row.dataset.rosterTransferForm = "true";
    const cell = document.createElement("td"); cell.colSpan = 7;
    const form = document.createElement("form"); form.className = "admin-create-form league-form roster-transfer-form";
    const heading = document.createElement("h4"); heading.textContent = player.name + " の移籍・退団";
    const help = document.createElement("p"); help.className = "muted";
    help.textContent = "このリーグ内でのみ処理します。Tradeはトレード、receiveは他チームからの獲得、releaseは非ドラフト選手（Pre-signを含む）の放出、removeはドラフト選手の放出に使用します。";
    form.append(heading, help);
    const makeLabel = (labelText, control) => { const label=document.createElement("label"); label.append(document.createTextNode(labelText),control); form.appendChild(label); };
    const reason = document.createElement("select");
    for (const [value,label] of [["trade","Trade"],["receive","receive（獲得）"],["release","release"],["remove","remove"],["suspended","Suspended（停止）"]]) {
      const option=document.createElement("option"); option.value=value; option.textContent=label; reason.appendChild(option);
    }
    makeLabel("移籍・退団理由",reason);
    const destinationWrap=document.createElement("div");
    const team=document.createElement("select");
    const teamPlaceholder=document.createElement("option"); teamPlaceholder.value=""; teamPlaceholder.textContent="移籍先チームを選択"; team.appendChild(teamPlaceholder);
    for(const item of teams){const option=document.createElement("option");option.value=item.id;option.textContent=item.name;team.appendChild(option);}
    makeLabel("移籍先チーム",team); destinationWrap.appendChild(team.parentElement);
    const season=document.createElement("select");
    const seasonPlaceholder=document.createElement("option");seasonPlaceholder.value="";seasonPlaceholder.textContent="移籍先シーズンを選択";season.appendChild(seasonPlaceholder);
    const seasonLabel=document.createElement("label");seasonLabel.append(document.createTextNode("移籍先シーズン"),season);destinationWrap.appendChild(seasonLabel);
    const counterpart=document.createElement("select");
    const noCounterpart=document.createElement("option");noCounterpart.value="";noCounterpart.textContent="相手チームを選択";counterpart.appendChild(noCounterpart);
    for(const item of teams){const option=document.createElement("option");option.value=item.id;option.textContent=item.name;counterpart.appendChild(option);}
    const counterpartWrap=document.createElement("div"); const counterpartLabel=document.createElement("label"); counterpartLabel.append(document.createTextNode("トレード相手チーム"),counterpart); counterpartWrap.appendChild(counterpartLabel); counterpartWrap.hidden=true;
    const date=document.createElement("input");date.type="date";const now=new Date();date.value=[now.getFullYear(),String(now.getMonth()+1).padStart(2,"0"),String(now.getDate()).padStart(2,"0")].join("-");
    makeLabel("移籍日・退団日",date);
    const notes=document.createElement("textarea");notes.rows=2;notes.maxLength=1000;notes.placeholder="補足（任意）";makeLabel("備考",notes);
    const message=document.createElement("p");message.className="muted";message.setAttribute("role","status");
    const actions=document.createElement("div");
    const submit=document.createElement("button");submit.type="submit";submit.className="primary-button";submit.textContent="移籍を確定";
    const cancel=document.createElement("button");cancel.type="button";cancel.className="outline-button";cancel.textContent="キャンセル";cancel.style.marginLeft="8px";cancel.addEventListener("click",()=>row.remove());
    actions.append(submit,cancel);
    const refreshSeasons=()=>{
      season.replaceChildren();const placeholder=document.createElement("option");placeholder.value="";placeholder.textContent="移籍先シーズンを選択";season.appendChild(placeholder);
      for(const item of seasons){const option=document.createElement("option");option.value=item.id;option.textContent=item.name+(item.is_current?"（現行）":"");season.appendChild(option);}
      const current=seasons.find(item=>item.is_current);if(current)season.value=current.id;
    };
    const syncReason=()=>{
      const needsDestination=reason.value==="trade"||reason.value==="receive";
      destinationWrap.hidden=!needsDestination;counterpartWrap.hidden=reason.value!=="trade";
      team.required=needsDestination;season.required=needsDestination;counterpart.required=reason.value==="trade";
      submit.textContent="処理を確定";
    };
    reason.addEventListener("change",syncReason);refreshSeasons();syncReason();
    form.append(destinationWrap,counterpartWrap,message,actions);
    form.addEventListener("submit",async event=>{
      event.preventDefault();
      if(!canManageLeagueOperations())return;
      if((reason.value==="trade"||reason.value==="receive") && (!team.value||!season.value)){message.textContent="移籍先チームとシーズンを選択してください。";return;}
      if(reason.value==="trade"&&!counterpart.value){message.textContent="トレード相手チームを選択してください。";return;}
      if(!window.confirm(player.name+" の所属変更を実行します。\nこのリーグ内の所属のみが変更されます。よろしいですか？"))return;
      submit.disabled=true;message.textContent="処理しています...";
      try{
        const {data,error}=await client.rpc("transfer_player_affiliation",{
          p_source_affiliation_id:player.id,
          p_target_team_id:team.value||null,
          p_target_season_id:season.value||null,
          p_reason:reason.value,
          p_counterpart_team_id:counterpart.value||null,
          p_effective_date:date.value,
          p_notes:notes.value.trim()||null
        });
        if(error)throw error;
        row.remove();
        await loadRosterRecords();
        rosterMessage("移籍・退団を記録しました。操作ID："+data);
      }catch(error){message.textContent="移籍・退団に失敗しました："+error.message;message.dataset.state="error";}
      finally{submit.disabled=false;}
    });
    cell.appendChild(form);row.appendChild(cell);sourceRow.after(row);
  }

  async function loadRosterRecords() {
    if (!globalPlayers.length) await loadGlobalPlayers();
    const teamId = $("rosterTeamSelect").value, seasonId = $("rosterSeasonSelect").value;
    const playerBody = $("playerManagementBody"), staffBody = $("staffManagementBody");
    playerBody.replaceChildren(); staffBody.replaceChildren();
    if (!teamId || !seasonId) { rosterMessage(t("selectTeamSeason")); return; }
    rosterMessage(t("loadingRoster"));
    const [players, staff] = await Promise.all([
      client.from("team_players").select("id,player_id,name,jersey_number,position,nationality,batting_hand,throwing_hand,profile,notes,is_active,acquisition_type,draft_round,created_at").eq("team_id",teamId).eq("season_id",seasonId).order("created_at"),
      client.from("team_staff").select("id,player_id,name,role_title,assignment,profile,is_active,sort_order").eq("team_id",teamId).eq("season_id",seasonId).order("sort_order").order("name")
    ]);
    if (players.error || staff.error) { rosterMessage(art("dataFetchError") + (players.error || staff.error).message, true); return; }
    const acquisitionRank={pm:0,pre_sign:1,draft:2,receive:3,sign:4};
    const rosterPlayers=[...(players.data||[])].sort((a,b)=>(acquisitionRank[a.acquisition_type]??99)-(acquisitionRank[b.acquisition_type]??99)||(a.acquisition_type==="draft"?(a.draft_round??999)-(b.draft_round??999):0)||new Date(a.created_at||0)-new Date(b.created_at||0)||String(a.id).localeCompare(String(b.id)));
    for (const p of rosterPlayers) {
      const row=document.createElement("tr");
      [p.jersey_number || "—",p.name,p.position || "—",({pm:"PM",pre_sign:"Pre-sign",draft:"Draft"+(p.draft_round?" "+p.draft_round+"巡目":""),receive:"Receive",sign:"Sign"})[p.acquisition_type] || "—",p.notes ? "あり" : "—",p.is_active ? t("registered") : t("notRegistered")].forEach(value=>{const td=document.createElement("td");td.textContent=value;row.appendChild(td);});
      const td=document.createElement("td"), edit=document.createElement("button"), del=document.createElement("button");
      edit.type=del.type="button";edit.className=del.className="outline-button";edit.textContent=t("edit");del.textContent=t("delete");del.style.marginLeft="6px";
      edit.addEventListener("click",()=>{editingPlayerId=p.id;populateGlobalPlayerSelect($("playerGlobalSelect"),p.player_id||"");$("playerName").value=p.name||"";$("playerName").readOnly=!!p.player_id;$("playerNumber").value=p.jersey_number||"";$("playerPosition").value=p.position||"";$("playerNationality").value=p.nationality||"";$("playerNationality").readOnly=!!p.player_id;$("playerAcquisitionType").value=p.acquisition_type||"";$("playerDraftRound").value=p.draft_round||"";syncDraftRoundField();$("playerBatting").value=p.batting_hand||"";$("playerThrowing").value=p.throwing_hand||"";$("playerProfile").value=p.profile||"";$("playerNotes").value=p.notes||"";$("playerActive").checked=!!p.is_active;$("playerFormHeading").textContent=t("playerEdit");$("savePlayerButton").textContent=t("saveChanges");$("cancelPlayerEdit").hidden=false;$("playerForm").scrollIntoView({behavior:"smooth",block:"start"});});
      del.addEventListener("click",async()=>{if(!window.confirm(p.name+t("deletePlayerConfirm")))return;const r=await client.from("team_players").delete().eq("id",p.id).eq("team_id",teamId).eq("season_id",seasonId);if(r.error)rosterMessage(t("deleteError")+r.error.message,true);else await loadRosterRecords();});
      if (p.player_id && p.is_active && canManageLeagueOperations()) {
        const move=document.createElement("button");move.type="button";move.className="outline-button";move.textContent="移籍・退団";move.style.marginLeft="6px";
        const leagueId=operationTeams.find(item=>item.id===teamId)?.league_id;
        move.addEventListener("click",()=>renderRosterTransferForm(p,teamId,seasonId,row,leagueId));
        td.appendChild(move);
      }
      td.append(edit,del);row.appendChild(td);playerBody.appendChild(row);
    }
    for (const p of staff.data || []) {
      const row=document.createElement("tr");
      [p.name,p.role_title||"—",p.assignment||"—",p.is_active?t("active"):t("retired")].forEach(value=>{const td=document.createElement("td");td.textContent=value;row.appendChild(td);});
      const td=document.createElement("td"), edit=document.createElement("button"), del=document.createElement("button");
      edit.type=del.type="button";edit.className=del.className="outline-button";edit.textContent=t("edit");del.textContent=t("delete");del.style.marginLeft="6px";
      edit.addEventListener("click",()=>{editingStaffId=p.id;$("staffPlayerSelect").value=p.player_id||"";$("staffName").value=p.name||"";$("staffRole").value=p.role_title||"";$("staffSortOrder").value=String(p.sort_order??1);$("staffAssignment").value=p.assignment||"";$("staffProfile").value=p.profile||"";$("staffActive").checked=!!p.is_active;$("staffFormHeading").textContent=t("staffEdit");$("saveStaffButton").textContent=t("saveChanges");$("cancelStaffEdit").hidden=false;$("staffForm").scrollIntoView({behavior:"smooth",block:"start"});});
      del.addEventListener("click",async()=>{if(!window.confirm(p.name+t("deleteStaffConfirm")))return;const r=await client.from("team_staff").delete().eq("id",p.id).eq("team_id",teamId).eq("season_id",seasonId);if(r.error)rosterMessage(t("deleteError")+r.error.message,true);else await loadRosterRecords();});
      td.append(edit,del);row.appendChild(td);staffBody.appendChild(row);
    }
    rosterMessage(t("playerCount").replace("{players}",(players.data||[]).length).replace("{staff}",(staff.data||[]).length));
  }
  async function savePlayerRecord(event) {
    event.preventDefault(); const teamId=$("rosterTeamSelect").value, seasonId=$("rosterSeasonSelect").value;
    if(!teamId||!seasonId||!canManageLeagueOperations())return;
    const linkedPlayer=globalPlayers.find(item=>item.id===$("playerGlobalSelect").value);
    const payload={team_id:teamId,season_id:seasonId,player_id:linkedPlayer?.id||null,name:linkedPlayer?.display_name||$("playerName").value.trim(),jersey_number:$("playerNumber").value.trim()||null,position:$("playerPosition").value.trim()||null,nationality:linkedPlayer?.nationality||$("playerNationality").value.trim()||null,batting_hand:$("playerBatting").value||null,throwing_hand:$("playerThrowing").value||null,profile:$("playerProfile").value.trim()||null,notes:$("playerNotes").value.trim()||null,is_active:$("playerActive").checked,acquisition_type:$("playerAcquisitionType").value,draft_round:$("playerAcquisitionType").value==="draft"?(Number($("playerDraftRound").value)||null):null};
    if(!payload.name||!payload.acquisition_type||(payload.acquisition_type==="draft"&&(!payload.draft_round||payload.draft_round<1)))return;const button=$("savePlayerButton");button.disabled=true;
    try{
      if(!editingPlayerId&&!linkedPlayer){
        const {error}=await client.rpc("create_team_player_with_new_identity",{
          p_team_id:teamId,p_season_id:seasonId,p_name:payload.name,p_nationality:payload.nationality,
          p_profile:payload.profile,p_jersey_number:payload.jersey_number,p_position:payload.position,
          p_batting_hand:payload.batting_hand,p_throwing_hand:payload.throwing_hand,p_notes:payload.notes,
          p_is_active:payload.is_active,p_acquisition_type:payload.acquisition_type,p_draft_round:payload.draft_round
        });
        if(error)throw error;
      }else{
        const result=editingPlayerId
          ?await client.from("team_players").update({...payload,team_id:undefined,season_id:undefined}).eq("id",editingPlayerId).eq("team_id",teamId).eq("season_id",seasonId)
          :await client.from("team_players").insert(payload);
        if(result.error)throw result.error;
      }
      await loadGlobalPlayers();resetPlayerForm();await loadRosterRecords();
    }catch(error){rosterMessage(t("savePlayerError")+error.message,true);}finally{button.disabled=false;}
  }
  async function saveStaffRecord(event) {
    event.preventDefault(); const teamId=$("rosterTeamSelect").value, seasonId=$("rosterSeasonSelect").value;
    if(!teamId||!seasonId||!canManageLeagueOperations())return;
    const selectedStaffPlayerId = $("staffPlayerSelect").value || null;
    const selectedStaffPlayer = globalPlayers.find(player => player.id === selectedStaffPlayerId);
    const payload={team_id:teamId,season_id:seasonId,player_id:selectedStaffPlayerId,name:selectedStaffPlayer?.display_name || $("staffName").value.trim(),role_title:$("staffRole").value.trim()||null,sort_order:Math.max(0,Math.trunc(Number($("staffSortOrder").value)||0)),assignment:$("staffAssignment").value.trim()||null,profile:$("staffProfile").value.trim()||null,is_active:$("staffActive").checked};
    if(!payload.name)return;const button=$("saveStaffButton");button.disabled=true;
    try{const result=editingStaffId?await client.from("team_staff").update({player_id:payload.player_id,name:payload.name,role_title:payload.role_title,sort_order:payload.sort_order,assignment:payload.assignment,profile:payload.profile,is_active:payload.is_active}).eq("id",editingStaffId).eq("team_id",teamId).eq("season_id",seasonId):await client.from("team_staff").insert(payload);if(result.error)throw result.error;await loadGlobalPlayers();resetStaffForm();await loadRosterRecords();}
    catch(error){rosterMessage(t("saveStaffError")+error.message,true);}finally{button.disabled=false;}
  }



  async function loadSeasonTeamOptions() {
    const seasonId = $("participationSeasonSelect").value;
    const container = $("seasonTeamOptions");
    container.replaceChildren();
    if (!seasonId) { $("seasonTeamsMessage").textContent = "シーズンを選択してください。"; return; }
    const { data, error } = await client.from("season_teams").select("team_id").eq("season_id", seasonId);
    if (error) { $("seasonTeamsMessage").textContent = "参加チームを読み込めませんでした: " + error.message; return; }
    const selected = new Set((data || []).map(row => row.team_id));
    for (const team of operationTeams) {
      const assignedSeason = operationTeamSeasonMap.get(team.id);
      if (assignedSeason && assignedSeason !== seasonId) continue;
      const label = document.createElement("label");
      label.className = "league-publish-toggle";
      const input = document.createElement("input");
      input.type = "checkbox"; input.value = team.id; input.checked = selected.has(team.id); input.disabled = assignedSeason === seasonId;
      const span = document.createElement("span"); span.textContent = team.name + (assignedSeason === seasonId ? "（登録済み）" : "");
      label.append(input, span); container.appendChild(label);
    }
    $("seasonTeamsMessage").textContent = "参加チーム " + selected.size + "件";
  }

  async function saveSeasonTeamSelection() {
    const seasonId = $("participationSeasonSelect").value;
    if (!seasonId || !canManageLeagueOperations()) return;
    const selected = Array.from($("seasonTeamOptions").querySelectorAll('input[type="checkbox"]:checked')).map(input => input.value);
    const button = $("saveSeasonTeamsButton"); button.disabled = true;
    try {
      const newSelections = selected.filter(teamId => !operationTeamSeasonMap.has(teamId));
      if (newSelections.length) {
        const inserted = await client.from("season_teams").insert(newSelections.map(team_id => ({season_id:seasonId,team_id})));
        if (inserted.error) throw inserted.error;
        for (const teamId of newSelections) operationTeamSeasonMap.set(teamId, seasonId);
      }
      await loadSeasonTeamOptions();
      $("seasonTeamsMessage").textContent = "参加チームを保存しました。";
    } catch (error) {
      $("seasonTeamsMessage").textContent = "参加チームを保存できませんでした: " + error.message;
    } finally { button.disabled = false; }
  }

  async function loadLeagueStaffRecords() {
    const leagueId = $("operationLeagueSelect").value;
    const body = $("leagueStaffManagementBody"); body.replaceChildren();
    if (!leagueId) return;
    const { data, error } = await client.from("league_staff")
      .select("id,player_id,name,role_title,assignment,profile,is_active,season_id,sort_order")
      .eq("league_id", leagueId).order("sort_order").order("name");
    if (error) { $("leagueStaffMessage").textContent = "リーグスタッフを読み込めませんでした: " + error.message; return; }
    for (const person of data || []) {
      const row = document.createElement("tr");
      [person.name, person.role_title || "—", person.assignment || "—", person.is_active ? "在任中" : "退任"].forEach(value => { const td=document.createElement("td"); td.textContent=value; row.appendChild(td); });
      const td=document.createElement("td"), edit=document.createElement("button"), del=document.createElement("button");
      edit.type=del.type="button"; edit.className=del.className="outline-button"; edit.textContent=t("edit"); del.textContent=t("delete"); del.style.marginLeft="6px";
      edit.addEventListener("click",()=>{ editingLeagueStaffId=person.id; $("leagueStaffPlayerSelect").value=person.player_id||""; $("leagueStaffName").value=person.name||""; $("leagueStaffRole").value=person.role_title||""; $("leagueStaffSortOrder").value=String(person.sort_order??1); $("leagueStaffAssignment").value=person.assignment||""; $("leagueStaffProfile").value=person.profile||""; $("leagueStaffActive").checked=!!person.is_active; $("leagueStaffFormHeading").textContent=(adminSectionTranslations[lang] || adminSectionTranslations.ja).leagueStaffEdit; $("saveLeagueStaffButton").textContent=t("saveChanges"); $("cancelLeagueStaffEdit").hidden=false; $("leagueStaffForm").scrollIntoView({behavior:"smooth",block:"start"}); });
      del.addEventListener("click",async()=>{ if(!window.confirm(person.name+" をリーグスタッフから削除しますか？"))return; const result=await client.from("league_staff").delete().eq("id",person.id).eq("league_id",leagueId); if(result.error) $("leagueStaffMessage").textContent="削除できませんでした: "+result.error.message; else await loadLeagueStaffRecords(); });
      td.append(edit,del); row.appendChild(td); body.appendChild(row);
    }
    $("leagueStaffMessage").textContent = (data || []).length + "名を表示しています。";
  }

  async function saveLeagueStaffRecord(event) {
    event.preventDefault();
    const leagueId = $("operationLeagueSelect").value;
    if (!leagueId || !canManageLeagueOperations()) return;
    const selectedStaffPlayerId = $("leagueStaffPlayerSelect").value || null;
    const selectedStaffPlayer = globalPlayers.find(player => player.id === selectedStaffPlayerId);
    const payload = {league_id:leagueId,season_id:null,player_id:selectedStaffPlayerId,name:selectedStaffPlayer?.display_name || $("leagueStaffName").value.trim(),role_title:$("leagueStaffRole").value.trim() || null,sort_order:Math.max(0,Math.trunc(Number($("leagueStaffSortOrder").value)||0)),assignment:$("leagueStaffAssignment").value.trim() || null,profile:$("leagueStaffProfile").value.trim() || null,is_active:$("leagueStaffActive").checked};
    if (!payload.name) return;
    const button=$("saveLeagueStaffButton"); button.disabled=true;
    try {
      const result = editingLeagueStaffId
        ? await client.from("league_staff").update({season_id:null,player_id:payload.player_id,name:payload.name,role_title:payload.role_title,sort_order:payload.sort_order,assignment:payload.assignment,profile:payload.profile,is_active:payload.is_active}).eq("id",editingLeagueStaffId).eq("league_id",leagueId)
        : await client.from("league_staff").insert(payload);
      if (result.error) throw result.error;
      await loadGlobalPlayers();
      resetLeagueStaffForm(); await loadLeagueStaffRecords();
    } catch (error) { $("leagueStaffMessage").textContent="保存できませんでした: "+error.message; }
    finally { button.disabled=false; }
  }

  function resetLeagueStaffForm() {
    editingLeagueStaffId=null; $("leagueStaffForm").reset(); $("leagueStaffPlayerSelect").value=""; $("leagueStaffActive").checked=true; $("leagueStaffSortOrder").value="1";
    const labels = adminSectionTranslations[lang] || adminSectionTranslations.ja;
    $("leagueStaffFormHeading").textContent=labels.leagueStaffAdd;
    $("saveLeagueStaffButton").textContent=labels.leagueStaffSave;
    $("cancelLeagueStaffEdit").hidden=true;
  }

  // ======================================
  // AHBA NEWS MANAGEMENT
  // ======================================
  const newsLanguages = ["ja", "ko", "en", "zh"];
  let newsRows = [];
  let editingNewsId = null;

  async function loadNewsIssuerOptions() {
    const select = $("newsIssuerSelect");
    if (!select) return;
    const roles = getAdminRoles(currentProfile);
    const globalAccess = roles.includes("super_admin") || roles.includes("ahba_admin");
    newsManagedLeagueIds = [];
    let query = client.from("leagues").select("id,name,short_name").order("name", { ascending: true });
    if (!globalAccess) {
      if (!roles.includes("league_admin")) throw new Error("ニュース管理の権限がありません。");
      const { data: assignments, error: assignmentError } = await client
        .from("league_admin_assignments").select("league_id").eq("user_id", currentProfile.id);
      if (assignmentError) throw assignmentError;
      newsManagedLeagueIds = [...new Set((assignments || []).map(row => String(row.league_id)))];
      if (!newsManagedLeagueIds.length) throw new Error("担当リーグが割り当てられていません。");
      query = query.in("id", newsManagedLeagueIds);
    }
    const { data, error } = await query;
    if (error) throw error;
    newsManagedLeagueIds = (data || []).map(league => String(league.id));
    const selectedValue = select.value;
    select.replaceChildren();
    if (globalAccess) {
      const ahba = document.createElement("option");
      ahba.value = "ahba";
      ahba.textContent = "AHBA";
      ahba.dataset.name = "AHBA";
      select.appendChild(ahba);
    }
    (data || []).forEach(league => {
      const option = document.createElement("option");
      option.value = String(league.id);
      option.textContent = league.short_name ? league.name + " (" + league.short_name + ")" : league.name;
      option.dataset.name = league.name || league.short_name || String(league.id);
      select.appendChild(option);
    });
    const allowed = Array.from(select.options).some(option => option.value === selectedValue);
    select.value = allowed ? selectedValue : (globalAccess ? "ahba" : String(data?.[0]?.id || ""));
    select.disabled = !globalAccess && (data || []).length <= 1;
  }

  function newsCategoryValue(value) {
    if (value && typeof value === "object") {
      const values = [value[lang], value.ja, value.en, value.ko, value.zh].filter(Boolean);
      value = values[0] || "NEWS";
    }
    const raw = String(value || "NEWS");
    if (["OTHER", "その他", "기타", "Other", "其他"].includes(raw)) return "OTHER";
    return raw;
  }

  function localizedNewsCategory(value) {
    const category = newsCategoryValue(value);
    if (category === "OTHER") return t("newsCategoryOther");
    return category;
  }

  function setNewsCategory(value) {
    const select = $("newsCategorySelect");
    const category = newsCategoryValue(value);
    let option = Array.from(select.options).find(item => item.value === category);
    if (!option) {
      option = document.createElement("option");
      option.value = category;
      option.textContent = String(category) + t("newsExistingSuffix");
      select.appendChild(option);
    }
    select.value = category;
  }

  function setNewsIssuer(value) {
    const select = $("newsIssuerSelect");
    const issuer = value && typeof value === "object" ? value : {};
    const issuerId = String(issuer.id || "ahba");
    const rawName = issuer.name;
    const issuerName = rawName && typeof rawName === "object"
      ? (rawName.ja || rawName.en || rawName.ko || rawName.zh || "AHBA")
      : (rawName || "AHBA");
    let option = Array.from(select.options).find(item => item.value === issuerId);
    if (!option) {
      option = document.createElement("option");
      option.value = issuerId;
      option.textContent = String(issuerName) + t("newsExistingSuffix");
      option.dataset.name = String(issuerName);
      select.appendChild(option);
    }
    select.value = issuerId;
  }

  function newsMessage(message, error = false) {
    const node = $("newsManagementMessage");
    if (!node) return;
    node.textContent = message || "";
    node.dataset.state = error ? "error" : "normal";
  }

  function newsLocalizedInput(prefix) {
    const value = {};
    newsLanguages.forEach(language => {
      value[language] = $(prefix + language.charAt(0).toUpperCase() + language.slice(1)).value.trim();
    });
    return value;
  }

  function setNewsLocalizedInput(prefix, value) {
    newsLanguages.forEach(language => {
      const node = $(prefix + language.charAt(0).toUpperCase() + language.slice(1));
      if (!node) return;
      node.value = value && typeof value === "object"
        ? (value[language] ?? "")
        : (value || "");
    });
  }

  function resetNewsForm() {
    editingNewsId = null;
    $("newsForm").reset();
    const localDate = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    $("newsDate").value = localDate;
    $("newsCategorySelect").value = "NEWS";
    $("newsIssuerSelect").value = hasGlobalNewsPermission() ? "ahba" : String(newsManagedLeagueIds[0] || "");
    $("newsPublished").checked = true;
    $("newsFormHeading").textContent = t("newsNew");
    $("saveNewsButton").textContent = t("newsSave");
    $("cancelNewsEdit").hidden = true;
  }

  function renderNewsTable() {
    const body = $("newsManagementBody");
    if (!body) return;
    body.replaceChildren();
    if (!newsRows.length) {
      const tr = document.createElement("tr");
      const td = document.createElement("td");
      td.colSpan = 6;
      td.textContent = t("newsNoRecords");
      tr.appendChild(td);
      body.appendChild(tr);
      return;
    }
    for (const row of newsRows) {
      const tr = document.createElement("tr");
      const title = row.title && typeof row.title === "object"
        ? (row.title[lang] || row.title.ja || row.title.en || "")
        : (row.title || "");
      const category = localizedNewsCategory(row.category);
      const issuerValue = row.issuer && typeof row.issuer === "object"
        ? (row.issuer.name ?? row.issuer)
        : row.issuer;
      const issuer = issuerValue && typeof issuerValue === "object"
        ? (issuerValue[lang] || issuerValue.ja || issuerValue.en || "")
        : (issuerValue || "");
      [row.date || "—", title, category, issuer, row.published ? t("newsStatusPublished") : t("newsStatusDraft")].forEach(value => {
        const td = document.createElement("td");
        td.textContent = value;
        tr.appendChild(td);
      });
      const actions = document.createElement("td");
      const edit = document.createElement("button");
      edit.type = "button"; edit.className = "outline-button"; edit.textContent = t("edit");
      edit.addEventListener("click", () => fillNewsForm(row));
      const remove = document.createElement("button");
      remove.type = "button"; remove.className = "outline-button"; remove.textContent = t("newsDelete");
      remove.addEventListener("click", () => deleteNewsArticle(row));
      actions.append(edit, document.createTextNode(" "), remove);
      tr.appendChild(actions);
      body.appendChild(tr);
    }
  }

  function fillNewsForm(row) {
    editingNewsId = row.id;
    $("newsDate").value = row.date || "";
    setNewsCategory(row.category);
    setNewsIssuer(row.issuer);
    setNewsLocalizedInput("newsTitle", row.title);
    setNewsLocalizedInput("newsBody", row.body);
    $("newsImages").value = Array.isArray(row.images) ? row.images.join("\n") : "";
    $("newsPublished").checked = !!row.published;
    $("newsFormHeading").textContent = t("newsEdit");
    $("saveNewsButton").textContent = t("saveChanges");
    $("cancelNewsEdit").hidden = false;
    $("newsForm").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function loadNewsArticles() {
    if (!client || !canManageNews()) return;
    newsMessage(t("newsLoading"));
    let query = client.from("news_articles")
      .select("id,date,category,issuer,title,body,images,published,created_at,updated_at")
      .order("date", { ascending: false })
      .order("created_at", { ascending: false });
    if (!hasGlobalNewsPermission()) {
      if (!newsManagedLeagueIds.length) { newsMessage("担当リーグが確認できません。", true); return; }
      query = query.in("issuer->>id", newsManagedLeagueIds);
    }
    const { data, error } = await query;
    if (error) {
      newsMessage(t("newsLoadError") + error.message, true);
      return;
    }
    newsRows = data || [];
    renderNewsTable();
    newsMessage(newsRows.length ? "" : t("newsNoRecords"));
  }

  async function uploadNewsImage(file) {
    if (!file) return;
    if (!hasGlobalNewsPermission()) {
      throw new Error("画像の直接アップロードはAHBA管理者のみ利用できます。画像URLを入力してください。");
    }
    const allowed = {
      "image/jpeg":"jpg",
      "image/png":"png",
      "image/webp":"webp",
      "image/gif":"gif"
    };
    if (!allowed[file.type] || file.size > 8 * 1024 * 1024) {
      throw new Error("JPEG・PNG・WebP・GIF形式で8MB以下の画像を選択してください。");
    }
    const status = $("newsImageUploadStatus");
    const label = $("newsImageUploadLabel");
    const originalLabel = t("newsImageChoose");
    const extension = allowed[file.type];
    const path = "news/" + crypto.randomUUID() + "." + extension;
    if (status) status.textContent = t("newsImageUploading");
    if (label) label.style.pointerEvents = "none";
    try {
      const upload = await client.storage.from("hero-slides").upload(path,file,{
        cacheControl:"31536000",upsert:false,contentType:file.type
      });
      if (upload.error) throw upload.error;
      const publicUrl = client.storage.from("hero-slides").getPublicUrl(path).data.publicUrl;
      const field = $("newsImages");
      const current = field.value.split(/\r?\n/).map(value => value.trim()).filter(Boolean);
      if (!current.includes(publicUrl)) current.push(publicUrl);
      field.value = current.join("\n");
      if (status) status.textContent = t("newsImageUploaded");
    } catch (error) {
      if (status) status.textContent = t("newsImageUploadError") + (error.message || String(error));
      throw error;
    } finally {
      if (label) label.style.pointerEvents = "";
      $("newsImageFile").value = "";
    }
  }

  async function saveNewsArticle(event) {
    event.preventDefault();
    if (!canManageNews()) { newsMessage(t("noPermission"), true); return; }
    const issuerId = $("newsIssuerSelect").value || "";
    if (hasGlobalNewsPermission()) {
      if (issuerId !== "ahba" && !newsManagedLeagueIds.includes(issuerId)) {
        newsMessage("発信元のリーグを確認できません。", true); return;
      }
    } else if (!newsManagedLeagueIds.includes(issuerId)) {
      newsMessage("担当リーグ以外にはニュースを登録できません。", true); return;
    }
    const title = newsLocalizedInput("newsTitle");
    const body = newsLocalizedInput("newsBody");
    if (!$("newsDate").value) {
      newsMessage(t("newsDateRequired"), true);
      $("newsDate").focus();
      return;
    }
    if (!title.ja || !body.ja) {
      newsMessage(t("newsValidation"), true);
      (!title.ja ? $("newsTitleJa") : $("newsBodyJa")).focus();
      return;
    }
    const categoryValue = $("newsCategorySelect").value || "NEWS";
    const categoryTranslations = categoryValue === "OTHER"
      ? { ja: "その他", ko: "기타", en: "Other", zh: "其他" }
      : Object.fromEntries(newsLanguages.map(language => [language, categoryValue]));
    const issuerSelect = $("newsIssuerSelect");
    const selectedIssuer = issuerSelect.selectedOptions[0];
    const issuerName = selectedIssuer?.dataset.name || selectedIssuer?.textContent || "AHBA";
    const payload = {
      date: $("newsDate").value,
      category: categoryTranslations,
      issuer: {
        id: issuerSelect.value || "ahba",
        name: Object.fromEntries(newsLanguages.map(language => [language, issuerName]))
      },
      title,
      body,
      images: $("newsImages").value.split(/\r?\n/).map(value => value.trim()).filter(Boolean),
      published: $("newsPublished").checked,
      updated_at: new Date().toISOString()
    };
    const button = $("saveNewsButton");
    button.disabled = true;
    button.textContent = t("newsSavingButton");
    newsMessage(t("newsSaving"), false);
    try {
      const result = editingNewsId
        ? await client.from("news_articles").update(payload).eq("id", editingNewsId).select("id").maybeSingle()
        : await client.from("news_articles").insert({ id: "news-" + crypto.randomUUID(), ...payload }).select("id").single();
      if (result.error) throw result.error;
      if (!result.data?.id) throw new Error("保存対象が見つからないか、担当リーグの権限がありません。");
      resetNewsForm();
      await loadNewsArticles();
      newsMessage(t("newsSaved"));
    } catch (error) {
      newsMessage(t("newsSaveError") + error.message, true);
    } finally {
      button.disabled = false;
      button.textContent = editingNewsId ? t("saveChanges") : t("newsSave");
    }
  }

  async function deleteNewsArticle(row) {
    if (!canManageNews() || !window.confirm(t("newsDeleteConfirm"))) return;
    const issuerId = String(row.issuer?.id || "");
    if (!hasGlobalNewsPermission() && !newsManagedLeagueIds.includes(issuerId)) {
      newsMessage("担当リーグ以外のニュースは削除できません。", true); return;
    }
    const { data, error } = await client.from("news_articles").delete()
      .eq("id", row.id).select("id").maybeSingle();
    if (error) { newsMessage(t("newsDeleteError") + error.message, true); return; }
    if (!data?.id) { newsMessage("削除対象が見つからないか、権限がありません。", true); return; }
    if (editingNewsId === row.id) resetNewsForm();
    await loadNewsArticles();
    newsMessage(t("newsDeleted"));
  }

  function hideAdminPanels() {
    ["accountPanel","overviewPanel","newsManagementPanel","leagueManagementPanel","leagueOperationsPanel","tournamentManagementPanel","gamesManagementPanel","rankingsManagementPanel","globalPlayersPanel","communicationPanel","adminCreatePanel","adminListPanel","adminAuditPanel","adminAuthAuditPanel","adminEditPanel"].forEach(id => {
      if ($(id)) $(id).hidden = true;
    });
  }

  async function openNewsManagement() {
    const roles = getAdminRoles(currentProfile);
    if (!roles.some(role => ["super_admin", "ahba_admin", "league_admin"].includes(role))) {
      $("moduleNotice").textContent = t("noPermission"); $("moduleNotice").hidden = false; return;
    }
    $("moduleNotice").hidden = true;
    $("newsImageUploadLabel").style.display = hasGlobalNewsPermission() ? "inline-flex" : "none";
    $("newsImageFile").disabled = !hasGlobalNewsPermission();
    hideAdminPanels();
    $("newsManagementPanel").hidden = false;
    try {
      await loadNewsIssuerOptions();
      if (!canManageNews()) throw new Error("ニュース管理の権限がありません。");
      resetNewsForm();
      await loadNewsArticles();
      const isGlobal = hasGlobalNewsPermission();
      const help = $("newsIssuerSelect")?.closest("label")?.nextElementSibling;
      if (help && !isGlobal) help.textContent = "担当リーグのニュースのみ管理できます。";
    } catch (error) {
      newsMessage(error.message || t("newsLoadError"), true);
    }
    $("newsManagementPanel").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // ======================================
  // HOMEPAGE HERO SLIDE MANAGEMENT
  // ======================================
  let heroSlideRows = [];
  let heroSlideNewsRows = [];
  let editingHeroSlideId = null;
  const heroSlideLanguages = ["ja","en","ko","zh"];
  const heroSlidePrefixLabels = { eyebrow:"heroSlideEyebrow", title:"heroSlideTitle", description:"heroSlideDescription", linkLabel:"heroSlideLinkLabel" };

  function heroSlidesMessage(message, error) {
    const node = $("heroSlidesMessage");
    if (!node) return;
    node.textContent = message || "";
    node.dataset.state = error ? "error" : "normal";
  }

  function applyHeroSlideLanguage() {
    document.querySelectorAll("[data-hero-label]").forEach(node => {
      node.textContent = art(node.dataset.heroLabel);
    });
    if ($("refreshHeroSlides")) $("refreshHeroSlides").textContent = art("heroSlidesReload");
    if ($("closeHeroSlides")) $("closeHeroSlides").textContent = art("heroSlidesClose");
    if ($("saveHeroSlideButton") && !editingHeroSlideId) $("saveHeroSlideButton").textContent = art("heroSlidesSave");
    if ($("cancelHeroSlideEdit")) $("cancelHeroSlideEdit").textContent = art("heroSlidesCancel");
    if ($("heroSlideFormHeading") && !editingHeroSlideId) $("heroSlideFormHeading").textContent = art("heroSlidesNew");
    renderHeroSlides();
  }

  function heroSlideLocalizedInput(prefix) {
    const value = {};
    const fieldPrefix = heroSlidePrefixLabels[prefix];
    if (!fieldPrefix) throw new Error("スライド項目の指定が正しくありません。");
    heroSlideLanguages.forEach(language => {
      const id = fieldPrefix + language.charAt(0).toUpperCase() + language.slice(1);
      value[language] = $(id).value.trim();
    });
    return value;
  }

  function heroSlideLocalizedValue(value) {
    if (!value || typeof value !== "object") return "";
    return value[lang] || value.ja || value.en || value.ko || value.zh || "";
  }

  async function loadHeroSlideNewsOptions(selectedId = "") {
    const select = $("heroSlideNewsSelect");
    if (!select) return;
    const { data, error } = await client.from("news_articles")
      .select("id,date,title,published")
      .order("date", { ascending: false })
      .order("created_at", { ascending: false });
    if (error) throw error;
    heroSlideNewsRows = data || [];
    select.replaceChildren();
    const empty = document.createElement("option");
    empty.value = "";
    empty.textContent = "ニュースと連携しない";
    select.appendChild(empty);
    (data || []).forEach(article => {
      const option = document.createElement("option");
      option.value = article.id;
      const title = heroSlideLocalizedValue(article.title) || article.id;
      option.textContent = (article.date || "日付なし") + "｜" + title + (article.published ? "" : "（非公開）");
      option.disabled = !article.published;
      select.appendChild(option);
    });
    select.value = selectedId || "";
  }

  function updateHeroSlideCustomFields() {
    const fields = $("heroSlideCustomDesignFields");
    if (fields) fields.hidden = $("heroSlideVariant").value !== "custom";
  }

  function resetHeroSlideForm() {
    editingHeroSlideId = null;
    $("heroSlideForm").reset();
    $("heroSlideId").value = "";
    $("heroSlideImagePath").value = "";
    $("heroSlideOriginalImageUrl").value = "";
    if ($("heroSlideNewsSelect")) $("heroSlideNewsSelect").value = "";
    $("heroSlideOrder").value = String(heroSlideRows.reduce((max, row) => Math.max(max, Number(row.sort_order) || 0), -1) + 1);
    $("heroSlideVariant").value = "identity";
    $("heroSlideAlignment").value = "left";
    $("heroSlideAccentColor").value = "#55d8ff";
    $("heroSlideTitleSize").value = "64";
    $("heroSlideOverlayOpacity").value = "78";
    $("heroSlideImagePosition").value = "center";
    $("heroSlideCustomHeading").value = "AHBA";
    $("heroSlideCustomHighlight").value = "FEATURE.";
    $("heroSlideCustomSubtitle").value = "COMMUNITY / COMPETITION / CONNECTION";
    updateHeroSlideCustomFields();
    $("heroSlideActive").checked = true;
    $("heroSlideImagePreview").hidden = true;
    $("heroSlideImagePreview").removeAttribute("src");
    $("heroSlideFormHeading").textContent = art("heroSlidesNew");
    $("saveHeroSlideButton").textContent = art("heroSlidesSave");
    $("cancelHeroSlideEdit").hidden = true;
    heroSlidesMessage("");
  }

  function editHeroSlide(row) {
    editingHeroSlideId = row.id;
    $("heroSlideId").value = row.id;
    $("heroSlideImagePath").value = row.image_path || "";
    $("heroSlideOriginalImageUrl").value = row.image_url || "";
    $("heroSlideOrder").value = String(row.sort_order ?? 0);
    $("heroSlideVariant").value = row.variant || "identity";
    const design = row.design_settings && typeof row.design_settings === "object" ? row.design_settings : {};
    $("heroSlideAlignment").value = design.alignment === "center" ? "center" : "left";
    $("heroSlideAccentColor").value = /^#[0-9a-f]{6}$/i.test(design.accent_color || "") ? design.accent_color : "#55d8ff";
    $("heroSlideTitleSize").value = String(Math.min(76, Math.max(32, Number(design.title_size) || 64)));
    $("heroSlideOverlayOpacity").value = String(Math.min(90, Math.max(25, Number(design.overlay_opacity) || 78)));
    $("heroSlideImagePosition").value = ["center","top","bottom","left","right"].includes(design.background_position) ? design.background_position : "center";
    $("heroSlideCustomHeading").value = String(design.custom_heading ?? "AHBA");
    $("heroSlideCustomHighlight").value = String(design.custom_highlight ?? "FEATURE.");
    $("heroSlideCustomSubtitle").value = String(design.custom_subtitle ?? "COMMUNITY / COMPETITION / CONNECTION");
    updateHeroSlideCustomFields();
    ["eyebrow","title","description","linkLabel"].forEach(prefix => {
      const value = row[prefix === "linkLabel" ? "link_label" : prefix] || {};
      const fieldPrefix = heroSlidePrefixLabels[prefix];
      heroSlideLanguages.forEach(language => {
        const id = fieldPrefix + language.charAt(0).toUpperCase() + language.slice(1);
        $(id).value = value[language] || "";
      });
    });
    $("heroSlideLinkUrl").value = row.link_url || "";
    if ($("heroSlideNewsSelect")) $("heroSlideNewsSelect").value = row.linked_news_id || "";
    $("heroSlideImageUrl").value = row.image_url || "";
    $("heroSlideImageFile").value = "";
    $("heroSlideActive").checked = !!row.is_active;
    const preview = $("heroSlideImagePreview");
    if (row.image_url) { preview.src = row.image_url; preview.hidden = false; }
    else { preview.removeAttribute("src"); preview.hidden = true; }
    $("heroSlideFormHeading").textContent = art("heroSlidesEdit") + " — " + heroSlideLocalizedValue(row.title);
    $("saveHeroSlideButton").textContent = art("heroSlidesSave");
    $("cancelHeroSlideEdit").hidden = false;
    $("heroSlideForm").scrollIntoView({behavior:"smooth",block:"start"});
  }

  function renderHeroSlides() {
    const list = $("heroSlidesList");
    if (!list) return;
    list.replaceChildren();
    if (!heroSlideRows.length) {
      const empty = document.createElement("p");
      empty.className = "muted";
      empty.textContent = art("heroSlidesEmpty");
      list.appendChild(empty);
      return;
    }
    heroSlideRows.forEach((row, index) => {
      const item = document.createElement("article");
      item.className = "hero-slide-admin-item";
      const order = document.createElement("div");
      order.className = "hero-slide-admin-order";
      order.textContent = String(index + 1).padStart(2,"0");
      const copy = document.createElement("div");
      copy.className = "hero-slide-admin-copy";
      const title = document.createElement("strong");
      title.textContent = heroSlideLocalizedValue(row.title) || row.id;
      const meta = document.createElement("small");
      meta.textContent = (row.variant || "identity").toUpperCase() + " · " + art("heroSlidesStatus") + ": " + (row.is_active ? art("heroSlidesPublished") : art("heroSlidesHidden"));
      copy.append(title,meta);
      const actions = document.createElement("div");
      actions.className = "hero-slide-admin-actions";
      const makeButton = (label, callback, disabled) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "outline-button";
        button.textContent = label;
        button.disabled = !!disabled;
        button.addEventListener("click", callback);
        actions.appendChild(button);
      };
      makeButton(art("heroSlidesMoveUp"), () => moveHeroSlide(index,-1), index === 0);
      makeButton(art("heroSlidesMoveDown"), () => moveHeroSlide(index,1), index === heroSlideRows.length - 1);
      makeButton(art("heroSlidesEdit"), () => editHeroSlide(row), false);
      makeButton(art("heroSlidesDelete"), () => deleteHeroSlide(row), false);
      item.append(order,copy,actions);
      list.appendChild(item);
    });
  }

  async function loadHeroSlides() {
    if (!client || !canManageNews()) return;
    heroSlidesMessage(art("heroSlidesLoading"));
    const {data,error} = await client.from("hero_slides").select("*").order("sort_order",{ascending:true}).order("created_at",{ascending:true});
    if (error) { heroSlidesMessage(art("heroSlidesSaveError") + error.message,true); return; }
    heroSlideRows = data || [];
    renderHeroSlides();
    heroSlidesMessage("");
  }

  async function moveHeroSlide(index, direction) {
    const target = index + direction;
    if (target < 0 || target >= heroSlideRows.length) return;
    const current = heroSlideRows[index], other = heroSlideRows[target];
    const firstOrder = Number(current.sort_order) || 0;
    const secondOrder = Number(other.sort_order) || 0;
    const results = await Promise.all([
      client.from("hero_slides").update({sort_order:secondOrder,updated_at:new Date().toISOString()}).eq("id",current.id),
      client.from("hero_slides").update({sort_order:firstOrder,updated_at:new Date().toISOString()}).eq("id",other.id)
    ]);
    const failure = results.find(result => result.error);
    if (failure) { heroSlidesMessage(art("heroSlidesSaveError") + failure.error.message,true); return; }
    await loadHeroSlides();
  }

  async function saveHeroSlide(event) {
    event.preventDefault();
    if (!canManageNews()) { heroSlidesMessage(art("heroSlidesNoPermission"),true); return; }
    const button = $("saveHeroSlideButton");
    button.disabled = true;
    const oldPath = $("heroSlideImagePath").value || null;
    const oldUrl = $("heroSlideOriginalImageUrl").value || "";
    let imageUrl = $("heroSlideImageUrl").value.trim();
    let imagePath = oldPath;
    const file = $("heroSlideImageFile").files[0];
    try {
      const localizedTitle = heroSlideLocalizedInput("title");
      if (!Object.values(localizedTitle).some(value => value)) throw new Error(art("heroSlidesHeadline") + "を少なくとも1言語で入力してください。");
      const linkedNewsId = $("heroSlideNewsSelect")?.value || "";
      if (linkedNewsId) {
        const selectedNews = heroSlideNewsRows.find(article => article.id === linkedNewsId);
        if (!selectedNews || !selectedNews.published) throw new Error("公開中のニュース記事を選択してください。");
      }
      const linkUrl = $("heroSlideLinkUrl").value.trim() || "#";
      if (linkUrl.startsWith("//") || (!linkUrl.startsWith("#") && !linkUrl.startsWith("/") && !/^https:\/\//i.test(linkUrl))) throw new Error(art("heroSlidesInvalidUrl"));
      if (imageUrl) {
        let parsedImage;
        try { parsedImage = new URL(imageUrl,location.origin); } catch (_) { throw new Error(art("heroSlidesInvalidUrl")); }
        if (parsedImage.protocol !== "https:") throw new Error(art("heroSlidesInvalidUrl"));
      }
      if (file) {
        const allowed = ["image/jpeg","image/png","image/webp","image/gif"];
        if (!allowed.includes(file.type) || file.size > 8 * 1024 * 1024) throw new Error(art("heroSlidesInvalidImage"));
        const extension = ({ "image/jpeg":"jpg","image/png":"png","image/webp":"webp","image/gif":"gif" })[file.type];
        const id = editingHeroSlideId || crypto.randomUUID();
        imagePath = "slides/" + id + "/" + crypto.randomUUID() + "." + extension;
        const upload = await client.storage.from("hero-slides").upload(imagePath,file,{cacheControl:"31536000",upsert:false,contentType:file.type});
        if (upload.error) throw upload.error;
        imageUrl = client.storage.from("hero-slides").getPublicUrl(imagePath).data.publicUrl;
      } else if (imageUrl !== oldUrl) {
        imagePath = null;
      }
      const payload = {
        id: editingHeroSlideId || crypto.randomUUID(),
        sort_order: Math.max(0,Math.floor(Number($("heroSlideOrder").value) || 0)),
        variant: $("heroSlideVariant").value,
        design_settings: {
          alignment: $("heroSlideAlignment").value,
          accent_color: $("heroSlideAccentColor").value,
          title_size: Math.min(76, Math.max(32, Number($("heroSlideTitleSize").value) || 64)),
          overlay_opacity: Math.min(90, Math.max(25, Number($("heroSlideOverlayOpacity").value) || 78)),
          background_position: $("heroSlideImagePosition").value,
          custom_heading: $("heroSlideCustomHeading").value.trim() || "AHBA",
          custom_highlight: $("heroSlideCustomHighlight").value.trim() || "FEATURE.",
          custom_subtitle: $("heroSlideCustomSubtitle").value.trim() || "COMMUNITY / COMPETITION / CONNECTION"
        },
        eyebrow: heroSlideLocalizedInput("eyebrow"),
        title: heroSlideLocalizedInput("title"),
        description: heroSlideLocalizedInput("description"),
        link_label: heroSlideLocalizedInput("linkLabel"),
        link_url: linkUrl,
        linked_news_id: $("heroSlideNewsSelect")?.value || null,
        image_url: imageUrl || null,
        image_path: imagePath,
        is_active: $("heroSlideActive").checked,
        updated_at: new Date().toISOString()
      };
      if (!editingHeroSlideId) payload.created_by = currentProfile.id;
      const result = editingHeroSlideId
        ? await client.from("hero_slides").update(payload).eq("id",editingHeroSlideId)
        : await client.from("hero_slides").insert(payload);
      if (result.error) throw result.error;
      if (oldPath && oldPath !== imagePath) {
        const cleanup = await client.storage.from("hero-slides").remove([oldPath]);
        if (cleanup.error) console.warn("Old hero slide image cleanup failed:",cleanup.error);
      }
      await loadHeroSlides();
      resetHeroSlideForm();
      heroSlidesMessage(art("heroSlidesSaved"));
    } catch (error) {
      heroSlidesMessage(art("heroSlidesSaveError") + (error.message || String(error)),true);
    } finally {
      button.disabled = false;
    }
  }

  async function deleteHeroSlide(row) {
    if (!canManageNews() || !window.confirm(art("heroSlidesDeleteConfirm"))) return;
    const {error} = await client.from("hero_slides").delete().eq("id",row.id);
    if (error) { heroSlidesMessage(art("heroSlidesDeleteError") + error.message,true); return; }
    if (row.image_path) {
      const cleanup = await client.storage.from("hero-slides").remove([row.image_path]);
      if (cleanup.error) console.warn("Hero slide image cleanup failed:",cleanup.error);
    }
    if (editingHeroSlideId === row.id) resetHeroSlideForm();
    await loadHeroSlides();
  }

  async function openHeroSlidesManagement() {
    if (!canManageNews()) { $("moduleNotice").textContent = art("heroSlidesNoPermission"); $("moduleNotice").hidden = false; return; }
    $("moduleNotice").hidden = true;
    hideAllAdminModulePanels();
    $("heroSlidesPanel").hidden = false;
    try { await loadHeroSlideNewsOptions(); }
    catch (error) { heroSlidesMessage("ニュース一覧を読み込めませんでした: " + error.message, true); return; }
    await loadHeroSlides();
    resetHeroSlideForm();
    $("heroSlidesPanel").scrollIntoView({behavior:"smooth",block:"start"});
  }

  // ======================================
  
// OPERATIONS OVERVIEW
  // ======================================
  async function countVisibleRows(table, filters = []) {
    let query = client.from(table).select("id", { count: "exact", head: true });
    filters.forEach(([method, column, value]) => { query = query[method](column, value); });
    const { count, error } = await query;
    if (error) throw error;
    return count || 0;
  }

  async function countRowsIn(table, column, values, filters = []) {
    if (!Array.isArray(values) || values.length === 0) return 0;
    let query = client.from(table).select("id", { count: "exact", head: true }).in(column, values);
    filters.forEach(([method, filterColumn, value]) => { query = query[method](filterColumn, value); });
    const { count, error } = await query;
    if (error) throw error;
    return count || 0;
  }

  async function loadOperationsOverview() {
    if (!client || !canManageNews()) return;
    $("overviewMessage").textContent = t("overviewLoading");
    try {
      const [publishedLeagueResult, publishedSeasonResult, news] = await Promise.all([
        client.from("leagues").select("id").eq("is_published", true),
        client.from("seasons").select("id").eq("is_published", true),
        countVisibleRows("news_articles", [["eq","published",true]])
      ]);
      if (publishedLeagueResult.error) throw publishedLeagueResult.error;
      if (publishedSeasonResult.error) throw publishedSeasonResult.error;

      const publishedLeagueIds = (publishedLeagueResult.data || []).map(row => row.id);
      const publishedSeasonIds = (publishedSeasonResult.data || []).map(row => row.id);
      const [teams, scheduled, finished] = await Promise.all([
        countRowsIn("teams", "league_id", publishedLeagueIds, [["eq","is_active",true]]),
        countRowsIn("games", "season_id", publishedSeasonIds, [["eq","status","scheduled"]]),
        countRowsIn("games", "season_id", publishedSeasonIds, [["eq","status","final"]])
      ]);

      $("overviewLeagues").textContent = publishedLeagueIds.length.toLocaleString();
      $("overviewTeams").textContent = teams.toLocaleString();
      $("overviewSeasons").textContent = publishedSeasonIds.length.toLocaleString();
      $("overviewScheduledGames").textContent = scheduled.toLocaleString();
      $("overviewFinalGames").textContent = finished.toLocaleString();
      $("overviewNews").textContent = news.toLocaleString();
      $("overviewMessage").textContent = "";
    } catch (error) {
      $("overviewMessage").textContent = t("overviewError") + error.message;
    }
  }

  function openOperationsOverview() {
    if (!canManageNews()) { $("moduleNotice").textContent = t("noPermission"); $("moduleNotice").hidden = false; return; }
    $("moduleNotice").hidden = true;
    hideAdminPanels();
    $("overviewPanel").hidden = false;
    loadOperationsOverview();
    $("overviewPanel").scrollIntoView({ behavior: "smooth", block: "start" });
  }


  async function verifySession(session) {
    if (!session || !session.user) {
      currentProfile = null;
      showLogin();
      return;
    }

    
    const { data, error } = await client
      .from("profiles")
      .select("id, display_name, role, roles, is_active")
      .eq("id", session.user.id)
      .maybeSingle();

    if (error) {
      console.error("Profile fetch error:", error);
      showLogin();
      showMessage(art("adminFetchError") + error.message);
      return;
    }

    if (!data) {
      console.error("Profile not found:", session.user.id);
      await client.auth.signOut();
      showLogin();
      showMessage(t("profileMissing"));
      return;
    }

    if (!data) {
      await client.auth.signOut();
      showLogin();
      showMessage(t("profileMissing"));
      return;
    }

    if (!data.is_active) {
      await client.auth.signOut();
      showLogin();
      showMessage(t("inactive"));
      return;
    }

    if (getAdminRoles(data).length === 0) {
      await client.auth.signOut();
      showLogin();
      showMessage(t("profileMissing"));
      return;
    }

    showDashboard(data, session.user);
  }


  let accessRefreshInProgress = false;

  async function refreshAdminAccessState() {
    if (!client || accessRefreshInProgress) return;

    accessRefreshInProgress = true;
    try {
      const { data, error } = await client.auth.getSession();
      if (error) throw error;

      // Re-read the current profile so role changes and deactivation
      // are reflected without requiring a fresh login.
      await verifySession(data.session);
    } catch (error) {
      console.error("Admin access revalidation error:", error);
    } finally {
      accessRefreshInProgress = false;
    }
  }


  // ======================================
  // GAME MANAGEMENT
  // ======================================
  let gameLeagues = [];
  let gameSeasons = [];
  let gameTeams = [];
  let gameTournaments = [];
  let editingGameId = null;
  let editingGameHidden = false;
  let gameDetailColumnAvailable = true;
  let gameRosterBySide = { home: [], away: [] };

  function gamesMessage(message, error = false) {
    const node = $("gamesManagementMessage");
    node.textContent = message;
    node.dataset.state = error ? "error" : "normal";
  }

  function readLineValues(id) {
    return $(id).value.split(/\r?\n/).map(value => value.trim()).filter(Boolean);
  }

  function parseInningsInput(id) {
    const raw = $(id).value.trim();
    if (!raw) return [];
    return raw.split(/[,，、]/).map(value => {
      const token = value.trim().replace(/[xX]/g, "×");
      if (token === "×") return "×";
      if (/^[1-9]\d?×$/.test(token)) return token;
      const number = Number(token);
      if (!Number.isInteger(number) || number < 0 || number > 99) {
        throw new Error("各回得点は0〜99の整数、または「×」「1×」などをカンマ区切りで入力してください。");
      }
      return number;
    });
  }

  function populatePlayerSelect(select, players, selectedValue = "", includeTeam = false) {
    if (!select) return;
    select.replaceChildren();
    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = t("gameSelectPlayer") || "選手を選択";
    select.appendChild(placeholder);
    for (const player of players || []) {
      const option = document.createElement("option");
      option.value = player.name;
      const meta = [includeTeam ? player.teamLabel : "", player.jersey_number ? "#" + player.jersey_number : "", player.position || ""].filter(Boolean).join(" · ");
      option.textContent = player.name + (meta ? "（" + meta + "）" : "");
      select.appendChild(option);
    }
    if (selectedValue && ![...select.options].some(option => option.value === selectedValue)) {
      const legacy = document.createElement("option");
      legacy.value = selectedValue;
      legacy.textContent = selectedValue + "（既存記録・登録外）";
      select.appendChild(legacy);
    }
    select.value = selectedValue || "";
  }

  function getCombinedGameRoster() {
    const teamIds = { home: $("gameHomeTeam").value, away: $("gameAwayTeam").value };
    return ["home", "away"].flatMap(side => {
      const team = gameTeams.find(row => row.id === teamIds[side]);
      return (gameRosterBySide[side] || []).map(player => ({ ...player, teamLabel: team?.name || (side === "home" ? "Home" : "Away") }));
    });
  }

  function updateHomeRunPlayerOptions(row, selectedValue = null) {
    if (!row) return;
    const side = row.querySelector("[data-home-run-team]")?.value === "away" ? "away" : "home";
    const select = row.querySelector("[data-home-run-player]");
    populatePlayerSelect(select, gameRosterBySide[side] || [], selectedValue === null ? select.value : selectedValue);
  }

  function addLineupRow(containerId, player = "", position = "") {
    const row = document.createElement("div");
    const side = containerId.startsWith("gameHome") ? "home" : "away";
    const isBench = containerId.endsWith("BenchRows");
    const positions = isBench
      ? [["P", "P"], ["C", "C"], ["IF", "IF"], ["OF", "OF"]]
      : [["P", "P - 投手"], ["C", "C - 捕手"], ["1B", "1B - 一塁手"], ["2B", "2B - 二塁手"], ["3B", "3B - 三塁手"], ["SS", "SS - 遊撃手"], ["LF", "LF - 左翼手"], ["CF", "CF - 中堅手"], ["RF", "RF - 右翼手"], ["DH", "DH - 指名打者"]];
    row.className = "game-repeat-row";
    row.innerHTML = '<select data-player-name aria-label="Player name"></select><select data-player-position aria-label="Position"></select><button type="button" class="outline-button game-remove-row" data-remove-row aria-label="Remove">×</button>';
    populatePlayerSelect(row.querySelector("[data-player-name]"), gameRosterBySide[side], player);
    const positionSelect = row.querySelector("[data-player-position]");
    const blank = document.createElement("option");
    blank.value = "";
    blank.textContent = "—";
    positionSelect.appendChild(blank);
    positions.forEach(([value, label]) => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = label;
      positionSelect.appendChild(option);
    });
    if (position && !positions.some(([value]) => value === position)) {
      const legacy = document.createElement("option");
      legacy.value = position;
      legacy.textContent = position + "（既存記録）";
      positionSelect.appendChild(legacy);
    }
    positionSelect.value = position || "";
    $(containerId).appendChild(row);
  }

  function updateGameRosterOptions() {
    for (const side of ["home", "away"]) {
      const prefix = side === "home" ? "gameHome" : "gameAway";
      document.querySelectorAll("#" + prefix + "StartersRows [data-player-name], #" + prefix + "BenchRows [data-player-name]").forEach(select => populatePlayerSelect(select, gameRosterBySide[side], select.value));
      const probableSelect = $(prefix + "Probable");
      if (probableSelect) populatePlayerSelect(probableSelect, gameRosterBySide[side], probableSelect.value);
    }
    const combined = getCombinedGameRoster();
    ["gamePitchWin", "gamePitchLoss", "gamePitchSave"].forEach(id => {
      const select = $(id);
      if (select) populatePlayerSelect(select, combined, select.value, true);
    });
    document.querySelectorAll("#gamePitchHoldsRows [data-pitch-hold-player]").forEach(select => populatePlayerSelect(select, combined, select.value, true));
    document.querySelectorAll("#gameHomeRunsRows .game-home-run-row").forEach(row => updateHomeRunPlayerOptions(row));
  }

  function syncLineupPlayerPosition(select) {
    const container = select.closest(".game-repeat-list");
    if (!container) return;
    const side = container.id.startsWith("gameHome") ? "home" : "away";
    const selected = (gameRosterBySide[side] || []).find(player => player.name === select.value);
    if (selected?.position) select.closest(".game-repeat-row").querySelector("[data-player-position]").value = selected.position;
  }

  async function refreshGameLineupRosters() {
    const teamIds = { home: $("gameHomeTeam").value, away: $("gameAwayTeam").value };
    const tournamentMode = $("gameCompetitionType").value === "tournament";
    const scopeId = tournamentMode ? $("gameTournamentSelect").value : $("gameSeasonSelect").value;
    gameRosterBySide = { home: [], away: [] };
    if (scopeId && Object.values(teamIds).some(Boolean)) {
      let query = client.from("team_players").select("id,team_id,name,jersey_number,position,is_active")
        .in("team_id", [...new Set(Object.values(teamIds).filter(Boolean))]).eq("is_active", true);
      query = tournamentMode ? query.eq("tournament_id", scopeId) : query.eq("season_id", scopeId);
      const { data, error } = await query.order("sort_order").order("name");
      if (!error) for (const side of ["home", "away"]) gameRosterBySide[side] = (data || []).filter(player => player.team_id === teamIds[side]);
      else gamesMessage("登録選手を読み込めませんでした: " + error.message, true);
    }
    updateGameRosterOptions();
  }

  function addHomeRunRow(item = {}) {
    const row = document.createElement("div");
    row.className = "game-repeat-row game-home-run-row";
    row.innerHTML = '<select data-home-run-team aria-label="Team"><option value="home">Home / ホーム</option><option value="away">Away / ビジター</option></select><input type="number" data-home-run-inning min="1" max="99" placeholder="Inning / 回" aria-label="Inning"><select data-home-run-player aria-label="Player name"></select><input type="number" data-home-run-rbi min="1" max="4" placeholder="RBI / 打点" aria-label="RBI"><button type="button" class="outline-button game-remove-row" data-remove-row aria-label="Remove">×</button>';
    row.querySelector("[data-home-run-team]").value = item.team === "away" ? "away" : "home";
    row.querySelector("[data-home-run-inning]").value = item.inning ?? "";
    row.querySelector("[data-home-run-rbi]").value = item.runs ?? ((item.player || item.inning) ? 1 : "");
    $("gameHomeRunsRows").appendChild(row);
    updateHomeRunPlayerOptions(row, item.player || "");
  }

  function addPitchHoldRow(player = "") {
    const row = document.createElement("div");
    row.className = "game-repeat-row";
    row.innerHTML = '<select data-pitch-hold-player aria-label="Hold pitcher"></select><button type="button" class="outline-button game-remove-row" data-remove-row aria-label="Remove">×</button>';
    populatePlayerSelect(row.querySelector("[data-pitch-hold-player]"), getCombinedGameRoster(), player, true);
    $("gamePitchHoldsRows").appendChild(row);
  }

  function setPitchHoldRows(players) {
    const host = $("gamePitchHoldsRows");
    host.replaceChildren();
    (Array.isArray(players) && players.length ? players : [""]).forEach(player => addPitchHoldRow(player));
  }
  function collectLineupRows(containerId) {
    return [...$(containerId).querySelectorAll(".game-repeat-row")].map(row => {
      const player = row.querySelector("[data-player-name]").value.trim();
      const position = row.querySelector("[data-player-position]").value.trim();
      return player ? { player, ...(position ? { position } : {}) } : null;
    }).filter(Boolean);
  }
  function setLineupRows(containerId, players) {
    $(containerId).replaceChildren();
    (Array.isArray(players) && players.length ? players : [{}]).forEach(player => addLineupRow(containerId, player?.player || "", player?.position || ""));
  }

  function populateGameDetailInputs(detail) {
    const data = detail && typeof detail === "object" ? detail : {};
    $("gameRoundTitle").value = data.round || data.roundTitle || "";
    $("gameLocation").value = data.gameLocation || data.location || "";
    const innings = data.innings || {};
    $("gameAwayInnings").value = Array.isArray(innings.away) ? innings.away.join(", ") : "";
    $("gameHomeInnings").value = Array.isArray(innings.home) ? innings.home.join(", ") : "";
    const hits = data.hits || {};
    const errors = data.errors || {};
    $("gameAwayHits").value = hits.away ?? "";
    $("gameHomeHits").value = hits.home ?? "";
    $("gameAwayErrors").value = errors.away ?? "";
    $("gameHomeErrors").value = errors.home ?? "";
    $("gameForfeitType").value = data.forfeitType || "none";
    syncForfeitScoreInputs(false);

    for (const side of ["home", "away"]) {
      const lineup = data.lineups?.[side] || {};
      $("game" + (side === "home" ? "Home" : "Away") + "Dh").checked = lineup.dh !== false;
      const prefix = side === "home" ? "gameHome" : "gameAway";
      setLineupRows(prefix + "StartersRows", lineup.starters);
      setLineupRows(prefix + "BenchRows", lineup.bench);
    }

    const pitching = data.pitching || {};
    populatePlayerSelect($("gamePitchWin"), getCombinedGameRoster(), pitching.win || "", true);
    populatePlayerSelect($("gamePitchLoss"), getCombinedGameRoster(), pitching.loss || "", true);
    populatePlayerSelect($("gamePitchSave"), getCombinedGameRoster(), pitching.save || "", true);
    setPitchHoldRows(pitching.holds);

    const battery = data.battery || {};
    for (const side of ["home", "away"]) {
      const prefix = side === "home" ? "gameHome" : "gameAway";
      const teamBattery = battery[side] || {};
      $(prefix + "BatteryEnabled").checked = teamBattery.enabled === true;
      $(prefix + "BatteryPitcher").value = teamBattery.pitcher || "";
      $(prefix + "BatteryCatcher").value = teamBattery.catcher || "";
    }

    $("gameHomeRunsRows").replaceChildren();
    (Array.isArray(data.homeRuns) ? data.homeRuns : []).forEach(addHomeRunRow);
    if (!Array.isArray(data.homeRuns) || !data.homeRuns.length) addHomeRunRow();

    for (const side of ["home", "away"]) {
      const pitcher = data.probableStarters?.[side] || {};
      const prefix = side === "home" ? "gameHome" : "gameAway";
      populatePlayerSelect($(prefix + "Probable"), gameRosterBySide[side], pitcher.player || "");
      $(prefix + "ProbableHand").value = pitcher.hand || "";
    }

    const notes = data.notes || {};
    $("gameNoteJa").value = notes.ja || "";
    $("gameNoteEn").value = notes.en || "";
    $("gameNoteKo").value = notes.ko || "";
    $("gameNoteZh").value = notes.zh || "";
  }

  function syncForfeitScoreInputs(applyScores = false) {
    const type = $("gameForfeitType").value || "none";
    const homeInput = $("gameHomeScore");
    const awayInput = $("gameAwayScore");
    const isForfeit = type !== "none";
    homeInput.disabled = isForfeit;
    awayInput.disabled = isForfeit;
    if (!isForfeit || !applyScores) return;

    $("gameStatus").value = "final";
    const scores = {
      home_short: { home: 0, away: 9 },
      away_short: { home: 9, away: 0 },
      both_short: { home: 9, away: 9 }
    }[type];
    if (scores) {
      homeInput.value = String(scores.home);
      awayInput.value = String(scores.away);
    }
  }

  function collectGameDetailInputs() {
    const detail = {};
    const roundTitle = $("gameRoundTitle").value.trim();
    if (roundTitle) detail.round = roundTitle;
    const gameLocation = $("gameLocation").value.trim();
    if (gameLocation) detail.gameLocation = gameLocation;
    const awayInnings = parseInningsInput("gameAwayInnings");
    const homeInnings = parseInningsInput("gameHomeInnings");
    if (awayInnings.length || homeInnings.length) {
      detail.innings = { away: awayInnings, home: homeInnings };
    }
    const parseOptionalStat = id => {
      const raw = $(id).value.trim();
      if (raw === "") return null;
      const value = Number(raw);
      if (!Number.isInteger(value) || value < 0 || value > 99) {
        throw new Error("安打数・失策数は0～99の整数で入力してください。");
      }
      return value;
    };
    const hits = {
      away: parseOptionalStat("gameAwayHits"),
      home: parseOptionalStat("gameHomeHits")
    };
    const errors = {
      away: parseOptionalStat("gameAwayErrors"),
      home: parseOptionalStat("gameHomeErrors")
    };
    if (Object.values(hits).some(value => value !== null)) detail.hits = hits;
    if (Object.values(errors).some(value => value !== null)) detail.errors = errors;
    const forfeitType = $("gameForfeitType").value || "none";
    if (forfeitType !== "none") detail.forfeitType = forfeitType;

    const homeLineup = {
      dh: $("gameHomeDh").checked,
      starters: collectLineupRows("gameHomeStartersRows"),
      bench: collectLineupRows("gameHomeBenchRows")
    };
    const awayLineup = {
      dh: $("gameAwayDh").checked,
      starters: collectLineupRows("gameAwayStartersRows"),
      bench: collectLineupRows("gameAwayBenchRows")
    };
    if ([homeLineup, awayLineup].some(item => item.starters.length || item.bench.length || !item.dh)) {
      detail.lineups = { home: homeLineup, away: awayLineup };
    }

    const pitching = {
      win: $("gamePitchWin").value.trim() || null,
      loss: $("gamePitchLoss").value.trim() || null,
      save: $("gamePitchSave").value.trim() || null,
      holds: [...$("gamePitchHoldsRows").querySelectorAll("[data-pitch-hold-player]")].map(select => select.value.trim()).filter(Boolean)
    };
    if (pitching.win || pitching.loss || pitching.save || pitching.holds.length) detail.pitching = pitching;

    const battery = {};
    for (const side of ["home", "away"]) {
      const prefix = side === "home" ? "gameHome" : "gameAway";
      if ($(prefix + "BatteryEnabled").checked) {
        battery[side] = {
          enabled: true,
          pitcher: $(prefix + "BatteryPitcher").value.trim(),
          catcher: $(prefix + "BatteryCatcher").value.trim()
        };
      }
    }
    if (Object.keys(battery).length) detail.battery = battery;

    const homeRuns = [...$("gameHomeRunsRows").querySelectorAll(".game-home-run-row")].map((row, index) => {
      const team = row.querySelector("[data-home-run-team]").value;
      const inningRaw = row.querySelector("[data-home-run-inning]").value.trim();
      const player = row.querySelector("[data-home-run-player]").value.trim();
      const runsRaw = row.querySelector("[data-home-run-rbi]").value.trim();
      if (!inningRaw && !player && !runsRaw) return null;
      const inning = Number(inningRaw);
      const runs = runsRaw === "" ? 1 : Number(runsRaw);
      if (!Number.isInteger(inning) || inning < 1 || inning > 99 || !player || !Number.isInteger(runs) || runs < 1 || runs > 4) {
        throw new Error("本塁打のチーム・イニング・選手名・打点を正しく入力してください（行 " + (index + 1) + "）。");
      }
      return { team, inning, player, runs };
    }).filter(Boolean);
    if (homeRuns.length) detail.homeRuns = homeRuns;

    const probableStarters = {};
    for (const side of ["home", "away"]) {
      const prefix = side === "home" ? "gameHome" : "gameAway";
      const player = $(prefix + "Probable").value.trim();
      const hand = $(prefix + "ProbableHand").value.trim();
      if (player) probableStarters[side] = { player, ...(hand ? { hand } : {}) };
    }
    if (Object.keys(probableStarters).length) detail.probableStarters = probableStarters;

    const notes = {
      ja: $("gameNoteJa").value.trim(),
      en: $("gameNoteEn").value.trim(),
      ko: $("gameNoteKo").value.trim(),
      zh: $("gameNoteZh").value.trim()
    };
    if (Object.values(notes).some(Boolean)) detail.notes = notes;

    return Object.keys(detail).length ? detail : null;
  }

  function syncGameCompetitionFields() {
    const tournamentMode = $("gameCompetitionType").value === "tournament";
    $("gameLeagueSeasonFields").hidden = tournamentMode;
    $("gameTournamentFields").hidden = !tournamentMode;
    $("gameSeasonSelect").disabled = tournamentMode;
    $("gameCountsForStandings").disabled = false;
    $("gameStandingsToggle").hidden = false;
    if (!editingGameId) $("gameCountsForStandings").checked = true;
  }

  function resetGameForm() {
    editingGameId = null;
    editingGameHidden = false;
    $("gameForm").reset();
    $("gameCountsForStandings").checked = true;
    populateGameDetailInputs(null);
    $("gameTournamentName").value = "";
    ["gameHomeStartersRows","gameHomeBenchRows","gameAwayStartersRows","gameAwayBenchRows"].forEach(id => setLineupRows(id, []));
    $("gameHomeRunsRows").replaceChildren();
    addHomeRunRow();
    $("gameFormHeading").textContent = t("gameCreate");
    $("saveGameButton").textContent = t("gameCreate");
    $("cancelGameEdit").hidden = true;
    syncGameCompetitionFields();
  }

  function fillGameSelect(select, rows, label) {
    const previous = select.value;
    select.replaceChildren();
    for (const item of rows) {
      const option = document.createElement("option");
      option.value = item.id;
      option.textContent = label(item);
      select.appendChild(option);
    }
    if (rows.some(item => item.id === previous)) select.value = previous;
  }


  // ======================================
  // PLAYER RANKINGS MANAGEMENT
  // ======================================
  let rankingLeagues = [], rankingSeasons = [], rankingTournaments = [], rankingTeams = [], rankingCategories = [], playerRankingRecords = [];
  let editingRankingCategoryId = null, editingPlayerRankingId = null;

  function canManageRankingOperations() {
    const roles = getAdminRoles(currentProfile);
    return roles.includes("super_admin") || roles.includes("league_admin") || roles.includes("ahba_admin");
  }
  function isGlobalRankingAdmin() {
    const roles = getAdminRoles(currentProfile);
    return roles.includes("super_admin") || roles.includes("ahba_admin");
  }
  function updateRankingScopeFields() {
    const type = $("rankingCompetitionType").value || "league";
    $("rankingLeagueField").hidden = type !== "league";
    $("rankingSeasonField").hidden = type !== "league";
    $("rankingTournamentField").hidden = type !== "tournament";
  }

  function rankingsMessage(message, error = false) {
    const node = $("rankingsManagementMessage");
    node.textContent = message || "";
    node.dataset.state = error ? "error" : "normal";
  }

  function getRankingCategoryLabels(value) {
    if (value && typeof value === "object" && !Array.isArray(value)) return value;
    if (typeof value === "string") {
      try { const parsed = JSON.parse(value); if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) return parsed; } catch (_) {}
      return { ja: value };
    }
    return {};
  }

  function rankingCategoryDisplayName(category) {
    const labels = getRankingCategoryLabels(category?.label);
    return labels[lang] || rankingCategoryTranslations[lang]?.labels?.[category?.category_key] || labels.ja || labels.en || Object.values(labels).find(Boolean) || category?.label || "";
  }

  function fillRankingCategoryLabelFields(labels = {}) {
    $("rankingCategoryLabelJa").value = labels.ja || "";
    $("rankingCategoryLabelEn").value = labels.en || "";
    $("rankingCategoryLabelKo").value = labels.ko || "";
    $("rankingCategoryLabelZh").value = labels.zh || "";
  }

  const rankingCategoryTranslations = {
    ja: { placeholder:"カテゴリーキーを選択", batting:"打撃", pitching:"投手", custom:"独自カテゴリー（キーを指定）", help:"標準項目は一覧から選択できます。独自項目は半角英小文字・数字・_・-で入力してください。", customPlaceholder:"例：batting_average_plus", labels:{games_played:"試合数",plate_appearances:"打席",at_bats:"打数",runs:"得点",hits:"安打",doubles:"二塁打",triples:"三塁打",home_runs:"本塁打",runs_batted_in:"打点",stolen_bases:"盗塁",batting_average:"打率",on_base_percentage:"出塁率",slugging_percentage:"長打率",ops:"OPS",wins:"勝利",losses:"敗戦",saves:"セーブ",holds:"ホールド",strikeouts:"奪三振",earned_run_average:"防御率",whip:"WHIP",innings_pitched:"投球回",walks:"与四球",hits_allowed:"被安打"} },
    en: { placeholder:"Select a category key", batting:"Batting", pitching:"Pitching", custom:"Custom category (enter a key)", help:"Choose a standard item, or enter a custom key using lowercase letters, numbers, hyphens, and underscores.", customPlaceholder:"e.g. batting_average_plus", labels:{games_played:"Games Played",plate_appearances:"Plate Appearances",at_bats:"At Bats",runs:"Runs",hits:"Hits",doubles:"Doubles",triples:"Triples",home_runs:"Home Runs",runs_batted_in:"Runs Batted In",stolen_bases:"Stolen Bases",batting_average:"Batting Average",on_base_percentage:"On-Base Percentage",slugging_percentage:"Slugging Percentage",ops:"OPS",wins:"Wins",losses:"Losses",saves:"Saves",holds:"Holds",strikeouts:"Strikeouts",earned_run_average:"Earned Run Average",whip:"WHIP",innings_pitched:"Innings Pitched",walks:"Walks",hits_allowed:"Hits Allowed"} },
    ko: { placeholder:"카테고리 키 선택", batting:"타격", pitching:"투수", custom:"사용자 지정 카테고리 (키 입력)", help:"표준 항목은 목록에서 선택하고, 사용자 지정 항목은 영문 소문자·숫자·하이픈·밑줄로 입력하세요.", customPlaceholder:"예: batting_average_plus", labels:{games_played:"경기 수",plate_appearances:"타석",at_bats:"타수",runs:"득점",hits:"안타",doubles:"2루타",triples:"3루타",home_runs:"홈런",runs_batted_in:"타점",stolen_bases:"도루",batting_average:"타율",on_base_percentage:"출루율",slugging_percentage:"장타율",ops:"OPS",wins:"승리",losses:"패배",saves:"세이브",holds:"홀드",strikeouts:"탈삼진",earned_run_average:"평균자책점",whip:"WHIP",innings_pitched:"투구 이닝",walks:"볼넷",hits_allowed:"피안타"} },
    zh: { placeholder:"選擇成績類別代碼", batting:"打擊", pitching:"投手", custom:"自訂類別（輸入代碼）", help:"標準項目可直接選擇；自訂項目請使用英文字母小寫、數字、連字號及底線。", customPlaceholder:"例如：batting_average_plus", labels:{games_played:"出賽數",plate_appearances:"打席",at_bats:"打數",runs:"得分",hits:"安打",doubles:"二壘安打",triples:"三壘安打",home_runs:"全壘打",runs_batted_in:"打點",stolen_bases:"盜壘",batting_average:"打擊率",on_base_percentage:"上壘率",slugging_percentage:"長打率",ops:"OPS",wins:"勝場",losses:"敗場",saves:"救援成功",holds:"中繼成功",strikeouts:"三振",earned_run_average:"防禦率",whip:"WHIP",innings_pitched:"投球局數",walks:"四壞球",hits_allowed:"被安打"} }
  };

  function applyRankingCategoryLanguage() {
    const dictionary = rankingCategoryTranslations[lang] || rankingCategoryTranslations.en;
    const select = $("rankingCategoryKey");
    if (!select) return;
    $("rankingCategoryKeyPlaceholder").textContent = dictionary.placeholder;
    $("rankingBattingGroup").label = dictionary.batting;
    $("rankingPitchingGroup").label = dictionary.pitching;
    $("rankingCustomCategoryOption").textContent = dictionary.custom;
    $("rankingCategoryKeyHelp").textContent = dictionary.help;
    $("rankingCategoryCustomKey").placeholder = dictionary.customPlaceholder;
    Array.from(select.options).forEach(option => {
      if (dictionary.labels[option.value]) option.textContent = dictionary.labels[option.value];
    });
    if (Array.isArray(rankingCategories) && rankingCategories.length) {
      const previous = $("rankingCategorySelect").value;
      renderRankingCategories();
      fillRankingSelect($("rankingCategorySelect"), rankingCategories, row => rankingCategoryDisplayName(row) + (row.enabled ? "" : " · " + t("unpublished")));
      if (rankingCategories.some(row => row.id === previous)) $("rankingCategorySelect").value = previous;
    }
  }

  function syncRankingCategoryKey(key, editing = false) {
    const select = $("rankingCategoryKey");
    const custom = $("rankingCategoryCustomKey");
    const known = Array.from(select.options).some(option => option.value === key);
    select.value = known ? key : "__custom__";
    custom.hidden = known;
    custom.required = !known;
    custom.value = known ? "" : (key || "");
    select.disabled = editing;
    custom.disabled = editing;
  }

  function selectedRankingCategoryKey() {
    return $("rankingCategoryKey").value === "__custom__"
      ? $("rankingCategoryCustomKey").value.trim()
      : $("rankingCategoryKey").value;
  }

  function resetRankingCategoryForm() {
    editingRankingCategoryId = null;
    $("rankingCategoryForm").reset();
    syncRankingCategoryKey("", false);
    $("rankingCategorySort").value = "0";
    $("rankingCategoryLimit").value = "10";
    $("rankingCategoryDecimals").value = "0";
    $("rankingCategoryEnabled").checked = true;
    $("rankingCategoryFormHeading").textContent = t("rankingCategoryNew");
    $("saveRankingCategory").textContent = t("rankingCategorySave");
    $("cancelRankingCategoryEdit").hidden = true;
  }

  function resetPlayerRankingForm() {
    editingPlayerRankingId = null;
    $("playerRankingRecordForm").reset();
    populateGlobalPlayerSelect($("rankingGlobalPlayerSelect")); $("rankingPlayerName").readOnly = false;
    $("rankingPlayerOrder").value = "1";
    $("playerRankingRecordFormHeading").textContent = t("rankingRecordNew");
    $("savePlayerRankingRecord").textContent = t("rankingRecordSave");
    $("cancelPlayerRankingEdit").hidden = true;
  }

  function fillRankingSelect(select, rows, label) {
    select.replaceChildren();
    for (const row of rows) {
      const option = document.createElement("option");
      option.value = row.id;
      option.textContent = label(row);
      select.appendChild(option);
    }
  }

  async function loadRankingLeagues() {
    if (!canManageRankingOperations()) {
      rankingsMessage(t("rankingPermissionDenied"), true);
      return;
    }
    rankingsMessage(t("gameLoading"));
    let query = client.from("leagues").select("id,name").order("name");
    const roles = getAdminRoles(currentProfile);
    if (!roles.includes("super_admin") && !roles.includes("ahba_admin")) {
      const { data: assignments, error: assignmentError } = await client.from("league_admin_assignments").select("league_id").eq("user_id", currentProfile.id);
      if (assignmentError) { rankingsMessage(t("rankingLoadError") + assignmentError.message, true); return; }
      const assignedIds = (assignments || []).map(row => row.league_id);
      if (!assignedIds.length) {
        rankingLeagues = [];
        fillRankingSelect($("rankingLeagueSelect"), [], row => row.name);
        rankingsMessage(t("noAssignedLeagues"), true);
        return;
      }
      query = query.in("id", assignedIds);
    }
    const { data, error } = await query;
    if (error) { rankingsMessage(t("rankingLoadError") + error.message, true); return; }
    const candidateLeagues = data || [];
    const candidateLeagueIds = candidateLeagues.map(row => row.id);
    if (!candidateLeagueIds.length) {
      rankingLeagues = [];
      fillRankingSelect($("rankingLeagueSelect"), [], row => row.name);
      rankingsMessage("個人順位を搭載したリーグがありません。", true);
      return;
    }
    const { data: seasons, error: seasonError } = await client.from("seasons").select("id,league_id").in("league_id", candidateLeagueIds);
    if (seasonError) { rankingsMessage(t("rankingLoadError") + seasonError.message, true); return; }
    const seasonIds = (seasons || []).map(row => row.id);
    if (!seasonIds.length) {
      rankingLeagues = [];
      fillRankingSelect($("rankingLeagueSelect"), [], row => row.name);
      rankingsMessage("個人順位を搭載したリーグがありません。", true);
      return;
    }
    const { data: categories, error: categoryError } = await client.from("ranking_categories").select("season_id").in("season_id", seasonIds).eq("enabled", true);
    if (categoryError) { rankingsMessage(t("rankingLoadError") + categoryError.message, true); return; }
    const eligibleSeasonIds = new Set((categories || []).map(row => row.season_id).filter(Boolean));
    const eligibleLeagueIds = new Set((seasons || []).filter(row => eligibleSeasonIds.has(row.id)).map(row => row.league_id));
    rankingLeagues = candidateLeagues.filter(row => eligibleLeagueIds.has(row.id));
    fillRankingSelect($("rankingLeagueSelect"), rankingLeagues, row => row.name + " (" + row.id + ")");
    $("rankingCompetitionType").value = "league";
    updateRankingScopeFields();
    if (rankingLeagues.length) await loadRankingOptions();
    else rankingsMessage("個人順位を搭載したリーグがありません。", true);
  }
  async function loadRankingOptions() {
    if($("rankingCompetitionType").value==="tournament"){await loadTournamentRankingOptions();return;}
    const leagueId=$("rankingLeagueSelect").value;
    if(!leagueId||!rankingLeagues.some(row=>row.id===leagueId))return;
    rankingsMessage(t("gameLoading"));
    const [seasonsResult,teamsResult]=await Promise.all([
      client.from("seasons").select("id,league_id,name,start_date,is_archived,is_published").eq("league_id",leagueId).order("start_date",{ascending:false}),
      client.from("teams").select("id,league_id,name,short_name,is_active").eq("league_id",leagueId).order("name")
    ]);
    if(seasonsResult.error||teamsResult.error){rankingsMessage(t("rankingLoadError")+(seasonsResult.error||teamsResult.error).message,true);return;}
    const candidateSeasons=seasonsResult.data||[];
    const candidateSeasonIds=candidateSeasons.map(row=>row.id);
    const {data:enabledCategories,error:enabledCategoryError}=candidateSeasonIds.length?await client.from("ranking_categories").select("season_id").in("season_id",candidateSeasonIds).eq("enabled",true):{data:[],error:null};
    if(enabledCategoryError){rankingsMessage(t("rankingLoadError")+enabledCategoryError.message,true);return;}
    const enabledSeasonIds=new Set((enabledCategories||[]).map(row=>row.season_id));
    rankingSeasons=candidateSeasons.filter(row=>enabledSeasonIds.has(row.id));rankingTeams=teamsResult.data||[];
    fillRankingSelect($("rankingSeasonSelect"),rankingSeasons,row=>row.name+(row.is_archived?" · "+t("archived"):""));
    fillRankingSelect($("rankingPlayerTeam"),rankingTeams,row=>row.name+(row.short_name?" ("+row.short_name+")":""));
    const noTeam=document.createElement("option");noTeam.value="";noTeam.textContent="—";$("rankingPlayerTeam").prepend(noTeam);
    if(!rankingSeasons.length){rankingCategories=[];renderRankingCategories();fillRankingSelect($("rankingSeasonSelect"),[],row=>row.label);playerRankingRecords=[];renderPlayerRankingRecords();rankingsMessage(t("rankingSelectSeason"),true);return;}
    await loadRankingCategories();
  }

  async function loadTournamentRankingOptions() {
    const tournamentId=$("rankingTournamentSelect").value;
    if(!tournamentId||!rankingTournaments.some(row=>row.id===tournamentId))return;
    if(!isGlobalRankingAdmin()){rankingsMessage(t("rankingPermissionDenied"),true);return;}
    rankingsMessage(t("gameLoading"));
    const {data,error}=await client.from("teams").select("id,tournament_id,name,short_name,is_active").eq("tournament_id",tournamentId).eq("is_active",true).order("name");
    if(error){rankingsMessage(t("rankingLoadError")+error.message,true);return;}
    rankingSeasons=[];rankingTeams=data||[];
    fillRankingSelect($("rankingPlayerTeam"),rankingTeams,row=>row.name+(row.short_name?" ("+row.short_name+")":""));
    const noTeam=document.createElement("option");noTeam.value="";noTeam.textContent="—";$("rankingPlayerTeam").prepend(noTeam);
    await loadRankingCategories();
  }

  async function loadRankingCategories() {
    const type=$("rankingCompetitionType").value||"league";
    let query=client.from("ranking_categories").select("id,season_id,tournament_id,category_key,label,enabled,sort_order,display_limit,decimal_places,value_suffix");
    if(type==="tournament"){
      const tournamentId=$("rankingTournamentSelect").value;
      if(!tournamentId||!rankingTournaments.some(row=>row.id===tournamentId))return;
      query=query.eq("tournament_id",tournamentId).is("season_id",null);
    }else{
      const seasonId=$("rankingSeasonSelect").value;
      if(!seasonId||!rankingSeasons.some(row=>row.id===seasonId))return;
      query=query.eq("season_id",seasonId).is("tournament_id",null);
    }
    const {data,error}=await query.order("sort_order").order("label");
    if(error){rankingsMessage(t("rankingLoadError")+error.message,true);return;}
    rankingCategories=data||[];renderRankingCategories();
    const previous=$("rankingCategorySelect").value;
    fillRankingSelect($("rankingCategorySelect"),rankingCategories,row=>rankingCategoryDisplayName(row)+(row.enabled?"":" · "+t("unpublished")));
    if(rankingCategories.some(row=>row.id===previous))$("rankingCategorySelect").value=previous;
    else if(rankingCategories.length)$("rankingCategorySelect").value=rankingCategories[0].id;
    else{playerRankingRecords=[];renderPlayerRankingRecords();resetPlayerRankingForm();}
    await loadPlayerRankingRecords();
  }

  function renderRankingCategories() {
    const body = $("rankingCategoriesBody");
    body.replaceChildren();
    if (!rankingCategories.length) {
      const row = document.createElement("tr");
      const cell = document.createElement("td");
      cell.colSpan = 5;
      cell.textContent = t("rankingNoCategories");
      row.appendChild(cell);
      body.appendChild(row);
      return;
    }
    for (const category of rankingCategories) {
      const row = document.createElement("tr");
      [rankingCategoryDisplayName(category), category.category_key, category.enabled ? t("published") : t("unpublished"), category.sort_order]
        .forEach(value => {
          const cell = document.createElement("td");
          cell.textContent = value ?? "";
          row.appendChild(cell);
        });
      const action = document.createElement("td");
      const button = document.createElement("button");
      button.type = "button";
      button.className = "outline-button";
      button.textContent = t("edit");
      button.addEventListener("click", () => {
        editingRankingCategoryId = category.id;
        if(category.tournament_id){
          $("rankingCompetitionType").value="tournament";
          $("rankingTournamentSelect").value=category.tournament_id;
        }else{
          $("rankingCompetitionType").value="league";
          const season=rankingSeasons.find(item=>item.id===category.season_id);
          if(season)$("rankingLeagueSelect").value=season.league_id;
          $("rankingSeasonSelect").value=category.season_id;
        }
        updateRankingScopeFields();
        syncRankingCategoryKey(category.category_key, true);
        fillRankingCategoryLabelFields(getRankingCategoryLabels(category.label));
        $("rankingCategorySort").value = category.sort_order;
        $("rankingCategoryLimit").value = category.display_limit;
        $("rankingCategoryDecimals").value = category.decimal_places;
        $("rankingCategorySuffix").value = category.value_suffix || "";
        $("rankingCategoryEnabled").checked = category.enabled;
        $("rankingCategoryFormHeading").textContent = t("rankingCategoryEdit");
        $("saveRankingCategory").textContent = t("saveChanges");
        $("cancelRankingCategoryEdit").hidden = false;
        $("rankingCategoryForm").scrollIntoView({ behavior: "smooth", block: "start" });
      });
      action.appendChild(button);
      row.appendChild(action);
      body.appendChild(row);
    }
  }

  async function loadPlayerRankingRecords() {
    const categoryId = $("rankingCategorySelect").value;
    playerRankingRecords = [];
    if (!categoryId || !rankingCategories.some(row => row.id === categoryId)) {
      renderPlayerRankingRecords();
      return;
    }
    const { data, error } = await client.from("player_rankings")
      .select("id,category_id,player_id,player_name,team_id,value,rank_order,teams(name)")
      .eq("category_id", categoryId).order("rank_order").order("value", { ascending: false });
    if (error) {
      rankingsMessage(t("rankingLoadError") + error.message, true);
      renderPlayerRankingRecords();
      return;
    }
    playerRankingRecords = data || [];
    renderPlayerRankingRecords();
    rankingsMessage(playerRankingRecords.length ? playerRankingRecords.length + " records" : t("rankingNoRecords"));
  }

  function renderPlayerRankingRecords() {
    const body = $("playerRankingRecordsBody");
    body.replaceChildren();
    if (!playerRankingRecords.length) {
      const row = document.createElement("tr");
      const cell = document.createElement("td");
      cell.colSpan = 5;
      cell.textContent = t("rankingNoRecords");
      row.appendChild(cell);
      body.appendChild(row);
      return;
    }
    for (const record of playerRankingRecords) {
      const row = document.createElement("tr");
      [record.rank_order, record.player_name,
        record.teams?.name || rankingTeams.find(team => team.id === record.team_id)?.name || "—",
        record.value].forEach(value => {
          const cell = document.createElement("td");
          cell.textContent = value ?? "";
          row.appendChild(cell);
        });
      const action = document.createElement("td");
      const edit = document.createElement("button");
      edit.type = "button";
      edit.className = "outline-button";
      edit.textContent = t("edit");
      edit.addEventListener("click", () => {
        editingPlayerRankingId = record.id;
        populateGlobalPlayerSelect($("rankingGlobalPlayerSelect"),record.player_id||"");
        $("rankingPlayerName").value = record.player_name;
        $("rankingPlayerName").readOnly = !!record.player_id;
        $("rankingPlayerTeam").value = record.team_id || "";
        $("rankingPlayerValue").value = record.value;
        $("rankingPlayerOrder").value = record.rank_order;
        $("playerRankingRecordFormHeading").textContent = t("rankingRecordEdit");
        $("savePlayerRankingRecord").textContent = t("saveChanges");
        $("cancelPlayerRankingEdit").hidden = false;
        $("playerRankingRecordForm").scrollIntoView({ behavior: "smooth", block: "start" });
      });
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "outline-button";
      remove.textContent = t("delete");
      remove.addEventListener("click", async () => {
        if (!window.confirm(t("rankingDeleteConfirm"))) return;
        const { error } = await client.from("player_rankings").delete().eq("id", record.id);
        if (error) {
          rankingsMessage(t("rankingDeleteError") + error.message, true);
          return;
        }
        await loadPlayerRankingRecords();
        rankingsMessage(t("rankingDeleted"));
      });
      action.append(edit, document.createTextNode(" "), remove);
      row.appendChild(action);
      body.appendChild(row);
    }
  }

  async function saveRankingCategory(event) {
    event.preventDefault();
    if (!canManageRankingOperations()) {
      rankingsMessage(t("rankingPermissionDenied"), true);
      return;
    }
    const competitionType=$("rankingCompetitionType").value||"league";
    const seasonId=competitionType==="league"?$("rankingSeasonSelect").value:null;
    const tournamentId=competitionType==="tournament"?$("rankingTournamentSelect").value:null;
    if(competitionType==="league"&&!seasonId){rankingsMessage(t("rankingSelectSeason"),true);return;}
    if(competitionType==="tournament"&&(!tournamentId||!isGlobalRankingAdmin())){rankingsMessage(t("rankingPermissionDenied"),true);return;}
    const key = selectedRankingCategoryKey();
    if (!editingRankingCategoryId && !/^[a-z0-9_-]+$/.test(key)) {
      rankingsMessage(t("rankingKeyError"), true);
      return;
    }
    const payload = {
      season_id: seasonId,
      tournament_id: tournamentId,
      category_key: key,
      label: JSON.stringify({
        ja: $("rankingCategoryLabelJa").value.trim(),
        en: $("rankingCategoryLabelEn").value.trim(),
        ko: $("rankingCategoryLabelKo").value.trim(),
        zh: $("rankingCategoryLabelZh").value.trim()
      }),
      sort_order: Number($("rankingCategorySort").value),
      display_limit: Number($("rankingCategoryLimit").value),
      decimal_places: Number($("rankingCategoryDecimals").value),
      value_suffix: $("rankingCategorySuffix").value.trim(),
      enabled: $("rankingCategoryEnabled").checked
    };
    if (!getRankingCategoryLabels(payload.label).ja || !Number.isInteger(payload.sort_order) || payload.sort_order < 0 ||
        !Number.isInteger(payload.display_limit) || payload.display_limit < 1 || payload.display_limit > 100 ||
        !Number.isInteger(payload.decimal_places) || payload.decimal_places < 0 || payload.decimal_places > 6) {
      rankingsMessage(t("rankingSaveError") + art("inputCheck"), true);
      return;
    }
    const button = $("saveRankingCategory");
    button.disabled = true;
    try {
      const result = editingRankingCategoryId
        ? await client.from("ranking_categories").update(payload).eq("id", editingRankingCategoryId)
        : await client.from("ranking_categories").insert(payload);
      if (result.error) throw result.error;
      resetRankingCategoryForm();
      await loadRankingCategories();
      rankingsMessage(t("rankingSaved"));
    } catch (error) {
      rankingsMessage(t("rankingSaveError") + error.message, true);
    } finally {
      button.disabled = false;
    }
  }

  async function savePlayerRankingRecord(event) {
    event.preventDefault();
    if (!canManageRankingOperations()) {
      rankingsMessage(t("rankingPermissionDenied"), true);
      return;
    }
    if($("rankingCompetitionType").value==="tournament"&&!isGlobalRankingAdmin()){
      rankingsMessage(t("rankingPermissionDenied"),true);return;
    }
    const categoryId = $("rankingCategorySelect").value;
    if (!categoryId) {
      rankingsMessage(t("rankingSelectCategory"), true);
      return;
    }
    const valueRaw = $("rankingPlayerValue").value.trim();
    const rank = Number($("rankingPlayerOrder").value);
    const value = Number(valueRaw);
    if (valueRaw === "" || !Number.isFinite(value)) {
      rankingsMessage(t("rankingInvalidValue"), true);
      return;
    }
    if (!Number.isInteger(rank) || rank < 1 || rank > 9999) {
      rankingsMessage(t("rankingInvalidOrder"), true);
      return;
    }
    const teamId = $("rankingPlayerTeam").value || null;
    if (teamId && !rankingTeams.some(team => team.id === teamId)) {
      rankingsMessage(t("rankingSaveError") + art("chooseTeamAgain"), true);
      return;
    }
    const linkedPlayer=globalPlayers.find(item=>item.id===$("rankingGlobalPlayerSelect").value);
    const payload = {
      category_id: categoryId,
      player_id: linkedPlayer?.id || null,
      player_name: linkedPlayer?.display_name || $("rankingPlayerName").value.trim(),
      team_id: teamId,
      value,
      rank_order: rank
    };
    if (!payload.player_name) {
      rankingsMessage(t("rankingSaveError") + t("rankingPlayer"), true);
      return;
    }
    const button = $("savePlayerRankingRecord");
    button.disabled = true;
    try {
      const result = editingPlayerRankingId
        ? await client.from("player_rankings").update(payload).eq("id", editingPlayerRankingId)
        : await client.from("player_rankings").insert(payload);
      if (result.error) throw result.error;
      resetPlayerRankingForm();
      await loadPlayerRankingRecords();
      rankingsMessage(t("rankingSaved"));
    } catch (error) {
      rankingsMessage(t("rankingSaveError") + error.message, true);
    } finally {
      button.disabled = false;
    }
  }

  async function openRankingsManagement() {
    $("rankingsManagementPanel").hidden = false;
    $("adminCreatePanel").hidden = true;
    $("adminListPanel").hidden = true;
    $("adminAuditPanel").hidden = true;
    $("adminAuthAuditPanel").hidden = true;
    $("adminEditPanel").hidden = true;
    $("leagueManagementPanel").hidden = true;
    $("leagueOperationsPanel").hidden = true;
    $("gamesManagementPanel").hidden = true;
    if (!canManageRankingOperations()) {
      rankingsMessage(t("rankingPermissionDenied"), true);
      return;
    }
    resetRankingCategoryForm();
    resetPlayerRankingForm();
    try {
      await loadRankingLeagues();
    } catch (error) {
      rankingsMessage(t("rankingLoadError") + (error?.message || String(error)), true);
    }
    $("rankingsManagementPanel").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function loadGameLeagues() {
    if (!canManageLeagueOperations()) {
      gamesMessage(t("gamePermissionDenied"), true);
      return;
    }
    gamesMessage(t("gameLoading"));
    let query = client.from("leagues").select("id,name").order("name");
    if (!getAdminRoles(currentProfile).includes("super_admin")) {
      const { data: assignments, error } = await client
        .from("league_admin_assignments").select("league_id").eq("user_id", currentProfile.id);
      if (error) { gamesMessage(t("gameLoadError") + error.message, true); return; }
      const ids = (assignments || []).map(row => row.league_id);
      if (!ids.length) { gamesMessage(t("noAssignedLeagues"), true); return; }
      query = query.in("id", ids);
    }
    const { data, error } = await query;
    if (error) { gamesMessage(t("gameLoadError") + error.message, true); return; }
    gameLeagues = data || [];
    fillGameSelect($("gameLeagueSelect"), gameLeagues, row => row.name + " (" + row.id + ")");
    if (!gameLeagues.length) gamesMessage("リーグが未登録です。大会試合は大会を選択して登録できます。");
    await loadGameOptions();
  }

  function refreshGameTeamOptions() {
    const tournamentMode = $("gameCompetitionType").value === "tournament";
    const scopeId = tournamentMode ? $("gameTournamentSelect").value : $("gameLeagueSelect").value;
    const activeTeams = gameTeams.filter(row => row.is_active && (tournamentMode ? row.tournament_id === scopeId : row.league_id === scopeId));
    fillGameSelect($("gameHomeTeam"), activeTeams, row => row.name + (row.short_name ? " (" + row.short_name + ")" : ""));
    fillGameSelect($("gameAwayTeam"), activeTeams, row => row.name + (row.short_name ? " (" + row.short_name + ")" : ""));
    if (activeTeams.length > 1 && $("gameAwayTeam").value === $("gameHomeTeam").value) $("gameAwayTeam").selectedIndex = 1;
  }
  async function loadGameOptions() {
    const leagueId = $("gameLeagueSelect").value;
    const validLeague = leagueId && gameLeagues.some(row => row.id === leagueId);
    gamesMessage(t("gameLoading"));
    const [seasonsResult, teamsResult, tournamentsResult] = await Promise.all([
      validLeague ? client.from("seasons").select("id,league_id,name,start_date,end_date").eq("league_id", leagueId).order("start_date", { ascending: false }) : Promise.resolve({data:[],error:null}),
      client.from("teams").select("id,league_id,tournament_id,name,short_name,is_active").order("name"),
      client.from("tournaments").select("id,owner_league_id,name,start_date,end_date,is_published").order("start_date", { ascending: false, nullsFirst: false })
    ]);
    if (seasonsResult.error || teamsResult.error || tournamentsResult.error) {
      gamesMessage(t("gameLoadError") + (seasonsResult.error || teamsResult.error || tournamentsResult.error).message, true); return;
    }
    gameSeasons=seasonsResult.data||[]; gameTeams=teamsResult.data||[]; gameTournaments=tournamentsResult.data||[];
    fillGameSelect($("gameSeasonSelect"),gameSeasons,row=>row.name);
    fillGameSelect($("gameTournamentSelect"),gameTournaments,row=>row.name);
    syncGameCompetitionFields(); refreshGameTeamOptions();
    // Load the game list immediately; roster options can finish in parallel.
    refreshGameLineupRosters();
    if ($("gameCompetitionType").value === "tournament") { await loadGames(); return; }
    if (!gameSeasons.length) { gamesMessage(t("noRecords")+" / "+t("gameSeason"),true);$("gamesManagementBody").replaceChildren();return; }
    if (gameTeams.filter(row=>row.is_active&&row.league_id===leagueId).length<2) { gamesMessage(t("gameSelectTeams"),true);$("gamesManagementBody").replaceChildren();return; }
    await loadGames();
  }

  function localDateTimeValue(value) {
    if (!value) return "";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
    return local.toISOString().slice(0, 16);
  }

  function gameStatusLabel(status) {
    const keys = { scheduled: "gameStatusScheduled", live: "gameStatusLive", final: "gameStatusFinal", cancelled: "gameStatusCancelled" };
    return t(keys[status] || status);
  }

  async function loadGames() {
    const tournamentMode = $("gameCompetitionType").value === "tournament";
    const leagueId = $("gameLeagueSelect").value;
    const seasonId = $("gameSeasonSelect").value;
    const tournamentId = $("gameTournamentSelect").value;
    if (!tournamentMode && !leagueId) return;
    if (tournamentMode && !tournamentId) {
      $("gamesManagementBody").replaceChildren();
      gamesMessage(t("gameTournamentChooseOrCreate"));
      return;
    }
    if (!tournamentMode && !seasonId) {
      $("gamesManagementBody").replaceChildren();
      gamesMessage(t("noRecords") + " / " + t("gameSeason"));
      return;
    }
    gamesMessage(t("gameLoading"));
    const selection = "id,league_id,season_id,tournament_id,home_team_id,away_team_id,scheduled_at,status,home_score,away_score,counts_for_standings,detail,home:teams!games_home_team_id_fkey(name,league_id,tournament_id),away:teams!games_away_team_id_fkey(name,league_id,tournament_id),tournament:tournaments(id,name,owner_league_id)";
    let query = client.from("games").select(selection);
    query = tournamentMode ? query.eq("tournament_id", tournamentId) : query.eq("league_id", leagueId).eq("season_id", seasonId);
    let result = await query.order("scheduled_at", { ascending: true, nullsFirst: false });
    gameDetailColumnAvailable = !result.error;
    if (result.error) {
      let fallback = client.from("games")
        .select("id,league_id,season_id,tournament_id,home_team_id,away_team_id,scheduled_at,status,home_score,away_score,counts_for_standings,home:teams!games_home_team_id_fkey(name,league_id,tournament_id),away:teams!games_away_team_id_fkey(name,league_id,tournament_id),tournament:tournaments(id,name,owner_league_id)");
      fallback = tournamentMode ? fallback.eq("tournament_id", tournamentId) : fallback.eq("league_id", leagueId).eq("season_id", seasonId);
      result = await fallback.order("scheduled_at", { ascending: true, nullsFirst: false });
    }
    const { data, error } = result;
    if (error) { gamesMessage(t("gameLoadError") + error.message, true); return; }
    const body = $("gamesManagementBody");
    body.replaceChildren();
    const seasonsById = new Map(gameSeasons.map(row => [row.id, row]));
    for (const game of data || []) {
      const isHidden = game.detail?._ahba_hidden === true;
      const row = document.createElement("tr");
      const dateText = game.scheduled_at ? new Date(game.scheduled_at).toLocaleString() : "—";
      const homeText = game.home?.name || gameTeams.find(team => team.id === game.home_team_id)?.name || "—";
      const awayText = game.away?.name || gameTeams.find(team => team.id === game.away_team_id)?.name || "—";
      const score = game.home_score !== null && game.away_score !== null ? " (" + game.home_score + "–" + game.away_score + ")" : "";
      const competition = game.tournament?.name || seasonsById.get(game.season_id)?.name || "—";
      [dateText, competition, homeText + score, awayText, gameStatusLabel(game.status),
        game.counts_for_standings ? t("gameIncluded") : t("gameExcluded")]
        .forEach(value => { const cell = document.createElement("td"); cell.textContent = value; row.appendChild(cell); });
      const actionCell = document.createElement("td");
      const editButton = document.createElement("button");
      editButton.type = "button"; editButton.className = "outline-button"; editButton.textContent = t("edit");
      editButton.addEventListener("click", async () => {
        if (game.tournament_id) {
          $("gameCompetitionType").value = "tournament";
          $("gameLeagueSelect").value = game.home?.league_id || game.tournament?.owner_league_id || leagueId;
          syncGameCompetitionFields();
          $("gameTournamentSelect").value = game.tournament_id;
        } else {
          $("gameCompetitionType").value = "league";
          $("gameSeasonSelect").value = game.season_id;
          syncGameCompetitionFields();
        }
        editingGameId = game.id;
        editingGameHidden = game.detail?._ahba_hidden === true;
        $("gameScheduledAt").value = localDateTimeValue(game.scheduled_at);
        $("gameHomeTeam").value = game.home_team_id;
        $("gameAwayTeam").value = game.away_team_id;
        $("gameStatus").value = game.status;
        $("gameHomeScore").value = game.home_score ?? "";
        $("gameAwayScore").value = game.away_score ?? "";
        $("gameCountsForStandings").checked = !!game.counts_for_standings;
        await refreshGameLineupRosters();
        populateGameDetailInputs(game.detail);
        $("gameFormHeading").textContent = t("gameEdit");
        $("saveGameButton").textContent = t("gameSave");
        $("cancelGameEdit").hidden = false;
        $("gameForm").scrollIntoView({ behavior: "smooth", block: "start" });
      });
      actionCell.appendChild(editButton);
      const visibilityButton = document.createElement("button");
      visibilityButton.type = "button";
      visibilityButton.className = "outline-button";
      visibilityButton.textContent = isHidden ? t("gameShow") : t("gameHide");
      visibilityButton.addEventListener("click", () => setGameVisibility(game, !isHidden));
      actionCell.appendChild(visibilityButton);
      const deleteButton = document.createElement("button");
      deleteButton.type = "button";
      deleteButton.className = "outline-button";
      deleteButton.textContent = t("gameDelete");
      deleteButton.addEventListener("click", () => deleteGameRecord(game));
      actionCell.appendChild(deleteButton);
      row.appendChild(actionCell); body.appendChild(row);
    }
    gamesMessage(data?.length ? t("gameCount").replace("{count}", data.length) : t("gameNoRecords"));
  }

  async function setGameVisibility(game, hidden) {
    const message = hidden ? t("gameHideConfirm") : t("gameShowConfirm");
    if (!window.confirm(message)) return;
    const detail = game.detail && typeof game.detail === "object" && !Array.isArray(game.detail)
      ? { ...game.detail } : {};
    if (hidden) detail._ahba_hidden = true;
    else delete detail._ahba_hidden;
    try {
      const result = await client.from("games").update({ detail }).eq("id", game.id);
      if (result.error) throw result.error;
      await loadGames();
      gamesMessage(t("gameVisibilitySaved"));
    } catch (error) {
      gamesMessage(t("gameVisibilityError") + error.message, true);
    }
  }

  async function deleteGameRecord(game) {
    if (!window.confirm(t("gameDeleteConfirm"))) return;
    try {
      const result = await client.from("games").delete().eq("id", game.id);
      if (result.error) throw result.error;
      if (editingGameId === game.id) resetGameForm();
      await loadGames();
      gamesMessage(t("gameDeleted"));
    } catch (error) {
      gamesMessage(t("gameDeleteError") + error.message, true);
    }
  }

  async function saveGameRecord(event) {
    event.preventDefault();
    if (!canManageLeagueOperations()) { gamesMessage(t("gamePermissionDenied"), true); return; }
    const tournamentMode = $("gameCompetitionType").value === "tournament";
    const ownerLeagueId = $("gameLeagueSelect").value;
    if (tournamentMode && $("gameTournamentName").value.trim()) {
      const roles = getAdminRoles(currentProfile);
      if (!roles.includes("super_admin") && !roles.includes("ahba_admin")) { gamesMessage(t("operationDenied"), true); return; }
      const created = await client.from("tournaments").insert({name:$("gameTournamentName").value.trim(),is_published:true}).select("id").single();
      if (created.error) { gamesMessage(t("gameSaveError")+created.error.message,true); return; }
      await loadGameOptions();
      $("gameTournamentSelect").value = created.data.id;
      refreshGameTeamOptions();
      gamesMessage("大会を作成しました。大会管理で専用チームを登録してから試合を登録してください。");
      return;
    }
    const seasonId = $("gameSeasonSelect").value;
    const homeId = $("gameHomeTeam").value;
    const awayId = $("gameAwayTeam").value;
    const season = gameSeasons.find(row => row.id === seasonId);
    const tournamentIdSelected = $("gameTournamentSelect").value;
    const home = gameTeams.find(row => row.id === homeId && row.is_active);
    const away = gameTeams.find(row => row.id === awayId && row.is_active);
    const validCompetition = tournamentMode
      ? gameTournaments.some(row => row.id === tournamentIdSelected)
      : gameLeagues.some(row => row.id === ownerLeagueId) && season && season.league_id === ownerLeagueId;
    const validTeamScope = tournamentMode
      ? home?.tournament_id === tournamentIdSelected && away?.tournament_id === tournamentIdSelected
      : home?.league_id === ownerLeagueId && away?.league_id === ownerLeagueId;
    if (!validCompetition || !home || !away || !validTeamScope || homeId === awayId) {
      gamesMessage(t("gameSelectTeams"), true); return;
    }
    const forfeitType = $("gameForfeitType").value || "none";
    const status = forfeitType !== "none" ? "final" : $("gameStatus").value;
    let homeRaw = $("gameHomeScore").value.trim();
    let awayRaw = $("gameAwayScore").value.trim();
    const forfeitScores = {
      home_short: { home: "0", away: "9" },
      away_short: { home: "9", away: "0" },
      both_short: { home: "9", away: "9" }
    }[forfeitType];
    if (forfeitScores) {
      homeRaw = forfeitScores.home;
      awayRaw = forfeitScores.away;
    }
    if (status === "final" && (homeRaw === "" || awayRaw === "")) {
      gamesMessage(t("gameFinalScoreRequired"), true); return;
    }
    const parseScore = value => value === "" ? null : Number(value);
    const homeScore = parseScore(homeRaw), awayScore = parseScore(awayRaw);
    if ([homeScore, awayScore].some(value => value !== null && (!Number.isInteger(value) || value < 0 || value > 999))) {
      gamesMessage(t("gameSaveError") + art("scoreRange"), true); return;
    }
    const dateValue = $("gameScheduledAt").value;
    const scheduledAt = dateValue ? new Date(dateValue) : null;
    if (!scheduledAt || Number.isNaN(scheduledAt.getTime())) {
      gamesMessage(t("gameSaveError") + t("gameDate"), true); return;
    }
    let detail = null;
    try { detail = collectGameDetailInputs(); }
    catch (error) { gamesMessage(t("gameSaveError") + error.message, true); return; }
    if (detail && !gameDetailColumnAvailable) {
      gamesMessage(t("gameSaveError") + "試合詳細データ機能のデータベース更新がまだ反映されていません。", true);
      return;
    }

    let tournamentId = null;
    if (tournamentMode) {
      tournamentId = $("gameTournamentSelect").value || null;
      if (!tournamentId) { gamesMessage(t("gameTournamentChooseOrCreate"), true); return; }
    }

    const payload = {
      league_id: tournamentMode ? null : ownerLeagueId,
      season_id: tournamentMode ? null : seasonId,
      tournament_id: tournamentId,
      home_team_id: homeId, away_team_id: awayId,
      scheduled_at: scheduledAt.toISOString(), status,
      home_score: homeScore, away_score: awayScore,
      counts_for_standings: $("gameCountsForStandings").checked
    };
    if (gameDetailColumnAvailable) {
      payload.detail = detail && typeof detail === "object" ? { ...detail } : {};
      if (editingGameHidden) payload.detail._ahba_hidden = true;
    }
    const button = $("saveGameButton");
    button.disabled = true;
    try {
      const result = editingGameId
        ? await client.from("games").update(payload).eq("id", editingGameId)
        : await client.from("games").insert(payload);
      if (result.error) throw result.error;
      resetGameForm();
      await loadGameOptions();
      gamesMessage(t("gameSaved"));
    } catch (error) {
      gamesMessage(t("gameSaveError") + error.message, true);
    } finally {
      button.disabled = false;
    }
  }

  const ADMIN_MODULE_PANELS=["heroSlidesPanel","leagueManagementPanel","leagueOperationsPanel","tournamentManagementPanel","gamesManagementPanel","rankingsManagementPanel","globalPlayersPanel","communicationPanel","newsManagementPanel","overviewPanel","accountPanel","adminCreatePanel","adminListPanel","adminAuditPanel","adminAuthAuditPanel","adminEditPanel"];
  function hideAllAdminModulePanels(){ADMIN_MODULE_PANELS.forEach(id=>{const n=$(id);if(n)n.hidden=true;});const gamesList=$("gamesListPanel");if(gamesList)gamesList.hidden=true;const gameForm=$("gameForm");if(gameForm)gameForm.hidden=true;["directChatDialog","groupChatDialog","addMemberDialog"].forEach(id=>{const n=$(id);if(n)n.hidden=true;});}
  function closeAdminPanel(panelId){if(ADMIN_MODULE_PANELS.includes(panelId))hideAllAdminModulePanels();else{const n=$(panelId);if(n)n.hidden=true;}}
  async function init() {

    applyLanguage();

    $("languageSelect").addEventListener("change", event => {
      lang = event.target.value;
      localStorage.setItem("ahbaAdminLanguage", lang);
      applyLanguage();
    });


    $("loginForm").addEventListener("submit", async event => {
      event.preventDefault();

      if (!client) {
        showMessage(t("notConfigured"));
        return;
      }

      const button = $("loginButton");
      button.disabled = true;

      const email = $("email").value.trim();
      const password = $("password").value;
      const captchaToken = adminCaptchaToken;

      if (!captchaToken) {
        const captchaMessages = {
          ja: "認証を完了してください。",
          en: "Please complete the verification.",
          ko: "인증을 완료해 주세요.",
          zh: "请完成验证。"
        };
        showMessage(captchaMessages[lang] || captchaMessages.ja);
        button.disabled = false;
        return;
      }

      try {
        const { data: loginData, error: loginError } =
          await client.functions.invoke("admin-login", {
            body: { email, password, captchaToken }
          });

        let errorPayload = loginData;

        if (loginError?.context && typeof loginError.context.json === "function") {
          try {
            errorPayload = await loginError.context.json();
          } catch (_parseError) {
            errorPayload = loginData;
          }
        }

        const responseStatus = Number(
          loginError?.context?.status || loginError?.status || 0
        );

        if (responseStatus === 429) {
          showLoginCooldown(errorPayload?.retry_after_seconds || 60);
          return;
        }

        if (
          loginError ||
          !loginData?.success ||
          !loginData?.session
        ) {
          showMessage(t("loginFailed"));
          return;
        }

        const { data: sessionData, error: sessionError } =
          await client.auth.setSession({
            access_token: loginData.session.access_token,
            refresh_token: loginData.session.refresh_token
          });

        if (sessionError || !sessionData.session) {
          showMessage(t("loginFailed"));
          return;
        }

        await verifySession(sessionData.session);

      } catch (error) {
        console.error("Admin login error:", error);
        showMessage(t("loginFailed"));

      } finally {
        adminCaptchaToken = "";
        if (window.turnstile) {
          window.turnstile.reset();
        }
        button.disabled = loginCooldownUntil > Date.now();
      }
    });


    $("logoutButton").addEventListener("click", async () => {
      if (client) {
        await client.auth.signOut();
      }

      currentProfile = null;
      $("password").value = "";
      showMessage("");
      showLogin();
    });


    
    document.querySelectorAll("[data-module]").forEach(card => {
      card.addEventListener("click", event => {
        event.preventDefault();
        hideAllAdminModulePanels();
        const notice = $("moduleNotice");
        if (card.dataset.module !== "leagues") { $("leagueManagementPanel").hidden = true; $("leagueOperationsPanel").hidden = true; }
        if (card.dataset.module !== "tournaments") { $("tournamentManagementPanel").hidden = true; }
        if (card.dataset.module !== "games") { $("gamesManagementPanel").hidden = true; }
        if (card.dataset.module !== "news") { $("newsManagementPanel").hidden = true; }
        if (card.dataset.module !== "heroSlides") { $("heroSlidesPanel").hidden = true; }
        if (card.dataset.module !== "overview") { $("overviewPanel").hidden = true; }
        if (card.dataset.module !== "rankings") { $("rankingsManagementPanel").hidden = true; }
        if (card.dataset.module !== "globalPlayers") { $("globalPlayersPanel").hidden = true; }

        if (card.dataset.module === "communication") {
          openCommunication();
          return;
        }

        $("communicationPanel").hidden = true;

        if (card.dataset.module === "account") {
          notice.hidden = true;
          [
            "leagueManagementPanel", "leagueOperationsPanel", "tournamentManagementPanel", "gamesManagementPanel",
            "rankingsManagementPanel", "globalPlayersPanel", "communicationPanel",
            "adminCreatePanel", "adminListPanel", "adminAuditPanel", "adminAuthAuditPanel",
            "adminEditPanel"
          ].forEach(id => { if ($(id)) $(id).hidden = true; });
          $("accountLoginId").textContent = currentLoginId || "—";
          $("changePasswordForm").reset();
          $("changeSuperAdminLoginIdForm").reset();
          $("superAdminLoginIdMessage").hidden = true;
          $("accountPasswordMessage").hidden = true;
          $("accountPanel").hidden = false;
          $("accountPanel").scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }

        if (card.dataset.module === "leagues") {
          const canManageDirectory = canManageLeagueDirectory();
          const canManageOperations = canManageLeagueOperations();

          if (!canManageDirectory && !canManageOperations) {
            notice.textContent = art("roleDenied");
            notice.hidden = false;
            return;
          }

          notice.hidden = true;
          $("adminCreatePanel").hidden = true;
          $("adminListPanel").hidden = true;
          $("adminAuditPanel").hidden = true;
          $("adminAuthAuditPanel").hidden = true;
          $("adminEditPanel").hidden = true;

          // SUPER ADMINにはリーグ基本情報とチーム・シーズン管理を表示。
          // LEAGUE ADMINには担当リーグのチーム・シーズン管理のみ表示。
          $("leagueManagementPanel").hidden = !canManageDirectory;
          $("leagueOperationsPanel").hidden = !canManageOperations;

          if (canManageDirectory) {
            resetLeagueForm();
            loadLeagueManagement();
          }
          if (canManageOperations) {
            loadLeagueOperations();
          }

          const targetPanel = canManageDirectory
            ? $("leagueManagementPanel")
            : $("leagueOperationsPanel");
          targetPanel.scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }


        if (card.dataset.module === "tournaments") {
          if (!canManageLeagueDirectory()) {
            notice.textContent = t("operationDenied");
            notice.hidden = false;
            return;
          }
          notice.hidden = true;
          $("adminCreatePanel").hidden = true;
          $("adminListPanel").hidden = true;
          $("adminAuditPanel").hidden = true;
          $("adminAuthAuditPanel").hidden = true;
          $("adminEditPanel").hidden = true;
          $("leagueManagementPanel").hidden = true;
          $("leagueOperationsPanel").hidden = true;
          // 大会管理を開く際は、試合管理パネルを必ず閉じた状態に固定する。
          $("gamesManagementPanel").hidden = true;
          $("tournamentManagementPanel").hidden = false;
          resetTournamentForm();
          loadTournamentManagement();
          $("gamesManagementPanel").hidden = true;
          $("tournamentManagementPanel").scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }

        if (card.dataset.module === "rankings") { openRankingsManagement(); return; }
        if (card.dataset.module === "globalPlayers") { openGlobalPlayersManagement(); return; }

        if (card.dataset.module === "overview") { openOperationsOverview(); return; }
        if (card.dataset.module === "news") { openNewsManagement(); return; }
        if (card.dataset.module === "heroSlides") { openHeroSlidesManagement(); return; }

        if (card.dataset.module === "games") {
          if (!canManageLeagueOperations()) {
            notice.textContent = t("gamePermissionDenied");
            notice.hidden = false;
            return;
          }
          notice.hidden = true;
          $("adminCreatePanel").hidden = true;
          $("adminListPanel").hidden = true;
          $("adminAuditPanel").hidden = true;
          $("adminAuthAuditPanel").hidden = true;
          $("adminEditPanel").hidden = true;
          $("leagueManagementPanel").hidden = true;
          $("leagueOperationsPanel").hidden = true;
          $("gamesManagementPanel").hidden = false;
          $("gamesListPanel").hidden = false;
          $("gameForm").hidden = false;
          resetGameForm();
          loadGameLeagues();
          $("gamesManagementPanel").scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }

        if (card.dataset.module === "admins") {
          if (!getAdminRoles(currentProfile).includes("super_admin")) {
            notice.textContent = t("adminAccountsRestricted");
            notice.hidden = false;
            return;
          }

          notice.hidden = true;
          
          $("adminListPanel").hidden = false;
          $("adminCreatePanel").hidden = false;
          $("adminAuditPanel").hidden = false;
          $("adminAuthAuditPanel").hidden = false;

          loadLeagueOptions();
          loadAdminList();
          loadAuditLogs();
          loadAuthAuditLogs();

          $("adminListPanel").scrollIntoView({
            behavior: "smooth",
            block: "start"
          });
          return;
        }

        $("adminCreatePanel").hidden = true;
        notice.textContent = t("modulePending");
        notice.hidden = false;
      });
    });

    // ======================================
// AHBA COMMUNICATION EVENTS
// ======================================

$("closeCommunication").addEventListener("click",()=>closeAdminPanel("communicationPanel"));

$("enableCommunicationNotifications").addEventListener(
  "click",
  requestCommunicationNotifications
);

$("refreshConversations").addEventListener("click", async () => {
  try {
    await loadConversations();

    if (activeConversationId) {
      await loadMessages(activeConversationId);
    }

    communicationStatus(art("conversationUpdated"));

  } catch (error) {
    communicationStatus(error.message);
  }
});

$("newDirectChat").addEventListener("click", () => {
  $("directChatDialog").hidden = false;
  $("groupChatDialog").hidden = true;
  $("addMemberDialog").hidden = true;
});

$("newGroupChat").addEventListener("click", () => {
  $("groupChatDialog").hidden = false;
  $("directChatDialog").hidden = true;
  $("addMemberDialog").hidden = true;
});

$("createDirectChat").addEventListener("click", startDirectChat);
$("createGroupChat").addEventListener("click", startGroupChat);

$("cancelDirectChat").addEventListener("click", () => {
  $("directChatDialog").hidden = true;
});

$("cancelGroupChat").addEventListener("click", () => {
  $("groupChatDialog").hidden = true;
});

$("addGroupMember").addEventListener("click", () => {
  const existingIds = getConversationMembers(activeConversation)
    .map(member => member.user_id || member.id);

  fillAdminSelect("newGroupMember", existingIds);

  $("addMemberDialog").hidden = false;
});

$("confirmAddMember").addEventListener(
  "click",
  addCommunicationMember
);

$("cancelAddMember").addEventListener("click", () => {
  $("addMemberDialog").hidden = true;
});

$("messageForm").addEventListener(
  "submit",
  sendCommunicationMessage
);




    $("refreshRankings").addEventListener("click", loadRankingLeagues);
    $("closeRankings").addEventListener("click",()=>closeAdminPanel("rankingsManagementPanel"));
    $("rankingCompetitionType").addEventListener("change",()=>{
      updateRankingScopeFields();
      resetRankingCategoryForm();resetPlayerRankingForm();
      if($("rankingCompetitionType").value==="tournament")loadTournamentRankingOptions();
      else loadRankingOptions();
    });
    $("rankingTournamentSelect").addEventListener("change",()=>{
      resetRankingCategoryForm();resetPlayerRankingForm();loadTournamentRankingOptions();
    });
    $("rankingLeagueSelect").addEventListener("change", () => {
      resetRankingCategoryForm();
      resetPlayerRankingForm();
      loadRankingOptions();
    });
    $("rankingSeasonSelect").addEventListener("change", () => {
      resetRankingCategoryForm();
      resetPlayerRankingForm();
      loadRankingCategories();
    });
    $("rankingCategorySelect").addEventListener("change", () => {
      resetPlayerRankingForm();
      loadPlayerRankingRecords();
    });
    $("rankingCategoryKey").addEventListener("change", () => {
      const custom = $("rankingCategoryKey").value === "__custom__";
      $("rankingCategoryCustomKey").hidden = !custom;
      $("rankingCategoryCustomKey").required = custom;
      if (custom) {
        $("rankingCategoryCustomKey").focus();
      } else {
        const key = $("rankingCategoryKey").value;
        fillRankingCategoryLabelFields({
          ja: rankingCategoryTranslations.ja.labels[key] || "",
          en: rankingCategoryTranslations.en.labels[key] || "",
          ko: rankingCategoryTranslations.ko.labels[key] || "",
          zh: rankingCategoryTranslations.zh.labels[key] || ""
        });
      }
    });
    $("rankingCategoryForm").addEventListener("submit", saveRankingCategory);
    $("cancelRankingCategoryEdit").addEventListener("click", resetRankingCategoryForm);
    $("playerRankingRecordForm").addEventListener("submit", savePlayerRankingRecord);
    $("cancelPlayerRankingEdit").addEventListener("click", resetPlayerRankingForm);

    $("refreshHeroSlides").addEventListener("click", loadHeroSlides);
    $("closeHeroSlides").addEventListener("click",()=>closeAdminPanel("heroSlidesPanel"));
    $("heroSlideForm").addEventListener("submit",saveHeroSlide);
    $("heroSlideVariant").addEventListener("change",updateHeroSlideCustomFields);
    $("cancelHeroSlideEdit").addEventListener("click",resetHeroSlideForm);
    $("heroSlideImageUrl").addEventListener("input",()=>{const u=$("heroSlideImageUrl").value.trim();const p=$("heroSlideImagePreview");if(u){p.src=u;p.hidden=false;}else{p.removeAttribute("src");p.hidden=true;}});
    $("refreshOverview").addEventListener("click", loadOperationsOverview);
    $("closeOverview").addEventListener("click",()=>closeAdminPanel("overviewPanel"));
    $("refreshNews").addEventListener("click", loadNewsArticles);
    $("closeNews").addEventListener("click",()=>closeAdminPanel("newsManagementPanel"));
    $("newsForm").addEventListener("submit", saveNewsArticle);
    $("newsImageFile").addEventListener("change", async event => {
      const file = event.target.files?.[0];
      if (!file) return;
      try { await uploadNewsImage(file); }
      catch (error) { console.error("News image upload error:",error); }
    });
    $("cancelNewsEdit").addEventListener("click", resetNewsForm);

    $("refreshGames").addEventListener("click", loadGameLeagues);
    $("closeGames").addEventListener("click",()=>closeAdminPanel("gamesManagementPanel"));
    $("gameLeagueSelect").addEventListener("change", () => { resetGameForm(); loadGameOptions(); });
    $("gameCompetitionType").addEventListener("change", async () => { resetGameForm(); syncGameCompetitionFields(); refreshGameTeamOptions(); await refreshGameLineupRosters(); await loadGames(); });
    $("gameSeasonSelect").addEventListener("change", () => { resetGameForm(); loadGames(); refreshGameLineupRosters(); });
    $("gameTournamentSelect").addEventListener("change", async () => { resetGameForm(); refreshGameTeamOptions(); await refreshGameLineupRosters(); await loadGames(); });
    $("gameHomeTeam").addEventListener("change", refreshGameLineupRosters);
    $("gameAwayTeam").addEventListener("change", refreshGameLineupRosters);
    $("gameForfeitType").addEventListener("change", () => syncForfeitScoreInputs(true));
    $("gameForm").addEventListener("submit", saveGameRecord);
    $("gameForm").addEventListener("change", event => {
      const playerSelect = event.target.closest("[data-player-name]");
      if (playerSelect) syncLineupPlayerPosition(playerSelect);
      const homeRunTeam = event.target.closest("[data-home-run-team]");
      if (homeRunTeam) updateHomeRunPlayerOptions(homeRunTeam.closest(".game-home-run-row"), "");
    });
    $("gameForm").addEventListener("click", event => {
      const addLineup = event.target.closest("[data-add-lineup]");
      const addHomeRun = event.target.closest("[data-add-home-run]");
      const addPitchHold = event.target.closest("[data-add-pitch-hold]");
      const remove = event.target.closest("[data-remove-row]");
      if (addLineup) addLineupRow(addLineup.dataset.addLineup);
      if (addHomeRun) addHomeRunRow();
      if (addPitchHold) addPitchHoldRow();
      if (remove) {
        const row = remove.closest(".game-repeat-row");
        const list = remove.closest(".game-repeat-list, #gameHomeRunsRows");
        if (row) row.remove();
        if (list && !list.querySelector(".game-repeat-row")) {
          if (list.id === "gameHomeRunsRows") addHomeRunRow();
          else if (list.id === "gamePitchHoldsRows") addPitchHoldRow();
          else addLineupRow(list.id);
        }
      }
    });
    $("cancelGameEdit").addEventListener("click", resetGameForm);

    $("refreshLeagueOperations").addEventListener("click", loadLeagueOperations);
    document.querySelectorAll("[data-league-ops-view]").forEach(button => button.addEventListener("click", () => setLeagueOperationsView(button.dataset.leagueOpsView)));
    setLeagueOperationsView("league");
    $("saveOperationRankingSettings").addEventListener("click", saveOperationRankingSettings);
    $("closeLeagueOperations").addEventListener("click",()=>closeAdminPanel("leagueOperationsPanel"));
    $("operationLeagueSelect").addEventListener("change", () => { resetTeamForm(); resetSeasonForm(); loadLeagueOperationRecords(); });
    $("teamForm").addEventListener("submit", saveTeamRecord);
    $("rosterTeamSelect").addEventListener("change", loadRosterRecords);
    $("rosterSeasonSelect").addEventListener("change", () => {
      const eligible = operationTeams.filter(team => operationTeamSeasonMap.get(team.id) === $("rosterSeasonSelect").value);
      fillRosterSelect($("rosterTeamSelect"), eligible, team => team.name);
      loadRosterRecords();
    });
    $("playerAcquisitionType").addEventListener("change",syncDraftRoundField); syncDraftRoundField();
    $("playerForm").addEventListener("submit", savePlayerRecord);
    $("playerGlobalSearch").addEventListener("input", filterGlobalPlayerOptions);
    bindPlayerSelectSearch("rankingGlobalPlayerSearch", "rankingGlobalPlayerSelect");
    bindPlayerSelectSearch("staffPlayerSearch", "staffPlayerSelect");
    bindPlayerSelectSearch("leagueStaffPlayerSearch", "leagueStaffPlayerSelect");
    bindPlayerSelectSearch("tournamentStaffPlayerSearch", "tournamentStaffPlayerSelect");
    $("playerGlobalSelect").addEventListener("change",()=>syncGlobalPlayerName("playerGlobalSelect","playerName","playerNationality"));
    $("rankingGlobalPlayerSelect").addEventListener("change",()=>syncGlobalPlayerName("rankingGlobalPlayerSelect","rankingPlayerName"));
    $("globalPlayerForm").addEventListener("submit",saveGlobalPlayer);
    $("refreshGlobalPlayers").addEventListener("click",loadGlobalPlayers);
    $("closeGlobalPlayers").addEventListener("click",()=>closeAdminPanel("globalPlayersPanel"));
    $("cancelGlobalPlayerEdit").addEventListener("click",resetGlobalPlayerForm);
    $("newGlobalPlayerButton").addEventListener("click",()=>openGlobalPlayerEditor());
    $("playerDetailEditButton").addEventListener("click",async()=>{
      const player=globalPlayers.find(p=>p.id===selectedGlobalPlayerId);
      if(!player)return;
      const {data,error}=await client.from("player_positions").select("position_option_id").eq("player_id",player.id);
      if(error){globalPlayersMessage("守備位置を読み込めませんでした: "+error.message,true);return;}
      playerDetailCache.positions=data||[];
      setPlayerCenterView("list");
      openGlobalPlayerEditor(player);
    });
    $("playerCenterSearch").addEventListener("input",renderGlobalPlayers);
    $("playerCenterActive").addEventListener("change",renderGlobalPlayers);
    $("filterPlayerAudit").addEventListener("click",loadPlayerAuditLogs);
    $("exportPlayerCsv").addEventListener("click",()=>exportPlayerCsv().catch(error=>$("playerCsvMessage").textContent="CSV出力に失敗しました: "+error.message));
    $("playerPositionOptionForm").addEventListener("submit",async event=>{
      event.preventDefault();
      if(!isSuperAdmin())return;
      const label=$("newPlayerPositionLabel").value.trim();
      if(!label)return;
      const key="custom_"+label.normalize("NFKC").toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"")+"_"+Date.now().toString(36);
      const {error}=await client.from("player_position_options").insert({position_key:key,label});
      if(error)globalPlayersMessage("追加できませんでした: "+error.message,true);
      else{$("newPlayerPositionLabel").value="";await loadPlayerPositionMaster();globalPlayersMessage("守備位置を追加しました。");}
    });
    $("playerCsvDataset").addEventListener("change",()=>{
      const fields=$("playerCsvFields");
      const playerFields={
        players:[["id","選手ID"],["display_name","選手名"],["former_names","旧姓・別名"],["nationality","国籍"],["positions","守備位置"],["profile","プロフィール"],["is_active","有効・無効"],["merged_into_player_id","統合先選手ID"],["created_at","登録日時"]],
        affiliations:[["player_id","選手ID"],["player_name","選手名"],["team","チーム"],["season","シーズン"],["jersey_number","背番号"],["position","守備位置"],["nationality","国籍"],["is_active","登録状態"],["created_at","登録日時"]],
        contracts:[["player_id","選手ID"],["team","チーム"],["league","リーグ"],["start_date","契約開始日"],["end_date","契約終了日"],["contract_status","契約状態"],["notes","備考"],["created_at","登録日時"]],
        audit:[["player_id","選手ID"],["actor_user_id","管理者ID"],["action","操作"],["reason","理由"],["details","詳細"],["created_at","日時"]]
      }[$("playerCsvDataset").value];
      fields.replaceChildren();
      playerFields.forEach(([field,label],index)=>{
        const l=document.createElement("label"),c=document.createElement("input");
        c.type="checkbox";c.dataset.csvField=field;c.checked=index<Math.min(4,playerFields.length);
        l.append(c,document.createTextNode(" "+label));fields.appendChild(l);
      });
    });
    $("globalPlayersPanel").addEventListener("click",async event=>{
      const viewButton=event.target.closest("[data-player-view]");
      if(viewButton){setPlayerCenterView(viewButton.dataset.playerView);return;}
      const detailTab=event.target.closest("[data-player-detail-tab]");
      if(detailTab){currentPlayerDetailTab=detailTab.dataset.playerDetailTab;renderPlayerDetailTab();return;}
      const action=event.target.closest("[data-player-action]");
      if(!action)return;
      if(action.dataset.playerAction==="back-list"){setPlayerCenterView("list");return;}
      const id=action.dataset.playerId;
      const player=globalPlayers.find(p=>p.id===id);
      if(action.dataset.playerAction==="detail"){await openGlobalPlayerDetail(id);return;}
      if(action.dataset.playerAction==="edit"){
        if(!canManageGlobalPlayers()) return;
        if(player){
          const {data}=await client.from("player_positions").select("position_option_id").eq("player_id",id);
          playerDetailCache.positions=data||[];
          openGlobalPlayerEditor(player);
        }
        return;
      }
      if(action.dataset.playerAction==="toggle" && player){
        if(!canManageGlobalPlayers()) return;
        const next=!player.is_active;
        if(!window.confirm(player.display_name+"を"+(next?"有効化":"無効化")+"しますか？"))return;
        const {error}=await client.from("players").update({is_active:next}).eq("id",id);
        if(error)globalPlayersMessage("状態を変更できませんでした: "+error.message,true);
        else{await loadGlobalPlayers();if(selectedGlobalPlayerId===id)await openGlobalPlayerDetail(id);}
      }
    });
    $("staffForm").addEventListener("submit", saveStaffRecord);
    $("leagueStaffForm").addEventListener("submit", saveLeagueStaffRecord);
    [["staffPlayerSelect","staffName"],["leagueStaffPlayerSelect","leagueStaffName"],["tournamentStaffPlayerSelect","tournamentStaffName"]].forEach(([selectId,nameId]) => {
      $(selectId).addEventListener("change", () => {
        const player = globalPlayers.find(item => item.id === $(selectId).value);
        if (player) $(nameId).value = player.display_name;
      });
    });
    $("cancelLeagueStaffEdit").addEventListener("click", resetLeagueStaffForm);
    $("participationSeasonSelect").addEventListener("change", loadSeasonTeamOptions);
    $("saveSeasonTeamsButton").addEventListener("click", saveSeasonTeamSelection);
    $("cancelPlayerEdit").addEventListener("click", resetPlayerForm);
    $("playerForm").addEventListener("reset",()=>{if($("playerName"))$("playerName").readOnly=false;});
    $("cancelStaffEdit").addEventListener("click", resetStaffForm);
    $("seasonForm").addEventListener("submit", saveSeasonRecord);
    $("seasonStandingsMode").addEventListener("change", () => { $("seasonManualStandingsWrap").hidden = $("seasonStandingsMode").value !== "manual"; });
    $("seasonArchived").addEventListener("change", () => { if ($("seasonArchived").checked) $("seasonCurrent").checked = false; $("seasonCurrent").disabled = $("seasonArchived").checked; });
    $("cancelTeamEdit").addEventListener("click", resetTeamForm);
    $("cancelSeasonEdit").addEventListener("click", resetSeasonForm);
    $("refreshLeagues").addEventListener("click", loadLeagueManagement);
    $("closeLeagueManagement").addEventListener("click",()=>closeAdminPanel("leagueManagementPanel"));
    $("refreshTournaments").addEventListener("click", loadTournamentManagement);
    $("closeTournamentManagement").addEventListener("click",()=>closeAdminPanel("tournamentManagementPanel"));
    $("cancelLeagueEdit").addEventListener("click", resetLeagueForm);
    $("leagueForm").addEventListener("submit", saveLeagueRecord);
    $("tournamentForm").addEventListener("submit", saveTournamentRecord);
    $("tournamentTeamForm").addEventListener("submit", saveTournamentTeamRecord);
    $("tournamentTeamSelect").addEventListener("change",()=>{resetTournamentTeamForm();loadTournamentTeams();});
    $("tournamentRosterTeamSelect").addEventListener("change",loadTournamentRoster);
    $("saveTournamentPlayer").addEventListener("click",saveTournamentPlayerRecord);
    $("saveTournamentStaff").addEventListener("click",saveTournamentStaffRecord);
    $("cancelTournamentTeamEdit").addEventListener("click",resetTournamentTeamForm);
    $("cancelTournamentPlayerEdit").addEventListener("click",resetTournamentPlayerForm);
    $("cancelTournamentStaffEdit").addEventListener("click",resetTournamentStaffForm);
    $("cancelTournamentEdit").addEventListener("click", resetTournamentForm);


    $("closeAdminCreate").addEventListener("click",()=>closeAdminPanel("adminCreatePanel"));

    $("refreshAdminList").addEventListener("click", loadAdminList);
    $("refreshAuditLogs").addEventListener("click", loadAuditLogs);
    $("refreshAuthAuditLogs").addEventListener("click", loadAuthAuditLogs);

    // 管理者操作履歴フィルター
    $("auditKeyword").addEventListener("input", renderAuditLogs);
    $("auditActionFilter").addEventListener("change", renderAuditLogs);
    $("auditDateFrom").addEventListener("change", renderAuditLogs);
    $("auditDateTo").addEventListener("change", renderAuditLogs);

    $("resetAuditFilters").addEventListener("click", () => {
      $("auditKeyword").value = "";
      $("auditActionFilter").value = "";
      $("auditDateFrom").value = "";
      $("auditDateTo").value = "";

      renderAuditLogs();
    });

    // 認証履歴フィルター
    $("authAuditKeyword").addEventListener(
      "input",
      renderAuthAuditLogs
    );

    $("authAuditActionFilter").addEventListener(
      "change",
      renderAuthAuditLogs
    );

    $("authAuditDateFrom").addEventListener(
      "change",
      renderAuthAuditLogs
    );

    $("authAuditDateTo").addEventListener(
      "change",
      renderAuthAuditLogs
    );

    $("resetAuthAuditFilters").addEventListener("click", () => {
      $("authAuditKeyword").value = "";
      $("authAuditActionFilter").value = "";
      $("authAuditDateFrom").value = "";
      $("authAuditDateTo").value = "";

      renderAuthAuditLogs();
    });

        // 管理者編集フォームを閉じる
    $("closeAdminEdit").addEventListener("click",()=>closeAdminPanel("adminEditPanel"));

    // 複数権限の選択状態を取得
    const selectedRoles = name =>
      Array.from(
        document.querySelectorAll(`input[name="${name}"]:checked`)
      ).map(input => input.value);

    // LEAGUE ADMINの有無に応じて担当リーグ欄を切り替える
    const syncLeagueAssignmentField = (roleName, fieldId, leagueInputName) => {
      const isLeagueAdmin = selectedRoles(roleName).includes("league_admin");
      const field = $(fieldId);
      field.disabled = !isLeagueAdmin;

      if (!isLeagueAdmin) {
        document.querySelectorAll(`input[name="${leagueInputName}"]`)
          .forEach(input => input.checked = false);
      }
    };

    document.querySelectorAll('input[name="editAdminRoles"]')
      .forEach(input => input.addEventListener("change", () => {
        syncLeagueAssignmentField(
          "editAdminRoles",
          "editLeagueAssignmentField",
          "editLeagueIds"
        );
      }));

    document.querySelectorAll('input[name="newAdminRoles"]')
      .forEach(input => input.addEventListener("change", () => {
        syncLeagueAssignmentField(
          "newAdminRoles",
          "leagueAssignmentField",
          "leagueIds"
        );
      }));

    // 管理者情報を保存
    $("adminEditForm").addEventListener("submit", async event => {
      event.preventDefault();

      const button = $("saveAdminEdit");
      const message = $("adminEditMessage");
      const roles = selectedRoles("editAdminRoles");
      const leagueIds = roles.includes("league_admin")
        ? Array.from(
            document.querySelectorAll('input[name="editLeagueIds"]:checked')
          ).map(input => input.value)
        : [];

      if (roles.length === 0) {
        message.textContent = art("chooseRoleText");
        return;
      }

      if (roles.includes("league_admin") && leagueIds.length === 0) {
        message.textContent = art("chooseLeagueText");
        return;
      }

      button.disabled = true;
      button.textContent = t("saving");
      message.textContent = "";

      try {
        const { data, error } =
          await client.functions.invoke("admin-update-user", {
            body: {
              user_id: $("editAdminUserId").value,
              display_name: $("editDisplayName").value.trim(),
              roles,
              league_ids: leagueIds
            }
          });

        if (error || !data?.success) {
          throw new Error(
            data?.error || error?.message || art("saveFailed")
          );
        }

        message.textContent = art("saved");
        $("adminEditPanel").hidden = true;

        await loadAdminList();
        await loadAuditLogs();

      } catch (error) {
        console.error("Admin update error:", error);
        message.textContent =
          error.message || art("saveCouldNot");
      } finally {
        button.disabled = false;
        button.textContent = t("saveChanges");
      }
    });

    $("adminCreateForm").addEventListener("submit", async event => {
      event.preventDefault();

      const button = $("createAdminButton");
      const result = $("adminCreateResult");
      const title = $("adminCreateResultTitle");
      const resultText = $("adminCreateResultText");
      const linkOutput = $("setupCodeOutput");
      const roles = selectedRoles("newAdminRoles");
      const leagueIds = roles.includes("league_admin")
        ? Array.from(
            document.querySelectorAll('input[name="leagueIds"]:checked')
          ).map(input => input.value)
        : [];

      result.hidden = true;

      if (roles.length === 0) {
        title.textContent = art("chooseRoleTitle");
        resultText.textContent = art("chooseRoleText");
        result.hidden = false;
        return;
      }

      if (roles.includes("league_admin") && leagueIds.length === 0) {
        title.textContent = art("chooseLeagueTitle");
        resultText.textContent = art("chooseLeagueText");
        result.hidden = false;
        return;
      }

      button.disabled = true;
      button.textContent = art("creating");

      try {
        const { data, error } =
          await client.functions.invoke("admin-create-user", {
            body: {
              login_id: $("newLoginId").value.trim(),
              display_name: $("newDisplayName").value.trim(),
              roles,
              league_ids: leagueIds
            }
          });

        let responseData = data;
        if (error?.context && typeof error.context.clone === "function") {
          try {
            responseData = await error.context.clone().json();
          } catch (_parseError) {
            // Keep the original Functions error when no JSON response is available.
          }
        }

        if (error || !responseData?.success || !responseData?.setup_code) {
          title.textContent = art("createFailed");
          resultText.textContent =
            responseData?.error || responseData?.detail || error?.message ||
            art("setupLinkMissing");
          linkOutput.value = "";
          result.hidden = false;
          return;
        }

        title.textContent = art("created");
        resultText.textContent =
          responseData.login_id + " / " + responseData.display_name +
          " (" + (Array.isArray(responseData.roles) ? responseData.roles.join(" + ") : responseData.role) + ")";

        linkOutput.value = responseData.setup_code;
        result.hidden = false;

        $("adminCreateForm").reset();
        syncLeagueAssignmentField(
          "newAdminRoles",
          "leagueAssignmentField",
          "leagueIds"
        );

        await loadAdminList();
        await loadAuditLogs();

      } catch (_error) {
        title.textContent = art("communicationError");
        resultText.textContent =
          art("processFailed");
        linkOutput.value = "";
        result.hidden = false;

      } finally {
        button.disabled = false;
        button.textContent = art("createButton");
      }
    });

    $("copySetupCode").addEventListener("click", async () => {
      const code = $("setupCodeOutput").value;
      if (!code) return;

      try {
        await navigator.clipboard.writeText(code);
        $("copySetupCode").textContent = art("copied");
      } catch (_error) {
        $("setupCodeOutput").focus();
        $("setupCodeOutput").select();
        $("copySetupCode").textContent =
          art("selectedCopy");
      }
    });


    $("changePasswordForm").addEventListener("submit", async event => {
      event.preventDefault();
      const button = $("changeAdminPasswordButton");
      const message = $("accountPasswordMessage");
      const currentPassword = $("currentAdminPassword").value;
      const newPassword = $("newAdminPassword").value;
      const confirmation = $("confirmAdminPassword").value;

      message.hidden = false;
      message.dataset.state = "error";
      if (!currentPassword) {
        message.textContent = t("passwordCurrentRequired");
        return;
      }
      if (newPassword.length < 12) {
        message.textContent = t("passwordTooShort");
        return;
      }
      if (newPassword !== confirmation) {
        message.textContent = t("passwordMismatch");
        return;
      }
      if (newPassword === currentPassword) {
        message.textContent = t("passwordSame");
        return;
      }

      button.disabled = true;
      button.textContent = t("changingPassword");
      message.textContent = "";
      try {
        const { data, error } = await client.functions.invoke(
          "admin-change-password",
          { body: { current_password: currentPassword, new_password: newPassword } }
        );
        let response = data;
        if (error?.context && typeof error.context.json === "function") {
          try { response = await error.context.json(); } catch (_parseError) {}
        }
        const status = Number(error?.context?.status || error?.status || 0);
        if (status === 429 || response?.error_code === "rate_limited") {
          message.textContent = t("passwordChangeRateLimited").replace(
            "{seconds}",
            String(Math.max(1, Number(response?.retry_after_seconds) || 60))
          );
          message.hidden = false;
          return;
        }
        if (response?.error_code === "current_password_incorrect") {
          message.textContent = t("passwordCurrentIncorrect");
          message.hidden = false;
          return;
        }
        if (response?.error_code === "same_password") {
          message.textContent = t("passwordSame");
          message.hidden = false;
          return;
        }
        if (error || !response?.success) {
          throw new Error(t("passwordChangeFailed"));
        }

        await client.auth.signOut({ scope: "local" });
        currentProfile = null;
        currentLoginId = "";
        $("changePasswordForm").reset();
        $("accountPanel").hidden = true;
        showLogin();
        showMessage(t("passwordChangeSuccess"));
      } catch (error) {
        console.error("Admin password change error:", error);
        message.textContent = t("passwordChangeFailed");
        message.hidden = false;
      } finally {
        button.disabled = false;
        button.textContent = t("changePasswordButton");
      }
    });

    $("changeSuperAdminLoginIdForm").addEventListener("submit", async event => {
      event.preventDefault();
      if (!getAdminRoles(currentProfile).includes("super_admin")) return;
      const button = $("changeSuperAdminLoginIdButton");
      const message = $("superAdminLoginIdMessage");
      const currentPassword = $("currentSuperAdminLoginPassword").value;
      if (!currentPassword) {
        message.textContent = t("superAdminLoginIdIncorrect");
        message.hidden = false;
        return;
      }
      if (!window.confirm(t("superAdminLoginIdConfirm"))) return;
      button.disabled = true;
      button.textContent = t("superAdminLoginIdWorking");
      message.hidden = true;
      try {
        const { data, error } = await client.functions.invoke(
          "admin-change-login-id",
          { body: { current_password: currentPassword } }
        );
        let result = data;
        if (error?.context && typeof error.context.json === "function") {
          try { result = await error.context.json(); } catch (_parseError) {}
        }
        if (result?.error_code === "current_password_incorrect") {
          message.textContent = t("superAdminLoginIdIncorrect");
          message.hidden = false;
          return;
        }
        if (result?.error_code === "target_login_id_taken") {
          message.textContent = t("superAdminLoginIdTaken");
          message.hidden = false;
          return;
        }
        if (error || !result?.success) {
          throw new Error(result?.error_code || "login_id_update_failed");
        }
        $("email").value = result.login_id;
        $("currentSuperAdminLoginPassword").value = "";
        await client.auth.signOut({ scope: "local" });
        currentProfile = null;
        currentLoginId = "";
        $("accountPanel").hidden = true;
        showLogin();
        showMessage(t("superAdminLoginIdSuccess"));
      } catch (error) {
        console.error("SUPER ADMIN login ID change error:", error);
        message.textContent = t("superAdminLoginIdFailure");
        message.hidden = false;
      } finally {
        button.disabled = false;
        button.textContent = t("superAdminLoginIdButton");
      }
    });

    $("copyAdminRecoveryCode").addEventListener("click", async () => {
      const code = $("adminRecoveryCodeOutput").value;
      if (!code) return;
      try {
        await navigator.clipboard.writeText(code);
        $("copyAdminRecoveryCode").textContent = t("recoveryLinkCopied");
      } catch (_error) {
        $("adminRecoveryCodeOutput").focus();
        $("adminRecoveryCodeOutput").select();
        alert(t("recoveryLinkCopyManual"));
        $("copyAdminRecoveryCode").textContent = t("copyRecoveryLink");
      }
    });

    const configured =
      SUPABASE_URL.startsWith("https://") &&
      SUPABASE_PUBLISHABLE_KEY.startsWith("sb_publishable_");

    if (!window.supabase || !configured) {
      showLogin();
      showMessage(t("notConfigured"));
      return;
    }

    client = window.supabase.createClient(
      SUPABASE_URL,
      SUPABASE_PUBLISHABLE_KEY
    );

    const { data } = await client.auth.getSession();

    await verifySession(data.session);

    // Revalidate on tab return and periodically while the portal is open.
    window.addEventListener("focus", refreshAdminAccessState);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) refreshAdminAccessState();
    });
    window.setInterval(refreshAdminAccessState, 60000);

    client.auth.onAuthStateChange((_event, session) => {
      if (session) {
        setTimeout(() => verifySession(session), 0);
      } else {
        showLogin();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", init);

})();
