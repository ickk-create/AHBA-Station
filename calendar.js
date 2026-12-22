(() => {
"use strict";
const root=document.getElementById("ahbaCalendar"); if(!root)return;
const SUPABASE_URL="https://lirtzfvxyejztnqtojor.supabase.co";
const SUPABASE_KEY="sb_publishable_hAu9Emc4Zh-YX0CPf7PwTQ_RW_tK9oe";

const I18N = {
 ja:{title:"試合日程カレンダー",description:"全リーグ・大会の日程をまとめて確認できます。",navGames:"試合",navCalendar:"日程カレンダー",navStandings:"順位表",navLeagues:"リーグ",navAbout:"AHBA紹介",loading:"試合日程を読み込んでいます…",loadError:"日程を読み込めませんでした。時間をおいて再読み込みしてください。",allLeagues:"すべてのリーグ・大会",allTeams:"すべてのチーム",allStatuses:"すべて",leagueFilter:"リーグ・大会",teamFilter:"チーム",statusFilter:"試合状況",upcoming:"予定",live:"LIVE",finished:"終了",cancelled:"中止",month:"月",week:"週",list:"一覧",today:"今日",noGames:"この日の試合はありません。",noList:"表示できる試合はありません。",timeUnset:"時刻未設定",games:"試合",allPeriod:"全期間",leagueCalendarTitle:"リーグ日程カレンダー",viewAllSchedule:"全リーグの日程を見る →"},
 en:{title:"Match Schedule Calendar",description:"View schedules from all leagues and tournaments in one place.",navGames:"Games",navCalendar:"Calendar",navStandings:"Standings",navLeagues:"Leagues",navAbout:"About AHBA",loading:"Loading match schedule…",loadError:"Unable to load the schedule. Please refresh and try again.",allLeagues:"All leagues & tournaments",allTeams:"All teams",allStatuses:"All",leagueFilter:"League / Tournament",teamFilter:"Team",statusFilter:"Game status",upcoming:"Scheduled",live:"LIVE",finished:"Final",cancelled:"Cancelled",month:"Month",week:"Week",list:"List",today:"Today",noGames:"No games scheduled for this day.",noList:"No games to display.",timeUnset:"Time TBA",games:"games",allPeriod:"All dates",leagueCalendarTitle:"League Schedule Calendar",viewAllSchedule:"View all league schedules →"},
 ko:{title:"경기 일정 캘린더",description:"모든 리그와 대회의 일정을 한곳에서 확인할 수 있습니다.",navGames:"경기",navCalendar:"일정 캘린더",navStandings:"순위",navLeagues:"리그",navAbout:"AHBA 소개",loading:"경기 일정을 불러오는 중…",loadError:"일정을 불러오지 못했습니다. 잠시 후 새로고침해 주세요.",allLeagues:"모든 리그·대회",allTeams:"모든 팀",allStatuses:"전체",leagueFilter:"리그 / 대회",teamFilter:"팀",statusFilter:"경기 상태",upcoming:"예정",live:"LIVE",finished:"종료",cancelled:"취소",month:"월",week:"주",list:"목록",today:"오늘",noGames:"이 날짜에는 예정된 경기가 없습니다.",noList:"표시할 경기가 없습니다.",timeUnset:"시간 미정",games:"경기",allPeriod:"전체 기간",leagueCalendarTitle:"리그 일정 캘린더",viewAllSchedule:"전체 리그 일정 보기 →"},
 zh:{title:"賽事日程月曆",description:"一次查看所有聯盟與賽事的比賽日程。",navGames:"賽事",navCalendar:"日程月曆",navStandings:"排名",navLeagues:"聯盟",navAbout:"關於 AHBA",loading:"正在載入賽事日程…",loadError:"無法載入日程，請稍後重新整理。",allLeagues:"所有聯盟與賽事",allTeams:"所有隊伍",allStatuses:"全部",leagueFilter:"聯盟／賽事",teamFilter:"隊伍",statusFilter:"賽事狀態",upcoming:"預定",live:"進行中",finished:"已結束",cancelled:"已取消",month:"月",week:"週",list:"列表",today:"今天",noGames:"這一天沒有安排賽事。",noList:"目前沒有可顯示的賽事。",timeUnset:"時間未定",games:"場",allPeriod:"所有日期",leagueCalendarTitle:"聯盟賽事日程月曆",viewAllSchedule:"查看所有聯盟日程 →"}
};
let currentLang=localStorage.getItem("asiaHCBBLanguage")||"en";
if(!I18N[currentLang])currentLang="ja";
const tr=key=>I18N[currentLang][key]||I18N.ja[key]||key;
const locale=()=>({ja:"ja-JP",en:"en-US",ko:"ko-KR",zh:"zh-TW"}[currentLang]||"ja-JP");
function updateStaticLanguage(){
 document.documentElement.lang=currentLang;
 document.querySelectorAll("[data-lang]").forEach(button=>button.classList.toggle("active",button.dataset.lang===currentLang));
 const title=document.querySelector(".calendar-page h1");if(title)title.textContent=tr("title");
 const desc=document.querySelector(".calendar-page .muted");if(desc)desc.textContent=tr("description");
 document.querySelectorAll("[data-calendar-i18n]").forEach(el=>{const key=el.dataset.calendarI18n;el.textContent=tr(key)});
 if(title){
  const nav=document.querySelectorAll(".main-nav a");
  ["navGames","navCalendar","navStandings","navLeagues","navAbout"].forEach((key,i)=>{if(nav[i])nav[i].textContent=tr(key)});
 }else{
  const navKeys={"nav.games":"navGames","nav.standings":"navStandings","nav.schedule":"navCalendar","nav.leagues":"navLeagues","nav.about":"navAbout"};
  document.querySelectorAll("[data-league-i18n]").forEach(el=>{const key=navKeys[el.dataset.leagueI18n];if(key)el.textContent=tr(key)});
 }
}
document.querySelectorAll("[data-lang]").forEach(button=>button.addEventListener("click",()=>{
 const lang=button.dataset.lang;if(!I18N[lang])return;
 currentLang=lang;localStorage.setItem("asiaHCBBLanguage",lang);
 document.querySelectorAll("[data-lang]").forEach(b=>b.classList.toggle("active",b.dataset.lang===lang));
 updateStaticLanguage();
 window.dispatchEvent(new Event("ahba-language-change"));
 if(window.refreshAHBAHeader)window.refreshAHBAHeader();
 render();
}));

const params=new URLSearchParams(location.search);
const fixedLeague=params.get("id")||params.get("league")||"";
const leagueMode=root.dataset.calendarMode==="league"||!!fixedLeague;
const state={games:[],leagues:[],teams:[],date:new Date(),selected:new Date(),view:"month",league:fixedLeague,team:"",status:"all"};
const $=(s)=>root.querySelector(s);
const esc=(v)=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const dateKey=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");
const parseDate=v=>{const d=new Date(v);return Number.isNaN(d.getTime())?null:d};
const sameDay=(a,b)=>dateKey(a)===dateKey(b);
const startWeek=d=>{const x=new Date(d.getFullYear(),d.getMonth(),d.getDate());x.setDate(x.getDate()-((x.getDay()+6)%7));return x};
const statusText=s=>{const v=String(s||"scheduled").toLowerCase();return ["scheduled","upcoming"].includes(v)?tr("upcoming"):v==="live"?tr("live"):["final","finished","completed"].includes(v)?tr("finished"):v==="cancelled"?tr("cancelled"):tr("upcoming")};
const filtered=()=>state.games.filter(g=>(!state.league||String(g.leagueId||g.tournamentId)===state.league)&&(!state.team||String(g.homeTeamId)===state.team||String(g.awayTeamId)===state.team)&&(state.status==="all"|| (state.status==="upcoming"?["scheduled","upcoming"].includes(g.status):state.status==="finished"?["final","finished","completed"].includes(g.status):g.status===state.status)));
function card(g){
 const d=parseDate(g.time),score=g.homeScore!=null&&g.awayScore!=null?g.homeScore+" – "+g.awayScore:"VS";
 return '<a class="calendar-match" href="game.html?id='+encodeURIComponent(g.id)+'"><div class="calendar-match-meta"><time>'+(d?esc(new Intl.DateTimeFormat(locale(),{month:"numeric",day:"numeric",weekday:"short",hour:"2-digit",minute:"2-digit"}).format(d)):tr("timeUnset"))+'</time><span>'+esc(statusText(g.status))+'</span></div><div class="calendar-match-event">'+esc(g.eventName||tr("event"))+'</div><div class="calendar-match-teams"><span>'+esc(g.home)+'</span><strong class="calendar-match-score">'+esc(score)+'</strong><span>'+esc(g.away)+'</span></div></a>';
}
function dayGames(d){return filtered().filter(g=>{const x=parseDate(g.time);return x&&sameDay(x,d)}).sort((a,b)=>new Date(a.time)-new Date(b.time))}
function dayPanel(d){
 const games=dayGames(d);
 return '<div class="calendar-day-panel"><h3>'+esc(new Intl.DateTimeFormat(locale(),{year:"numeric",month:"long",day:"numeric",weekday:"long"}).format(d))+' <small>('+games.length+' '+tr("games")+')</small></h3>'+(games.length?'<div class="calendar-match-list">'+games.map(card).join("")+'</div>':'<div class="calendar-empty">'+tr("noGames")+'</div>')+'</div>';
}
function monthView(){
 const first=new Date(state.date.getFullYear(),state.date.getMonth(),1),start=startWeek(first),cells=[];
 for(let i=0;i<42;i++){
  const d=new Date(start);d.setDate(start.getDate()+i);const n=dayGames(d).length;
  cells.push('<button type="button" class="calendar-cell '+(d.getMonth()!==state.date.getMonth()?'outside ':'')+(sameDay(d,state.selected)?'selected':'')+'" data-date="'+dateKey(d)+'"><span class="day-number">'+d.getDate()+'</span>'+(n?'<span class="game-count">'+n+' '+tr("games")+'</span>':'')+'</button>');
 }
 const weekdays=currentLang==="en"?["Mon","Tue","Wed","Thu","Fri","Sat","Sun"]:currentLang==="ko"?["월","화","수","목","금","토","일"]:currentLang==="zh"?["一","二","三","四","五","六","日"]:["月","火","水","木","金","土","日"];
 return '<div class="calendar-layout"><div class="calendar-month"><div class="calendar-grid">'+weekdays.map(x=>'<div class="calendar-weekday">'+x+'</div>').join("")+cells.join("")+'</div></div>'+dayPanel(state.selected)+'</div>';
}
function weekView(){
 const start=startWeek(state.date);
 const days=Array.from({length:7},(_,i)=>{
  const d=new Date(start);d.setDate(start.getDate()+i);const gs=dayGames(d);
  return '<div class="calendar-week-day"><h4>'+esc(new Intl.DateTimeFormat(locale(),{month:"numeric",day:"numeric",weekday:"short"}).format(d))+' ('+gs.length+')</h4>'+(gs.length?gs.map(g=>'<button type="button" data-date="'+dateKey(d)+'"><strong>'+esc(parseDate(g.time)?.toLocaleTimeString(locale(),{hour:"2-digit",minute:"2-digit"})||tr("timeUnset"))+'</strong>'+esc(g.home)+' vs '+esc(g.away)+'</button>').join(""):'<div class="calendar-status">'+tr("noGames")+'</div>')+'</div>';
 }).join("");
 return '<div class="calendar-list-panel"><div class="calendar-week-row">'+days+'</div></div>'+dayPanel(state.selected);
}
function listView(){
 const games=filtered().filter(g=>parseDate(g.time)).sort((a,b)=>new Date(a.time)-new Date(b.time));
 const heading=currentLang==="en"?"Game list":currentLang==="ko"?"경기 목록":currentLang==="zh"?"賽事列表":"試合一覧";
 return '<div class="calendar-list-panel"><h3>'+heading+' ('+games.length+' '+tr("games")+')</h3>'+(games.length?'<div class="calendar-match-list">'+games.map(card).join("")+'</div>':'<div class="calendar-empty">'+tr("noList")+'</div>')+'</div>';
}
function render(){
 const leagueOptions=state.leagues.map(l=>'<option value="'+esc(l.id)+'" '+(String(l.id)===state.league?'selected':'')+'>'+esc(l.name)+'</option>').join("");
 const teams=Array.from(new Map(filtered().flatMap(g=>[[g.homeTeamId,g.home],[g.awayTeamId,g.away]]).filter(x=>x[0])).entries()).sort((a,b)=>String(a[1]).localeCompare(String(b[1])));
 const heading=state.view==="month"?new Intl.DateTimeFormat(locale(),{year:"numeric",month:"long"}).format(state.date):state.view==="week"?new Intl.DateTimeFormat(locale(),{year:"numeric",month:"numeric",day:"numeric"}).format(startWeek(state.date))+(currentLang==="en"?" week":currentLang==="ko"?" 주":currentLang==="zh"?" 週":" の週"):tr("allPeriod");
 const teamOptions=teams.map(([id,name])=>'<option value="'+esc(id)+'" '+(id===state.team?'selected':'')+'>'+esc(name)+'</option>').join("");
 root.innerHTML='<div class="calendar-toolbar">'+(!leagueMode?'<label class="calendar-filter">'+tr("leagueFilter")+'<select id="calendarLeague"><option value="">'+tr("allLeagues")+'</option>'+leagueOptions+'</select></label>':'')+'<label class="calendar-filter">'+tr("teamFilter")+'<select id="calendarTeam"><option value="">'+tr("allTeams")+'</option>'+teamOptions+'</select></label><label class="calendar-filter">'+tr("statusFilter")+'<select id="calendarStatus"><option value="all">'+tr("allStatuses")+'</option><option value="upcoming">'+tr("upcoming")+'</option><option value="live">'+tr("live")+'</option><option value="finished">'+tr("finished")+'</option><option value="cancelled">'+tr("cancelled")+'</option></select></label><div class="calendar-views"><button data-view="month" class="'+(state.view==="month"?"active":"")+'">'+tr("month")+'</button><button data-view="week" class="'+(state.view==="week"?"active":"")+'">'+tr("week")+'</button><button data-view="list" class="'+(state.view==="list"?"active":"")+'">'+tr("list")+'</button></div></div><div class="calendar-nav"><div><button id="calendarPrev" type="button">←</button><button id="calendarToday" type="button">'+tr("today")+'</button><button id="calendarNext" type="button">→</button></div><h3>'+heading+'</h3><span class="calendar-status">'+filtered().length+' '+tr("games")+'</span></div><div id="calendarContent">'+(state.view==="month"?monthView():state.view==="week"?weekView():listView())+'</div>';
 const league=$("#calendarLeague");if(league)league.addEventListener("change",e=>{state.league=e.target.value;render()});
 $("#calendarTeam").addEventListener("change",e=>{state.team=e.target.value;render()});
 $("#calendarStatus").value=state.status;$("#calendarStatus").addEventListener("change",e=>{state.status=e.target.value;render()});
 root.querySelectorAll("[data-view]").forEach(b=>b.addEventListener("click",()=>{state.view=b.dataset.view;render()}));
 $("#calendarPrev").addEventListener("click",()=>move(-1));$("#calendarNext").addEventListener("click",()=>move(1));$("#calendarToday").addEventListener("click",()=>{state.date=new Date();state.selected=new Date();render()});
 root.querySelectorAll("[data-date]").forEach(b=>b.addEventListener("click",()=>{const [y,m,d]=b.dataset.date.split("-").map(Number);state.selected=new Date(y,m-1,d);state.date=new Date(y,m-1,d);if(state.view==="week")state.view="month";render()}));
}
function move(delta){if(state.view==="month")state.date.setMonth(state.date.getMonth()+delta);else if(state.view==="week")state.date.setDate(state.date.getDate()+delta*7);else state.date.setMonth(state.date.getMonth()+delta);state.selected=new Date(state.date);render()}
async function load(){
 root.innerHTML='<div class="calendar-empty">'+tr("loading")+'</div>';
 const headers={apikey:SUPABASE_KEY,Authorization:"Bearer "+SUPABASE_KEY};
 const base="id,league_id,season_id,tournament_id,scheduled_at,status,home_score,away_score,detail,home_team_id,away_team_id,home:teams!games_home_team_id_fkey(name),away:teams!games_away_team_id_fkey(name)";
 const urls=[
  SUPABASE_URL+"/rest/v1/games?"+new URLSearchParams({select:base+",season:seasons!inner(name,is_published),league:leagues(name)","season.is_published":"eq.true",league_id:"not.is.null",tournament_id:"is.null",order:"scheduled_at.asc.nullslast"}),
  SUPABASE_URL+"/rest/v1/games?"+new URLSearchParams({select:base+",tournament:tournaments!inner(name,is_published,owner_league_id)","tournament.is_published":"eq.true",tournament_id:"not.is.null",order:"scheduled_at.asc.nullslast"}),
  SUPABASE_URL+"/rest/v1/leagues?"+new URLSearchParams({select:"id,name,is_published",is_published:"eq.true",order:"name.asc"})
 ];
 const results=await Promise.allSettled(urls.map(url=>fetch(url,{headers})));
 const errors=[];
 async function readResult(result,label){
  if(result.status!=="fulfilled"){errors.push(label+": "+String(result.reason||"network error"));return [];}
  const response=result.value;
  if(!response.ok){let detail="";try{detail=(await response.text()).slice(0,220)}catch(_){}errors.push(label+": HTTP "+response.status+(detail?" — "+detail:""));return [];}
  try{return await response.json();}catch(error){errors.push(label+": invalid response");return [];}
 }
 const [sr,tournamentResult,lr]=await Promise.all([
  readResult(results[0],"League games"),
  readResult(results[1],"Tournament games"),
  readResult(results[2],"Leagues")
 ]);
 if(results[0].status!=="fulfilled"&&results[1].status!=="fulfilled"||
    results[0].status==="fulfilled"&&!results[0].value.ok&&results[1].status==="fulfilled"&&!results[1].value.ok){
  throw new Error(errors.join(" / ")||"公開日程データを取得できませんでした。");
 }
 state.leagues=Array.isArray(lr)?lr:[];
 const leagueMap=new Map(state.leagues.map(l=>[String(l.id),l.name]));
 const leagueGames=(Array.isArray(sr)?sr:[]).filter(g=>g.detail?._ahba_hidden!==true).map(g=>({
  ...g,eventName:g.league?.name||leagueMap.get(String(g.league_id))||g.league_id,
  leagueId:g.league_id,home:g.home?.name||"—",away:g.away?.name||"—",
  homeTeamId:g.home_team_id,awayTeamId:g.away_team_id,time:g.scheduled_at,
  homeScore:g.home_score,awayScore:g.away_score
 }));
 const tournamentGames=(Array.isArray(tournamentResult)?tournamentResult:[]).filter(g=>g.detail?._ahba_hidden!==true).map(g=>({
  ...g,eventName:g.tournament?.name||"大会",
  leagueId:g.tournament?.owner_league_id||"",home:g.home?.name||"—",away:g.away?.name||"—",
  homeTeamId:g.home_team_id,awayTeamId:g.away_team_id,time:g.scheduled_at,
  homeScore:g.home_score,awayScore:g.away_score
 }));
 state.games=[...leagueGames,...tournamentGames];
 if(!state.leagues.length){
  const derived=new Map();
  state.games.forEach(g=>{if(g.leagueId&&!derived.has(String(g.leagueId)))derived.set(String(g.leagueId),{id:g.leagueId,name:g.eventName});});
  state.leagues=Array.from(derived.values());
 }
 if(fixedLeague)state.league=fixedLeague;
 render();
}
updateStaticLanguage();
load().catch(e=>{console.error("[AHBA calendar] load failed:",e);const detail=esc(e&&e.message?e.message:String(e));root.innerHTML='<div class="calendar-empty calendar-load-error"><p>'+tr("loadError")+'</p><details><summary>エラー詳細 / Error details</summary><pre>'+detail+'</pre></details><button type="button" id="calendarRetry">再読み込み / Retry</button></div>';const retry=$("#calendarRetry");if(retry)retry.addEventListener("click",()=>load().catch(error=>{console.error("[AHBA calendar] retry failed:",error);const box=root.querySelector("pre");if(box)box.textContent=error&&error.message?error.message:String(error)}));});
})();