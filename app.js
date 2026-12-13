(function(){
"use strict";
var AND="Kumolix/Mobilix-Launcher-for-Minecraft", WIN="Kumolix/Mobilix-Launcher-PC";
var $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var lang="ru", store={};
try{lang=localStorage.getItem("mx-lang")||((navigator.language||"").slice(0,2)==="ru"?"ru":"en")}catch(e){lang=(navigator.language||"").slice(0,2)==="ru"?"ru":"en"}
if(lang!=="ru"&&lang!=="en")lang="en";

/* ---------- тексты ---------- */
var EN={
 nav_label:"Sections",nav_features:"Features",nav_platforms:"Platforms",nav_install:"Install",nav_changes:"What's new",nav_faq:"FAQ",
 h1:"Minecraft Java, wherever you are",
 lead:"Mobilix runs Minecraft Java on your phone without PojavLauncher, and on your Windows PC. Mods in two taps, modpacks, playing with friends over the network without touching your router.",
 dl_android:"Download for Android",dl_android_fallback:"APK from GitHub",dl_win:"Download for Windows",dl_win_soon:"Installer .exe",
 req:"Android 9 or newer, arm64 · Windows 10 and 11",
 feat_t:"What Mobilix can do",
 pl_t:"One launcher, two screens",pl_sub:"Both apps are out: the same style and habits, separate builds for your phone and your computer.",
 pl_a_st:"Available",pl_a_p:"Its own Java 21 and 25 launch, LWJGL and OpenGL on top of OpenGL ES, on-screen controls. Works on Android 9+ with an arm64 processor.",pl_a_btn:"Download APK",
 pl_w_st:"Available",pl_w_p:"The same Mobilix for your computer: an .exe installer, Fabric, Forge, NeoForge and Quilt, the Modrinth and CurseForge catalog, modpacks, your own themes and ZeroTier network play. Windows 10 and 11.",pl_w_btn:"Download .exe",
 theme_t:"Theme: light / dark",pc_t:"How it looks on a computer",pc1:"Home screen",pc2:"Versions: download, select, delete",pc3:"Modrinth and CurseForge catalog",pc4:"Your own themes",pc5:"Settings",sh_t:"How it looks on a phone",sh1:"Home screen",sh2:"Mod catalog",sh3:"Quick graphics settings",sh4:"Choosing a game version",
 inst_t:"How to install",chg_t:"What's new",loading:"Loading versions…",faq_t:"Questions and answers",
 f_all:"All Android versions",f_allw:"All Windows versions",f_bug:"Report a bug",f_priv:"Privacy",f_note:"Mobilix is not affiliated with Mojang or Microsoft. Minecraft is a trademark of Mojang AB.",
 fe:[["Own Java runtime","Java 21 and 25 ship inside the app. Nothing to install, no PojavLauncher."],
  ["Every version","From old releases to the newest 26.x: vanilla, Fabric, Forge, NeoForge and Quilt."],
  ["Mod catalog","Search Modrinth and CurseForge, install in two taps. Missing dependencies are downloaded for you."],
  ["Play with friends","Open your world to friends over the network. No router setup, no port forwarding."],
  ["Crash autofix","A crash comes with a plain explanation and a button that repairs the usual causes."],
  ["Modpacks","Import and export .mrpack, CurseForge and Mobilix packs. Every pack lives in its own folder with its own mods."],
  ["Themes and skins","Your own colour themes, a skin by nickname or from a file, Ely.by sign-in. The skin turns on in game as a resource pack."],
  ["Touch controls","Move, resize and recolor every button. Combos, toggles, your own layouts."],
  ["Macros","Record a swap, a quick bite or a shield block once and fire it from a single on-screen button."],
  ["Graphics presets","Switch render distance, shaders and resolution quickly, right before you play."]],
 st:{android:[["Download the APK","Open the Download for Android button above, or the latest release on GitHub."],["Allow installing","Android will ask to allow installs from your browser or file manager. Allow it once."],["Install and open","Tap the downloaded file, install, and start Mobilix."],["Pick a version","Choose a game version, tap Play. The first launch downloads the game files."]],
  win:[["Download the installer","Use the Download for Windows button above, or the latest release on GitHub."],["Run Setup","Setup asks for administrator rights because it installs to Program Files. SmartScreen may warn about a new app: choose More info, then Run anyway."],["Pick components","Tick the launcher and, if you want network play, ZeroTier One."],["Play","Sign in (Ely.by works too) or play offline, choose a version and press Play."]]},
 faq:[["Is there a Windows version?","Yes. It is an .exe installer for Windows 10 and 11, the Download for Windows button at the top always points at the latest release. The code lives in the GitHub • Windows repository."],
  ["Windows warns about the file. Why?","New builds are not signed with a paid code-signing certificate yet, so SmartScreen or Defender may show a warning. The code is public; choose More info, then Run anyway, if you trust the source."],
  ["Is it free?","Yes. Mobilix is free and open source. You need your own copy of Minecraft Java Edition to play online."],
  ["Which phones work?","Android 9 or newer with an arm64 processor and at least 4 GB of RAM. 6 GB and more is better for mods."],
  ["Is it PojavLauncher?","No. Mobilix has its own runtime and launch code, written separately."],
  ["Which mods and loaders work?","Fabric, Forge, NeoForge and Quilt. Heavy mods and shaders depend on your phone."],
  ["The game crashed. What now?","Open the crash screen and use the autofix button. If it does not help, send the log in the Telegram chat or open an issue on GitHub."],
  ["Can I play with friends?","Yes, over the network. Open the world from the launcher and share the invite."],
  ["Is it safe?","The code is public, builds are made by GitHub Actions, and the APK is attached to every release."]],
 dl:"Download",latest:"latest",none:"No releases yet.",fail:"Could not load versions. See them on GitHub.",
 rel:"Open on GitHub",dls:" downloads"
};
var RU={};
var FE_RU=[["Свой Java-рантайм","Java 21 и 25 лежат внутри приложения. Ничего ставить не нужно, PojavLauncher не требуется."],
  ["Любые версии","От старых релизов до новейших 26.x: чистый клиент, Fabric, Forge, NeoForge и Quilt."],
  ["Каталог модов","Поиск по Modrinth и CurseForge, установка в два касания. Недостающие зависимости докачиваются сами."],
  ["Игра с друзьями","Откройте мир друзьям по сети. Без настройки роутера и проброса портов."],
  ["Автопочинка вылетов","После вылета вы видите понятное объяснение и кнопку, которая чинит частые причины."],
  ["Сборки","Импорт и экспорт .mrpack, сборок CurseForge и Mobilix. Каждая сборка живёт в своей папке со своими модами."],
  ["Темы и скины","Свои цветовые темы, скин по нику или из файла, вход через Ely.by. Скин сам включается в игре как ресурспак."],
  ["Экранное управление","Двигайте, растягивайте и красьте любые кнопки. Комбинации, переключатели, свои раскладки."],
  ["Макросы","Запишите свап, быстрый перекус или блок щитом один раз и запускайте одной кнопкой на экране."],
  ["Пресеты графики","Дальность прорисовки, шейдеры и разрешение меняются за пару касаний перед игрой."]];
var ST_RU={android:[["Скачайте APK","Нажмите «Скачать для Android» выше или откройте последний релиз на GitHub."],["Разрешите установку","Android спросит разрешение на установку из браузера или файлового менеджера. Разрешите один раз."],["Установите и откройте","Нажмите на скачанный файл, установите и запустите Mobilix."],["Выберите версию","Выберите версию игры и нажмите «Играть». При первом запуске докачаются файлы игры."]],
  win:[["Скачайте установщик","Нажмите «Скачать для Windows» выше или откройте последний релиз на GitHub."],["Запустите Setup","Установщик попросит права администратора: он ставит лаунчер в Program Files. SmartScreen может предупредить о новом приложении: «Подробнее», затем «Выполнить в любом случае»."],["Выберите компоненты","Отметьте лаунчер и, если нужна игра по сети, ZeroTier One."],["Играйте","Войдите (подойдёт и Ely.by) или играйте офлайн, выберите версию и нажмите «Играть»."]]};
var FAQ_RU=[["Есть ли версия для ПК?","Да. Это установщик .exe для Windows 10 и 11, кнопка «Скачать для Windows» вверху страницы всегда ведёт на последний релиз. Код лежит в репозитории GitHub • Windows."],
  ["Windows ругается на файл. Почему?","Новые сборки пока без платной подписи кода, поэтому SmartScreen или Defender могут показать предупреждение. Код открыт: если доверяете источнику, нажмите «Подробнее», затем «Выполнить в любом случае»."],
  ["Это бесплатно?","Да. Mobilix бесплатный и с открытым кодом. Для игры по сети нужна ваша собственная копия Minecraft Java Edition."],
  ["Какие телефоны подходят?","Android 9 и новее, процессор arm64 и не меньше 4 ГБ памяти. Для модов лучше 6 ГБ и больше."],
  ["Это PojavLauncher?","Нет. У Mobilix собственный рантайм и код запуска, написанные отдельно."],
  ["Какие моды и загрузчики работают?","Fabric, Forge, NeoForge и Quilt. Тяжёлые моды и шейдеры зависят от телефона."],
  ["Игра вылетела. Что делать?","Откройте экран вылета и нажмите кнопку автопочинки. Если не помогло, отправьте лог в чат Telegram или создайте issue на GitHub."],
  ["Можно играть с друзьями?","Да, по сети. Откройте мир из лаунчера и отправьте приглашение."],
  ["Это безопасно?","Код открыт, сборки делает GitHub Actions, а APK приложен к каждому релизу."]];
var RUX={dl:"Скачать",latest:"последняя",none:"Релизов пока нет.",fail:"Не удалось загрузить версии. Посмотрите их на GitHub.",rel:"Открыть на GitHub",dls:" скачиваний"};

/* ---------- карточки возможностей ---------- */
var CH=function(a){return a.map(function(x){return '<i>'+x+'</i>'}).join("")};
var VIS={
 rt:'<div class="v v-rt"><div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"/><circle class="arc" cx="60" cy="60" r="50"/></svg><b>JVM</b></div><div class="jv"><span><u></u>Java 21</span><span><u></u>Java 25</span><em>built in</em></div></div>',
 ver:'<div class="v v-ver"><div class="mq"><div class="track">'+CH(["1.7.10","1.12.2","1.16.5","1.18.2","1.19.4","1.20.1","1.20.4","1.21.1","1.21.4","26.1","26.2"].concat(["1.7.10","1.12.2","1.16.5","1.18.2","1.19.4","1.20.1","1.20.4","1.21.1","1.21.4","26.1","26.2"]))+'</div></div><div class="ldr"><b>Fabric</b><b>Forge</b><b>NeoForge</b><b>Quilt</b></div></div>',
 cat:'<div class="v v-cat"><div class="row"><s style="--c:#34d399"></s><u></u><em class="go">Install</em></div><div class="row"><s style="--c:#60a5fa"></s><u class="m"></u><em>Install</em></div><div class="row"><s style="--c:#f59e0b"></s><u class="s"></u><em>Install</em></div></div>',
 friends:'<div class="v v-net"><svg viewBox="0 0 220 120"><g class="ln"><path d="M110 60 L36 24M110 60 L40 98M110 60 L186 30M110 60 L190 96"/></g><circle class="pulse" cx="110" cy="60" r="10"/><circle class="hub" cx="110" cy="60" r="9"/><circle class="nd" cx="36" cy="24" r="6"/><circle class="nd" cx="40" cy="98" r="6"/><circle class="nd" cx="186" cy="30" r="6"/><circle class="nd" cx="190" cy="96" r="6"/><circle class="pk" r="3"><animateMotion dur="2.4s" repeatCount="indefinite" path="M36 24 L110 60"/></circle><circle class="pk" r="3"><animateMotion dur="2.9s" repeatCount="indefinite" path="M110 60 L190 96"/></circle><circle class="pk" r="3"><animateMotion dur="3.3s" repeatCount="indefinite" path="M186 30 L110 60"/></circle></svg></div>',
 fix:'<div class="v v-fix"><p class="e">java.lang.OutOfMemoryError</p><p class="e">  at net.minecraft.client.main</p><p class="ok">✓ -Xmx 3072M</p><p class="ok">✓ <span class="cur"></span></p></div>',
 builds:'<div class="v v-pack"><div class="st1"><b>.mrpack</b><b>CurseForge</b><b>Mobilix</b></div><div class="arr"><span>⇣</span><span>⇡</span></div><div class="folder"><i></i><i></i><i></i><em>mods/</em></div></div>',
 themes:'<div class="v v-th"><div class="mini"><div class="mb"><i></i><i></i><i></i></div><div class="mc"><u></u><u class="s"></u><s></s></div></div><div class="sw"><i style="--c:#10b981"></i><i style="--c:#60a5fa"></i><i style="--c:#f472b6"></i><i style="--c:#f59e0b"></i><i style="--c:#a78bfa"></i></div></div>',
 controls:'<div class="v v-ctl"><div class="scr"><i class="a"></i><i class="b"></i><i class="c"></i><i class="d"></i><i class="e"></i><i class="f"></i></div></div>',
 macros:'<div class="v v-mac"><kbd>Q</kbd><b>→</b><kbd>F</kbd><b>→</b><kbd>3</kbd><b>→</b><kbd>R</kbd><em>▶</em></div>',
 gfx:'<div class="v v-gfx"><label><span>Render</span><i><u style="--w:72%"></u></i></label><label><span>Shaders</span><i class="tg"><u></u></i></label><label><span>Scale</span><i><u style="--w:46%"></u></i></label></div>'
};
var FEAT=[["rt",3,"A"],["ver",3,"AW"],["cat",2,"AW"],["friends",2,"AW"],["fix",2,"A"],["builds",3,"W"],["themes",3,"W"],["controls",2,"A"],["macros",2,"A"],["gfx",2,"A"]];

function numSvg(n){
 var P={1:["..k..",".kk..","..k..","..k..",".kkk."],2:[".kkk.","k...k","..kk.",".k...","kkkkk"],3:["kkkk.","....k",".kkk.","....k","kkkk."],4:["k..k.","k..k.","kkkkk","...k.","...k."]}[n];
 var s='<svg class="pxn" viewBox="0 0 5 5" width="30" height="30" aria-hidden="true" shape-rendering="crispEdges" fill="currentColor">';
 P.forEach(function(r,y){for(var x=0;x<5;x++)if(r.charAt(x)==="k")s+='<rect x="'+x+'" y="'+y+'" width="1" height="1"/>'});
 return s+"</svg>";
}

/* ---------- отрисовка ---------- */
function T(k){var d=lang==="en"?EN:RU;return d[k]!==undefined?d[k]:(EN[k]!==undefined&&lang==="en"?EN[k]:RU[k])}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function ui(k){return lang==="en"?EN[k]:RUX[k]}
$$("[data-i18n]").forEach(function(el){RU[el.getAttribute("data-i18n")]=el.textContent});
$$("[data-i18n-aria]").forEach(function(el){RU[el.getAttribute("data-i18n-aria")]=el.getAttribute("aria-label")});

var tabInst="android", tabChg="android";
function renderFeats(){
 var data=lang==="en"?EN.fe:FE_RU, box=$("#feats");
 box.innerHTML=FEAT.map(function(f,i){
  var bd=(f[2].indexOf("A")>=0?"<b>Android</b>":"")+(f[2].indexOf("W")>=0?"<b>Windows</b>":"");
  return '<article class="fc s'+f[1]+'" data-i="'+i+'">'+VIS[f[0]]+'<div class="fb">'+bd+'</div><h3>'+esc(data[i][0])+'</h3><p>'+esc(data[i][1])+'</p></article>';
 }).join("");
 $$(".fc",box).forEach(function(c){
  c.addEventListener("pointermove",function(e){var r=c.getBoundingClientRect();c.style.setProperty("--mx",(e.clientX-r.left)+"px");c.style.setProperty("--my",(e.clientY-r.top)+"px")});
 });
 if("IntersectionObserver" in window){
  var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.15});
  $$(".fc",box).forEach(function(c,i){c.style.setProperty("--d",(i%3)*70+"ms");io.observe(c)});
 }else $$(".fc",box).forEach(function(c){c.classList.add("in")});
}
function renderSteps(){
 var data=(lang==="en"?EN.st:ST_RU)[tabInst];
 $("#steps").innerHTML=data.map(function(s,i){return '<li><span class="sn">'+numSvg(i+1)+"</span><h3>"+esc(s[0])+"</h3><p>"+esc(s[1])+"</p></li>"}).join("");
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
 document.title=lang==="en"?"Mobilix: Minecraft Java on phone and PC":"Mobilix: Minecraft Java на телефоне и ПК";
 renderFeats();renderSteps();renderFaq();renderDownloads();renderLog();
}
(function(){var b=document.getElementById("theme");if(!b)return;b.addEventListener("click",function(){var d=document.documentElement,n=d.dataset.theme==="dark"?"light":"dark";d.dataset.theme=n;try{localStorage.setItem("mx-theme",n)}catch(e){}var m=document.querySelector("meta[name=theme-color]");if(m)m.content=n==="dark"?"#0a0d0c":"#f3f6f4"})})();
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
  if(apk)$("#dl-android").href=apk.browser_download_url,$("#pl-android").href=apk.browser_download_url;
  $("#dl-android-info").textContent=(a.tag_name||a.name)+(apk?", "+mb(apk.size):"");
 }
 var w=rel.win&&rel.win.filter(function(r){return !r.draft&&(r.assets||[]).some(function(x){return /\.(exe|msi)$/i.test(x.name)})})[0];
 var btn=$("#dl-win");
 if(w){
  var ex=w.assets.filter(function(x){return /\.exe$/i.test(x.name)})[0]||w.assets.filter(function(x){return /\.(exe|msi)$/i.test(x.name)})[0];
  btn.href=ex.browser_download_url;
  $("#dl-win-info").textContent=(w.tag_name||w.name)+", "+mb(ex.size);
  $("#pl-win").href=ex.browser_download_url;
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
