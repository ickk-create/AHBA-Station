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
      adminAccounts:"管理者アカウント",
      adminAccountsDesc:"アカウント・担当リーグ・権限",
      loginFailed:"ログインできませんでした。メールアドレスとパスワードを確認してください。",
      notConfigured:"SupabaseのPublishable Keyが設定されていません。",
      profileMissing:"このアカウントには管理者権限が登録されていません。",
      inactive:"この管理者アカウントは現在無効です。",
      loadFailed:"管理者情報を読み込めませんでした。",
      modulePending:"この管理機能は次の制作段階で接続します。",
      adminAccountsRestricted:"管理者アカウントの管理はSUPER ADMINのみ利用できます。"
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
      leagues:"League Management",
      leaguesDesc:"Leagues, teams and seasons",
      games:"Game Management",
      gamesDesc:"Schedules and game results",
      rankings:"Standings & Rankings",
      rankingsDesc:"Automatic standings and manual player rankings",
      news:"News Management",
      newsDesc:"Notices and articles",
      adminAccounts:"Admin Accounts",
      adminAccountsDesc:"Accounts, league assignments and roles",
      loginFailed:"Sign-in failed. Check your email and password.",
      notConfigured:"Supabase Publishable Key is not configured.",
      profileMissing:"No administrator role is assigned to this account.",
      inactive:"This administrator account is inactive.",
      loadFailed:"Could not load administrator details.",
      modulePending:"This module will be connected in a later development step.",
      adminAccountsRestricted:"Only the SUPER ADMIN can manage administrator accounts."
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
      leagues:"리그 관리",
      leaguesDesc:"리그·팀·시즌",
      games:"경기 관리",
      gamesDesc:"경기 일정 및 결과 등록",
      rankings:"순위 및 개인 기록",
      rankingsDesc:"자동 순위표 및 수동 선수 랭킹",
      news:"뉴스 관리",
      newsDesc:"공지 및 기사 관리",
      adminAccounts:"관리자 계정",
      adminAccountsDesc:"계정·담당 리그·권한",
      loginFailed:"로그인에 실패했습니다. 이메일과 비밀번호를 확인하세요.",
      notConfigured:"Supabase Publishable Key가 설정되지 않았습니다.",
      profileMissing:"이 계정에 관리자 권한이 등록되어 있지 않습니다.",
      inactive:"이 관리자 계정은 비활성 상태입니다.",
      loadFailed:"관리자 정보를 불러오지 못했습니다.",
      modulePending:"이 기능은 다음 개발 단계에서 연결됩니다.",
      adminAccountsRestricted:"관리자 계정 관리는 SUPER ADMIN만 사용할 수 있습니다."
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
      leagues:"聯盟管理",
      leaguesDesc:"聯盟、球隊與賽季",
      games:"比賽管理",
      gamesDesc:"賽程與比賽結果登錄",
      rankings:"排名與個人成績",
      rankingsDesc:"自動積分榜與手動球員排名",
      news:"新聞管理",
      newsDesc:"公告與文章管理",
      adminAccounts:"管理員帳戶",
      adminAccountsDesc:"帳戶、負責聯盟與權限",
      loginFailed:"登入失敗。請確認電子郵件與密碼。",
      notConfigured:"尚未設定 Supabase Publishable Key。",
      profileMissing:"此帳戶尚未設定管理員權限。",
      inactive:"此管理員帳戶目前已停用。",
      loadFailed:"無法讀取管理員資料。",
      modulePending:"此管理功能將於後續開發階段連接。",
      adminAccountsRestricted:"只有 SUPER ADMIN 可以管理管理員帳戶。"
    }
  };


  // ======================================
  // APPLICATION
  // ======================================

  let lang = localStorage.getItem("ahbaAdminLanguage") || "en";
  let client = null;
  let currentProfile = null;

  const $ = (id) => document.getElementById(id);

  const t = (key) =>
    dictionaries[lang][key] || dictionaries.ja[key] || key;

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

    $("languageSelect").value = lang;
  }


  function showMessage(message) {
    $("loginMessage").textContent = message;
  }


  function showLogin() {
    stopCommunicationPolling();
    $("loginView").hidden = false;
    $("dashboardView").hidden = true;
  }


  function showDashboard(profile, user) {
    currentProfile = profile;

    const roles = getAdminRoles(profile);

    $("loginView").hidden = true;
    $("dashboardView").hidden = false;

    const displayName =
      profile.display_name || user.email || "Administrator";

    $("userName").textContent = displayName;

    $("userInitial").textContent =
      displayName.trim().charAt(0).toUpperCase();

    $("userRole").textContent = formatAdminRoles(roles);

    $("assignedScope").textContent =
      roles.includes("super_admin")
        ? "GLOBAL ACCESS"
        : roles.includes("league_admin")
          ? "LEAGUE ADMIN"
          : "AHBA";

    $("adminAccountsCard").hidden =
      !roles.includes("super_admin");
  }

  async function loadAdminList() {
    const message = $("adminListMessage");
    const body = $("adminListBody");

    message.textContent = "管理者一覧を読み込んでいます...";
    body.replaceChildren();

    try {
      const { data, error } = await client.functions.invoke(
        "admin-list-users",
        { body: {} }
      );

      if (error || !data?.success) {
        throw new Error(
          data?.error || error?.message || "読み込みに失敗しました。"
        );
      }

      const admins = data.admins || [];

      if (admins.length === 0) {
        message.textContent = "登録されている管理者はいません。";
        return;
      }

      for (const admin of admins) {
        const tr = document.createElement("tr");

        const values = [
          admin.login_id || "取得できません",
          admin.display_name || "—",
          formatAdminRoles(getAdminRoles(admin)),
          (admin.leagues || [])
            .map(league => league.short_name || league.name)
            .join(", ") || "—",
          admin.is_active ? "有効" : "停止中"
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

        const actionCell = document.createElement("td");

        // 編集ボタン
        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.className = "outline-button";
        editButton.textContent = "編集";
        editButton.addEventListener("click", () => openAdminEdit(admin));

        actionCell.appendChild(editButton);

        // 有効・停止切り替えボタン
        const statusButton = document.createElement("button");
        statusButton.type = "button";
        statusButton.className = "outline-button";
        statusButton.style.marginLeft = "6px";
        statusButton.textContent = admin.is_active ? "停止" : "有効化";

        // 自分自身は変更不可。SUPER ADMINの停止も不可。
        const adminRoles = getAdminRoles(admin);

        statusButton.disabled =
          admin.id === currentProfile.id ||
          (adminRoles.includes("super_admin") && admin.is_active);

        statusButton.addEventListener("click", async () => {
          const nextStatus = !admin.is_active;
          const actionName = nextStatus ? "有効化" : "停止";

          if (!window.confirm(
            `${admin.display_name || admin.login_id} を${actionName}しますか？`
          )) {
            return;
          }

          statusButton.disabled = true;
          statusButton.textContent = "処理中...";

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
                data?.error || error?.message || "状態の変更に失敗しました。"
              );
            }

            await loadAdminList();

          } catch (error) {
            console.error("Admin status update error:", error);
            alert(error.message || "状態を変更できませんでした。");
            statusButton.disabled = false;
            statusButton.textContent = admin.is_active ? "停止" : "有効化";
          }
        });

        actionCell.appendChild(statusButton);
        tr.appendChild(actionCell);
        body.appendChild(tr);
      }

      message.textContent = `${admins.length} 件の管理者アカウント`;
    } catch (error) {
      console.error("Admin list error:", error);
      message.textContent =
        "一覧を取得できませんでした。時間をおいて再度お試しください。";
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
      user_created: "管理者作成",
      user_updated: "管理者情報編集",
      user_disabled: "アカウント停止",
      user_enabled: "アカウント再有効化"
    };

    const filteredLogs = auditLogs.filter(log => {
      const actor = (log.actor_display_name || "不明").toLowerCase();
      const target = (log.target_display_name || "不明").toLowerCase();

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
      const dateText = new Date(log.created_at).toLocaleString("ja-JP");

      let details = "";

      if (log.action === "user_updated") {
        const oldData = log.details?.previous || {};
        const newData = log.details?.new || {};

        details =
          `表示名: ${oldData.display_name || "—"} → ${newData.display_name || "—"} / ` +
          `権限: ${oldData.role || "—"} → ${newData.role || "—"} / ` +
          `リーグ: ${(oldData.league_ids || []).join(", ") || "なし"} → ` +
          `${(newData.league_ids || []).join(", ") || "なし"}`;
      } else if (log.action === "user_created") {
        details =
          `表示名: ${log.details?.target_display_name || "—"} / ` +
          `権限: ${log.details?.target_role || "—"} / ` +
          `リーグ: ${(log.details?.league_ids || []).join(", ") || "なし"}`;
      } else if (
        log.action === "user_disabled" ||
        log.action === "user_enabled"
      ) {
        details =
          `状態: ${log.details?.previous_is_active ? "有効" : "停止"} → ` +
          `${log.details?.new_is_active ? "有効" : "停止"}`;
      }

      const values = [
        dateText,
        log.actor_display_name || "不明",
        actionNames[log.action] || log.action,
        log.target_display_name || "不明",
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
      `${filteredLogs.length} 件 / 全 ${auditLogs.length} 件`;

    if (filteredLogs.length === 0) {
      message.textContent = "条件に一致する操作履歴はありません。";
    }
  }

  async function loadAuditLogs() {
    const message = $("auditLogMessage");

    message.textContent = "操作履歴を読み込んでいます...";
    $("auditLogBody").replaceChildren();

    try {
      const { data, error } =
        await client.functions.invoke("admin-list-audit-logs", {
          body: {}
        });

      if (error || !data?.success) {
        throw new Error(
          data?.error || error?.message || "履歴の取得に失敗しました。"
        );
      }

      auditLogs = data.logs || [];
      renderAuditLogs();

    } catch (error) {
      console.error("Audit log error:", error);
      message.textContent = "操作履歴を取得できませんでした。";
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
      login: "ログイン",
      login_failed: "ログイン失敗",
      logout: "ログアウト",
      token_refreshed: "トークン更新",
      token_revoked: "トークン失効"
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
        new Date(log.created_at).toLocaleString("ja-JP"),
        log.actor_username || "不明",
        log.actor_display_name || "不明",
        (log.actor_role || "不明").replaceAll("_", " ").toUpperCase(),
        actionNames[log.action] || log.action || "不明",
        log.provider || "不明"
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
      ? "条件に一致する認証記録はありません。"
      : `${filteredLogs.length} 件 / 全 ${authAuditLogs.length} 件`;

    if (suspiciousAttempts.length > 0) {
      const warningText = suspiciousAttempts
        .map(([loginId, count]) => `${loginId}（${count}回）`)
        .join(" / ");

      message.textContent =
        `${countText} ｜ ⚠ 不審なログイン試行：直近5分以内に5回以上の失敗（${warningText}）`;
    } else {
      message.textContent = countText;
    }
  }

  async function loadAuthAuditLogs() {
    const message = $("authAuditLogMessage");

    message.textContent = "認証履歴を読み込んでいます...";
    $("authAuditLogBody").replaceChildren();

    try {
      const { data, error } =
        await client.functions.invoke("admin-list-auth-logs", {
          body: {}
        });

      if (error || !data?.success) {
        throw new Error(
          data?.error || error?.message || "履歴の取得に失敗しました。"
        );
      }

      authAuditLogs = data.logs || [];
      renderAuthAuditLogs();

    } catch (error) {
      console.error("Auth audit log error:", error);
      message.textContent = "認証履歴を取得できませんでした。";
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
      data?.error || error?.message || "通信に失敗しました。"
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
    "管理者"
  );
}

function getConversationTitle(conversation) {
  if (conversation.title) return conversation.title;

  const otherMembers = getConversationMembers(conversation)
    .filter(member =>
      (member.user_id || member.id) !== currentProfile.id
    );

  return otherMembers.map(getMemberName).join("、") ||
    "個人チャット";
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
    empty.textContent = "会話はまだありません。";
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
        ? "グループチャット"
        : "個人チャット"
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
    )?.display_name || "管理者";

  const body = String(message.body || "新しいメッセージがあります。");

  const notification = new Notification(
    `新着メッセージ：${getConversationTitle(conversation)}`,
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
    status.textContent = "このブラウザは通知に対応していません。";
    return;
  }

  if (Notification.permission === "granted") {
    status.textContent = "ブラウザ通知は有効です。";
    button.textContent = "通知は有効です";
    return;
  }

  if (Notification.permission === "denied") {
    status.textContent =
      "通知がブロックされています。ブラウザのサイト設定から許可してください。";
    return;
  }

  try {
    const permission = await Notification.requestPermission();

    if (permission === "granted") {
      status.textContent = "ブラウザ通知を有効にしました。";
      button.textContent = "通知は有効です";
    } else {
      status.textContent = "通知は許可されませんでした。";
    }
  } catch (error) {
    console.error("Notification permission error:", error);
    status.textContent = "通知の設定に失敗しました。";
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
    communicationStatus("メッセージを読み込んでいます...");

    activeConversationId = conversationId;

    activeConversation =
      communicationConversations.find(item => item.id === conversationId);

    if (!activeConversation) {
      throw new Error("会話情報が見つかりません。");
    }

    $("chatTitle").textContent =
      getConversationTitle(activeConversation);

    $("chatSubtitle").textContent =
      activeConversation.conversation_type === "group"
        ? "グループチャット"
        : "個人チャット";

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
    empty.textContent = "メッセージはまだありません。";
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
      (mine ? currentProfile.display_name : "管理者");

    sender.textContent = senderName;

    const bubble = document.createElement("div");
    bubble.className = "message-bubble";
    bubble.textContent = message.body;

    const time = document.createElement("div");
    time.className = "message-time";
    time.textContent =
      new Date(message.created_at).toLocaleString("ja-JP");

    item.append(sender, bubble, time);
    list.appendChild(item);
  }

  list.scrollTop = list.scrollHeight;
}

async function startDirectChat() {
  const recipientId = $("directRecipient").value;

  if (!recipientId) {
    communicationStatus("相手の管理者を選択してください。");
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

    communicationStatus("個人チャットを準備しました。");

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
    communicationStatus("グループ名を入力してください。");
    return;
  }

  if (memberIds.length < 1) {
    communicationStatus("参加メンバーを1人以上選択してください。");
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

    communicationStatus("グループを作成しました。");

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
    communicationStatus("追加する管理者を選択してください。");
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

    communicationStatus("メンバーを追加しました。");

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
    communicationStatus("接続しています...");

    await loadCommunicationAdmins();
    await loadConversations();
    startCommunicationPolling();

    const notificationButton = $("enableCommunicationNotifications");
    const notificationStatus = $("communicationNotificationStatus");

    if ("Notification" in window && Notification.permission === "granted") {
      notificationButton.textContent = "通知は有効です";
      notificationStatus.textContent = "ブラウザ通知は有効です。";
    } else if ("Notification" in window && Notification.permission === "denied") {
      notificationStatus.textContent =
        "通知がブロックされています。ブラウザのサイト設定から許可してください。";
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

    createContainer.textContent = "リーグ一覧を読み込んでいます...";
    editContainer.textContent = "リーグ一覧を読み込んでいます...";

    try {
      const { data: leagues, error } = await client
        .from("leagues")
        .select("id, name, short_name, status")
        .order("name", { ascending: true });

      if (error) throw error;

      const renderOptions = (container, inputName) => {
        container.replaceChildren();
        if (!leagues || leagues.length === 0) {
          container.textContent = "登録されているリーグはありません。";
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
      createContainer.textContent = "リーグ一覧を取得できませんでした。";
      editContainer.textContent = "リーグ一覧を取得できませんでした。";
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

  function canManageLeagueDirectory() {
    return getAdminRoles(currentProfile).includes("super_admin");
  }

  function setLeagueMessage(message, isError = false) {
    const node = $("leagueManagementMessage");
    node.textContent = message;
    node.dataset.state = isError ? "error" : "normal";
  }

  function resetLeagueForm() {
    editingLeagueId = null;
    $("leagueForm").reset();
    $("leagueId").disabled = false;
    $("leagueFormHeading").textContent = "リーグを新規登録";
    $("saveLeagueButton").textContent = "リーグを登録";
    $("cancelLeagueEdit").hidden = true;
  }

  function editLeagueRecord(league) {
    editingLeagueId = league.id;
    $("leagueId").value = league.id;
    $("leagueId").disabled = true;
    $("leagueName").value = league.name || "";
    $("leagueShortName").value = league.short_name || "";
    $("leagueRegion").value = league.region || "";
    $("leagueDescription").value = league.description || "";
    $("leagueStatus").value = league.status || "preparing";
    $("leaguePublished").checked = Boolean(league.is_published);
    $("leagueFormHeading").textContent = "リーグ情報を編集";
    $("saveLeagueButton").textContent = "変更を保存";
    $("cancelLeagueEdit").hidden = false;
    $("leagueForm").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function loadLeagueManagement() {
    if (!canManageLeagueDirectory()) {
      setLeagueMessage("リーグ基本情報を管理できるのはSUPER ADMINのみです。", true);
      return;
    }

    const body = $("leagueManagementBody");
    body.replaceChildren();
    setLeagueMessage("リーグ一覧を読み込んでいます...");

    const { data, error } = await client
      .from("leagues")
      .select("id, name, short_name, region, description, status, is_published")
      .order("name", { ascending: true });

    if (error) {
      console.error("League management load error:", error);
      setLeagueMessage("リーグ一覧を取得できませんでした: " + error.message, true);
      return;
    }

    if (!data || data.length === 0) {
      setLeagueMessage("登録されているリーグはありません。");
      return;
    }

    for (const league of data) {
      const row = document.createElement("tr");
      const values = [
        league.id,
        league.name,
        league.short_name || "—",
        league.region || "—",
        league.status === "active" ? "運用中" :
          league.status === "suspended" ? "停止中" : "準備中",
        league.is_published ? "公開" : "非公開"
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
      editButton.textContent = "編集";
      editButton.addEventListener("click", () => editLeagueRecord(league));
      actionCell.appendChild(editButton);
      row.appendChild(actionCell);
      body.appendChild(row);
    }

    setLeagueMessage(data.length + "件のリーグを表示しています。");
  }

  async function saveLeagueRecord(event) {
    event.preventDefault();

    if (!canManageLeagueDirectory()) {
      setLeagueMessage("この操作を実行する権限がありません。", true);
      return;
    }

    const button = $("saveLeagueButton");
    const payload = {
      name: $("leagueName").value.trim(),
      short_name: $("leagueShortName").value.trim() || null,
      region: $("leagueRegion").value.trim() || null,
      description: $("leagueDescription").value.trim() || null,
      status: $("leagueStatus").value,
      is_published: $("leaguePublished").checked
    };

    if (!payload.name) {
      setLeagueMessage("リーグ名を入力してください。", true);
      return;
    }

    if (!editingLeagueId) payload.id = $("leagueId").value.trim();

    button.disabled = true;
    setLeagueMessage("保存しています...");

    try {
      const query = editingLeagueId
        ? client.from("leagues").update(payload).eq("id", editingLeagueId)
        : client.from("leagues").insert(payload);

      const { error } = await query;
      if (error) throw error;

      resetLeagueForm();
      setLeagueMessage("リーグ情報を保存しました。");
      await loadLeagueManagement();
      await loadLeagueOptions();
    } catch (error) {
      console.error("League save error:", error);
      setLeagueMessage("保存できませんでした: " + (error.message || "不明なエラー"), true);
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
    editingTeamId = null; $("teamForm").reset(); $("teamActive").checked = true;
    $("teamFormHeading").textContent = "チームを新規登録"; $("saveTeamButton").textContent = "チームを登録"; $("cancelTeamEdit").hidden = true;
  }
  function resetSeasonForm() {
    editingSeasonId = null; $("seasonForm").reset();
    $("seasonFormHeading").textContent = "シーズンを新規登録"; $("saveSeasonButton").textContent = "シーズンを登録"; $("cancelSeasonEdit").hidden = true;
  }
  async function loadLeagueOperations() {
    if (!canManageLeagueOperations()) { operationMessage("担当リーグの運営管理権限がありません。", true); return; }
    operationMessage("担当リーグを読み込んでいます...");
    let query = client.from("leagues").select("id,name,short_name").order("name");
    if (!getAdminRoles(currentProfile).includes("super_admin")) {
      const { data: assignments, error } = await client.from("league_admin_assignments").select("league_id").eq("user_id", currentProfile.id);
      if (error) { operationMessage("担当リーグを取得できませんでした: " + error.message, true); return; }
      const ids = (assignments || []).map(x => x.league_id);
      if (!ids.length) { $("operationLeagueSelect").replaceChildren(); operationMessage("担当リーグが割り当てられていません。", true); return; }
      query = query.in("id", ids);
    }
    const { data, error } = await query;
    if (error) { operationMessage("リーグ一覧を取得できませんでした: " + error.message, true); return; }
    operationLeagues = data || [];
    const select = $("operationLeagueSelect"), previous = select.value;
    select.replaceChildren();
    for (const league of operationLeagues) { const option = document.createElement("option"); option.value = league.id; option.textContent = league.name + " (" + league.id + ")"; select.appendChild(option); }
    if (operationLeagues.some(x => x.id === previous)) select.value = previous;
    if (!operationLeagues.length) { operationMessage("管理できるリーグがありません。", true); return; }
    await loadLeagueOperationRecords();
  }
  async function loadLeagueOperationRecords() {
    const leagueId = $("operationLeagueSelect").value; if (!leagueId) return;
    operationMessage("チーム・シーズン情報を読み込んでいます...");
    const [tr, sr] = await Promise.all([
      client.from("teams").select("id,league_id,name,short_name,is_active").eq("league_id", leagueId).order("name"),
      client.from("seasons").select("id,league_id,name,start_date,end_date,is_current,is_published").eq("league_id", leagueId).order("start_date", {ascending:false})
    ]);
    if (tr.error || sr.error) { operationMessage("情報を取得できませんでした: " + (tr.error || sr.error).message, true); return; }
    const tb = $("teamManagementBody"); tb.replaceChildren();
    for (const team of tr.data || []) {
      const row = document.createElement("tr");
      [team.name, team.short_name || "—", team.is_active ? "有効" : "無効"].forEach(v => { const td=document.createElement("td"); td.textContent=v; row.appendChild(td); });
      const td=document.createElement("td"), btn=document.createElement("button"); btn.type="button"; btn.className="outline-button"; btn.textContent="編集";
      btn.addEventListener("click",()=>{ editingTeamId=team.id; $("teamName").value=team.name||""; $("teamShortName").value=team.short_name||""; $("teamActive").checked=!!team.is_active; $("teamFormHeading").textContent="チーム情報を編集"; $("saveTeamButton").textContent="変更を保存"; $("cancelTeamEdit").hidden=false; $("teamForm").scrollIntoView({behavior:"smooth",block:"start"}); });
      td.appendChild(btn); row.appendChild(td); tb.appendChild(row);
    }
    const sb=$("seasonManagementBody"); sb.replaceChildren();
    for (const season of sr.data || []) {
      const row=document.createElement("tr"), period=(season.start_date||"未設定")+" ～ "+(season.end_date||"未設定");
      [season.name,period,season.is_current?"現行":"—",season.is_published?"公開":"非公開"].forEach(v=>{const td=document.createElement("td");td.textContent=v;row.appendChild(td);});
      const td=document.createElement("td"),btn=document.createElement("button");btn.type="button";btn.className="outline-button";btn.textContent="編集";
      btn.addEventListener("click",()=>{editingSeasonId=season.id;$("seasonName").value=season.name||"";$("seasonStartDate").value=season.start_date||"";$("seasonEndDate").value=season.end_date||"";$("seasonCurrent").checked=!!season.is_current;$("seasonPublished").checked=!!season.is_published;$("seasonFormHeading").textContent="シーズン情報を編集";$("saveSeasonButton").textContent="変更を保存";$("cancelSeasonEdit").hidden=false;$("seasonForm").scrollIntoView({behavior:"smooth",block:"start"});});
      td.appendChild(btn);row.appendChild(td);sb.appendChild(row);
    }
    fillRosterSelect($("rosterTeamSelect"), tr.data || [], x => x.name);
    fillRosterSelect($("rosterSeasonSelect"), sr.data || [], x => x.name);
    operationMessage("チーム "+(tr.data||[]).length+"件・シーズン "+(sr.data||[]).length+"件を表示しています。");
    await loadRosterRecords();
  }
  async function saveTeamRecord(event) {
    event.preventDefault(); const leagueId=$("operationLeagueSelect").value;
    if(!leagueId||!canManageLeagueOperations()) return;
    const payload={league_id:leagueId,name:$("teamName").value.trim(),short_name:$("teamShortName").value.trim()||null,is_active:$("teamActive").checked};
    if(!payload.name)return; const button=$("saveTeamButton");button.disabled=true;
    try {
      const result=editingTeamId
        ? await client.from("teams").update({name:payload.name,short_name:payload.short_name,is_active:payload.is_active}).eq("id",editingTeamId).eq("league_id",leagueId)
        : await client.from("teams").insert(payload);
      if(result.error)throw result.error;resetTeamForm();await loadLeagueOperationRecords();
    } catch(error){operationMessage("チームを保存できませんでした: "+error.message,true);} finally{button.disabled=false;}
  }
  async function saveSeasonRecord(event) {
    event.preventDefault();const leagueId=$("operationLeagueSelect").value;
    if(!leagueId||!canManageLeagueOperations())return;
    const start=$("seasonStartDate").value||null,end=$("seasonEndDate").value||null;
    if(start&&end&&start>end){operationMessage("終了日は開始日以降にしてください。",true);return;}
    const payload={league_id:leagueId,name:$("seasonName").value.trim(),start_date:start,end_date:end,is_current:$("seasonCurrent").checked,is_published:$("seasonPublished").checked};
    if(!payload.name)return;const button=$("saveSeasonButton");button.disabled=true;
    try{
      if(payload.is_current){const clear=await client.from("seasons").update({is_current:false}).eq("league_id",leagueId);if(clear.error)throw clear.error;}
      const result=editingSeasonId
        ? await client.from("seasons").update({name:payload.name,start_date:start,end_date:end,is_current:payload.is_current,is_published:payload.is_published}).eq("id",editingSeasonId).eq("league_id",leagueId)
        : await client.from("seasons").insert(payload);
      if(result.error)throw result.error;resetSeasonForm();await loadLeagueOperationRecords();
    }catch(error){operationMessage("シーズンを保存できませんでした: "+error.message,true);}finally{button.disabled=false;}
  }

  let editingPlayerId = null;
  let editingStaffId = null;
  function rosterMessage(message, error = false) {
    const node = $("rosterMessage");
    node.textContent = message;
    node.dataset.state = error ? "error" : "normal";
  }
  function resetPlayerForm() {
    editingPlayerId = null; $("playerForm").reset(); $("playerActive").checked = true;
    $("playerFormHeading").textContent = "選手を追加"; $("savePlayerButton").textContent = "選手を登録"; $("cancelPlayerEdit").hidden = true;
  }
  function resetStaffForm() {
    editingStaffId = null; $("staffForm").reset(); $("staffActive").checked = true;
    $("staffFormHeading").textContent = "スタッフを追加"; $("saveStaffButton").textContent = "スタッフを登録"; $("cancelStaffEdit").hidden = true;
  }
  function fillRosterSelect(select, rows, labelFn) {
    const previous = select.value; select.replaceChildren();
    for (const row of rows) {
      const option = document.createElement("option"); option.value = row.id; option.textContent = labelFn(row); select.appendChild(option);
    }
    if (rows.some(row => row.id === previous)) select.value = previous;
  }
  async function loadRosterRecords() {
    const teamId = $("rosterTeamSelect").value, seasonId = $("rosterSeasonSelect").value;
    const playerBody = $("playerManagementBody"), staffBody = $("staffManagementBody");
    playerBody.replaceChildren(); staffBody.replaceChildren();
    if (!teamId || !seasonId) { rosterMessage("チームとシーズンを選択してください。"); return; }
    rosterMessage("名簿・スタッフ情報を読み込んでいます...");
    const [players, staff] = await Promise.all([
      client.from("team_players").select("id,name,jersey_number,position,nationality,batting_hand,throwing_hand,profile,is_active").eq("team_id",teamId).eq("season_id",seasonId).order("sort_order").order("name"),
      client.from("team_staff").select("id,name,role_title,assignment,profile,is_active").eq("team_id",teamId).eq("season_id",seasonId).order("sort_order").order("name")
    ]);
    if (players.error || staff.error) { rosterMessage("情報を取得できませんでした: " + (players.error || staff.error).message, true); return; }
    for (const p of players.data || []) {
      const row=document.createElement("tr");
      [p.jersey_number || "—",p.name,p.position || "—",p.is_active ? "登録中" : "登録外"].forEach(value=>{const td=document.createElement("td");td.textContent=value;row.appendChild(td);});
      const td=document.createElement("td"), edit=document.createElement("button"), del=document.createElement("button");
      edit.type=del.type="button";edit.className=del.className="outline-button";edit.textContent="編集";del.textContent="削除";del.style.marginLeft="6px";
      edit.addEventListener("click",()=>{editingPlayerId=p.id;$("playerName").value=p.name||"";$("playerNumber").value=p.jersey_number||"";$("playerPosition").value=p.position||"";$("playerNationality").value=p.nationality||"";$("playerBatting").value=p.batting_hand||"";$("playerThrowing").value=p.throwing_hand||"";$("playerProfile").value=p.profile||"";$("playerActive").checked=!!p.is_active;$("playerFormHeading").textContent="選手情報を編集";$("savePlayerButton").textContent="変更を保存";$("cancelPlayerEdit").hidden=false;$("playerForm").scrollIntoView({behavior:"smooth",block:"start"});});
      del.addEventListener("click",async()=>{if(!window.confirm(p.name+" を名簿から削除しますか？"))return;const r=await client.from("team_players").delete().eq("id",p.id).eq("team_id",teamId).eq("season_id",seasonId);if(r.error)rosterMessage("削除できませんでした: "+r.error.message,true);else await loadRosterRecords();});
      td.append(edit,del);row.appendChild(td);playerBody.appendChild(row);
    }
    for (const p of staff.data || []) {
      const row=document.createElement("tr");
      [p.name,p.role_title||"—",p.assignment||"—",p.is_active?"在任中":"退任"].forEach(value=>{const td=document.createElement("td");td.textContent=value;row.appendChild(td);});
      const td=document.createElement("td"), edit=document.createElement("button"), del=document.createElement("button");
      edit.type=del.type="button";edit.className=del.className="outline-button";edit.textContent="編集";del.textContent="削除";del.style.marginLeft="6px";
      edit.addEventListener("click",()=>{editingStaffId=p.id;$("staffName").value=p.name||"";$("staffRole").value=p.role_title||"";$("staffAssignment").value=p.assignment||"";$("staffProfile").value=p.profile||"";$("staffActive").checked=!!p.is_active;$("staffFormHeading").textContent="スタッフ情報を編集";$("saveStaffButton").textContent="変更を保存";$("cancelStaffEdit").hidden=false;$("staffForm").scrollIntoView({behavior:"smooth",block:"start"});});
      del.addEventListener("click",async()=>{if(!window.confirm(p.name+" をスタッフ一覧から削除しますか？"))return;const r=await client.from("team_staff").delete().eq("id",p.id).eq("team_id",teamId).eq("season_id",seasonId);if(r.error)rosterMessage("削除できませんでした: "+r.error.message,true);else await loadRosterRecords();});
      td.append(edit,del);row.appendChild(td);staffBody.appendChild(row);
    }
    rosterMessage("選手 "+(players.data||[]).length+"名・スタッフ "+(staff.data||[]).length+"名。未登録でも問題ありません。");
  }
  async function savePlayerRecord(event) {
    event.preventDefault(); const teamId=$("rosterTeamSelect").value, seasonId=$("rosterSeasonSelect").value;
    if(!teamId||!seasonId||!canManageLeagueOperations())return;
    const payload={team_id:teamId,season_id:seasonId,name:$("playerName").value.trim(),jersey_number:$("playerNumber").value.trim()||null,position:$("playerPosition").value.trim()||null,nationality:$("playerNationality").value.trim()||null,batting_hand:$("playerBatting").value||null,throwing_hand:$("playerThrowing").value||null,profile:$("playerProfile").value.trim()||null,is_active:$("playerActive").checked};
    if(!payload.name)return;const button=$("savePlayerButton");button.disabled=true;
    try{const result=editingPlayerId?await client.from("team_players").update({...payload,team_id:undefined,season_id:undefined}).eq("id",editingPlayerId).eq("team_id",teamId).eq("season_id",seasonId):await client.from("team_players").insert(payload);if(result.error)throw result.error;resetPlayerForm();await loadRosterRecords();}
    catch(error){rosterMessage("選手情報を保存できませんでした: "+error.message,true);}finally{button.disabled=false;}
  }
  async function saveStaffRecord(event) {
    event.preventDefault(); const teamId=$("rosterTeamSelect").value, seasonId=$("rosterSeasonSelect").value;
    if(!teamId||!seasonId||!canManageLeagueOperations())return;
    const payload={team_id:teamId,season_id:seasonId,name:$("staffName").value.trim(),role_title:$("staffRole").value.trim()||null,assignment:$("staffAssignment").value.trim()||null,profile:$("staffProfile").value.trim()||null,is_active:$("staffActive").checked};
    if(!payload.name)return;const button=$("saveStaffButton");button.disabled=true;
    try{const result=editingStaffId?await client.from("team_staff").update({name:payload.name,role_title:payload.role_title,assignment:payload.assignment,profile:payload.profile,is_active:payload.is_active}).eq("id",editingStaffId).eq("team_id",teamId).eq("season_id",seasonId):await client.from("team_staff").insert(payload);if(result.error)throw result.error;resetStaffForm();await loadRosterRecords();}
    catch(error){rosterMessage("スタッフ情報を保存できませんでした: "+error.message,true);}finally{button.disabled=false;}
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
      showMessage("管理者情報取得エラー: " + error.message);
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

      
      try {
        const { data: loginData, error: loginError } =
          await client.functions.invoke("admin-login", {
            body: { email, password }
          });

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
        button.disabled = false;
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
        const notice = $("moduleNotice");
        if (card.dataset.module !== "leagues") { $("leagueManagementPanel").hidden = true; $("leagueOperationsPanel").hidden = true; }

        if (card.dataset.module === "communication") {
          openCommunication();
          return;
        }

        $("communicationPanel").hidden = true;
        

        if (card.dataset.module === "leagues") {
          const canManageDirectory = canManageLeagueDirectory();
          const canManageOperations = canManageLeagueOperations();

          if (!canManageDirectory && !canManageOperations) {
            notice.textContent = "リーグ運営管理の権限がありません。";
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

$("closeCommunication").addEventListener("click", () => {
  $("communicationPanel").hidden = true;
});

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

    communicationStatus("会話を更新しました。");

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



    $("refreshLeagueOperations").addEventListener("click", loadLeagueOperations);
    $("closeLeagueOperations").addEventListener("click", () => { $("leagueOperationsPanel").hidden = true; });
    $("operationLeagueSelect").addEventListener("change", () => { resetTeamForm(); resetSeasonForm(); loadLeagueOperationRecords(); });
    $("teamForm").addEventListener("submit", saveTeamRecord);
    $("rosterTeamSelect").addEventListener("change", loadRosterRecords);
    $("rosterSeasonSelect").addEventListener("change", loadRosterRecords);
    $("playerForm").addEventListener("submit", savePlayerRecord);
    $("staffForm").addEventListener("submit", saveStaffRecord);
    $("cancelPlayerEdit").addEventListener("click", resetPlayerForm);
    $("cancelStaffEdit").addEventListener("click", resetStaffForm);
    $("seasonForm").addEventListener("submit", saveSeasonRecord);
    $("cancelTeamEdit").addEventListener("click", resetTeamForm);
    $("cancelSeasonEdit").addEventListener("click", resetSeasonForm);
    $("refreshLeagues").addEventListener("click", loadLeagueManagement);
    $("closeLeagueManagement").addEventListener("click", () => {
      $("leagueManagementPanel").hidden = true;
    });
    $("cancelLeagueEdit").addEventListener("click", resetLeagueForm);
    $("leagueForm").addEventListener("submit", saveLeagueRecord);


    $("closeAdminCreate").addEventListener("click", () => {
      $("adminCreatePanel").hidden = true;
    });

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
    $("closeAdminEdit").addEventListener("click", () => {
      $("adminEditPanel").hidden = true;
    });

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
        message.textContent = "管理者権限を1つ以上選択してください。";
        return;
      }

      if (roles.includes("league_admin") && leagueIds.length === 0) {
        message.textContent = "LEAGUE ADMINには担当リーグを1つ以上選択してください。";
        return;
      }

      button.disabled = true;
      button.textContent = "保存しています...";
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
            data?.error || error?.message || "保存に失敗しました。"
          );
        }

        message.textContent = "変更を保存しました。";
        $("adminEditPanel").hidden = true;

        await loadAdminList();
        await loadAuditLogs();

      } catch (error) {
        console.error("Admin update error:", error);
        message.textContent =
          error.message || "保存できませんでした。";
      } finally {
        button.disabled = false;
        button.textContent = "変更を保存";
      }
    });

    $("adminCreateForm").addEventListener("submit", async event => {
      event.preventDefault();

      const button = $("createAdminButton");
      const result = $("adminCreateResult");
      const title = $("adminCreateResultTitle");
      const resultText = $("adminCreateResultText");
      const linkOutput = $("setupLinkOutput");
      const roles = selectedRoles("newAdminRoles");
      const leagueIds = roles.includes("league_admin")
        ? Array.from(
            document.querySelectorAll('input[name="leagueIds"]:checked')
          ).map(input => input.value)
        : [];

      result.hidden = true;

      if (roles.length === 0) {
        title.textContent = "権限を選択してください";
        resultText.textContent = "管理者権限を1つ以上選択してください。";
        result.hidden = false;
        return;
      }

      if (roles.includes("league_admin") && leagueIds.length === 0) {
        title.textContent = "担当リーグを選択してください";
        resultText.textContent = "LEAGUE ADMINには担当リーグを1つ以上選択してください。";
        result.hidden = false;
        return;
      }

      button.disabled = true;
      button.textContent = "作成しています...";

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

        if (error || !data?.success || !data?.setup_link) {
          title.textContent = "アカウントを作成できませんでした";
          resultText.textContent =
            data?.error || error?.message ||
            "有効な初期設定リンクが返されませんでした。";
          linkOutput.value = "";
          result.hidden = false;
          return;
        }

        title.textContent = "管理者アカウントを作成しました";
        resultText.textContent =
          data.login_id + " / " + data.display_name +
          " (" + (Array.isArray(data.roles) ? data.roles.join(" + ") : data.role) + ")";

        linkOutput.value = data.setup_link;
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
        title.textContent = "通信エラー";
        resultText.textContent =
          "処理に失敗しました。時間をおいて再度お試しください。";
        linkOutput.value = "";
        result.hidden = false;

      } finally {
        button.disabled = false;
        button.textContent = "管理者アカウントを作成";
      }
    });

    $("copySetupLink").addEventListener("click", async () => {
      const link = $("setupLinkOutput").value;
      if (!link) return;

      try {
        await navigator.clipboard.writeText(link);
        $("copySetupLink").textContent = "コピーしました";
      } catch (_error) {
        $("setupLinkOutput").focus();
        $("setupLinkOutput").select();
        $("copySetupLink").textContent =
          "リンクを選択しました。手動でコピーしてください。";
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
