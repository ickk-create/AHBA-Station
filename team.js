(() => {
  "use strict";
  const SUPABASE_URL = "https://lirtzfvxyejztnqtojor.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_hAu9Emc4Zh-YX0CPf7PwTQ_RW_tK9oe";
  const text = {
    ja:{roster:"選手名簿",staff:"チームスタッフ",season:"シーズン",notFound:"チームが見つかりません",notFoundDesc:"指定されたチームは存在しないか、公開されていません。",emptyPlayers:"このシーズンの選手情報はありません。",emptyStaff:"このシーズンのスタッフ情報はありません。",loading:"読み込み中...",loadError:"情報を読み込めませんでした。",back:"← リーグへ戻る",discord:"Discord"},
    ko:{roster:"선수 명단",staff:"팀 스태프",season:"시즌",notFound:"팀을 찾을 수 없습니다",notFoundDesc:"지정된 팀이 존재하지 않거나 공개되지 않았습니다.",emptyPlayers:"이 시즌의 선수 정보가 없습니다.",emptyStaff:"이 시즌의 스태프 정보가 없습니다.",loading:"불러오는 중...",loadError:"정보를 불러오지 못했습니다.",back:"← 리그로 돌아가기",discord:"Discord"},
    zh:{roster:"球員名單",staff:"球隊工作人員",season:"賽季",notFound:"找不到球隊",notFoundDesc:"指定的球隊不存在或尚未公開。",emptyPlayers:"此賽季沒有球員資訊。",emptyStaff:"此賽季沒有工作人員資訊。",loading:"載入中...",loadError:"無法載入資訊。",back:"← 返回聯賽",discord:"Discord"},
    en:{roster:"Player Roster",staff:"Team Staff",season:"Season",notFound:"Team Not Found",notFoundDesc:"The specified team does not exist or is not public.",emptyPlayers:"No player information is available for this season.",emptyStaff:"No staff information is available for this season.",loading:"Loading...",loadError:"Could not load the information.",back:"← Back to League",discord:"Discord"}
  };
  let lang = localStorage.getItem("asiaHCBBLanguage") || "ja";
  if (!text[lang]) lang = "ja";
  let team = null, seasons = [];
  const $ = id => document.getElementById(id);
  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]));
  const api = async (table, params) => {
    const response = await fetch(SUPABASE_URL + "/rest/v1/" + table + "?" + params.toString(), {
      headers:{apikey:SUPABASE_PUBLISHABLE_KEY,Authorization:"Bearer "+SUPABASE_PUBLISHABLE_KEY}
    });
    if (!response.ok) throw new Error(table + " request failed: " + response.status);
    return response.json();
  };
  function applyText(){
    document.querySelectorAll("[data-team-i18n]").forEach(el=>{
      const key=el.dataset.teamI18n; if(text[lang][key]) el.textContent=text[lang][key];
    });
    $("teamBackLink").textContent=text[lang].back;
    $("teamDiscordLink").textContent=text[lang].discord;
    document.documentElement.lang=lang==="zh"?"zh-TW":lang;
  }
  function showCards(target, rows, emptyText, renderer){
    target.innerHTML = rows.length ? rows.map(renderer).join("") : '<div class="team-empty">'+esc(emptyText)+'</div>';
  }
  async function loadSeasonRoster(){
    const seasonId=$("teamSeasonSelect").value;
    $("teamPlayersList").innerHTML=""; $("teamStaffList").innerHTML="";
    if(!seasonId){$("teamSeasonMessage").textContent=text[lang].emptyPlayers;return;}
    $("teamSeasonMessage").textContent=text[lang].loading;
    try{
      const playerParams=new URLSearchParams({select:"id,name,jersey_number,position,nationality,batting_hand,throwing_hand,profile",team_id:"eq."+team.id,season_id:"eq."+seasonId,is_active:"eq.true",order:"sort_order.asc,name.asc"});
      const staffParams=new URLSearchParams({select:"id,name,role_title,assignment,profile",team_id:"eq."+team.id,season_id:"eq."+seasonId,is_active:"eq.true",order:"sort_order.asc,name.asc"});
      const [players,staff]=await Promise.all([api("team_players",playerParams),api("team_staff",staffParams)]);
      showCards($("teamPlayersList"),players,text[lang].emptyPlayers,p=>{
        const meta=[p.position,p.nationality].filter(Boolean).map(esc).join(" · ");
        const hands=[p.batting_hand?"打席 "+p.batting_hand:"",p.throwing_hand?"投球 "+p.throwing_hand:""].filter(Boolean).join(" / ");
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
      const teamParams=new URLSearchParams({select:"id,league_id,name,short_name,overview,discord_url,is_active",id:"eq."+id,is_active:"eq.true",limit:"1"});
      const rows=await api("teams",teamParams);
      if(!rows.length){$("teamNotFound").hidden=false;$("teamName").textContent=text[lang].notFound;return;}
      team=rows[0];
      $("teamName").textContent=team.name;
      $("teamOverview").textContent=team.overview||"";
      $("teamLeagueName").textContent=team.short_name||team.league_id;
      const leagueParams=new URLSearchParams({select:"id,name",id:"eq."+team.league_id,is_published:"eq.true",limit:"1"});
      const leagues=await api("leagues",leagueParams);
      if(leagues.length){$("teamLeagueName").textContent=leagues[0].name;$("teamBackLink").href="./league.html?id="+encodeURIComponent(team.league_id);}
      if(team.discord_url){$("teamDiscordLink").href=team.discord_url;$("teamDiscordLink").hidden=false;}
      const seasonParams=new URLSearchParams({select:"id,name,is_current,start_date",league_id:"eq."+team.league_id,is_published:"eq.true",order:"start_date.desc"});
      const seasonRows=await api("seasons",seasonParams);
      const membershipParams=new URLSearchParams({select:"season_id",team_id:"eq."+team.id});
      const memberships=await api("season_teams",membershipParams);
      const memberIds=new Set(memberships.map(row=>row.season_id));
      seasons=seasonRows.filter(season=>memberIds.size===0||memberIds.has(season.id));
      const select=$("teamSeasonSelect");select.replaceChildren();
      seasons.forEach(season=>{const option=document.createElement("option");option.value=season.id;option.textContent=season.name;select.appendChild(option);});
      const current=seasons.find(season=>season.is_current);
      if(current)select.value=current.id;
      if(!seasons.length){$("teamSeasonMessage").textContent=text[lang].emptyPlayers;return;}
      await loadSeasonRoster();
    }catch(error){console.warn(error);$("teamSeasonMessage").textContent=text[lang].loadError;}
  }
  $("teamSeasonSelect").addEventListener("change",loadSeasonRoster);
  document.addEventListener("ahba-language-change",()=>{lang=localStorage.getItem("asiaHCBBLanguage")||"ja";if(!text[lang])lang="ja";applyText();if(team)loadSeasonRoster();});
  document.addEventListener("DOMContentLoaded",()=>{applyText();loadTeam();});
})();