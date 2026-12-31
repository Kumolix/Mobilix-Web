(function(){
"use strict";
var AND="Kumolix/Mobilix-Launcher-for-Minecraft", WIN="Kumolix/Mobilix-Launcher-PC";
var $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var lang="ru", store={};
try{lang=localStorage.getItem("mx-lang")||((navigator.language||"").slice(0,2)==="ru"?"ru":"en")}catch(e){lang=(navigator.language||"").slice(0,2)==="ru"?"ru":"en"}
if(lang!=="ru"&&lang!=="en")lang="en";

/* ---------- тексты ---------- */
var EN={
 nav_label:"Sections",nav_features:"Features",nav_shots:"Screenshots",nav_install:"Install",nav_changes:"What's new",nav_faq:"FAQ",
 h1:"Minecraft Java launcher for Android and Windows",
 lead:"Game versions, mods from Modrinth and CurseForge, modpacks, playing with friends over the network. On a phone it runs by itself, without PojavLauncher.",
 dl_android:"Download for Android",dl_android_fallback:"APK from GitHub",dl_win:"Download for Windows",dl_win_soon:"Installer .exe",
 req:"Android 9 or newer (arm64 or arm32) · Windows 10 and 11",
 feat_t:"What it does",
 theme_t:"Theme: light / dark",pc_t:"On a computer",pc1:"Home screen",pc2:"Versions: download, select, delete",pc3:"Modrinth and CurseForge catalog",pc4:"Your own themes",pc5:"Settings",sh_t:"On a phone",sh1:"Home screen",sh2:"Mod catalog",sh3:"Graphics settings",sh4:"Network play",sh5:"Your own themes",
 inst_t:"How to install",chg_t:"What's new",loading:"Loading versions…",faq_t:"Questions and answers",
 f_all:"All Android versions",f_allw:"All Windows versions",f_bug:"Report a bug",f_priv:"Privacy",f_note:"Mobilix is not affiliated with Mojang or Microsoft. Minecraft is a trademark of Mojang AB.",
 fe:[["Versions","From old releases to 26.x: vanilla, Fabric, Forge, NeoForge and Quilt."],
  ["Java","On Android Java 21 and 25 come inside the app."],
  ["Mods","Search and install from Modrinth and CurseForge. Required dependencies are downloaded too."],
  ["Modpacks","Import and export .mrpack, CurseForge and Mobilix packs. Each pack has its own folder."],
  ["Friends","Play over the network without router settings or port forwarding."],
  ["Crashes","After a crash you get an explanation and a button that fixes the common causes."],
  ["Touch controls","Buttons can be moved, resized and recolored; combos and macros on one button."],
  ["Looks","Your own colour themes, skin by nickname or from a file, Ely.by sign-in."]],
 st:{android:[["Download the APK","Open the Download for Android button above, or the latest release on GitHub."],["Allow installing","Android will ask to allow installs from your browser or file manager. Allow it once."],["Install and open","Tap the downloaded file, install, and start Mobilix."],["Pick a version","Choose a game version, tap Play. The first launch downloads the game files."]],
  win:[["Download the installer","Use the Download for Windows button above, or the latest release on GitHub."],["Run Setup","Setup asks for administrator rights because it installs to Program Files. SmartScreen may warn about a new app: choose More info, then Run anyway."],["Pick components","Tick the launcher and, if you want network play, ZeroTier One."],["Play","Sign in (Ely.by works too) or play offline, choose a version and press Play."]]},
 faq:[["Is there a Windows version?","Yes. It is an .exe installer for Windows 10 and 11, the Download for Windows button at the top always points at the latest release. The code lives in the GitHub • Windows repository."],
  ["Windows warns about the file. Why?","New builds are not signed with a paid code-signing certificate yet, so SmartScreen or Defender may show a warning. The code is public; choose More info, then Run anyway, if you trust the source."],
  ["Is it free?","Yes. Mobilix is free and open source. You need your own copy of Minecraft Java Edition to play online."],
  ["Which phones work?","Android 9 or newer, arm64 or arm32. 4 GB of RAM is comfortable, 6 GB and more is better for mods; on 32-bit phones heavy mods will not run well."],
  ["Is it PojavLauncher?","No. Mobilix has its own runtime and launch code, written separately."],
  ["Which mods and loaders work?","Fabric, Forge, NeoForge and Quilt. Heavy mods and shaders depend on your phone."],
  ["The game crashed. What now?","Open the crash screen and use the autofix button. If it does not help, send the log in the Telegram chat or open an issue on GitHub."],
  ["Can I play with friends?","Yes, over the network. Open the world from the launcher and share the invite."],
  ["Is it safe?","The code is public, builds are made by GitHub Actions, and the APK is attached to every release."]],
 dl:"Download",latest:"latest",none:"No releases yet.",fail:"Could not load versions. See them on GitHub.",
 rel:"Open on GitHub",dls:" downloads"
};
var RU={};
var FE_RU=[["Версии","От старых релизов до 26.x: чистый клиент, Fabric, Forge, NeoForge и Quilt."],
  ["Java","На Android Java 21 и 25 уже внутри приложения."],
  ["Моды","Поиск и установка с Modrinth и CurseForge. Обязательные зависимости скачиваются вместе с модом."],
  ["Сборки","Импорт и экспорт .mrpack, сборок CurseForge и Mobilix. У каждой сборки своя папка."],
  ["Игра с друзьями","По сети, без настройки роутера и проброса портов."],
  ["Вылеты","После вылета — объяснение причины и кнопка, которая исправляет частые случаи."],
  ["Управление","Кнопки можно двигать, растягивать и красить; комбинации и макросы на одной кнопке."],
  ["Оформление","Свои цветовые темы, скин по нику или из файла, вход через Ely.by."]];
var ST_RU={android:[["Скачайте APK","Нажмите «Скачать для Android» выше или откройте последний релиз на GitHub."],["Разрешите установку","Android спросит разрешение на установку из браузера или файлового менеджера. Разрешите один раз."],["Установите и откройте","Нажмите на скачанный файл, установите и запустите Mobilix."],["Выберите версию","Выберите версию игры и нажмите «Играть». При первом запуске докачаются файлы игры."]],
  win:[["Скачайте установщик","Нажмите «Скачать для Windows» выше или откройте последний релиз на GitHub."],["Запустите Setup","Установщик попросит права администратора: он ставит лаунчер в Program Files. SmartScreen может предупредить о новом приложении: «Подробнее», затем «Выполнить в любом случае»."],["Выберите компоненты","Отметьте лаунчер и, если нужна игра по сети, ZeroTier One."],["Играйте","Войдите (подойдёт и Ely.by) или играйте офлайн, выберите версию и нажмите «Играть»."]]};
var FAQ_RU=[["Есть ли версия для ПК?","Да. Это установщик .exe для Windows 10 и 11, кнопка «Скачать для Windows» вверху страницы всегда ведёт на последний релиз. Код лежит в репозитории GitHub • Windows."],
  ["Windows ругается на файл. Почему?","Новые сборки пока без платной подписи кода, поэтому SmartScreen или Defender могут показать предупреждение. Код открыт: если доверяете источнику, нажмите «Подробнее», затем «Выполнить в любом случае»."],
  ["Это бесплатно?","Да. Mobilix бесплатный и с открытым кодом. Для игры по сети нужна ваша собственная копия Minecraft Java Edition."],
  ["Какие телефоны подходят?","Android 9 и новее, процессор arm64 или arm32. Комфортно от 4 ГБ памяти, для модов лучше от 6 ГБ; на 32-битных телефонах тяжёлые моды будут работать плохо."],
  ["Это PojavLauncher?","Нет. У Mobilix собственный рантайм и код запуска, написанные отдельно."],
  ["Какие моды и загрузчики работают?","Fabric, Forge, NeoForge и Quilt. Тяжёлые моды и шейдеры зависят от телефона."],
  ["Игра вылетела. Что делать?","Откройте экран вылета и нажмите кнопку автопочинки. Если не помогло, отправьте лог в чат Telegram или создайте issue на GitHub."],
  ["Можно играть с друзьями?","Да, по сети. Откройте мир из лаунчера и отправьте приглашение."],
  ["Это безопасно?","Код открыт, сборки делает GitHub Actions, а APK приложен к каждому релизу."]];
var RUX={dl:"Скачать",latest:"последняя",none:"Релизов пока нет.",fail:"Не удалось загрузить версии. Посмотрите их на GitHub.",rel:"Открыть на GitHub",dls:" скачиваний"};

/* ---------- отрисовка ---------- */
function T(k){var d=lang==="en"?EN:RU;return d[k]!==undefined?d[k]:(EN[k]!==undefined&&lang==="en"?EN[k]:RU[k])}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function ui(k){return lang==="en"?EN[k]:RUX[k]}
$$("[data-i18n]").forEach(function(el){RU[el.getAttribute("data-i18n")]=el.textContent});
$$("[data-i18n-aria]").forEach(function(el){RU[el.getAttribute("data-i18n-aria")]=el.getAttribute("aria-label")});

var tabInst="android", tabChg="android";
function renderFeats(){
 var data=lang==="en"?EN.fe:FE_RU;
 $("#feats").innerHTML=data.map(function(f){return "<div><dt>"+esc(f[0])+"</dt><dd>"+esc(f[1])+"</dd></div>"}).join("");
}
function renderSteps(){
 var data=(lang==="en"?EN.st:ST_RU)[tabInst];
 $("#steps").innerHTML=data.map(function(s,i){return "<li><h3>"+esc(s[0])+"</h3><p>"+esc(s[1])+"</p></li>"}).join("");
}
function renderFaq(){
 var data=lang==="en"?EN.faq:FAQ_RU;
 $("#faqbox").innerHTML=data.map(function(q){return "<details><summary>"+esc(q[0])+'</summary><div class="body"><p>'+esc(q[1])+"</p></div></details>"}).join("");
}
function applyLang(){
 document.documentElement.lang=lang;
 $$("[data-i18n]").forEach(function(el){var v=T(el.getAttribute("data-i18n"));if(v!==undefined)el.textContent=v});
 $$("[data-i18n-aria]").forEach(function(el){el.setAttribute("aria-label",T(el.getAttribute("data-i18n-aria")))});
 $$(".lang button").forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-lang")===lang)});
 document.title=lang==="en"?"Mobilix: Minecraft Java launcher for Android and Windows":"Mobilix: лаунчер Minecraft Java для Android и Windows";
 renderFeats();renderSteps();renderFaq();renderDownloads();renderLog();
}
(function(){var b=document.getElementById("theme");if(!b)return;b.addEventListener("click",function(){var d=document.documentElement,n=d.dataset.theme==="dark"?"light":"dark";d.dataset.theme=n;try{localStorage.setItem("mx-theme",n)}catch(e){}var m=document.querySelector("meta[name=theme-color]");if(m)m.content=n==="dark"?"#0a0d0c":"#ffffff"})})();
$$(".lang button").forEach(function(b){b.addEventListener("click",function(){lang=b.getAttribute("data-lang");try{localStorage.setItem("mx-lang",lang)}catch(e){}applyLang()})});

/* вкладки */
function bindTabs(attr,cb){
 $$("["+attr+"]").forEach(function(b){b.addEventListener("click",function(){
  $$("["+attr+"]").forEach(function(x){x.setAttribute("aria-selected",x===b)});
  cb(b.getAttribute(attr));
 })});
}
bindTabs("data-tab",function(v){tabInst=v;renderSteps()});
bindTabs("data-chg",function(v){tabChg=v;renderLog()});

/* ОС */
var isWin=/Windows/i.test(navigator.userAgent);
if(isWin){document.body.classList.add("is-win");tabInst="win";tabChg="win";
 $$("[data-tab]").forEach(function(x){x.setAttribute("aria-selected",x.getAttribute("data-tab")==="win")});
 $$("[data-chg]").forEach(function(x){x.setAttribute("aria-selected",x.getAttribute("data-chg")==="win")})}

/* ---------- данные GitHub ---------- */
var rel={android:null,win:null}, stats=null, winTotal=0;
function getJson(u){return fetch(u,{headers:{Accept:"application/vnd.github+json"}}).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})}
function mb(n){return (n/1048576).toFixed(0)+" MB"}
function renderDownloads(){
 var a=rel.android&&rel.android[0];
 if(a){
  var apk=(a.assets||[]).filter(function(x){return /\.apk$/i.test(x.name)})[0];
  if(apk)$("#dl-android").href=apk.browser_download_url;
  $("#dl-android-info").textContent=(a.tag_name||a.name)+(apk?", "+mb(apk.size):"");
 }
 var w=rel.win&&rel.win.filter(function(r){return !r.draft&&(r.assets||[]).some(function(x){return /\.(exe|msi)$/i.test(x.name)})})[0];
 var btn=$("#dl-win");
 if(w){
  var ex=w.assets.filter(function(x){return /\.exe$/i.test(x.name)})[0]||w.assets.filter(function(x){return /\.(exe|msi)$/i.test(x.name)})[0];
  btn.href=ex.browser_download_url;
  $("#dl-win-info").textContent=(w.tag_name||w.name)+", "+mb(ex.size);
 }
 var c=$("#count");
 if(stats>0){c.hidden=false;c.textContent=stats.toLocaleString(lang==="en"?"en-US":"ru-RU")+ui("dls")}
}
function renderLog(){
 var list=rel[tabChg],box=$("#log");
 if(list===null){box.innerHTML='<p class="meta">'+esc(T("loading"))+"</p>";return}
 list=list.filter(function(r){return !r.draft});
 if(!list.length){box.innerHTML='<p class="meta">'+esc(ui("none"))+"</p>";return}
 box.innerHTML=list.slice(0,12).map(function(r,i){
  var d=new Date(r.published_at||r.created_at).toLocaleDateString(lang==="en"?"en-US":"ru-RU",{year:"numeric",month:"long",day:"numeric"});
  return "<details"+(i===0?" open":"")+"><summary><b class=\"ver\">"+esc(r.tag_name||r.name)+'</b><span class="date">'+esc(d)+'</span></summary><div class="body">'+notes(r.body||"",r.html_url)+"</div></details>";
 }).join("");
}
function notes(body,url){
 body=body.replace(/\r/g,"");
 var m=body.search(/^\s*RU:/m),en=body,ru="";
 if(m>=0){en=body.slice(0,m);ru=body.slice(m).replace(/^\s*RU:\s*/,"")}
 var part=(lang==="ru"&&ru)?ru:en;
 var lines=part.split("\n").map(function(l){return l.trim()}).filter(Boolean);
 var bul=/^([-*•·]|\d+[.)])\s+/;
 var items=lines.filter(function(l){return bul.test(l)}).map(function(l){return l.replace(bul,"")});
 var head=lines.filter(function(l){return !bul.test(l)&&!/^what'?s new:?$/i.test(l)});
 var fmt=function(t){return esc(t).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>")};
 var html=(items.length?"":head.map(function(t){return "<p>"+fmt(t)+"</p>"}).join(""))+(items.length?"<ul>"+items.map(function(t){return "<li>"+fmt(t)+"</li>"}).join("")+"</ul>":"");
 return html+'<p class="meta"><a href="'+esc(url)+'">'+esc(ui("rel"))+"</a></p>";
}

function load(){
 getJson("https://api.github.com/repos/"+AND+"/releases?per_page=20").then(function(r){
  rel.android=r;
  var t=0;r.forEach(function(x){(x.assets||[]).forEach(function(a){t+=a.download_count||0})});
  stats=t+(winTotal||0);renderDownloads();renderLog();
 }).catch(function(){
  fetch("https://raw.githubusercontent.com/Kumolix/Mobilix-Web/data/stats.json").then(function(r){if(!r.ok)throw 0;return r.json()}).catch(function(){return fetch("stats.json").then(function(r){return r.json()})}).then(function(j){
   rel.android=j.android&&j.android.releases||[];stats=(j.android&&j.android.downloads||0)+(j.win&&j.win.downloads||0);
   if(rel.win===null||!rel.win.length)rel.win=j.win&&j.win.releases||[];
   renderDownloads();renderLog();
  }).catch(function(){rel.android=[];$("#log").innerHTML='<p class="meta">'+esc(ui("fail"))+"</p>"});
 });
 getJson("https://api.github.com/repos/"+WIN+"/releases?per_page=20").then(function(r){rel.win=r;winTotal=0;r.forEach(function(x){(x.assets||[]).forEach(function(a){winTotal+=a.download_count||0})});if(stats!==null)stats+=winTotal;renderDownloads();renderLog()})
  .catch(function(){rel.win=null;renderLog()});
}
applyLang();load();
})();
