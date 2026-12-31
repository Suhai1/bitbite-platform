logo=open('logo.svg').read().strip()
L=lambda c,label='':logo.replace('<svg ',f'<svg class="{c}" '+(f'role="img" aria-label="{label}" ' if label else 'aria-hidden="true" '),1)
import json
def hero():
    # one line for wide screens, "bit" over "bite" for tall ones
    d=json.load(open('hero.json')); h,x=d['h'],d['split']; g=lambda i,p,t='':f'<g class="l"{t}><path d="{p}"/></g>'
    e=f'<g class="l"><g class="e"><path class="now" d="{d["bitten"]}" data-whole="{d["whole"]}" data-bitten="{d["bitten"]}"/></g><path class="jaw" d="{d["cut"]}" fill="var(--cream)" visibility="hidden"/></g>'
    a=[g(i,p) for i,p in enumerate(d['letters'])]
    one=f'<svg class="one" viewBox="0 0 1000 {h}" fill="currentColor" fill-rule="evenodd" aria-hidden="true">{"".join(a)}{e}</svg>'
    two=f'<svg class="two" viewBox="0 0 {1000-x:.1f} {h*2+14:.1f}" fill="currentColor" fill-rule="evenodd" aria-hidden="true"><g>{"".join(a[:3])}</g><g transform="translate({-x} {h+14:.1f})">{"".join(a[3:])}{e}</g></svg>'
    return one+two
html='''<!DOCTYPE html>
<html lang="en-ZA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>BitBite | WhatsApp ordering sites for food businesses</title>
<meta name="claude:search" content="Landing page for BitBite, which builds WhatsApp ordering sites for South African food businesses. A flat red bitbite logo slides in and gets a bite taken out of the e. Further down, a red burger box opens when clicked and a phone with a sample menu rises out, and the order can be sent to your own WhatsApp. Below are a before-and-after order, the steps, a sideways strip of client logos, prices and questions.">
<meta name="description" content="Take orders, not twenty questions. BitBite turns your menu into an ordering site, and every order lands on your WhatsApp with the total included.">
<link rel="canonical" href="https://bitbite.co.za/">
<meta property="og:type" content="website">
<meta property="og:url" content="https://bitbite.co.za/">
<meta property="og:title" content="Your menu online. Your orders on WhatsApp.">
<meta property="og:description" content="WhatsApp ordering sites for South African food businesses.">
<meta property="og:image" content="https://bitbite.co.za/img/share.jpg">
<meta name="theme-color" content="#ffffff">
<link rel="icon" href="img/icon.png">
<link rel="preload" as="font" type="font/woff2" href="fonts/baloo-2.woff2" crossorigin>
<style>
@font-face{font-family:Baloo;font-weight:800;src:url(fonts/baloo-2.woff2) format("woff2");font-display:swap}
@font-face{font-family:Hanken;src:url(fonts/hanken-grotesk.woff2) format("woff2");font-weight:100 900;font-display:swap}
@font-face{font-family:Cormorant;src:url(fonts/cormorant.woff2) format("woff2");font-display:swap}
@font-face{font-family:Archivo Black;src:url(fonts/archivo-black.woff2) format("woff2");font-display:swap}
:root{color-scheme:light;--red:#cf1409;--cream:#f7ecd8;--ink:#17100e;--grey:#6d6461;--pad:40px;--head:72px}
*{box-sizing:border-box;margin:0;padding:0;min-width:0}
html{scroll-padding-top:var(--head)}
body{font:16px/1.5 Hanken,system-ui,sans-serif;color:var(--ink);background:#fff;-webkit-font-smoothing:antialiased;overflow-x:clip}
h1,h2{font-family:Baloo,'Arial Rounded MT Bold',system-ui,sans-serif;font-weight:800;letter-spacing:-.025em;line-height:.98;text-wrap:balance}
h2{font-size:clamp(38px,4.4vw,64px)}
h3{font-size:22px;line-height:1.25;font-weight:650}
a{color:inherit;text-underline-offset:4px}
img,svg{display:block}
:focus-visible{outline:3px solid currentColor;outline-offset:3px}
.btn{display:inline-block;padding:15px 26px;border-radius:4px;border:1px solid var(--ink);background:var(--ink);color:#fff;font-weight:600;line-height:20px;text-decoration:none;transition:background .2s,color .2s}
.btn:hover{background:transparent;color:var(--ink)}
.btn.white{background:#fff;border-color:#fff;color:var(--ink)}
.btn.white:hover{background:transparent;color:#fff}
.btn.line{background:transparent;color:inherit;border-color:currentColor}
.btn.line:hover{background:#fff;border-color:#fff;color:var(--ink)}
.wrap{max-width:1400px;margin:0 auto;padding:0 var(--pad)}

header{position:sticky;top:0;z-index:20;height:var(--head);background:#fff;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding:0 var(--pad);font-size:15px;font-weight:550}
header nav{display:flex;gap:28px}
header a{text-decoration:none;line-height:44px}
header a:hover{text-decoration:underline}
header .r{justify-self:end}
.mark{width:138px;color:var(--red)}

/* Hero */
#hero{position:relative;height:calc(100vh - var(--head));height:calc(100svh - var(--head));min-height:540px;display:flex;flex-direction:column;overflow:hidden;background:var(--cream)}
#word{flex:1 1 0;display:grid;place-items:center;padding:clamp(20px,4vh,48px) 6vw 0;cursor:pointer}
#word svg{width:100%;height:100%;max-width:1320px;overflow:visible;color:var(--red)}
#word .two{display:none}
@media(max-aspect-ratio:1/1){#word .one{display:none}#word .two{display:block}}
.intro{padding:clamp(20px,4vh,44px) var(--pad) clamp(34px,7.5vh,76px);text-align:center}
.intro h1{font-size:clamp(33px,min(3.7vw,6.4vh),66px)}
/* before the slide-in starts; without script everything simply shows */
.wait #word g.l,.wait .intro>*{visibility:hidden}

/* The box */
#demo{position:relative;background:var(--cream);margin-top:clamp(96px,11vw,168px)}
#stage{position:relative;height:calc(100vh - var(--head));height:calc(100svh - var(--head));min-height:540px;overflow:hidden;background:var(--cream)}
#film{position:absolute;left:0;top:0;max-width:none;pointer-events:none}
#lid{position:absolute;border:0;background:none;cursor:pointer;border-radius:12px;outline-color:var(--ink)}
#pitch{position:absolute;left:0;right:0;top:clamp(22px,6.2vh,60px);padding:0 var(--pad);text-align:center;transition:opacity .3s,translate .5s,visibility .3s}
#pitch h2{font-size:clamp(38px,min(5vw,9vh),88px)}
#pitch p{margin-top:12px;font-size:clamp(17px,1.4vw,24px);line-height:1.4}
.btns{display:flex;justify-content:center;gap:10px;margin-top:22px}
#hint{position:absolute;left:0;right:0;text-align:center;font-weight:650;font-size:17px;pointer-events:none;transition:opacity .3s}
#hint span{display:inline-block;animation:nudge 1.6s ease-in-out infinite}
@keyframes nudge{50%{transform:translateY(-6px)}}
/* The phone stands behind the front edge of the box, so its slot ends there */
#slot{position:absolute;overflow:hidden;pointer-events:none;padding:0 60px;visibility:hidden}
#phone{position:relative;width:288px;height:100%;transform:translateY(102%);transform-origin:50% 100%;border-radius:46px 46px 0 0;padding:11px 11px 0;background:linear-gradient(100deg,#55565a,#1d1d20 9%,#0d0d0f 50%,#1d1d20 92%,#6a6b70);box-shadow:0 0 0 1px #000 inset,0 0 34px rgba(70,20,0,.38);transition:transform 1.05s cubic-bezier(.2,.85,.25,1)}
#screen{position:relative;height:100%;background:#efe7dc;color:#17201c;border-radius:36px 36px 0 0;overflow:hidden;display:flex;flex-direction:column}
#screen:before{content:"";position:absolute;z-index:1;top:10px;left:50%;width:78px;height:22px;margin-left:-39px;border-radius:12px;background:#000}
.top{flex:none;display:flex;align-items:center;gap:10px;padding:42px 14px 10px;background:#0b7a66;color:#fff;font-size:16px;font-weight:650;line-height:1.2}
.top i{flex:none;display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:#fff;color:#0b7a66;font:800 21px/1 Baloo,sans-serif}
.top small{display:block;font-size:12.5px;font-weight:450;color:#d5efe8}
.bub{flex:1 1 0;min-height:0;display:flex;flex-direction:column;margin:7px 8px 0;padding:5px 5px 0;background:#fff;border-radius:12px 12px 0 0;box-shadow:0 1px 2px rgba(40,30,10,.18)}
.hey{flex:none;align-self:flex-start;margin:11px 0 0 8px;padding:7px 12px;background:#fff;border-radius:0 12px 12px 12px;box-shadow:0 1px 2px rgba(40,30,10,.18);font-size:14.5px;line-height:1.3}
.sign{flex:1 1 0;min-height:0;overflow:hidden;display:grid;place-items:center;align-content:center;background:#d9f7d2;color:#0b5c4d;border-radius:8px 8px 0 0;font:800 34px/1 Baloo,sans-serif;letter-spacing:-.03em;text-align:center}
.item{display:flex;align-items:center;justify-content:space-between;height:52px;margin:0 0 0 7px;white-space:nowrap;border-top:1px solid #e9e5df;font-size:14.5px;line-height:1.25;font-weight:550}
.sign+#items .item:first-child{border-top:0}
.item small{display:block;font-size:13.5px;font-weight:450;color:#5c6964;white-space:nowrap}
.qty{display:flex;align-items:center;flex:none;font-weight:650}
.qty span{min-width:18px;text-align:center}
.qty button{width:36px;height:50px;border:0;background:none;color:#0b7a66;font:500 26px Hanken,sans-serif;cursor:pointer;touch-action:manipulation}
.sum{margin:2px 4px 32px;padding:10px 14px;background:#0b7a66;color:#fff;border-radius:22px;font-weight:700;font-size:15px;line-height:22px;display:flex;justify-content:space-between}
#say,#chat{opacity:0;visibility:hidden;transition:opacity .45s .55s,translate .6s .55s cubic-bezier(.2,.8,.3,1),visibility 0s .55s}
#say{position:absolute;left:6vw;top:33%;width:21vw;translate:-24px 0}
#say h2{font-size:clamp(30px,3.4vw,70px)}
#say p{margin:14px 0 22px;font-size:clamp(16px,1.2vw,24px);line-height:1.45}
#chat{position:absolute;right:5vw;top:17%;width:23.5vw;translate:24px 0;background:#d9fdd3;color:var(--ink);border-radius:12px 12px 12px 0;padding:1em 1.1em;font-size:clamp(14px,1.12vw,23px);line-height:1.42;white-space:pre-line;box-shadow:0 14px 34px rgba(90,50,10,.2)}
#chat b{display:block;font-weight:650;margin:8px 0}
/* Send the sample order to yourself */
#send{position:absolute;z-index:2;right:5vw;bottom:9%;width:23.5vw}
#send label{display:block;font-weight:650;font-size:clamp(16px,1.25vw,22px);line-height:1.3}
#send .row{display:flex;gap:8px;margin-top:12px}
#send input{flex:1;height:52px;border:1.5px solid var(--ink);border-radius:4px;background:#fff;padding:0 14px;font:500 17px Hanken,sans-serif;color:var(--ink)}
#send .btn{padding:15px 20px;white-space:nowrap}
#send small{display:block;margin-top:10px;font-size:14px;line-height:1.4;color:#5d5350}
#send .ok{display:flex;gap:10px;align-items:flex-start;margin-top:12px;font-size:14px;font-weight:450;line-height:1.4;color:#3d3431;cursor:pointer}
#send .ok input{flex:none;width:20px;height:20px;margin:0;padding:0;accent-color:var(--red)}
#send .bad{color:#b01207;font-weight:600}
@media(min-width:901px){#send{opacity:0;visibility:hidden;transition:opacity .45s .9s,visibility 0s .9s}#demo.ready #send{opacity:1;visibility:visible}}
@media(min-width:901px) and (max-width:1240px){#send{right:3vw;width:23vw;bottom:7%}#send .row{flex-direction:column}#send input{flex:none}#send .btn{text-align:center}}
.open #lid,.open #hint{display:none}
.open #pitch{opacity:0;visibility:hidden;translate:0 -20px}
#lip{position:absolute;pointer-events:none;visibility:hidden}
.up #slot,.up #lip{visibility:visible}
.up #phone{transform:none;pointer-events:auto}
.up #say,.up #chat{opacity:1;visibility:visible;translate:0 0}

/* What BitBite is */
#about{padding:clamp(88px,11vw,168px) 0 0}
.lead{font-size:clamp(40px,5vw,76px);line-height:1;max-width:11em;text-wrap:balance}
.sub{font-size:clamp(18px,1.5vw,22px);line-height:1.5;max-width:33em;margin-top:22px;color:#4d4441;text-wrap:pretty}
.compare{display:grid;grid-template-columns:5fr 6fr;gap:0 clamp(40px,7vw,112px);margin-top:clamp(64px,7vw,104px);align-items:start}
.compare h3{font-size:clamp(20px,1.7vw,24px);margin-bottom:18px}
.talk{background:#efe8dd;border-radius:14px;padding:22px 20px;display:flex;flex-direction:column;gap:7px;font-size:15.5px;line-height:1.38}
.talk p{background:#fff;border-radius:4px 12px 12px 12px;padding:8px 13px;max-width:84%;align-self:flex-start}
.talk .me{background:#d9fdd3;border-radius:12px 4px 12px 12px;align-self:flex-end}
.talk b{display:block;font-weight:650;margin:7px 0}
.compare .after{padding-top:clamp(0px,9vw,140px)}
.after .say{font-size:19px;line-height:1.5;max-width:27em;margin-top:34px}
.sample{font-size:14px;color:var(--grey);margin-top:16px}

/* How it works */
#how{padding:clamp(104px,12vw,184px) 0}
.two{display:grid;grid-template-columns:5fr 6fr;gap:40px clamp(40px,7vw,112px);align-items:start}
#how h2{position:sticky;top:calc(var(--head) + 48px)}
#how ol{list-style:none;display:grid;gap:clamp(44px,4.6vw,68px)}
#how li{display:grid;grid-template-columns:1.35em 1fr;column-gap:.5em;font-size:19px;line-height:1.5}
#how li b{grid-column:2;font-size:clamp(26px,2.3vw,34px);line-height:1.15;font-weight:650;letter-spacing:-.015em;margin-bottom:10px}
#how li:before{content:counter(s);counter-increment:s;grid-row:1/3;font:800 clamp(54px,5vw,76px)/.8 Baloo,sans-serif;color:var(--red);width:1em}
#how ol{counter-reset:s}
#how li{grid-template-columns:clamp(56px,5.6vw,88px) 1fr;column-gap:0}
#how li p{grid-column:2;max-width:28em}

/* Clients */
#clients{background:var(--cream);padding:clamp(72px,7.5vw,116px) 0 clamp(72px,7.5vw,112px)}
.bar{display:flex;justify-content:space-between;align-items:flex-end;gap:24px;margin-bottom:36px}
.arrows{display:flex;gap:8px;flex:none}
.arrows button{width:52px;height:52px;border:1.5px solid var(--ink);border-radius:50%;background:none;cursor:pointer;display:grid;place-items:center;color:var(--ink);transition:background .2s,color .2s,opacity .2s}
.arrows button:hover:not(:disabled){background:var(--ink);color:#fff}
.arrows button:disabled{opacity:.28;cursor:default}
#strip{display:flex;gap:20px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding:4px max(var(--pad),calc(50vw - 700px + var(--pad)));scroll-padding:0 max(var(--pad),calc(50vw - 700px + var(--pad)))}
#strip::-webkit-scrollbar{display:none}
.client{flex:none;width:clamp(290px,41vw,640px);scroll-snap-align:start;text-decoration:none;display:block}
.face{aspect-ratio:2034/940;border-radius:6px;overflow:hidden;display:grid;place-items:center;transition:transform .35s cubic-bezier(.2,.8,.3,1)}
a.client:hover .face{transform:translateY(-4px)}
.face img{width:100%;height:100%;object-fit:cover}
.under{display:flex;justify-content:space-between;gap:16px;margin-top:14px;font-size:17px;line-height:1.35}
.under b{font-weight:650;display:block}
.under .go{flex:none;font-weight:650}
a.client .go{text-decoration:underline;text-underline-offset:4px}
.kunafe{background:#141210;color:#d4c08a;font-family:Cormorant,Georgia,serif;text-transform:uppercase;line-height:1}
.kunafe div{display:flex;flex-direction:column;align-items:center;font-size:clamp(48px,7vw,108px)}
.kunafe i{font-style:normal;font-size:.24em;letter-spacing:.4em;padding-left:.4em}
.kunafe span{letter-spacing:.06em;margin:.06em 0 .1em;padding-left:.06em}
.kunafe u{text-decoration:none;font-size:.2em;letter-spacing:.5em;padding-left:.5em;color:#f4eee1}
.melt{background:#1a110b;color:#f7f2eb;font:400 clamp(74px,11vw,172px)/.9 'Archivo Black',Arial,sans-serif;letter-spacing:-.045em}
.melt span{translate:0 -.06em}
.yours{background:var(--red);color:#fff;font:800 clamp(34px,4.4vw,68px)/.98 Baloo,sans-serif;letter-spacing:-.025em;text-align:center}

/* Pricing, set like a printed menu */
#pricing{background:var(--red);color:#fff;padding:clamp(80px,9vw,140px) 0}
#pricing .note{font-size:19px;line-height:1.5;margin-top:20px;max-width:24em}
.card{background:#fffdf8;color:var(--ink);padding:clamp(30px,4.6vw,68px) clamp(24px,4.4vw,64px);border-radius:4px}
.card .mark{margin:0 auto clamp(30px,3.6vw,48px);width:124px}
.dish+.dish{margin-top:clamp(28px,2.8vw,40px)}
.dish h3{display:flex;align-items:baseline;font-size:clamp(22px,2vw,28px);line-height:1.2;font-weight:700;letter-spacing:-.01em}
.dish h3:before{content:"";order:1;flex:1;min-width:20px;margin:0 10px;border-bottom:2px dotted #b9ada3;translate:0 -4px}
.dish h3 span{order:2;white-space:nowrap}
.dish p{margin-top:7px;font-size:17px;max-width:29em;color:#4d4441;text-wrap:pretty}
.dish .per{font-size:16px;font-weight:450;letter-spacing:0}
.text{background:none;border:0;padding:0;font:inherit;font-weight:650;color:inherit;text-decoration:underline;text-underline-offset:4px;cursor:pointer}

/* Questions */
#questions{padding:clamp(96px,10vw,156px) 0}
.qa{columns:2;column-gap:clamp(32px,4vw,64px);font-size:17px;line-height:1.55}
.qa div{break-inside:avoid;margin-bottom:40px}
.qa h3{font-size:19px;line-height:1.3;margin-bottom:6px}
.qa p{color:#4d4441;text-wrap:pretty}

/* Free setup offer */
#offer{border:0;padding:0;margin:auto;width:min(480px,100vw - 32px);max-height:calc(100dvh - 32px);background:var(--cream);color:var(--ink);border-radius:10px;overflow:auto;box-shadow:0 30px 80px rgba(20,6,0,.4)}
#offer::backdrop{background:rgba(23,12,8,.55)}
#offer img{width:100%;height:auto;aspect-ratio:1080/680;object-fit:cover;mask-image:linear-gradient(#000 90%,transparent)}
#offer .in{padding:0 34px 26px}
#offer h2:focus{outline:0}
#offer h2{font-size:clamp(34px,8vw,44px)}
#offer p{margin:14px 0 24px;font-size:17px;line-height:1.5}
#offer .btn{width:100%;text-align:center}
#offer .btn:hover{background:var(--red);border-color:var(--red);color:#fff}
#offer .later{display:block;margin:6px auto 0;min-height:44px;padding:0 20px;font-size:16px}
#offer .x{position:absolute;right:10px;top:10px;width:44px;height:44px;border:0;border-radius:50%;background:rgba(255,255,255,.85);cursor:pointer;display:grid;place-items:center;color:var(--ink)}
#offer[open]{animation:pop .32s cubic-bezier(.2,.9,.3,1)}
@keyframes pop{from{opacity:0;transform:translateY(24px)}}

/* Contact runs into the footer on the same off-white as the backdrop */
#contact{background:var(--cream);padding:clamp(80px,8vw,124px) 0 72px}
#contact .wrap{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:36px}
#contact h2{font-size:clamp(46px,7.4vw,112px)}
#contact .say{margin-top:18px;font-size:19px;max-width:26em}
#contact .btn{font-size:18px;padding:18px 30px}
#contact #number{font-size:18px;font-weight:650;margin-top:14px}
footer{background:var(--cream)}
footer{padding:56px var(--pad) 0}
.word{width:100%;height:auto;color:var(--red)}
.base{display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px 24px;padding:24px 0;font-size:14px}

@media(min-width:901px){.intro br{display:none}}
@media(max-width:900px){
:root{--pad:18px;--head:60px}
header{grid-template-columns:1fr auto;font-size:15px}
header nav.l{display:none}
.mark{width:112px}
#pitch{top:22px}
#pitch h2{font-size:clamp(36px,11vw,72px)}
#pitch p{font-size:17px;max-width:21em;margin-inline:auto}
.intro h1{font-size:clamp(30px,9.4vw,60px)}
.btns{margin-top:16px}
.btns .btn{padding-inline:min(26px,4.2vw);font-size:min(16px,4.2vw);white-space:nowrap}
#say{display:none}
#send{position:static;width:auto;max-width:460px;margin:0 auto;padding:22px var(--pad) 52px}
#chat{left:14px;right:14px;top:auto;bottom:12px;width:auto;max-width:420px;margin:0 auto;translate:0 24px;padding:10px 14px;font-size:13px;line-height:1.28}
#chat b{margin:3px 0}
.compare,.two{grid-template-columns:1fr}
.compare .after{padding-top:48px}
.after .say{font-size:18px}
#how h2{position:static}
#how li,#pricing .note,#contact .say{font-size:18px}
.bar{margin-bottom:26px}
.arrows button{width:48px;height:48px}
#strip{gap:14px}
.client{width:84vw}
.kunafe div{font-size:14vw}.melt{font-size:23vw}.yours{font-size:10vw}
.qa{columns:1}
.qa div{margin-bottom:30px}
#offer .in{padding:2px 24px 20px}
footer{padding-top:36px}
}
@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
</style>
</head>
<body>

<header>
  <nav class="l" aria-label="Main"><a href="#demo">Demo</a><a href="#how">How it works</a><a href="#clients">Clients</a><a href="#pricing">Pricing</a></nav>
  <a href="#hero" aria-label="BitBite, top of page">@MARK@</a>
  <a class="r" data-whatsapp href="#contact">WhatsApp us</a>
</header>

<main>
<section id="hero">
  <div id="word">@HERO@</div>
  <div class="intro">
    <h1>Your menu online. <br>Your orders on WhatsApp.</h1>
    <div class="btns"><a class="btn" data-whatsapp href="#contact">WhatsApp us your menu</a><a class="btn line" href="#demo">Try a demo</a></div>
  </div>
</section>
<script>if(!matchMedia('(prefers-reduced-motion:reduce)').matches)document.getElementById('hero').classList.add('wait')</script>

<section id="about"><div class="wrap">
  <h2 class="lead">Take orders, not twenty questions.</h2>
  <p class="sub">BitBite turns your menu into an ordering site. Customers choose what they want, and the full order lands on your WhatsApp, total included.</p>
  <div class="compare">
    <div>
      <h3>Without BitBite</h3>
      <div class="talk">
        <p>Hi do you still make the koeksisters?</p>
        <p class="me">Hi, yes I do</p>
        <p>What sizes do they come in</p>
        <p class="me">6 for R60 or 12 for R110</p>
        <p>Ok 2 boxes please</p>
        <p class="me">Of 6 or 12?</p>
        <p>6. And how much is a milk tart</p>
        <p class="me">R150</p>
        <p>So how much is that altogether?</p>
      </div>
      <p class="sample">Sample chats from a made-up bakery.</p>
    </div>
    <div class="after">
      <h3>With BitBite</h3>
      <div class="talk">
        <p>Hello! I’d like to place an order:<b>• Koeksisters, box of 6 x2 — R120<br>• Milk tart x1 — R150</b><b>Total: R270</b>Please confirm availability and a collection time. Thank you!</p>
        <p class="me">Confirmed, R270. You can collect from 4.</p>
      </div>
      <p class="say">Same number. Same WhatsApp. One clear order.</p>
    </div>
  </div>
</div></section>

<section id="demo">
  <div id="stage">
    <video id="film" muted playsinline preload="auto" aria-hidden="true"></video>
    <div id="pitch"><h2>Try a bite</h2><p>Open the box and place an order.</p></div>
    <button id="lid" type="button" aria-label="Open the BitBite box"></button>
    <p id="hint"><span>Tap the box to open it</span></p>
    <div id="slot" inert><div id="phone"><div id="screen">
      <div class="top"><i>E</i><span>Eat Is What It Is<small>Takeaways</small></span></div>
      <p class="hey">Hi! What can we get you?</p>
      <div class="bub">
        <div class="sign">Today’s menu</div>
        <div id="items"></div>
        <div class="sum"><span>Your order</span><span id="total"></span></div>
      </div>
    </div></div></div>
    <img id="lip" src="film/lip.webp" alt="">
    <div id="say"><h2>Build your order</h2><p>Tap + to add items. The message on the right is what the owner receives.</p></div>
    <div id="chat" aria-live="polite"></div>
  </div>
  <form id="send" novalidate>
    <label for="cell">Send this order to your phone</label>
    <div class="row"><input id="cell" type="tel" inputmode="tel" autocomplete="tel" placeholder="082 123 4567" aria-describedby="note"><a class="btn" id="go" href="#demo" target="_blank" rel="noopener">Send it to me</a></div>
    <label class="ok"><input type="checkbox" id="ok"><span>Save my number. BitBite may WhatsApp me about its ordering sites, and I can opt out at any time.</span></label>
    <small id="note" role="status">Opens WhatsApp in a chat with yourself. Just press send.</small>
  </form>
</section>

<section id="how"><div class="wrap two">
  <h2>How it works</h2>
  <ol>
    <li><b>Send your menu</b><p>Items, prices and photos. A snap of the printed one works too.</p></li>
    <li><b>We build your site</b><p>Your name, your colours, your food. Designed for ordering on a phone.</p></li>
    <li><b>Share your link</b><p>Add it to your status and bio. Orders come straight to your WhatsApp.</p></li>
  </ol>
</div></section>
<div id="learned"></div>

<section id="clients" aria-label="Clients">
  <div class="wrap bar">
    <h2>Our clients</h2>
    <div class="arrows">
      <button type="button" id="prev" aria-label="Previous client"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><path d="M12.5 4 6.500 10l6 6"/></svg></button>
      <button type="button" id="next" aria-label="Next client"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><path d="m7.500 4 6 6-6 6"/></svg></button>
    </div>
  </div>
  <!-- To add a client, copy one block. Use <a href="..."> once their site is live, and <div> until then. -->
  <div id="strip" tabindex="0" role="group" aria-label="Client logos, scroll sideways">
    <a class="client" href="https://kunafeconnoisseur.vercel.app" target="_blank" rel="noopener">
      <div class="face kunafe"><div><i>The</i><span>Kunafe</span><u>Connoisseur</u></div></div>
      <div class="under"><span><b>The Kunafe Connoisseur</b>Kunafe and baklava, Port Elizabeth</span><span class="go">Visit site</span></div>
    </a>
    <a class="client" href="https://sizzlers.bitbite.co.za" target="_blank" rel="noopener">
      <div class="face"><img src="img/sizzlers.webp" alt="Sizzlers Flame Grills logo" loading="lazy"></div>
      <div class="under"><span><b>Sizzlers Flame Grills</b>Rolls, meat plates and family packs</span><span class="go">Visit site</span></div>
    </a>
    <div class="client">
      <div class="face melt"><span>melt.</span></div>
      <div class="under"><span><b>melt.</b>Brownies in tins</span><span class="go">Opening soon</span></div>
    </div>
    <a class="client" data-whatsapp href="#contact">
      <div class="face yours"><span>Your name<br>goes here</span></div>
      <div class="under"><span><b>Your business</b>Send us your menu</span><span class="go">WhatsApp us</span></div>
    </a>
  </div>
</section>

<section id="pricing"><div class="wrap two">
  <div>
    <h2>Pricing</h2>
    <p class="note">One setup fee, then a flat monthly rate. No commission on your orders.</p>
  </div>
  <div class="card">
    @MARK@
    <div class="dish"><h3>Setup <span>R1,500–2,500</span></h3><p>A site designed around your brand, with your full menu loaded and orders linked to your WhatsApp. Paid once. <button type="button" class="text" data-offer>Get it free</button></p></div>
    <div class="dish"><h3>Basic <span>R349 <span class="per">a month</span></span></h3><p>Your own ordering site and web address. Hosting, cart, automatic totals and unlimited WhatsApp orders included.</p></div>
    <div class="dish"><h3>Growth <span>R499 <span class="per">a month</span></span></h3><p>Everything in Basic, plus sales insights: your best sellers, how many orders are sent and what they’re worth.</p></div>
  </div>
</div></section>

<section id="questions"><div class="wrap two">
  <h2>Good to know</h2>
  <div class="qa">
    <div><h3>How do customers pay?</h3><p>Directly to you, the way they do now. BitBite never handles the money.</p></div>
    <div><h3>Is there an app to download?</h3><p>No. Your menu opens in any browser, and the order opens in WhatsApp.</p></div>
    <div><h3>Can I decline an order?</h3><p>Yes. Nothing is final until you confirm it in the chat.</p></div>
    <div><h3>Do I need a new number?</h3><p>No. Orders go to the WhatsApp number you already use.</p></div>
  </div>
</div></section>

<section id="contact"><div class="wrap">
  <div><h2>Let’s get you<br>taking orders</h2><p class="say">Send us your menu. We’ll do the rest.</p></div>
  <div><a class="btn" data-whatsapp href="#contact">Message BitBite on WhatsApp</a><p id="number">[BITBITE WHATSAPP NUMBER]</p></div>
</div></section>
</main>

<footer>
  @WORD@
  <div class="base"><span>© BitBite</span><span>WhatsApp ordering sites for South African food businesses</span></div>
</footer>

<dialog id="offer" aria-labelledby="offer-title">
  <button type="button" class="x" data-close aria-label="Close"><svg width="18" height="18" viewBox="0 0 18 18" stroke="currentColor" stroke-width="2"><path d="m3 3 12 12M15 3 3 15"/></svg></button>
  <img src="img/box.webp" alt="">
  <div class="in">
    <h2 id="offer-title" tabindex="-1" autofocus>First bite’s on us</h2>
    <p>Three trial spots are open. No setup fee, normally R1,500–2,500, and your first month free. From R349 a month after that.</p>
    <a class="btn" data-whatsapp="Hi BitBite, I'd like one of the free setup spots for my food business." data-close href="#contact">Claim a spot on WhatsApp</a>
    <button type="button" class="text later" data-close>Not now</button>
  </div>
</dialog>

<script src="order.js"></script>
<script src="box.js"></script>
<script src="page.js"></script>
<script src="hero.js"></script>
</body>
</html>
'''
open('../site/index.html','w').write(html.replace('@HERO@',hero()).replace('@MARK@',L('mark')).replace('@WORD@',L('word','BitBite')))
