/* 에셋 경로 — 파일을 교체할 때는 같은 이름으로 덮어쓰거나 여기 경로를 수정하세요 */
const A={i:{g1:"assets/images/g1.jpg",g2:"assets/images/g2.jpg",g3:"assets/images/g3.jpg",g4:"assets/images/g4.jpg",g5:"assets/images/g5.jpg",g6:"assets/images/g6.jpg",g7:"assets/images/g7.jpg",g8:"assets/images/g8.jpg",g9:"assets/images/g9.jpg"},v:{exp:"assets/videos/exp.mp4",conv:"assets/videos/conv.mp4"}};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],RM=matchMedia("(prefers-reduced-motion: reduce)").matches,FINE=matchMedia("(pointer:fine)").matches;
const clamp=(v,a,b)=>Math.min(Math.max(v,a),b);
/* ── 수정 가능한 전시 데이터 ── */
const D={period:["2027-03-01","2027-05-31"],closedDay:1,hours:"10:00 – 19:00",last:"18:00",venue:"루미나 미디어아트센터, 광주",addr:"",
 tk:[{id:"g",n:"일반",p:20000,pre:.2},{id:"y",n:"청소년",p:15000,pre:0}]};
/* [이미지, 작품명(EN), 설명(KR)] */
const G=[["g1","Teal Bloom","ZONE 01 · 청록빛 꽃밭"],["g2","Footsteps of Light","발걸음을 따라 퍼지는 빛"],["g3","Golden Drift","ZONE 02 · 금빛 입자"],["g4","Silhouette","빛의 벽 앞 실루엣"],["g5","Magenta Wave","ZONE 03 · 마젠타 파동"],["g6","Sphere Room","빛의 구체 공간"],["g7","The Gate","빛의 문"],["g8","Gold Burst","금빛 폭발"],["g9","Veil of Smoke","빛의 연기"]];
const F=[{k:"conv",t:"지금 놓치면 후회할 빛의 세계",g:"g7",tag:"예매 유도 · 18초",en:"Film 01 — The Gate",c:"사전 예매 20% 할인과 관람 정보를 빛의 문 너머로 담았습니다."},{k:"exp",t:"광주에서 만나는 압도적 빛의 공간 POV",g:"g1",tag:"체험형 · 24초",en:"Film 02 — Walkthrough",c:"커튼을 여는 순간부터 세 개의 공간을 걷는 1인칭 체험입니다."}];

/* ── 이미지 주입 ── */
/* ════════ 이미지 품질 관리 ════════
   · 원본: assets/images/gN.jpg (JPEG 폴백) + gN.webp(원본 너비) + gN-480.webp
   · 화면 크기·기기 픽셀 비율에 맞는 소스를 srcset/sizes로 선택
   · 디코딩이 끝난 뒤 표시, 로딩 실패·경로 오류·해상도 부족을 콘솔에 보고
   · 고해상도 원본으로 교체하면 w/h와 variants만 갱신하면 됩니다 (README 참고) */
const IMG_DIR="assets/images/";
const IMG={ /* w·h: 원본 픽셀, pos: 핵심 피사체 위치(object-position), v: WebP 변형 너비 */
 g1:{w:816,h:1456,pos:"42% 55%",v:[480,816]},g2:{w:816,h:1456,pos:"50% 45%",v:[480,816]},g3:{w:816,h:1456,pos:"50% 62%",v:[480,816]},
 g4:{w:816,h:1456,pos:"58% 45%",v:[480,816]},g5:{w:816,h:1456,pos:"50% 58%",v:[480,816]},g6:{w:816,h:1456,pos:"50% 50%",v:[480,816]},
 g7:{w:816,h:1456,pos:"50% 50%",v:[480,816]},g8:{w:816,h:1456,pos:"50% 50%",v:[480,816]},g9:{w:816,h:1456,pos:"50% 42%",v:[480,816]}};
const DPR=()=>Math.min(window.devicePixelRatio||1,3);
const vName=(k,w)=>IMG_DIR+k+(w===IMG[k].w?"":"-"+w)+".webp";
const srcsetOf=k=>IMG[k].v.map(w=>vName(k,w)+" "+w+"w").join(", ");
const IMG_LOG={fail:[],low:[]};
/* 실제로 그려진 소스의 픽셀 크기 (srcset 사용 시 naturalWidth는 밀도 보정값이므로 변형 너비로 환산) */
function srcPx(el){const k=el.dataset.q,nw=el.naturalWidth,nh=el.naturalHeight;if(!nw)return null;
 if(el.getAttribute("srcset")){const m=(el.currentSrc||"").match(/-(\d+)\.webp(\?|$)/),w=m?+m[1]:(IMG[k]?IMG[k].w:nw);return[w,w*nh/nw]}return[nw,nh]}
/* 표시 영역 대비 확대 배율 (1 이하 = 선명) */
function upscale(el){const px=srcPx(el),r=el.getBoundingClientRect();if(!px||r.width<2)return 0;const f=getComputedStyle(el).objectFit;
 const k=f==="contain"?Math.min(r.width/px[0],r.height/px[1]):f==="cover"?Math.max(r.width/px[0],r.height/px[1]):r.width/px[0];return k*DPR()}
function checkRes(el){const u=upscale(el);if(u>1.25&&!el.dataset.lowLogged){el.dataset.lowLogged=1;const px=srcPx(el),r=el.getBoundingClientRect();
 IMG_LOG.low.push({img:el.dataset.q,src:px.map(Math.round).join("×"),box:Math.round(r.width)+"×"+Math.round(r.height),upscale:+u.toFixed(2)});
 console.warn(`[BTL] 해상도 부족 — ${el.dataset.q}: 원본 ${px.map(Math.round).join("×")}px, 표시 영역 ${Math.round(r.width)}×${Math.round(r.height)}px @${DPR()}x → ${u.toFixed(2)}배 확대. 고해상도 원본 교체 권장`)}}
function onImgLoad(){const el=this;if(!el.naturalWidth){onImgErr.call(el);return}
 (el.decode?el.decode():Promise.resolve()).catch(()=>{}).then(()=>{el.classList.add("ld");el.closest(".img-wait")?.classList.remove("img-wait");requestAnimationFrame(()=>checkRes(el));el.dispatchEvent(new Event("btl:ready"))})}
function onImgErr(){const el=this,k=el.dataset.q;
 if(el.getAttribute("srcset")){console.warn(`[BTL] WebP 로딩 실패 → JPEG로 대체: ${k}`);el.removeAttribute("srcset");el.src=IMG_DIR+k+".jpg";return}
 if(!IMG_LOG.fail.includes(el.src)){IMG_LOG.fail.push(el.src);console.error(`[BTL] 이미지 로딩 실패 (경로 확인): ${el.getAttribute("src")}`)}el.classList.add("img-err")}
/* el: <img>, k: 이미지 키, sizes: 표시 너비 힌트, o.pri: 우선순위 */
function applyImg(el,k,sizes,o={}){if(!IMG[k]){console.error(`[BTL] 등록되지 않은 이미지 키: ${k}`);return}
 el.dataset.q=k;el.decoding="async";if(o.pri)el.setAttribute("fetchpriority",o.pri);if(o.eager)el.loading="eager";else if(!el.loading||el.loading==="auto")el.loading="lazy";
 if(IMG[k].pos&&!o.noPos)el.style.objectPosition=IMG[k].pos;
 el.removeEventListener("load",onImgLoad);el.removeEventListener("error",onImgErr);el.addEventListener("load",onImgLoad);el.addEventListener("error",onImgErr);
 el.classList.remove("ld","img-err");if(IMG[k].v&&IMG[k].v.length){el.sizes=sizes;el.srcset=srcsetOf(k)}else el.removeAttribute("srcset");el.src=IMG_DIR+k+".jpg";
 if(el.complete&&el.naturalWidth)onImgLoad.call(el)}
window.BTL={audit(){const t=[...document.querySelectorAll("img[data-q]")].map(el=>{const px=srcPx(el),r=el.getBoundingClientRect();return{img:el.dataset.q,loaded:!!el.naturalWidth,source:px?px.map(Math.round).join("×"):"-",box:Math.round(r.width)+"×"+Math.round(r.height),upscale:+upscale(el).toFixed(2),file:(el.currentSrc||el.src).split("/").pop()}});console.table(t);return t},log:IMG_LOG};
addEventListener("load",()=>setTimeout(()=>{if(IMG_LOG.fail.length)console.error("[BTL] 로딩 실패 이미지:",IMG_LOG.fail);else console.info("[BTL] 이미지 로딩 오류 없음")},1500));

/* ZONE: 1순위 전시 이미지 — 우선 로딩 */
$$(".z-fr img[data-img]").forEach(im=>{const k=im.dataset.img;im.classList.add("z-main");applyImg(im,k,"100vw",{pri:"high"});
 const bg=document.createElement("img");bg.className="z-bg";bg.alt="";bg.setAttribute("aria-hidden","true");bg.decoding="async";bg.loading="lazy";if(IMG[k].v&&IMG[k].v.length){bg.sizes="20vw";bg.srcset=srcsetOf(k)}bg.src=IMG_DIR+k+".jpg";im.before(bg);
 im.addEventListener("btl:ready",zoneFit)});
/* 원본이 화면보다 작으면(확대율 > 1.2) 원본 비율 그대로 선명하게 + 같은 이미지의 흐린 빛 배경으로 채움.
   2560×1440 이상 원본으로 교체되면 자동으로 기존 풀블리드(cover) 연출로 돌아갑니다. */
function zoneFit(){$$(".z-fr").forEach(fr=>{const im=fr.querySelector(".z-main"),px=im&&srcPx(im);if(!px)return;
 const s=Math.max(fr.clientWidth/px[0],fr.clientHeight/px[1])*Math.min(DPR(),2)*1.03;fr.classList.toggle("fit",s>1.2);fr.style.setProperty("--ar",(px[0]/px[1]).toFixed(4))})}
let zfT;addEventListener("resize",()=>{clearTimeout(zfT);zfT=setTimeout(zoneFit,150)});
/* ABOUT: 첫 장만 먼저, 나머지는 첫 장 표시 후 로딩 */
(()=>{const ims=$$("#abf img"),S="(max-width:860px) min(88vw,460px), 30vw";applyImg(ims[0],ims[0].dataset.img,S);
 ims[0].addEventListener("btl:ready",()=>ims.slice(1).forEach(im=>applyImg(im,im.dataset.img,S)),{once:true})})();
const GSZ=[5,3,3,3,4,3,4,3,4]; /* 각 갤러리 칸이 차지하는 12컬럼 수 */
$("#g").innerHTML=G.map((x,i)=>`<button class="gi gi${i+1}" style="--d:${(i%3)*.12}s" data-i="${i}" aria-label="${x[1]} — ${x[2]} 크게 보기"><img data-k="${x[0]}" alt="${x[2]}" loading="lazy"><span class="gi-n">No. ${String(i+1).padStart(2,"0")}</span><span class="gi-c"><b lang="en">${x[1]}</b><small>${x[2]}</small></span></button>`).join("");
$$("#g img").forEach((im,i)=>applyImg(im,im.dataset.k,`(max-width:860px) ${[0,4,7].includes(i)?92:46}vw, ${(GSZ[i]*7.4).toFixed(1)}vw`));

/* ── 메뉴 ── */
const nv=$("#nv"),mb=$("#mb"),hd=$("#hd");
const setMenu=o=>{nv.classList.toggle("open",o);mb.setAttribute("aria-expanded",o);mb.querySelector(".lb2").textContent=o?"CLOSE":"MENU";document.body.classList.toggle("menu",o)};
mb.onclick=()=>setMenu(!nv.classList.contains("open"));
nv.addEventListener("click",e=>{if(e.target.closest("a"))setMenu(false)});
addEventListener("keydown",e=>{if(e.key==="Escape"&&nv.classList.contains("open"))setMenu(false)});

/* ── 등장 · 배경 전환 · 현재 위치 ── */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.14,rootMargin:"0px 0px -6% 0px"});
$$(".rv:not(.hero .rv),.sec-h,.gi,.ab-f").forEach(e=>io.observe(e));
const rt=document.documentElement;
const so=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const s=e.target;document.body.style.backgroundColor=s.dataset.bg;rt.style.setProperty("--ac",s.dataset.ac);
 const id=s.closest("#zones")?"zones":s.id;$$("#nv a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+id&&!a.classList.contains("btn")))}),{rootMargin:"-45% 0px -50% 0px"});
$$("section[data-bg]").forEach(s=>so.observe(s));

/* ── 히어로 타이틀 순차 등장 ── */
(()=>{const h1=$(".hero h1");let n=0;
 const split=el=>[...el.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();[...c.textContent].forEach(ch=>{if(ch===" "){f.append(" ");return}const s=document.createElement("span");s.className="ch";s.style.setProperty("--i",n++);s.textContent=ch;f.append(s)});c.replaceWith(f)}else if(c.nodeType===1){if(c.tagName==="EM"){c.classList.add("ch");c.style.setProperty("--i",n++);c.style.display="inline-block"}else split(c)}});
 h1.querySelectorAll(".l1,.l2").forEach(split);
 $$(".hero .rv").forEach((e,i)=>{e.style.setProperty("--d",(RM?0:2.9+i*.28)+"s");requestAnimationFrame(()=>requestAnimationFrame(()=>e.classList.add("in")))});
})();

/* ── ABOUT: 단어 점등 · 느린 이미지 전환 ── */
const W=[],ab=$("#about");
$$(".about .big,.about .tx").forEach(el=>{const walk=p=>[...p.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(s=>{if(!s.trim()){f.append(s);return}const w=document.createElement("span");w.className="w";w.textContent=s;f.append(w);W.push(w)});c.replaceWith(f)}else walk(c)});walk(el)});
const lw=()=>{const r=ab.getBoundingClientRect(),p=clamp((innerHeight*.82-r.top)/(r.height*.62),0,1.05),k=p*W.length;W.forEach((w,i)=>w.classList.toggle("lit",i<k))};
(()=>{const ims=$$("#abf img"),cap=["Gold Burst","Sphere Room","Veil of Smoke"],dots=$$(".ab-f .dots b");let k=0;
 if(RM)return;ims[0].classList.add("kb");
 setInterval(()=>{if(document.hidden)return;const r=ab.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
  ims[k].classList.remove("on");k=(k+1)%ims.length;ims[k].classList.remove("kb");void ims[k].offsetWidth;ims[k].classList.add("on","kb");
  $("#abc").textContent=cap[k];$("#abn").textContent=String(k+1).padStart(2,"0");dots.forEach((d,j)=>d.classList.toggle("on",j===k))},6500)})();

/* ── 스크롤 연출: 히어로 깊이 · 존 진입 · 전역 빛 ── */
const ps=$$("[data-sp]"),Z=$$(".zone"),H1=$(".hero h1"),HC=$("#hc"),HB=$("#hb"),CV=$("#cv"),PG=$("#pg"),VE=$("#veil");let tk=0;
function par(){tk=0;const vh=innerHeight,y=scrollY,hs=Math.min(y/vh,1),prog=y/Math.max(rt.scrollHeight-vh,1);
 hd.classList.toggle("s",y>40);
 PG.style.transform=`scaleX(${prog})`;
 VE.style.setProperty("--vx",(50+38*Math.sin(prog*Math.PI*3.2)).toFixed(1)+"%");VE.style.setProperty("--vy",(14+70*Math.abs(Math.sin(prog*Math.PI*1.6))).toFixed(1)+"%");
 lw();
 if(RM)return;
 if(y<vh*1.2){H1.style.transform=`translate3d(0,${-hs*110}px,0) scale(${1-hs*.08})`;HC.style.opacity=1-hs*1.25;HB.style.opacity=Math.max(0,1-hs*2.2);CV.style.transform=`translate3d(0,${y*.38}px,0) scale(${1+hs*.08})`}
 ps.forEach(e=>{const r=e.parentElement.getBoundingClientRect();if(r.bottom<-200||r.top>vh+200)return;const p=r.top+r.height/2-vh/2;e.style.transform=`translate3d(0,${-p*e.dataset.sp}px,0)`});
 Z.forEach(z=>{const r=z.getBoundingClientRect();if(r.bottom<-vh*.2||r.top>vh*1.2)return;const e=clamp(1-r.top/vh,0,1),p=clamp(-r.top/(r.height-vh),0,1);z.style.setProperty("--e",e.toFixed(3));z.style.setProperty("--p",p.toFixed(3));if(e>.72)z.classList.add("in")});
}
addEventListener("scroll",()=>{if(!tk)tk=requestAnimationFrame(par)},{passive:true});addEventListener("resize",par);
if(RM)Z.forEach(z=>z.classList.add("in"));
par();

/* ── Zone 03: 손끝을 따라 움직이는 빛 ── */
(()=>{const s=$("#z3s"),z=s.closest(".zone"),im=s.querySelector(".z-main");
 s.addEventListener("pointermove",e=>{const r=s.getBoundingClientRect(),fx=(e.clientX-r.left)/r.width;z.style.setProperty("--mx",e.clientX-r.left+"px");z.style.setProperty("--my",e.clientY-r.top+"px");im.style.filter=`hue-rotate(${(fx-.5)*50}deg) saturate(1.2)`});
 s.addEventListener("pointerleave",()=>{im.style.filter=""})})();

/* ── 히어로 캔버스: 수평선에서 솟아오르는 빛 ── */
(()=>{const c=CV,x=c.getContext("2d");let w,h,d=1,t=0,mx=0,P=[],run=false,hz=.8,ty=.4,tw=.6;
 const ICE="72,189,235",GOLD="199,181,138",SIL="216,230,239";
 function rs(){d=Math.min(devicePixelRatio||1,2);w=c.width=Math.max(1,c.clientWidth*d);h=c.height=Math.max(1,c.clientHeight*d);
  const HH=$("#hero").offsetHeight||1,HW=$("#hero").offsetWidth||1;
  hz=clamp(HB.offsetTop/HH,.55,.92);ty=clamp((HC.offsetTop+H1.offsetTop+H1.offsetHeight/2)/HH,.2,.7);const rg=document.createRange();rg.selectNodeContents(H1);tw=clamp(rg.getBoundingClientRect().width/HW,.3,.95);
  P=Array.from({length:Math.round(Math.min(w*h/26000,140))},()=>({x:Math.random()*w,y:Math.random()*h,r:(.4+Math.random()*1.5)*d,s:(.08+Math.random()*.32)*d,a:Math.random(),g:Math.random()<.35}))}
 function f(){t+=.0032;x.globalCompositeOperation="source-over";x.globalAlpha=1;
  let g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,"#040c17");g.addColorStop(.55,"#071321");g.addColorStop(1,"#0b2035");x.fillStyle=g;x.fillRect(0,0,w,h);
  const sp=Math.min(scrollY/innerHeight,1),hy=h*hz,cx=w*(.5+mx*.05+Math.sin(t*.45)*.07);
  x.globalCompositeOperation="lighter";x.globalAlpha=Math.min(t/1.1,1);
  for(let i=0;i<13;i++){const a=((i-6)*.165+Math.sin(t*1.05+i*1.27)*.07+mx*.12)*(1+sp*.7),col=i%4===1?GOLD:i%5===3?SIL:ICE,L=h*1.3,wd=(w*.022+i%4*7*d)*(1.1+.35*Math.sin(t*1.3+i));
   x.save();x.translate(cx,hy);x.rotate(Math.PI+a);const gr=x.createLinearGradient(0,0,0,L);gr.addColorStop(0,`rgba(${col},.2)`);gr.addColorStop(.35,`rgba(${col},.06)`);gr.addColorStop(1,`rgba(${col},0)`);
   x.fillStyle=gr;x.beginPath();x.moveTo(-1.5*d,0);x.lineTo(1.5*d,0);x.lineTo(wd,L);x.lineTo(-wd,L);x.fill();x.restore()}
  g=x.createRadialGradient(cx,hy,0,cx,hy,Math.max(w,h)*.42);g.addColorStop(0,`rgba(${ICE},.34)`);g.addColorStop(.25,`rgba(${ICE},.09)`);g.addColorStop(1,`rgba(${ICE},0)`);x.fillStyle=g;x.fillRect(0,0,w,h);
  g=x.createLinearGradient(0,0,w,0);g.addColorStop(0,`rgba(${ICE},0)`);g.addColorStop(.3,`rgba(${ICE},.7)`);g.addColorStop(.5,`rgba(${SIL},1)`);g.addColorStop(.7,`rgba(${GOLD},.7)`);g.addColorStop(1,`rgba(${GOLD},0)`);
  x.shadowColor=`rgb(${ICE})`;x.shadowBlur=36*d;x.fillStyle=g;x.fillRect(0,hy-.75*d,w,1.5*d);x.shadowBlur=0;
  g=x.createLinearGradient(0,hy,0,h);g.addColorStop(0,`rgba(${ICE},.14)`);g.addColorStop(1,`rgba(${ICE},0)`);x.fillStyle=g;x.fillRect(0,hy,w,h-hy);
  /* 타이틀 뒤 차광층: 광선이 글자를 덮지 않도록 */
  x.globalCompositeOperation="source-over";x.save();x.translate(w/2,h*ty);x.scale(Math.max(w*tw*.62,1)/(h*.3),1);
  g=x.createRadialGradient(0,0,0,0,0,h*.3);g.addColorStop(0,"rgba(5,13,24,.86)");g.addColorStop(.55,"rgba(5,13,24,.55)");g.addColorStop(1,"rgba(5,13,24,0)");x.fillStyle=g;x.fillRect(-h,-h*.32,h*2,h*.64);x.restore();
  x.globalCompositeOperation="lighter";
  P.forEach(p=>{p.y-=p.s;p.x+=Math.sin(t*3+p.a*9)*.25*d;if(p.y<0){p.y=h;p.x=Math.random()*w}const tw2=.5+.5*Math.sin(t*6+p.a*20);x.fillStyle=p.g?`rgba(${GOLD},${(.1+.45*p.a)*tw2})`:`rgba(${SIL},${(.06+.3*p.a)*tw2})`;x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()});
  if(run&&!RM)requestAnimationFrame(f)}
 addEventListener("resize",()=>{rs();if(!run)f()});rs();f();
 if(document.fonts)document.fonts.ready.then(()=>{rs();if(!run)f()});
 if(FINE)addEventListener("pointermove",e=>mx=e.clientX/innerWidth-.5,{passive:true});
 new IntersectionObserver(es=>{const v=es[0].isIntersecting;if(v&&!run&&!RM){run=true;f()}else if(!v)run=false}).observe($("#hero"));})();

/* ── 갤러리 라이트박스 ── */
let cur=0,tx0=0,last;const lb=$("#lb"),li=$("#li"),gb=$$("#g button");
function show(i){cur=(i+G.length)%G.length;li.style.opacity=0;setTimeout(()=>{if(li.dataset.q!==G[cur][0])applyImg(li,G[cur][0],"(max-width:860px) 100vw, 60vw",{eager:1,pri:"high",noPos:1});li.alt=G[cur][2];$("#lc").innerHTML=`<b lang="en">${G[cur][1]}</b><small>${G[cur][2]}</small>`;$("#lnum").innerHTML=`${String(cur+1).padStart(2,"0")}<i>/ ${String(G.length).padStart(2,"0")}</i>`;li.style.opacity=1},RM?0:200)}
gb.forEach(b=>b.onclick=()=>{last=b;lb.classList.add("on");document.body.style.overflow="hidden";show(+b.dataset.i);$("#lx").focus()});
const cl=()=>{lb.classList.remove("on");document.body.style.overflow="";last&&last.focus()};
$("#lx").onclick=cl;$("#lp").onclick=()=>show(cur-1);$("#ln").onclick=()=>show(cur+1);
lb.addEventListener("click",e=>{if(e.target===lb||e.target.tagName==="FIGURE")cl()});
addEventListener("keydown",e=>{if(!lb.classList.contains("on"))return;if(e.key==="Escape")cl();if(e.key==="ArrowLeft")show(cur-1);if(e.key==="ArrowRight")show(cur+1);
 if(e.key==="Tab"){const f=[$("#lx"),$("#lp"),$("#ln")],i=f.indexOf(document.activeElement);e.preventDefault();f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus()}});
lb.addEventListener("touchstart",e=>tx0=e.touches[0].clientX,{passive:true});
lb.addEventListener("touchend",e=>{const dx=e.changedTouches[0].clientX-tx0;if(Math.abs(dx)>50)show(cur+(dx<0?1:-1))});

/* ── 영상 플레이어 ── */
const v=$("#v"),pl=$("#pl"),FM=$("#film"),amb=$("#amb"),ax=amb.getContext("2d");let fi=0;
const mm=s=>{s=Math.max(0,Math.floor(s||0));return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};
const ambDraw=src=>{try{ax.drawImage(src,0,0,amb.width,amb.height)}catch(e){}};
const ambLoop=()=>{if(!v.paused&&!v.ended){ambDraw(v);setTimeout(()=>requestAnimationFrame(ambLoop),80)}};
function lf(i){fi=i;const f=F[i];v.pause();v.src=A.v[f.k];if(FM.dataset.near)v.poster=IMG_DIR+f.g+".jpg";
 $("#ft").textContent=f.t;$("#fc").textContent=f.c;$("#ftag").textContent=f.en+"  ·  "+f.tag;$("#sk").value=0;$("#sk").style.setProperty("--v","0%");$("#tc").textContent="0:00";
 $$("#fl button").forEach((b,j)=>{b.classList.toggle("on",j===i);b.setAttribute("aria-current",j===i)});
 const im=new Image();im.onload=()=>ambDraw(im);if(FM.dataset.near)im.src=vName(f.g,480)}
$("#fl").innerHTML=F.map((f,i)=>`<button data-i="${i}"><span class="th"><img data-k="${f.g}" alt=""></span><span><span class="no" lang="en">${f.en}</span><span class="tt">${f.t}</span><small>${f.tag}</small></span></button>`).join("");
$$("#fl img").forEach(im=>applyImg(im,im.dataset.k,"70px"));
/* FILM 포스터·배경광은 영상 섹션에 가까워질 때 로딩 */
new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){FM.dataset.near=1;o.disconnect();const f=F[fi];if(!v.poster)v.poster=IMG_DIR+f.g+".jpg";const im=new Image();im.onload=()=>ambDraw(im);im.src=vName(f.g,480)}},{rootMargin:"900px 0px"}).observe(FM);
$("#fl").onclick=e=>{const b=e.target.closest("button");if(b){lf(+b.dataset.i);v.play()}};
const tg=()=>v.paused?v.play():v.pause();
$("#pp").onclick=tg;$("#pb").onclick=tg;v.onclick=tg;
v.muted=true;$("#mt").onclick=()=>{v.muted=!v.muted;$("#mt").setAttribute("aria-label",v.muted?"소리 켜기":"소리 끄기");$("#mti").style.display=v.muted?"":"none"};
$("#fs").onclick=()=>{const el=pl;if(document.fullscreenElement)document.exitFullscreen();else if(el.requestFullscreen)el.requestFullscreen();else if(v.webkitEnterFullscreen)v.webkitEnterFullscreen()};
const onPause=()=>{pl.classList.remove("playing");FM.classList.remove("pp");document.body.classList.remove("th");$("#pb").setAttribute("aria-label","재생");$("#pbi").setAttribute("d","M4 2.5v11l9-5.5z")};
v.onplay=()=>{pl.classList.add("playing");FM.classList.add("pp");document.body.classList.add("th");$("#pb").setAttribute("aria-label","일시정지");$("#pbi").setAttribute("d","M4 2.5h3v11H4zM9 2.5h3v11H9z");ambLoop()};
v.onpause=onPause;v.addEventListener("ended",onPause);
v.onloadedmetadata=()=>$("#td").textContent=mm(v.duration);
v.ontimeupdate=()=>{if(v.duration){const r=v.currentTime/v.duration;$("#sk").value=r*1000;$("#sk").style.setProperty("--v",r*100+"%");$("#tc").textContent=mm(v.currentTime)}};
$("#sk").oninput=e=>{if(v.duration){v.currentTime=e.target.value/1000*v.duration;e.target.style.setProperty("--v",e.target.value/10+"%")}};
v.addEventListener("seeked",()=>ambDraw(v));
lf(0);
new IntersectionObserver(es=>{if(!es[0].isIntersecting&&!v.paused)v.pause()},{threshold:.15}).observe(FM);

/* ── 예매 시연 ── */
const bk=$("#bk"),S={st:1,q:{g:1,y:0},pre:true,date:"",no:""};let prevSt=0,bumpK="";
const won=n=>n.toLocaleString("ko-KR")+"원",unit=t=>Math.round(t.p*(S.pre?1-t.pre:1)),cnt=()=>D.tk.reduce((s,t)=>s+S.q[t.id],0),tot=()=>D.tk.reduce((s,t)=>s+unit(t)*S.q[t.id],0);
const fd=s=>{const d=new Date(s+"T00:00");return s.replace(/-/g,".")+" ("+"일월화수목금토"[d.getDay()]+")"};
$("#info").innerHTML=`<dt>전시 기간</dt><dd>${D.period[0].replace(/-/g,".")} – ${D.period[1].replace(/-/g,".")}</dd><dt>운영 시간</dt><dd>${D.hours}<small>입장 마감 ${D.last} · 매주 월요일 휴관 (공휴일 제외)</small></dd><dt>장소</dt><dd>${D.venue}${D.addr?"<small>"+D.addr+"</small>":'<small class="tbd">상세 주소 확정 전 (데이터에서 수정)</small>'}</dd><dt>관람 요금</dt><dd>${D.tk.map(t=>t.n+" "+won(t.p)).join(" / ")}</dd><dt>할인</dt><dd>사전 예매 시 일반 입장권 20% 할인<small class="tbd">청소년 사전 예매 할인 여부는 확정 전</small></dd><dt>예매</dt><dd>이 페이지에서 예매</dd>`;
const AR='<span class="ar" aria-hidden="true"></span>';
function dr(){const st=["티켓","날짜","확인"].map((n,i)=>`<b class="${S.st===i+1?"on":S.st>i+1?"ok":""}"><i>0${i+1}</i>${n}</b>`).join("");let h=S.st<4?`<div class="stp">${st}</div>`:"";
 if(S.st===1)h+=`<h3>티켓 선택</h3>`+D.tk.map(t=>`<div class="row"><div><span class="nm2">${t.n}</span><small>${S.pre&&t.pre?"<s>"+won(t.p)+"</s>":""}${won(unit(t))}</small></div><div class="qty"><button data-a="m" data-k="${t.id}" aria-label="${t.n} 줄이기">−</button><output class="${bumpK===t.id?"bump":""}" aria-label="${t.n} 매수">${S.q[t.id]}</output><button data-a="p" data-k="${t.id}" aria-label="${t.n} 늘리기">+</button></div></div>`).join("")+`<label class="chk"><input type="checkbox" data-a="pre" ${S.pre?"checked":""}><span class="sw" aria-hidden="true"></span>사전 예매 할인 적용 (일반 20%)</label><p class="sv">${S.pre?"사전 예매로 "+won(D.tk.reduce((s,t)=>s+(t.p-unit(t))*S.q[t.id],0))+" 절약":"사전 예매 시 일반권 20% 할인"}</p><button class="btn fill big" data-a="n" ${cnt()?"":"disabled"}>${cnt()?`<span>${won(tot())} · 날짜 선택하기</span>${AR}`:"티켓을 선택해 주세요"}</button>`;
 if(S.st===2)h+=`<h3>관람 날짜</h3><div class="chips">${Object.entries(qd()).map(([k,v])=>`<button class="chip ${S.date===v?"on":""}" data-a="qd" data-k="${v}">${k}<small>${fd(v)}</small></button>`).join("")}</div><input type="date" id="dt" min="${D.period[0]}" max="${D.period[1]}" value="${S.date}" aria-label="관람 날짜"><p class="er" id="er" role="alert"></p><div class="acts"><button class="btn ghost" data-a="b">이전</button><button class="btn fill" data-a="n" id="dn" disabled>예매 내용 확인</button></div>`;
 if(S.st===3)h+=`<h3>예매 내용 확인</h3>${D.tk.filter(t=>S.q[t.id]).map(t=>`<div class="row"><span>${t.n} × ${S.q[t.id]}</span><span>${won(unit(t)*S.q[t.id])}</span></div>`).join("")}<div class="row"><span>관람일</span><span>${fd(S.date)}</span></div><div class="tot"><span>결제 예정 금액</span><span>${won(tot())}</span></div><div class="acts"><button class="btn ghost" data-a="b">이전</button><button class="btn fill" data-a="ok">예매 신청하기</button></div>`;
 if(S.st===4)h+=`<div class="done"><span class="lab">Reservation Complete</span><h3 lang="en">See you <em>beyond.</em></h3><p class="kr">예매 신청 과정이 끝났습니다.</p><div class="no"><b>${S.no}</b><small>시연 번호</small></div><div class="meta"><div><small>관람일</small><span>${fd(S.date)}</span></div><div><small>매수</small><span>${cnt()}매</span></div><div><small>금액</small><span>${won(tot())}</span></div></div><p class="warn">실제 결제와 예매는 이루어지지 않았습니다.</p><div class="acts"><button class="btn ghost" data-a="r">처음부터 다시</button></div></div>`;
 bk.innerHTML=`<div class="${prevSt!==S.st?"bk-in":""}">${h}</div>`;prevSt=S.st;bumpK="";
 const dt=$("#dt");if(dt){const ck=()=>{S.date=dt.value;const er=$("#er"),dn=$("#dn");let ok=!!S.date;er.textContent="";if(S.date){const dd=new Date(S.date+"T00:00");if(S.date<D.period[0]||S.date>D.period[1]){ok=false;er.textContent="전시 기간 안의 날짜를 선택해 주세요."}else if(dd.getDay()===D.closedDay){ok=false;er.textContent="월요일은 휴관일입니다. 다른 날짜를 선택해 주세요."}}dn.disabled=!ok;$$(".chip").forEach(c=>c.classList.toggle("on",c.dataset.k===S.date))};dt.oninput=ck;ck()}}
bk.addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(!b)return;const a=b.dataset.a,k=b.dataset.k;
 if(a==="m"){S.q[k]=Math.max(0,S.q[k]-1);bumpK=k}if(a==="p"){S.q[k]=Math.min(10,S.q[k]+1);bumpK=k}if(a==="pre")S.pre=b.checked;
 if(a==="qd")S.date=k;if(a==="n")S.st++;if(a==="b")S.st--;if(a==="ok"){S.no="DEMO-"+Math.random().toString(36).slice(2,8).toUpperCase();S.st=4}
 if(a==="r"){S.st=1;S.q={g:1,y:0};S.date=""}
 const fk=b.matches(".qty button")?`[data-a="${a}"][data-k="${k}"]`:a==="pre"?"input[data-a=pre]":a==="qd"?`[data-k="${k}"]`:null;dr();
 if(fk){const n=bk.querySelector(fk);n&&n.focus()}else if(["n","b","ok","r"].includes(a)){const n=bk.querySelector("h3,[data-a]");n&&n.setAttribute("tabindex","-1");n&&n.focus({preventScroll:true})}});
dr();
function iso(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function qd(){const o={},e=new Date(D.period[1]+"T00:00");let d=new Date(Math.max(new Date(D.period[0]+"T00:00"),new Date(new Date().toDateString())));for(let i=0;i<14&&d<=e;i++,d=new Date(d.getTime()+864e5)){const w=d.getDay();if(w===D.closedDay)continue;const k=w===6?"가까운 토요일":w===0?"가까운 일요일":"가장 빠른 평일";if(!o[k])o[k]=iso(d)}return o}
