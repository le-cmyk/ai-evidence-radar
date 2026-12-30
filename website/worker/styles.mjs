export const styles = `
:root {
  color-scheme: light;
  --ink: #192f3a; --sub: #4c626c; --nav: #16323f; --link: #075c50;
  --accent: #146c5d; --line: #cbd8d8; --bg: #f4f7f6; --white: #fff;
  font-family: system-ui, sans-serif; font-size: 100%; color: var(--ink);
  background: var(--bg); line-height: 1.65;
}
* { box-sizing: border-box; }
body { margin: 0; }
a { color: var(--link); text-underline-offset: .18em; }
a:focus-visible, button:focus-visible, input:focus-visible, select:focus-visible { outline: 3px solid #c06607; outline-offset: 3px; }
.wrap { width: min(1180px, 92%); margin: auto; }
.skip { position: absolute; left: -10000px; }
.skip:focus { left: 1rem; top: 1rem; background: white; padding: 1rem; z-index: 9; }
header, footer { background: var(--nav); color: white; }
header .wrap, nav, footer .wrap { display: flex; flex-wrap: wrap; align-items: center; gap: 1.1rem; justify-content: space-between; padding: .8rem 0; }
header a, footer a { color: white; text-decoration: none; }
nav { padding: 0; justify-content: flex-start; gap: 1.2rem; }
nav a { font-size: .95rem; }
nav a[aria-current] { color: #a6eecb; text-decoration: underline; text-underline-offset: .4em; }
.brand { font-weight: 800; font-size: 1.25rem; letter-spacing: -.035em; }
.brand i { display: inline-grid; width: 1.2rem; height: 1.2rem; margin-right: .55rem; vertical-align: -.06em; border: 2px solid #a6eecb; border-radius: 50%; place-items: center; }
.brand i:after { content: ''; width: .36rem; height: .36rem; border: 2px solid #a6eecb; border-radius: 50%; }
main { min-height: 75vh; } footer .wrap { padding: 1.4rem 0; }
h1,h2,h3 { line-height: 1.17; margin: 0 0 .7em; letter-spacing: -.025em; }
h1,h2 { font-family: Georgia, serif; font-weight: 500; }
h1 { font-size: clamp(2.4rem, 5.4vw, 4.6rem); max-width: 23ch; }
h2 { font-size: clamp(1.75rem, 2.6vw, 2.45rem); }
h3 { font-size: 1.22rem; }
p { margin: 0 0 1em; }
.hero { padding: clamp(2rem, 5vw, 4.2rem) 0; background: #e6f0eb; border-bottom: 1px solid var(--line); }
.hero p { max-width: 70ch; font-size: 1.18rem; color: #3e5962; margin-bottom: 0; }
.hero.layout .wrap { display: grid; grid-template-columns: 1.6fr 1fr; gap: 3rem; align-items: start; }
.flag { color: var(--accent); text-transform: uppercase; font-size: .82rem; font-weight: 750; letter-spacing: .09em; margin-bottom: .85rem; }
.feature { background: var(--nav); color: white; padding: 1.4rem; border-top: 4px solid #72c9a6; }
.feature .flag, .feature a { color: #a6eecb; }
.feature p { color: white; font-size: 1rem; margin-bottom: 1em; }
.content { padding: 2.25rem 0; }
section { margin: 0 0 2.4rem; scroll-margin-top: 1rem; }
section:last-child { margin-bottom: 0; }
.cards { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem; }
.card { background: white; padding: 1.2rem; border: 1px solid var(--line); border-top: 3px solid var(--accent); display: flex; flex-direction: column; }
.card h3 a { color: var(--ink); }
.card p { color: var(--sub); }
.card small { margin-top: auto; }
.filters { background: #e3ece8; display: flex; flex-wrap: wrap; align-items: end; gap: .75rem; padding: 1rem; border: 1px solid var(--line); }
.filters label { min-width: 8rem; flex: 1 0 9rem; display: grid; gap: .3rem; font-size: .9rem; font-weight: 650; }
.filters label:first-child { flex-basis: 15rem; }
input, select, button { font: inherit; border-radius: 3px; padding: .6rem; border: 1px solid #77958f; min-height: 2.8rem; max-width: 100%; background: white; color: var(--ink); }
button { background: var(--accent); color: white; cursor: pointer; border-color: var(--accent); }
.meta, small { color: var(--sub); font-size: .88rem; }
.result-count { margin: .7rem 0 1.25rem; }
.record { padding: 1.15rem 0; border-top: 1px solid var(--line); }
.record h3, .record p { margin: .35rem 0; }
.reader { display: grid; grid-template-columns: minmax(0, 3fr) minmax(14rem, 1fr); gap: 2.75rem; align-items: start; }
.reader article { min-width: 0; }
.reader article p { max-width: 76ch; }
aside.toc { background: white; border: 1px solid var(--line); padding: 1.15rem; position: sticky; top: 1rem; }
.toc ul { margin: .5rem 0 0; padding-left: 1.15rem; }
.toc li { margin: .5rem 0; }
.comparison { display: grid; grid-template-columns: 1fr 1fr; border: 1px solid var(--line); background: white; margin: 0; }
.comparison div { padding: 1.2rem; }
.comparison div + div { border-left: 1px solid var(--line); }
dt { font-weight: 750; color: var(--accent); } dd { margin: .4rem 0 0; }
.scroll { overflow-x: auto; max-width: 100%; border: 1px solid var(--line); }
table { width: 100%; border-collapse: collapse; background: white; font-size: .96rem; }
th,td { border-bottom: 1px solid var(--line); padding: .8rem; vertical-align: top; text-align: left; }
th { background: #e3ece8; } tr:last-child td { border-bottom: 0; }
.source { display: inline-block; color: var(--sub); font-size: .89rem; }
.sources { padding: 0; list-style: none; margin: .5rem 0 0; }
.sources li { margin-bottom: .5rem; }
.callout { padding: 1.2rem; background: #e3ece8; border-left: 4px solid var(--accent); }
.note { padding: 1.25rem; background: white; border: 1px solid var(--line); }
@media (max-width: 820px) {
  .hero.layout .wrap, .reader { grid-template-columns: 1fr; gap: 1.3rem; }
  .cards { grid-template-columns: repeat(2, minmax(0,1fr)); }
  .toc { grid-row: 1; } aside.toc { position: static; }
  header .wrap { gap: .4rem; } nav { gap: .7rem 1rem; }
}
@media (max-width: 540px) {
  .wrap { width: 91%; } .cards, .comparison { grid-template-columns: 1fr; }
  .comparison div + div { border-left: none; border-top: 1px solid var(--line); }
  .filters label { flex-basis: 100%; }
  .scroll table { min-width: 35rem; } .content { padding: 1.5rem 0; }
}
:root{--ink:#172e32;--bg:#fcf9ef;--accent:#11685b;--line:#d6d5c8;--head:76px;font-family:"Trebuchet MS",system-ui,sans-serif}
[hidden]{display:none!important}
header{height:var(--head);display:flex;align-items:center;gap:18px;padding:0 3vw;background:var(--bg);position:sticky;top:0;z-index:5;box-shadow:0 2px 6px #19393322}
header a,header button{color:var(--ink);display:flex;align-items:center;gap:9px;font-weight:650}
.brand{font-size:clamp(18px,1.6vw,25px);letter-spacing:-.06em;white-space:nowrap;margin-right:auto}
.brand b{width:36px;aspect-ratio:1;border:3px solid;border-radius:50%;background:conic-gradient(transparent 10%,#ff663d 10% 27%,transparent 27%),radial-gradient(circle,#172e32 13%,transparent 14% 36%,#172e32 37% 45%,transparent 46%)}
nav{padding:0;gap:4px;flex-wrap:nowrap;margin:auto}
nav a,.find,#theme{padding:10px 16px;border-radius:40px}
nav a.active{background:#ffdfc7;color:#9e3513}
.find{border:1px solid #cccbbf;font-size:14px;font-weight:500;min-width:215px;background:#ffffff80}
kbd{margin-left:auto;border:1px solid var(--line);border-radius:5px;padding:0 6px}
#theme{padding:10px;background:none;border:0}
main:focus{outline:none}
main:has(#ocean)~footer{display:none}
#ocean{position:relative;overflow:hidden;height:calc(100dvh - var(--head));background:#75d8d2;touch-action:none;user-select:none;cursor:grab}
#ocean:active{cursor:grabbing}
#chart,#chart a,#chart img{position:absolute}
#chart img{width:100%;height:100%;pointer-events:none}
#chart a,.zoom,#random{border:2px solid #182c30;background:#fffbed;color:#182c30;box-shadow:0 3px #182c30,0 6px 12px #16363840;border-radius:35px}
#chart a,#random{display:flex;align-items:center;justify-content:center;gap:10px;font-weight:800;text-decoration:none;padding:7px 16px;letter-spacing:-.03em;white-space:nowrap}
#chart a{transform:translate(-50%,-50%);font-size:clamp(15px,1.3vw,21px)}
#chart a span{font-size:24px;line-height:1}
#chart i{background:var(--dot);border-radius:50%;width:14px;height:14px;border:1.6px solid}
.zoom,#random{position:fixed;bottom:calc(28px + env(safe-area-inset-bottom))}
#random{left:50%;transform:translateX(-50%);background:#ff794b;padding:12px 24px;font-size:17px}
#random svg{transform:rotate(-15deg);stroke-width:2.6}
.zoom{right:25px;border-radius:18px;overflow:hidden}
.zoom button{display:grid;place-items:center;background:none;border:none;color:inherit;padding:0;font:24px system-ui;width:46px;min-height:45px}
.zoom button+button{border-top:1px solid #ccc}
@media(hover:hover){#chart a:hover,#random:hover,.zoom button:hover{background:#ffdf9a;translate:0 -3px}.row:hover{background:#f9ecd6}}
@media(prefers-reduced-motion:no-preference){#chart a,#random,.row{transition:.18s}main{animation:appear .24s ease-out}@keyframes appear{from{opacity:.55}}#bars div{transition:height .25s}}
h1,h2{font-family:Georgia,serif;font-weight:500;letter-spacing:-.045em;line-height:1.08}
.hero{background:#f3ecd9}
.hero .wrap,.content{max-width:1060px}
.content:has(>.row),.content:has(#list),.content:has(>article){max-width:780px}
.row{display:grid;position:relative;border-bottom:1px solid var(--line);padding:19px 36px 19px 5px;text-decoration:none;color:var(--sub)}
.row strong{font-size:1.25rem;color:var(--ink)}
.row span{position:absolute;right:9px;top:35%;font-size:22px}
.links,.tools{display:flex;flex-wrap:wrap;gap:12px;margin:18px 0}
.tools button,#player button{display:flex;gap:6px;align-items:center;border-radius:30px;font-weight:bold}
#query{width:100%;padding:16px;border-radius:16px}
article{font-size:1.1rem;line-height:1.75;overflow-wrap:anywhere}
article h2,.lab h2{font-size:clamp(29px,3vw,41px)}
.lab{padding:clamp(18px,4vw,36px);background:#143f40;color:#fffbed;border-radius:22px;margin-top:24px}
.lab h2,.lab p,.lab strong{color:inherit;margin:10px 0}
.lab small,.lab strong{color:#ffb185}
.lab label{display:block;color:white;margin-top:12px}
.lab output{float:right}
.lab input{width:100%;padding:0;min-height:34px;accent-color:#ff9467;display:block}
.lab strong{font-size:1.5rem}
#bars{height:100px;display:flex;gap:6px;align-items:end;margin:18px 0}
#bars:empty{display:none}
#bars div{flex:1;background:#81d8b8;border-radius:6px 6px 0 0}
summary{cursor:pointer;font-weight:bold;padding:14px 0;border-top:1px solid var(--line)}
pre{overflow:auto;background:#ede9dc;padding:15px;font-size:.88rem}
#player{position:fixed;bottom:12px;left:50%;transform:translateX(-50%);z-index:8;width:min(460px,96%);padding:14px 18px;background:#142e32;color:white;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;border-radius:20px;font-size:14px}
#player details,#caption,#seek{width:100%}
#player summary{padding:0;border:none}
#player details div{max-height:30vh;overflow:auto}
#player details button{text-align:left}
#caption{white-space:nowrap;text-overflow:ellipsis;overflow:hidden}
body:has(#player:not([hidden])) footer{padding-bottom:180px}
body:has(#player:not([hidden])) #random{bottom:190px}

.dark #chart img{filter:invert(1) hue-rotate(186deg) brightness(.65)}

.dark main:not(:has(#ocean)),.dark header,.dark footer{background:var(--bg);filter:invert(.91) hue-rotate(174deg)}
.dark footer a,.dark footer span{color:var(--ink)}
.dark{background:#12232a}
@media(max-width:980px){.find span,kbd{display:none}.find{min-width:auto;padding:10px}header{gap:6px}nav a{padding:9px}}
@media(max-width:720px){
 :root{--head:106px}
 header{height:var(--head);padding:0 14px 48px;gap:0}
 .brand b{width:30px}.brand{font-size:19px}
 nav{position:absolute;bottom:5px;left:0;width:100%;justify-content:center;gap:5px}
 nav a{font-size:14px;gap:6px;padding:9px 13px}
 nav svg{width:17px}
 .zoom{right:12px;bottom:16px;display:flex}
 .zoom button{width:37px}.zoom button+button{border:0;border-left:1px solid #ccc}
 #random{left:12px;bottom:16px;transform:none;font-size:14px;padding:9px 15px}
 .tools{gap:6px}.tools button{font-size:14px}
 .reader .toc{grid-row:auto}
}
:target{scroll-margin-top:calc(var(--head) + 10px)}
:root{--ink:#17283b;--bg:#f9f8f4;--accent:#1853cb;--link:#174bad;--head:72px;--paper:#fffefa;--lift:0 10px 34px #122e501f,0 2px 6px #19314d14;font-family:Inter,system-ui,sans-serif}
header{background:#fffeFAf5;box-shadow:none;border-bottom:1px solid #142b4112}
.brand b{border:none;background:repeating-radial-gradient(circle at center,#254de2 0 3px,transparent 3px 6px);clip-path:polygon(0 0,100% 0,50% 50%,100% 28%,100% 100%,0 100%)}
nav a,.find{font-size:14px;letter-spacing:-.02em}
nav a.active{background:#e7edff;color:#214bcc}
nav a:hover,#theme:hover,.find:hover{background:#edf1fb}
body:has(#ocean) header{position:fixed;inset:16px 22px auto;pointer-events:none;background:none;border:0;height:54px;padding:0;gap:8px}
body:has(#ocean) header>*{pointer-events:auto;background:var(--paper);border:0;box-shadow:var(--lift);border-radius:40px}
body:has(#ocean) .brand{height:54px;padding:0 19px 0 12px;font-size:19px}
body:has(#ocean) nav{padding:5px}
body:has(#ocean) .find,body:has(#ocean) #theme{height:48px}
body:has(#ocean) #theme{width:48px;justify-content:center}
#ocean{height:100dvh;background:#59c7d6}
#chart{width:100%;height:100%}
.rendered #chart{pointer-events:none;inset:0}
.rendered #chart img{display:none}
#chart a{pointer-events:auto;border:1px solid #ffffffbd;box-shadow:0 3px 11px #17354340;background:#fffefaF5;font-weight:670;font-size:14px;gap:8px;padding:8px 13px;color:#142942;line-height:1.45;min-height:40px}
#chart a span{font-size:18px;color:#647182}
#chart a:hover,#chart a:focus-visible{background:#173359;color:white;translate:0 -3px}
#chart i{border:0;width:10px;height:10px;box-shadow:inset 0 0 0 1px #192b3a19}
#dock,.zoom,#random,.flightpad{position:fixed;bottom:max(24px,env(safe-area-inset-bottom));display:flex;align-items:center;padding:5px;gap:4px;background:var(--paper);border:0;border-radius:32px;box-shadow:var(--lift);z-index:2}
#dock,.flightpad{left:50%;transform:translateX(-50%)}
#dock button,.step button,#close,.flightpad button,.zoom button{font-size:14px;font-weight:650;letter-spacing:-.02em;color:var(--ink);background:transparent;border:0;border-radius:32px;padding:10px 17px;white-space:nowrap;min-height:44px}
#dock button:hover,.flightpad button:hover,.zoom button:hover,.step button:hover,#close:hover{background:#e9eefa;translate:none}
#dock #guide,.step #next{background:#1b47df;color:white}
#dock button span{font-size:18px;line-height:1;margin-right:5px}
#dock #guide:hover,.step #next:hover{background:#1333a8}
#random{left:24px;transform:none;padding:14px 18px;font-size:14px;font-weight:650;bottom:26px}
#random:hover{background:#fff}
.zoom{right:22px;flex-direction:column;border-radius:32px}
.zoom button{width:42px;padding:0;font-size:22px}
.flightpad,.chosen~#dock,.chosen~#random,.chosen~.zoom,.flying~#dock #guide,.flying~#dock #mode,.flying~#random{display:none}
.flying .flightpad{display:flex;bottom:96px;touch-action:none}
.flightpad small{margin:0 8px}
.flightpad button{background:#edf1fb;font-size:20px;user-select:none;touch-action:none}
.flightpad button:active{background:#bbd1ff}
#panel{position:fixed;top:94px;left:24px;bottom:auto;width:min(404px,43vw);max-height:calc(100dvh - 118px);overflow:auto;border-radius:28px;padding:29px;background:var(--paper);box-shadow:var(--lift);overscroll-behavior:contain}
#close{position:absolute;right:13px;top:12px;background:#eff1f4;font-size:23px;padding:0;width:44px}
.eyebrow,.onward small,.flag{font:700 11px/1.5 system-ui;text-transform:uppercase;letter-spacing:.14em;color:#2049cb}
.isle{margin:0}
.isle h2{margin:24px 0 12px;font-size:35px;line-height:1.05}
.isle p{font-size:15px;line-height:1.55;color:#526174}
.isle .row{font-size:13px;padding:14px 20px 14px 0;border-top:1px solid #e1e4eb;border-bottom:none}
.isle small{display:none}
.isle strong{font-size:17px}
.row:hover{background:#edf2ff}
.isle summary{font-size:13px;color:#526174}
.step{display:flex;justify-content:space-between;margin-top:12px}
.step button:first-child{background:#eff1f4}
.trail{max-width:1060px;width:92%;margin:24px auto 0;color:#586476;font-size:14px}
.trail a{font-weight:bold;text-decoration:none}
.trail span{margin:0 10px;color:#afb5bc}
.hero{background:none;border:0;padding:24px 0}
.hero h1{font-size:clamp(38px,5.6vw,78px);letter-spacing:-.06em;max-width:21ch;margin:12px 0}
.hero p{line-height:1.6;color:#415269}
.content{padding-top:12px}
.tools{margin:0 0 22px}
.tools button{background:#e7ecf6;color:#1c3e75;border:none;font-size:14px;padding:10px 16px}
.tools button:first-child{color:white;background:#1a48dc}
.lab{background:#152a49;color:white;border-radius:26px}
.lab small,.lab strong{color:#abd2ff}
.lab input,#seek{accent-color:#72aeff}
#bars div{background:#77b2ff}
.onward{display:block;background:#e6eeff;padding:24px;border-radius:20px;text-decoration:none;font:32px Georgia;margin:30px 0 16px}
aside.toc{top:92px;border-radius:20px;max-height:calc(100dvh - 115px);overflow:auto}
.toc a{text-decoration:none}
.loading:before{content:'';position:fixed;top:0;left:0;height:4px;background:#2254e9;width:70%;z-index:99}
.dark #ocean canvas{filter:brightness(.65) saturate(.86)}
.dark #dock,.dark #panel,.dark #chart a,.dark .zoom,.dark #random{filter:invert(.92) hue-rotate(180deg)}
body:has(#player:not([hidden])) #dock{bottom:180px}
@media(min-width:751px) and (max-width:1040px){
body:has(#ocean) .find{min-width:auto;width:48px;padding:12px}
body:has(#ocean) .find span,kbd{display:none}
body:has(#ocean) nav a{padding:10px}
}
@media(max-width:750px){
:root{--head:106px}
header{flex-wrap:wrap}
body:has(#ocean) header{inset:12px 12px auto;flex-wrap:nowrap;gap:6px}
body:has(#ocean) .brand{height:44px;font-size:16px;padding:0 13px 0 9px;gap:6px}
body:has(#ocean) .brand b{width:28px}
body:has(#ocean) .find,body:has(#ocean) #theme{width:43px;height:43px;min-width:0}
body:has(#ocean) nav{position:fixed;bottom:calc(12px + env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);width:max-content}
body:has(.chosen) nav,body:has(.flying) nav{display:none}
#chart a{font-size:12px;padding:7px 10px;gap:5px;min-height:38px}
#chart a span{display:none}
#dock{bottom:calc(80px + env(safe-area-inset-bottom));width:max-content}
#dock button{font-size:13px;padding:9px 11px}
#dock button span{display:none}
#random{top:78px;bottom:auto;left:12px;padding:11px 14px;font-size:12px}
.zoom{bottom:155px;right:10px}
.zoom button{width:34px;min-height:38px}
#panel{top:auto;bottom:0;left:0;width:100%;max-height:51dvh;padding:23px 22px calc(18px + env(safe-area-inset-bottom));border-radius:26px 26px 0 0}
.isle h2{font-size:29px;margin:17px 0 8px}
.isle p{font-size:14px;margin:8px 0 12px}
.flightpad small{display:none}
.flying~#dock{bottom:16px}
#player{bottom:0}
body:has(#player:not([hidden])) nav{display:none}
body:has(#player:not([hidden])) #panel{bottom:166px;max-height:42dvh}
}
@media(prefers-reduced-motion:no-preference){#panel{animation:land .36s ease-out}@keyframes land{from{opacity:0;translate:0 22px}}}
.chapters{border-radius:24px;border:0;background:#e7ecf6;color:#1c3e75;font-size:14px;padding:10px;width:117px;font-weight:650}
body:has(article) header:after{content:'';position:absolute;bottom:0;left:0;height:3px;width:var(--reading);background:#2851f5}
.isle .visited span{font-size:15px;color:#0a7551}
#ocean canvas{display:block}
#ocean.rendered:not(.chosen):not(.flying):after{content:'';position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 45%,transparent 55%,#17699524)}
body:has(.flat.chosen) #chart a{display:none}
#dock button,#random,.step button{font-family:system-ui,sans-serif}
@media(max-width:750px){
 .tools{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}
 .tools button,.chapters{justify-content:center;text-align:center;width:100%}
 .zoom{right:7px;top:78px;bottom:auto;flex-direction:row;gap:0;padding:2px}
 .zoom button{font-size:19px;width:36px}
 #chart a{min-height:36px;font-size:13px}
 .flightpad button{font:700 20px system-ui}
 .flying~.zoom{display:none}
}
@media(max-height:710px) and (max-width:750px){
 .zoom,#random{display:none}
 #dock{bottom:68px;padding:3px}
 #dock button{min-height:37px;padding:8px 10px}
 body:has(#ocean) nav{bottom:6px;padding:3px}
}
#ocean:not(.rendered):not(.flat) #chart img{opacity:.08}
#ocean:not(.rendered):not(.flat) #chart a{opacity:.8}
.flat #chart img{transition:opacity .2s}
#panel .isle .row{padding-right:25px}
@media(min-width:751px) and (max-width:920px){
body:has(#ocean) nav a{font-size:12px;padding:8px;gap:4px}
body:has(#ocean) .brand{font-size:16px}
}
#regions{position:fixed;left:22px;bottom:24px;padding:5px;border-radius:32px;background:var(--paper);box-shadow:var(--lift);display:flex;align-items:center;gap:3px;z-index:3}
#regions a{padding:10px 15px;border-radius:28px;text-decoration:none;font-size:14px;font-weight:650;color:#25344a}
#regions a[aria-current]{background:#182f4c;color:white}
#regions a:hover{background:#dce7ff;color:#193e90}
#random{display:none}
.chosen~#regions,.flying~#regions,#pins{display:none}
.rendered.chosen #pins{display:block;position:absolute;inset:0;pointer-events:none;z-index:1}
#pins button{position:absolute;transform:translate(-50%,-50%);border:2px solid #fff;box-shadow:0 3px 14px #0c2e5e45;background:var(--paper);border-radius:30px;font:650 13px system-ui;min-height:38px;white-space:nowrap;pointer-events:auto;color:#10243f;transition:background .15s}
#pins button[aria-pressed=true],.phases button[aria-pressed=true]{background:#1646d8;color:white}
#pins button:after{content:'';position:absolute;left:calc(50% - 3px);bottom:-12px;height:7px;width:7px;border-radius:100%;background:currentColor;border:2px solid white}
#panel{z-index:4}
#panel h2{font-size:30px;margin:17px 0}
#panel h3{margin:21px 0 12px;font-size:17px}
.phases{display:flex;gap:4px;padding:4px;border-radius:16px;background:#e8edf5}
.phases button{flex:1;padding:8px 4px;line-height:1.15;letter-spacing:-.02em;color:#1c314e;background:none;border:0;border-radius:12px;font-size:13px;font-weight:650;min-height:40px}
.exhibit p{margin:15px 0;font-size:16px;line-height:1.52;color:#24374f}
.isle .exhibit p{min-height:74px}
.dial{background:#112e50;border-radius:18px;padding:17px;color:#fff}
.dial label,.dial strong,.dial small{display:block;color:inherit;font-weight:550;font-size:14px;line-height:1.4}
.dial output{float:right;color:#a9eaff;font-weight:700}
.dial input{display:block;width:100%;padding:0;accent-color:#70ddd3;margin:2px 0}
.dial strong{font-size:18px;letter-spacing:-.025em;color:#9befe0}
.dial small,.dial small a{font-size:12px;margin:9px 0 0;color:#ccdef4;font-weight:400}
.isle .row{padding:12px 24px 12px 2px}
.isle .row strong{line-height:1.3}
.isle .row small{display:none}
#chart a:hover,#chart a:focus-visible{z-index:2}
#chart a:hover:before,#chart a:focus-visible:before{content:attr(data-question);position:absolute;bottom:calc(100% + 9px);background:#112e50;color:white;line-height:1.42;white-space:normal;width:188px;padding:11px 15px;border-radius:14px;text-align:center;box-shadow:var(--lift);font-size:14px}
.dark #regions{filter:invert(.92) hue-rotate(180deg)}
#ocean[data-home="/applied"].flat img{display:none}
#ocean[data-home="/applied"].flat #chart{background:radial-gradient(#9be3de 1px,transparent 1.5px) 0 0/24px 24px,#317ba1}
#ocean[data-home="/applied"].flat a:after{content:'';width:190px;height:105px;border:3px dashed #b6eedd8a;border-radius:50%;position:absolute}
@media(max-width:900px){
 #regions{left:10px}
 #regions a{padding:10px;font-size:13px}
}
@media(max-width:750px){
 #regions{top:73px;bottom:auto;left:11px;padding:3px}
 #regions a{padding:8px 11px;font-size:12px}
 .zoom{top:73px}
 #pins button{font-size:11px;min-height:34px;padding:7px 9px}
 .isle .exhibit p{min-height:0;font-size:14px;margin:10px 0}
 #panel h2{font-size:25px;margin:12px 0}
 #panel{padding:20px;scroll-padding-top:10px}
 #panel .dial{padding:12px 14px}
 #panel .dial strong{font-size:16px}
 #chart a:hover:before{display:none}
}
@media(max-height:710px) and (max-width:750px){
 #regions{top:62px;left:50%;transform:translateX(-50%);white-space:nowrap}
}
@media(min-width:751px) and (max-width:850px){#regions a{padding:9px 7px;font-size:12px}#dock button{padding:8px 11px}}
#player{background:#102944;box-shadow:0 10px 40px #07142250;border:1px solid #ffffff36;gap:4px;padding:12px 16px;max-height:85dvh;overflow:auto}
.now,.soundOptions,.transport{display:flex;width:100%;align-items:center;justify-content:space-between;gap:6px}
.now strong{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:15px}
#player button,#player select{font:600 13px system-ui;color:#fff;background:#25405d;border:0;text-align:center;min-height:36px;border-radius:20px;padding:7px 12px}
#player .now button{font-size:20px;padding:0 11px;background:none}
#player .transport button{justify-content:center;min-width:40px}
#player #pause{background:#a2e8de;color:#123052;min-width:69px}
#player select{width:auto;min-width:0;padding:6px;max-width:62%}
#player details{width:auto}
#player details summary{font-size:13px;font-weight:550}
#player details div{position:absolute;left:0;top:82px;padding:12px;bottom:0;background:#112942;max-height:none;overflow:auto;z-index:1}
#player details button{display:block;width:100%;text-align:left;background:none;line-height:1.55;font-weight:400;border-radius:10px}
#player details button.current{background:#2b4562;color:#adf2ec}
#player #caption{font-size:13px;color:#dbeaff;line-height:1.4;padding-top:5px}
#player #seek{min-height:24px;padding:0;margin:0}
#elapsed{font-size:12px;font-variant-numeric:tabular-nums}
.preview{display:flex;align-items:center;gap:7px;font-size:14px;font-weight:650;border:0;background:#e6eeff;color:#1547bd;border-radius:24px;margin-top:12px;min-height:42px}
body:has(#player:not([hidden])) footer{padding-bottom:230px}
body:has(#player:not([hidden])) #dock{bottom:224px}
body:has(#player:not([hidden])) #regions{display:none}
@media(min-width:751px){body:has(.chosen) #player{left:auto;right:13px;transform:none;width:min(410px,48vw)}}
@media(max-width:750px){
 body:has(#player:not([hidden])) #panel{bottom:209px;max-height:calc(100dvh - 295px)}
 body:has(#player:not([hidden])) header nav{display:flex}
 body:has(#player:not([hidden])):has(#ocean) header nav{display:none}
 #player{padding:10px 12px;bottom:0}
 #player button{padding:6px 9px}
}
@media(max-width:370px){#elapsed{display:none}}
#dock a{font-size:14px;font-weight:650;color:#1a3761;text-decoration:none;padding:10px 12px;border-radius:20px}
#dock a:hover{background:#e8effb}
.flying~#dock a{display:none}
.pathNav{margin:20px auto 0;width:min(92%,1060px);padding:17px 20px;background:#e6eeff;border-radius:16px;color:#143668;font-size:14px}
.pathNav p{font-size:17px;margin:6px 0}
.pathNav a{text-decoration:none;font-weight:650}
.pathNav>div{display:flex;justify-content:space-between}
.pathNav>div a:last-child{margin-left:auto}
.row.route{padding:21px 30px 21px 3px}
.row.route small{color:#1f529c}
@media(max-width:980px) and (min-width:751px){#regions{left:16px;bottom:90px}#dock{left:25px;transform:none}}
@media(max-width:750px){#dock button,#dock a{font-size:12px;padding:8px 9px}}
@media(max-width:360px){#dock button,#dock a{padding:8px 6px;font-size:11px}}
.measure svg{display:block;width:100%;margin:0 auto 10px;max-height:135px}
#panel .measure svg{max-height:76px}
.dial small a{display:inline}
.isle .dial small{display:block}
#panel .isle .exhibit p{margin:10px 0}
#panel h3{margin-top:16px}
#expand{display:none}
.sheetTools{position:sticky;top:0;z-index:2;height:0}
.sheetTools #close{right:-15px;top:-16px}
.isle .eyebrow{max-width:90%}
@media(max-width:750px){
 .sheetTools{height:42px;top:-20px;background:var(--paper);margin:-12px -5px 8px;padding:4px 0}
 .sheetTools #close{right:0;top:0;min-height:38px;width:38px}
 #expand{display:block;color:#1a47ab;border:0;background:#ebf0fa;border-radius:20px;min-height:34px;padding:6px 12px;font-size:13px;font-weight:650}
 #panel.expanded{max-height:calc(100dvh - 82px)}
 body:has(#player:not([hidden])) #panel.expanded{max-height:calc(100dvh - 295px)}
 #pins button{font-size:11.5px;min-height:37px;max-width:99px;white-space:normal}
 #panel{transition:max-height .22s}
}
@media(prefers-reduced-motion:reduce){#panel{transition:none}}
#beacons,#instruments,.chosen #journal,.flying #journal{display:none}
.rendered:not(.chosen):not(.flying) #beacons{display:block;position:absolute;inset:0;pointer-events:none}
.beacon{position:absolute;transform:translate(-50%,-50%);pointer-events:auto;background:none;border:0;display:grid;place-items:center;min-height:44px;width:44px;padding:0;z-index:1}
.beacon svg{background:#ffbf3e;box-shadow:0 2px 6px #19344a45,0 0 0 5px #ffe99f57;border:2px solid #fff9db;color:#69421a;border-radius:50%;width:29px;height:29px;padding:4px}
.beacon:hover svg,.beacon:focus-visible svg{scale:1.2;background:#ffdf83}
.beacon.earned svg{background:#126153;color:white}
#journal,#instruments button{background:#fffefa;color:#142942;border-radius:30px;font-size:14px;font-weight:650;border:0;box-shadow:var(--lift)}
#journal{position:absolute;left:22px;bottom:94px;z-index:2;display:flex;align-items:center;gap:8px;padding:9px 14px}
#journal span{font-size:21px;color:#c17608;line-height:1}
#journal b{background:#edf1f8;padding:2px 7px;border-radius:18px;font-size:12px}
#logbook{background:#fffdf6;color:#122844;border:0;box-shadow:0 24px 80px #09264355;padding:28px;border-radius:27px;width:min(92vw,440px);max-height:82dvh;overflow:auto;touch-action:pan-y;cursor:auto;overscroll-behavior:contain}
#logbook::backdrop{background:#0b264578;backdrop-filter:blur(4px)}
#logbook h2{margin:18px 0 12px;font-size:34px}
#logbook small{color:#2358b8;font-size:12px;display:block;font-weight:700;letter-spacing:.04em}
#logbook .dismiss{position:absolute;top:14px;right:14px;padding:0;width:38px;min-height:38px;border-radius:50%;background:#eef1f6;color:#173554;border:none;font-size:23px}
#manifest button,.answers button{display:flex;align-items:center;justify-content:space-between;width:100%;text-align:left;background:transparent;color:inherit;font-weight:650;border:0;border-top:1px solid #e0dfd6;border-radius:0;padding:12px 0}
#manifest button:hover{color:#184adb}
#manifest small{font-weight:550}
#manifest button b{font-size:20px}
.answers button{border:1px solid #c0cddd;padding:12px 16px;border-radius:14px;margin:9px 0}
.answers button:hover{background:#e8efff}
.answers button.correct{background:#ccf6de;border-color:#629a75;color:#155a35}
.answers button.retry{background:#ffe5cb}
#logbook section{margin-bottom:14px}
#logbook [role=status]{font-weight:700}
#another{border-radius:26px;padding:12px 18px;font-size:14px}
.flying #instruments{display:flex;position:absolute;left:22px;top:93px;gap:7px;align-items:stretch;flex-direction:column;z-index:3}
#plot{width:172px;height:172px;border-radius:50%;position:relative;background:repeating-radial-gradient(circle,#c8f6ff42 0 1px,transparent 1px 25px),#113453d9;box-shadow:var(--lift);border:3px solid #fffefa;margin:auto}
#plot:after{content:'N';position:absolute;top:0;left:50%;transform:translateX(-50%);color:white;font-size:11px;font-weight:800}
#instruments #plot button{position:absolute;transform:translate(-50%,-50%);display:block;padding:0;min-height:30px;width:30px;background:var(--color);border:2px solid white;color:#0f2239;font-size:12px}
#plot button[aria-pressed=true]{outline:3px solid #ffdc80}
#needle{pointer-events:none;position:absolute;width:18px;height:20px;background:#fff;clip-path:polygon(50% 0,100% 100%,50% 72%,0 100%);filter:drop-shadow(0 1px 3px #162334)}
#instruments #locate{background:#173359;color:white}
.flying~.zoom{display:none}
@media(min-width:751px) and (max-width:980px){#journal{bottom:152px}}
@media(max-width:750px){
 #journal{left:auto;right:9px;top:73px;bottom:auto;font-size:11px;gap:3px;padding:6px 9px;min-height:35px}
 #journal span{font-size:15px}
 #journal b{font-size:10px;padding:2px 4px}
 .zoom{display:none}
 .beacon svg{width:23px;height:23px;padding:3px;border-width:1px}
 .flying #instruments{left:10px;top:74px}
 #plot{height:142px;width:142px}
 #instruments button{font-size:12px;min-height:36px}
 #instruments #plot button{width:26px;min-height:26px}
 .flying .flightpad button{width:54px;height:54px;font-size:24px}
}
@media(max-width:375px){#regions a{padding:7px;font-size:11px}#journal{font-size:0}}
@media(max-height:710px) and (max-width:750px){#regions{left:9px;top:65px;transform:none}#journal{top:65px}}
@media(max-height:550px){#plot{display:none}.flying #instruments{left:8px;top:85px}}
.tools .quizLink,.retryQuiz{display:inline-flex;align-items:center;justify-content:center;min-height:44px;background:#193c71;color:white;border:0;border-radius:28px;padding:8px 18px;font:bold 14px system-ui;text-decoration:none}
#quiz{scroll-margin-top:86px;padding:28px clamp(15px,4vw,36px);background:#eff5ff;color:#113261;border-radius:24px;margin:36px 0}
#quiz h2{margin:6px 0}
.quizScore{font:600 15px system-ui;color:#264da5}
#quiz fieldset{padding:0;margin:26px 0 0;border:none;min-inline-size:0}
#quiz legend{padding:0;font:650 18px/1.45 system-ui;margin-bottom:8px}
#quiz fieldset button{display:block;width:100%;margin:7px 0;padding:14px;text-align:left;background:white;border:1px solid #bbcae0;border-radius:14px;font:500 16px/1.45 system-ui;color:#153461;opacity:1;overflow-wrap:anywhere}
#quiz button:enabled:hover{border-color:#235ce4;box-shadow:0 2px 6px #143c7622}
#quiz button.true{background:#d3f6e5;color:#095034;border-color:#33936a}
#quiz button.false{background:#ffebe6;color:#852d1b;border-color:#cb654f}
#quiz .why{font:16px/1.55 system-ui;margin:16px 0;scroll-margin:90px}
.why div{margin-top:7px}
#quiz .proof a{display:block;padding:9px 0;font-size:15px;text-decoration:underline;overflow-wrap:anywhere}
.retryQuiz{margin-top:16px}
@media(max-width:750px){.tools .quizLink{grid-column:1/-1;grid-row:3}}
/* Reading surfaces */
.shelf h1{font-size:clamp(34px,6vw,58px);letter-spacing:-.055em;line-height:1.04;margin:24px 0}
.shelf #query{font:500 17px/1.35 system-ui;color:#153352;background:#fff;border:1px solid #cbd9e7;box-shadow:0 4px 16px #28436808;padding:15px 18px;border-radius:18px}
.shelf #query:focus{outline:3px solid #a9c5ff}
.shelfTabs,.shelf .links{display:flex;align-items:center;gap:6px;flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;white-space:nowrap;margin:12px 0}
.shelfTabs button{background:#e8eff7;border:0;color:#25496c;border-radius:25px;padding:0 17px;min-height:44px;font:620 15px system-ui}
.shelfTabs [aria-pressed=true]{background:#16385d;color:white}
.shelf .links{gap:20px;margin:0 0 15px}
.shelf .links a{font:550 14px/44px system-ui;text-decoration:none;color:#27589d}
#resultCount{font:600 14px system-ui;color:#55718b;margin:12px 0}
#list .row{padding:21px 31px 21px 5px;line-height:1.5;font-size:16px;gap:4px;overflow-wrap:anywhere;transition:background .16s}
#list .row small{display:block;color:#285d9c;font:620 13px/1.4 system-ui}
#list .row strong{line-height:1.22;letter-spacing:-.025em;font-size:21px}
#list .row:active,.row.route:active{background:#deebff}
#list .row span{color:#6684a4;top:50%;transform:translateY(-50%)}
#list .row[hidden],.shelfTabs[hidden]{display:none}
article pre{padding:18px;background:#142e4e;color:#bff6ee;overflow:auto;line-height:1.6;border-radius:16px;font-size:14px}
article .tools>*{min-height:44px}
article section{scroll-margin-top:86px}
#ocean:not(.rendered) #chart{position:absolute;inset:23% 10% auto;width:auto;height:auto;display:flex;flex-direction:column;align-items:center;gap:5px;background:none}
#ocean:not(.rendered) #chart a{position:static;transform:none;width:min(260px,100%);justify-content:flex-start}
#ocean:not(.rendered):not(.flat) #chart{visibility:hidden}
@media(min-width:981px) and (max-width:1120px){#regions{bottom:94px}}
@media(max-width:750px){
 #regions{left:10px;transform:none;white-space:nowrap}
 #regions a{padding:9px 10px;font-size:12px;line-height:1.5}
 #journal{font-size:0;gap:4px;min-height:42px}
 #journal span{font-size:18px}
 #journal b{font-size:11px}
 #dock button,#dock a{min-height:44px}
 .shelfTabs{gap:4px}
 .shelfTabs button{padding:0 10px;font-size:14px;flex:auto}
 .shelf h1{margin-top:16px}
 .shelf .links{margin-top:-6px}
 .content:has(#list),.content:has(article),.content:has(.route){width:calc(100% - 36px)}
 #list .row{padding:18px 22px 18px 1px;font-size:15px}
 #list .row span{right:1px}
 #list .row strong{font-size:19px}
 .hero h1{font-size:clamp(31px,8.5vw,41px);line-height:1.09;letter-spacing:-.045em;overflow-wrap:anywhere}
 article p,article dd{font-size:17px;line-height:1.68;overflow-wrap:anywhere}
 article h2{line-height:1.2;overflow-wrap:anywhere;letter-spacing:-.025em}
 .tools{gap:8px}
 .tools .chapters{min-width:0;font-size:16px}
 .phases button{min-height:44px}
}
@media(max-width:365px){#regions a{padding:9px 6px;font-size:11px}#journal{padding:6px}.shelfTabs button{font-size:13px;padding:0 6px}}
@media(prefers-reduced-motion:no-preference){
 .shelf,#list,.hero,.content:has(article),.content:has(.route),.why:not([hidden]){animation:readerIn .23s ease-out both}
 @keyframes readerIn{from{opacity:.35;translate:0 5px}to{opacity:1;translate:0 0}}
}
#dock #hunt{color:#623a08;background:#ffcd64}
#dock #hunt[aria-pressed=true]{color:#193552;background:#e8eff7}
#dock #catchQuiz{background:#18375e;color:white}
.flying~#dock #hunt,.hunting~#dock :is(#guide,#pilot,a),.hunting~.zoom,.hunting~#random,.hunting #journal,.hunting #chart{display:none}
#beacons .beacon[hidden]{display:none}
.hunting .beacon{width:max-content;max-width:178px;padding:7px 13px 7px 7px;background:#ffda79;color:#36230a;box-shadow:0 6px 14px #16345340;border:2px solid #fff4d5;border-radius:26px;display:flex;gap:7px;line-height:1.15;font-size:14px;font-weight:720;touch-action:manipulation}
.hunting .beacon:after{content:'';position:absolute;left:calc(50% + var(--pin,0px));bottom:-8px;width:13px;height:13px;background:#ffda79;transform:translateX(-50%) rotate(45deg);border:solid #fff4d5;border-width:0 2px 2px 0}
.hunting .beacon svg{width:26px;height:26px;background:#153658;color:#ffe296;flex-shrink:0;border:0;box-shadow:none}
.hunting .beacon:focus-visible{outline:4px solid white;outline-offset:3px}
@media(min-width:981px) and (max-width:1250px){#regions{bottom:94px}#journal{bottom:158px}}
@media(max-width:750px){#dock button{padding-inline:10px;font-size:13px}#dock a{display:none}}
@media(max-height:500px){.hunting~#regions{display:none}}

@media (max-width: 380px){body:has(#ocean) nav a{padding:7px 5px;gap:3px}body:has(#ocean) nav a svg{width:17px;height:17px}}
`;
