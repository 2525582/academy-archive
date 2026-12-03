/* ACADEMY ARCHIVE — Shiori & Ibara. Data verbatim from AFTERIMAGE characters[0],[1]. */
var characters = [
  {
    id: "001", name: "SHIORI", reading: "西園寺 詩織 / さいおんじ しおり", color: "#a83242", role: "THE PERFECTIONIST",
    quote: "「わたくしに不可能など、あるはずがありませんわ。」",
    appearance: "艶やかな髪と整った顔立ち。気品を感じさせる装いを好む。",
    personality: "高飛車でプライドが高い。負けず嫌いで完璧主義だが、努力を惜しまない。",
    background: "名家・西園寺家の令嬢として生まれる。幼い頃から礼儀作法や教養、あらゆる分野で一流であることを求められ、数え切れないほどの努力を重ねてきた。周囲からは生まれながらの完璧な令嬢と思われているが、その裏には誰にも見せない負けず嫌いな一面がある。",
    ability: "学業、芸術、礼儀作法、戦略的思考など、幅広い分野で高い能力を発揮する。特に観察力と分析力に優れ、相手の些細な変化や癖を見抜くことが得意。努力によって身につけた実力こそが最大の武器。",
    likes: "紅茶、読書、努力が報われる瞬間",
    dislikes: "妥協、無礼な態度、負けること",
    relationships: "華園棘薔薇とは互いを強く意識し合うライバル関係。自由奔放で掴みどころのない棘薔薇の言動に振り回されることが多く、顔を合わせれば口論になることもしばしば。しかし、その才能と実力は誰よりも認めており、絶対に負けたくない相手でもある。",
    image: "images/shiori.jpg",
    chips: ["THE PERFECTIONIST", "RECORD 001", "西園寺家 令嬢"]
  },
  {
    id: "002", name: "IBARA", reading: "華園 棘薔薇 / はなぞの いばら", color: "#8e354b", role: "THE ENIGMA",
    quote: "「ねえ、ボクのことをもっと知りたい？」",
    appearance: "金髪の長髪に、後頭部には大きな黒いリボン。黒い学ランを着用している。艶やかな黄金色の髪は腰近くまで伸び、華やかで中性的な美貌の持ち主。",
    personality: "自らの美しさに絶対的な自信を持つナルシスト。鏡を見ては自分の美貌に感嘆し、ことあるごとに独特の英語を交えて「Oh Beautiful!!!!」と叫ぶ。言動は大げさで芝居がかっているが、他人を見下しているわけではなく、美しいものや努力する人間には惜しみない称賛を送り、困っている人を放っておけない優しさも持ち合わせている。感情表現が豊かで、褒められると露骨に機嫌がよくなる。自由奔放で自分のペースを崩さず、特に詩織をからかうことが好き。",
    background: "17歳。誕生日は9月5日。身長173cm。\n\n華園家に生まれ、幼い頃から周囲の注目を集めてきた。後頭部の黒いリボンは亡き母の形見。女の子を望んでいた母に女の子のように育てられ、髪も長く伸ばすようになった。本人は髪を結ぶのが致命的に下手で、結び目はいつも歪み、少し動くだけで解けてしまう。人に結んでもらうと綺麗に仕上がるため内心とても感動しているが、素直に認めるのは少々悔しいらしい。別のリボンに変えるつもりは一切なく、何より大切な宝物として肌身離さず身につけている。容姿や振る舞いばかりを評価されることに飽き飽きしており、自分自身の価値は他人に決めさせないと考えている。表向きは気楽に過ごしているが、陰では自分の才能を磨き続けている。",
    ability: "優れた洞察力と直感を持ち、相手の心理や場の空気を読むことに長けている。発想力と応用力にも優れ、予想外の方法で問題を解決することが得意。特定の分野に縛られず、初めて挑戦することにも柔軟に対応できる。",
    likes: "甘いお菓子、綺麗なアクセサリー、気ままな時間、面白い人間、詩織をからかうこと。",
    dislikes: "束縛されること、退屈な時間、見た目だけで判断されること、自分の意思を無視されること。",
    relationships: "西園寺詩織とは互いに一歩も譲らないライバル関係。完璧主義で何事にも真剣な詩織を面白がり、わざと挑発することも多い。詩織の努力家な一面と実力を高く評価しており、誰よりも彼女の負けず嫌いな性格を理解している。",
    image: "images/ibara.jpg",
    chips: ["THE ENIGMA", "RECORD 002", "17歳 / 9月5日 / 173cm"]
  }
];
var viewedSet = new Set();
try { (JSON.parse(localStorage.getItem("academyArchiveViewedV1") || "[]")).forEach(function(id){ viewedSet.add(id); }); } catch(e) {}
var currentScreen = "entry";
var screenIds = { entry:"entryScreen", index:"indexScreen", profile:"profileScreen", relation:"relationScreen", quotes:"quotesScreen", gallery:"galleryScreen", world:"worldScreen", about:"aboutScreen" };

function $(id){ return document.getElementById(id); }
function updateSync(){
  var pct = Math.round(viewedSet.size / characters.length * 100);
  var label = "SYNC " + pct + "%";
  if($("syncLabel")) $("syncLabel").textContent = label;
  if($("menuSync")) $("menuSync").textContent = pct + "%";
  if($("aboutSync")) $("aboutSync").textContent = pct + "%";
  try { localStorage.setItem("academyArchiveViewedV1", JSON.stringify(Array.from(viewedSet))); } catch(e) {}
}
function updateClock(){
  var d = new Date(); var p = function(n){ return String(n).padStart(2,"0"); };
  if($("clock")) $("clock").textContent = p(d.getHours())+":"+p(d.getMinutes())+":"+p(d.getSeconds());
}
setInterval(updateClock, 1000); updateClock();

function activateScreen(name){
  Object.keys(screenIds).forEach(function(k){
    var el = $(screenIds[k]); if(!el) return;
    var on = (k === name);
    el.classList.toggle("is-active", on);
    el.setAttribute("aria-hidden", on ? "false" : "true");
  });
  currentScreen = name;
  window.scrollTo(0,0);
}
/* Diagonal wipe transition, then swap screen mid-wipe */
function wipeTo(name, color){
  var wipe = $("transitionWipe");
  wipe.style.background = color || "#0a0a0c";
  wipe.classList.remove("wipe-in","wipe-out","wipe-reverse");
  void wipe.offsetWidth;
  wipe.classList.add("wipe-in");
  setTimeout(function(){
    activateScreen(name);
    wipe.classList.remove("wipe-in"); void wipe.offsetWidth;
    wipe.classList.add("wipe-out");
    setTimeout(function(){ wipe.classList.remove("wipe-out"); }, 480);
  }, 480);
}
/* Black reverse wipe for returning */
function wipeBack(name){
  var wipe = $("transitionWipe");
  wipe.style.background = "#050506";
  wipe.classList.remove("wipe-in","wipe-out","wipe-reverse");
  void wipe.offsetWidth;
  wipe.classList.add("wipe-reverse");
  setTimeout(function(){
    activateScreen(name || "index");
    wipe.classList.remove("wipe-reverse"); void wipe.offsetWidth;
    wipe.classList.add("wipe-out");
    setTimeout(function(){ wipe.classList.remove("wipe-out"); }, 480);
  }, 480);
}
function showSplashThenProfile(c){
  var splash = $("splashOverlay");
  $("splashMeta").textContent = "RECORD / " + c.id + " — OPENING";
  $("splashName").textContent = c.name;
  $("splashName").style.color = "#fff";
  $("splashReading").textContent = c.reading + " — " + c.role;
  splash.style.background = "linear-gradient(115deg, " + c.color + " 0%, #0a0a0c 62%)";
  /* diagonal wipe in character color first */
  var wipe = $("transitionWipe");
  wipe.style.background = c.color;
  wipe.classList.remove("wipe-in","wipe-out","wipe-reverse"); void wipe.offsetWidth;
  wipe.classList.add("wipe-in");
  setTimeout(function(){
    wipe.classList.remove("wipe-in");
    splash.classList.add("show");
    setTimeout(function(){
      renderProfile(c);
      activateScreen("profile");
      splash.classList.remove("show");
      wipe.classList.add("wipe-out");
      setTimeout(function(){ wipe.classList.remove("wipe-out"); }, 480);
    }, 950);
  }, 460);
}
function openProfile(id){
  var c = characters.find(function(x){ return x.id === id; });
  if(!c) return;
  viewedSet.add(id); updateSync();
  showSplashThenProfile(c);
}
function renderProfile(c){
  $("profileSerial").textContent = "RECORD / " + c.id;
  $("profilePortrait").innerHTML = '<img src="' + c.image + '" alt="' + c.reading + '">';
  $("profilePortrait").style.borderColor = c.color;
  $("profileStamp").textContent = "A—" + c.id;
  $("profileStamp").style.background = c.color;
  $("profileReading").textContent = "READING / " + c.reading;
  $("profileName").innerHTML = c.name;
  $("profileName").style.color = "#fff";
  $("profileTheme").innerHTML = '<span class="theme-dot" style="background:' + c.color + '"></span> THEME — ' + c.color.toUpperCase() + ' / ' + c.role;
  $("profileQuote").textContent = c.quote;
  $("profileQuote").style.borderColor = c.color;
  $("profileTags").innerHTML = c.chips.map(function(t){ return '<span class="chip">' + t + '</span>'; }).join("");
  var fields = [
    ["外見", c.appearance],["性格", c.personality],["背景", c.background],["能力", c.ability],
    ["好き", c.likes],["苦手", c.dislikes],["関係", c.relationships]
  ];
  if(c.id === "002"){ fields.splice(2,0,["プロフィール","17歳。誕生日は9月5日。身長173cm。一人称はボク。"]); }
  $("detailGrid").innerHTML = fields.map(function(f){
    var body = f[1].split("\n\n").map(function(p){ return "<p>"+p+"</p>"; }).join("");
    return '<div class="detail-cell"><h3 style="border-color:'+c.color+'">'+f[0]+'</h3>'+body+'</div>';
  }).join("");
  $("profileFooter").textContent = "RECORD " + c.id + " — " + c.name;
}
/* Build index cards */
$("characterGrid").innerHTML = characters.map(function(c){
  return '<button class="char-card" data-open="'+c.id+'" style="--c:'+c.color+'">'
    + '<span class="card-no">RECORD / '+c.id+' — STUDENT FILE</span>'
    + '<span class="card-img"><img src="'+c.image+'" alt="'+c.reading+'"></span>'
    + '<span class="card-name-en">'+c.name+'</span>'
    + '<span class="card-name-jp">'+c.reading+'</span>'
    + '<span class="card-role">'+c.role+'</span>'
    + '<span class="card-quote">'+c.quote+'</span>'
    + '<span class="card-open">OPEN RECORD →</span></button>';
}).join("");
$("quotesList").innerHTML = characters.map(function(c){
  return '<article class="quote-card" style="--c:'+c.color+'"><p class="quote-text">'+c.quote+'</p><p class="quote-who"><b>'+c.name+'</b> — '+c.reading+' / '+c.role+'</p><button class="quote-open" data-open="'+c.id+'">記録を開く →</button></article>';
}).join("");
$("galleryGrid").innerHTML = characters.map(function(c){
  return '<button class="gallery-card" data-open="'+c.id+'" style="--c:'+c.color+'"><img src="'+c.image+'" alt="'+c.reading+'"><span>FRAME '+c.id+' — '+c.name+' / '+c.reading+'</span></button>';
}).join("");
$("relationShiori").textContent = characters[0].relationships;
$("relationIbara").textContent = characters[1].relationships;

/* Delegated open buttons */
document.addEventListener("click", function(e){
  var t = e.target.closest("[data-open]");
  if(t){ openProfile(t.getAttribute("data-open")); }
});
$("enterButton").addEventListener("click", function(){ wipeTo("index", "#141416"); });
$("backButton").addEventListener("click", function(){ wipeBack("index"); });
document.querySelector("[data-home]").addEventListener("click", function(e){ e.preventDefault(); wipeBack("entry"); });
$("resetViewed").addEventListener("click", function(){ viewedSet.clear(); updateSync(); });

/* Menu */
var menu = $("menuOverlay");
$("menuTrigger").addEventListener("click", function(){ menu.classList.add("show"); menu.setAttribute("aria-hidden","false"); });
$("menuClose").addEventListener("click", function(){ menu.classList.remove("show"); menu.setAttribute("aria-hidden","true"); });
menu.querySelectorAll("[data-nav]").forEach(function(btn){
  btn.addEventListener("click", function(){
    menu.classList.remove("show"); menu.setAttribute("aria-hidden","true");
    var target = btn.getAttribute("data-nav");
    if(target !== currentScreen) wipeTo(target, "#141416");
  });
});
updateSync();

/* Intro loading */
(function(){
  var pct = 0; var fill = $("introBarFill"); var label = $("introPct"); var overlay = $("introOverlay");
  var timer = setInterval(function(){
    pct = Math.min(100, pct + Math.ceil(Math.random()*14));
    if(fill) fill.style.width = pct + "%";
    if(label) label.textContent = pct + "%";
    if(pct >= 100){ clearInterval(timer); setTimeout(function(){ overlay.classList.add("done"); setTimeout(function(){ overlay.style.display="none"; }, 650); }, 250); }
  }, 110);
})();
