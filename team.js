(() => {
  "use strict";
  const SUPABASE_URL = "https://lirtzfvxyejztnqtojor.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_hAu9Emc4Zh-YX0CPf7PwTQ_RW_tK9oe";
  const text = {
    ja:{navGames:"試合",navStandings:"順位表",navLeagues:"リーグ",navAbout:"AHBA紹介",profileEyebrow:"チームプロフィール",rosterEyebrow:"選手名簿",staffEyebrow:"チームスタッフ",bats:"打席",throws:"投球",right:"右",left:"左",switch:"両",roster:"選手名簿",staff:"チームスタッフ",season:"シーズン",notFound:"チームが見つかりません",notFoundDesc:"指定されたチームは存在しないか、公開されていません。",emptyPlayers:"このシーズンの選手情報はありません。",emptyStaff:"このシーズンのスタッフ情報はありません。",loading:"読み込み中...",loadError:"情報を読み込めませんでした。",back:"← リーグへ戻る",tournamentBack:"← 大会・試合一覧へ戻る",tournament:"大会",discord:"Discord"},
    ko:{navGames:"경기",navStandings:"순위표",navLeagues:"리그",navAbout:"AHBA 소개",profileEyebrow:"팀 프로필",rosterEyebrow:"선수 명단",staffEyebrow:"팀 스태프",bats:"타격",throws:"투구",right:"우",left:"좌",switch:"양",roster:"선수 명단",staff:"팀 스태프",season:"시즌",notFound:"팀을 찾을 수 없습니다",notFoundDesc:"지정된 팀이 존재하지 않거나 공개되지 않았습니다.",emptyPlayers:"이 시즌의 선수 정보가 없습니다.",emptyStaff:"이 시즌의 스태프 정보가 없습니다.",loading:"불러오는 중...",loadError:"정보를 불러오지 못했습니다.",back:"← 리그로 돌아가기",tournamentBack:"← 대회·경기 목록으로 돌아가기",tournament:"대회",discord:"Discord"},
    zh:{navGames:"賽事",navStandings:"排名",navLeagues:"聯賽",navAbout:"AHBA介紹",profileEyebrow:"球隊簡介",rosterEyebrow:"球員名單",staffEyebrow:"球隊工作人員",bats:"打擊",throws:"投球",right:"右",left:"左",switch:"左右",roster:"球員名單",staff:"球隊工作人員",season:"賽季",notFound:"找不到球隊",notFoundDesc:"指定的球隊不存在或尚未公開。",emptyPlayers:"此賽季沒有球員資訊。",emptyStaff:"此賽季沒有工作人員資訊。",loading:"載入中...",loadError:"無法載入資訊。",back:"← 返回聯賽",tournamentBack:"← 返回大賽與賽事列表",tournament:"大賽",discord:"Discord"},
    en:{navGames:"Games",navStandings:"Standings",navLeagues:"Leagues",navAbout:"About AHBA",profileEyebrow:"Team Profile",rosterEyebrow:"Team Roster",staffEyebrow:"Team Staff",bats:"Bats",throws:"Throws",right:"Right",left:"Left",switch:"Switch",roster:"Player Roster",staff:"Team Staff",season:"Season",notFound:"Team Not Found",notFoundDesc:"The specified team does not exist or is not public.",emptyPlayers:"No player information is available for this season.",emptyStaff:"No staff information is available for this season.",loading:"Loading...",loadError:"Could not load the information.",back:"← Back to League",tournamentBack:"← Back to Tournaments & Games",tournament:"Tournament",discord:"Discord"}
  };
  let lang = localStorage.getItem("asiaHCBBLanguage") || "ja";
  if (!text[lang]) lang = "ja";
  let team = null, teamSeasonId = "", teamSeasonName = "", teamTournamentId = "";
  const $ = id => document.getElementById(id);
  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]));
  const api = async (table, params) => {
    const response = await fetch(SUPABASE_URL + "/rest/v1/" + table + "?" + params.toString(), {
      headers:{apikey:SUPABASE_PUBLISHABLE_KEY,Authorization:"Bearer "+SUPABASE_PUBLISHABLE_KEY}
    });
    if (!response.ok) throw new Error(table + " request failed: " + response.status);
    return response.json();
  };
  function localizedOverview(){
    const translations=team?.overview_translations||{};
    return translations[lang]||translations.ja||team?.overview||"";
  }
  function applyText(){
    document.querySelectorAll("[data-team-i18n]").forEach(el=>{
      const key=el.dataset.teamI18n; if(text[lang][key]) el.textContent=text[lang][key];
    });
    $("teamBackLink").textContent=teamTournamentId ? text[lang].tournamentBack : text[lang].back;
    if(team) $("teamOverview").textContent=localizedOverview();
    $("teamDiscordLink").textContent=text[lang].discord;
    $("teamSeasonName").textContent=teamSeasonName ? (teamTournamentId ? teamSeasonName : text[lang].season + ": " + teamSeasonName) : "";
    document.documentElement.lang=lang==="zh"?"zh-TW":lang;
  }
  function displayPosition(value){
    const positions={
      "投手":{ja:"投手",ko:"투수",zh:"投手",en:"Pitcher"},"捕手":{ja:"捕手",ko:"포수",zh:"捕手",en:"Catcher"},
      "一塁手":{ja:"一塁手",ko:"1루수",zh:"一壘手",en:"First Baseman"},"二塁手":{ja:"二塁手",ko:"2루수",zh:"二壘手",en:"Second Baseman"},
      "三塁手":{ja:"三塁手",ko:"3루수",zh:"三壘手",en:"Third Baseman"},"遊撃手":{ja:"遊撃手",ko:"유격수",zh:"游擊手",en:"Shortstop"},
      "外野手":{ja:"外野手",ko:"외야수",zh:"外野手",en:"Outfielder"},"左翼手":{ja:"左翼手",ko:"좌익수",zh:"左外野手",en:"Left Fielder"},
      "中堅手":{ja:"中堅手",ko:"중견수",zh:"中外野手",en:"Center Fielder"},"右翼手":{ja:"右翼手",ko:"우익수",zh:"右外野手",en:"Right Fielder"},
      "内野手":{ja:"内野手",ko:"내야수",zh:"內野手",en:"Infielder"},"指名打者":{ja:"指名打者",ko:"지명타자",zh:"指定打擊",en:"Designated Hitter"}
    };
    return positions[value]?.[lang]||value||"";
  }
  function displayHand(value){
    const map={"右":text[lang].right,"左":text[lang].left,"両":text[lang].switch,"両打":text[lang].switch};
    return map[value]||value||"";
  }
  function showCards(target, rows, emptyText, renderer){
    target.innerHTML = rows.length ? rows.map(renderer).join("") : '<div class="team-empty">'+esc(emptyText)+'</div>';
  }
  function sortRosterPlayers(rows){const rank={pm:0,pre_sign:1,draft:2,receive:3,sign:4};return [...rows].sort((a,b)=>(rank[a.acquisition_type]??99)-(rank[b.acquisition_type]??99)||(a.acquisition_type==="draft"?(a.draft_round??999)-(b.draft_round??999):0)||new Date(a.created_at||0)-new Date(b.created_at||0)||String(a.id).localeCompare(String(b.id)));}
  async function loadSeasonRoster(){
    const seasonId=teamSeasonId;
    $("teamPlayersList").innerHTML=""; $("teamStaffList").innerHTML="";
    if(!seasonId){$("teamSeasonMessage").textContent=text[lang].emptyPlayers;return;}
    $("teamSeasonMessage").textContent=text[lang].loading;
    try{
      const playerParams=new URLSearchParams({select:"id,name,jersey_number,position,nationality,batting_hand,throwing_hand,profile,acquisition_type,draft_round,created_at",team_id:"eq."+team.id,season_id:"eq."+seasonId,is_active:"eq.true",order:"created_at.asc"});
      const staffParams=new URLSearchParams({select:"id,name,role_title,assignment,profile",team_id:"eq."+team.id,season_id:"eq."+seasonId,is_active:"eq.true",order:"sort_order.asc,role_title.asc.nullslast,name.asc"});
      const [players,staff]=await Promise.all([api("team_players",playerParams),api("team_staff",staffParams)]);
      showCards($("teamPlayersList"),sortRosterPlayers(players),text[lang].emptyPlayers,p=>{
        const meta=[displayPosition(p.position),p.nationality].filter(Boolean).map(esc).join(" · ");
        const hands=[p.batting_hand?text[lang].bats+" "+displayHand(p.batting_hand):"",p.throwing_hand?text[lang].throws+" "+displayHand(p.throwing_hand):""].filter(Boolean).join(" / ");
        return '<article class="team-detail-card"><div class="team-detail-number">'+esc(p.jersey_number||"—")+'</div><h3>'+esc(p.name)+'</h3>'+(meta?'<div class="team-detail-role">'+meta+'</div>':"")+(hands?'<small>'+esc(hands)+'</small>':"")+(p.profile?'<p>'+esc(p.profile)+'</p>':"")+'</article>';
      });
      showCards($("teamStaffList"),staff,text[lang].emptyStaff,p=>{
        return '<article class="team-detail-card"><h3>'+esc(p.name)+'</h3>'+(p.role_title?'<div class="team-detail-role">'+esc(p.role_title)+'</div>':"")+(p.assignment?'<p>'+esc(p.assignment)+'</p>':"")+(p.profile?'<p>'+esc(p.profile)+'</p>':"")+'</article>';
      });
      $("teamSeasonMessage").textContent="";
    }catch(error){console.warn(error);$("teamSeasonMessage").textContent=text[lang].loadError;}
  }
  async function loadTournamentRoster(){
    const tournamentId=teamTournamentId;
    $("teamPlayersList").innerHTML=""; $("teamStaffList").innerHTML="";
    $("teamSeasonMessage").textContent=text[lang].loading;
    try{
      const playerParams=new URLSearchParams({select:"id,name,jersey_number,position,nationality,batting_hand,throwing_hand,profile,acquisition_type,draft_round,created_at",team_id:"eq."+team.id,tournament_id:"eq."+tournamentId,is_active:"eq.true",order:"created_at.asc"});
      const staffParams=new URLSearchParams({select:"id,name,role_title,assignment,profile",team_id:"eq."+team.id,tournament_id:"eq."+tournamentId,is_active:"eq.true",order:"sort_order.asc,role_title.asc.nullslast,name.asc"});
      const [players,staff]=await Promise.all([api("team_players",playerParams),api("team_staff",staffParams)]);
      showCards($("teamPlayersList"),sortRosterPlayers(players),text[lang].emptyPlayers,p=>{
        const meta=[displayPosition(p.position),p.nationality].filter(Boolean).map(esc).join(" · ");
        const hands=[p.batting_hand?text[lang].bats+" "+displayHand(p.batting_hand):"",p.throwing_hand?text[lang].throws+" "+displayHand(p.throwing_hand):""].filter(Boolean).join(" / ");
        return '<article class="team-detail-card"><div class="team-detail-number">'+esc(p.jersey_number||"—")+'</div><h3>'+esc(p.name)+'</h3>'+(meta?'<div class="team-detail-role">'+meta+'</div>':"")+(hands?'<small>'+esc(hands)+'</small>':"")+(p.profile?'<p>'+esc(p.profile)+'</p>':"")+'</article>';
      });
      showCards($("teamStaffList"),staff,text[lang].emptyStaff,p=>{
        return '<article class="team-detail-card"><h3>'+esc(p.name)+'</h3>'+(p.role_title?'<div class="team-detail-role">'+esc(p.role_title)+'</div>':"")+(p.assignment?'<p>'+esc(p.assignment)+'</p>':"")+(p.profile?'<p>'+esc(p.profile)+'</p>':"")+'</article>';
      });
      $("teamSeasonMessage").textContent="";
    }catch(error){console.warn(error);$("teamSeasonMessage").textContent=text[lang].loadError;}
  }
  async function loadTeam(){
    const id=new URLSearchParams(location.search).get("id");
    if(!id){$("teamNotFound").hidden=false;$("teamName").textContent=text[lang].notFound;return;}
    try{
      const teamParams=new URLSearchParams({select:"id,league_id,tournament_id,name,short_name,overview,overview_translations,discord_url,is_active",id:"eq."+id,limit:"1"});
      const rows=await api("teams",teamParams);
      if(!rows.length){$("teamNotFound").hidden=false;$("teamName").textContent=text[lang].notFound;return;}
      team=rows[0];
      $("teamName").textContent=team.name;
      $("teamLeagueName").textContent=team.short_name||team.league_id;
      if(team.discord_url){$("teamDiscordLink").href=team.discord_url;$("teamDiscordLink").hidden=false;}
      if(team.league_id){
        const leagueParams=new URLSearchParams({select:"id,name",id:"eq."+team.league_id,is_published:"eq.true",limit:"1"});
        const leagues=await api("leagues",leagueParams);
        if(!leagues.length){$("teamNotFound").hidden=false;return;}
        $("teamLeagueName").textContent=leagues[0].name;
        $("teamBackLink").href="./league.html?id="+encodeURIComponent(team.league_id);
        const seasonParams=new URLSearchParams({select:"id,name,is_current,is_archived,start_date,end_date",league_id:"eq."+team.league_id,is_published:"eq.true",order:"start_date.desc"});
        const seasonRows=await api("seasons",seasonParams);
        const membershipParams=new URLSearchParams({select:"season_id",team_id:"eq."+team.id});
        const memberships=await api("season_teams",membershipParams);
        const memberIds=new Set(memberships.map(row=>String(row.season_id)));
        const teamSeasons=seasonRows.filter(season=>memberIds.has(String(season.id)));
        const today=new Date().toISOString().slice(0,10);\n        const current=teamSeasons.find(season=>season.is_current&&!season.is_archived&&(!season.end_date||season.end_date>=today));
        const chosenSeason=current || teamSeasons[0];
        teamSeasonId=chosenSeason ? String(chosenSeason.id) : "";
        teamSeasonName=chosenSeason ? chosenSeason.name : "";
        applyText();
        if(!teamSeasonId){$("teamSeasonMessage").textContent=text[lang].emptyPlayers;return;}
        await loadSeasonRoster();
        return;
      }
      if(team.tournament_id){
        const tournamentParams=new URLSearchParams({select:"id,name",id:"eq."+team.tournament_id,is_published:"eq.true",limit:"1"});
        const tournaments=await api("tournaments",tournamentParams);
        if(!tournaments.length){$("teamNotFound").hidden=false;return;}
        teamTournamentId=String(team.tournament_id);
        teamSeasonName=tournaments[0].name;
        $("teamLeagueName").textContent=text[lang].tournament;
        $("teamBackLink").href="./index.html#games";
        applyText();
        await loadTournamentRoster();
        return;
      }
      $("teamNotFound").hidden=false;
    }catch(error){console.warn(error);$("teamSeasonMessage").textContent=text[lang].loadError;}
  }
  window.addEventListener("ahba-language-change",()=>{lang=localStorage.getItem("asiaHCBBLanguage")||"ja";if(!text[lang])lang="ja";applyText();if(team){if(teamTournamentId)loadTournamentRoster();else if(teamSeasonId)loadSeasonRoster();}});
  document.addEventListener("click",event=>{const button=event.target.closest("[data-lang]");if(!button||!text[button.dataset.lang])return;localStorage.setItem("asiaHCBBLanguage",button.dataset.lang);window.dispatchEvent(new Event("ahba-language-change"));if(window.refreshAHBAHeader)window.refreshAHBAHeader();});
  document.addEventListener("DOMContentLoaded",()=>{applyText();loadTeam();});
})();