/* PLANEX demo — rehberli tur. Aynı senaryo hem sitedeki "Rehberli tur" düğmesini
   hem de video kaydını (index.html#kayit) sürer. Zaman saniye cinsindendir.
   Tüm animasyonlar zamana bağlıdır (kare kare kayıtta da aynı görünür). */
(function(){
const {$,$$}=BP;
const q = s=>document.querySelector(s);
/* ------------------------------------------------ SENARYO + bölüm kartları */
const CH={"Genel bakış":"Tüm siteler tek ekranda","Planlama":"Sipariş, rezerv ve site görünümü","Hatlar":"Hat performansı ve sıra uyumu",
  "MRP":"Malzeme, ambalaj ve satınalma","Karar Motoru":"“Bu sipariş ne zaman çıkar?”","Takip":"Siparişten lota uzanan zincir",
  "Stok":"Yaşlanan ve atıl stok","Ayarlar":"Kişiselleştirme ve yönetim"};
const CHDUR=/[?&]kisa=1/.test(location.search)?1.5:1.7;
/* soru-cevap modu: adımlarda q varsa bölüm kartları yerine her ekrandan önce bir soru kartı çıkar */
const QA=BP.TOUR_STEPS.some(s=>s.q),NQ=BP.TOUR_STEPS.filter(s=>s.q).length;
const S=[];{let last=null,n=0;BP.TOUR_STEPS.forEach(s=>{
  if(QA){if(s.q){n++;S.push({chapter:"?",question:s.q,ans:s.t,no:n,dur:Math.min(2.5,Math.max(2,1.65+s.q.length*.026))})}}
  else if(!s.splash&&!s.chapter){const m=s.grp.split(" · ")[0];if(m!==last){last=m;n++;S.push({chapter:m,no:n,dur:CHDUR})}}S.push(s)})}
BP.TOUR_STEPS=S;
/* ------------------------------------------------ motor */
let T0=0, total=0, starts=[], cur=-1, fired=new Set(), live=false, paused=false, pauseAt=0, raf=0;
S.forEach(s=>{starts.push(total);total+=s.dur});
BP.TOUR_DUR = total;
const ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const cl=x=>Math.max(0,Math.min(1,x));
const back=x=>{if(x<=0)return 0;if(x>=1)return 1;const c1=1.9,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2)};
const P=(u,a,d)=>ease(cl((u-a)/d));
const pad=n=>String(n).padStart(2,"0");
const chs=t=>[...t].map(c=>c===" "?" ":`<span class="ch">${c}</span>`).join("");
const wds=t=>t.split(" ").map(w=>`<span class="wd">${w}</span>`).join(" ");
function show(e,p,dy=24,blur=0){if(!e)return;e.style.opacity=p;e.style.transform=p>=1?"":`translateY(${(1-p)*dy}px)`;if(blur)e.style.filter=p>=1?"":`blur(${(1-p)*blur}px)`}
const BG=`<div class="bgfx"><i class="b1"></i><i class="b2"></i><i class="b3"></i><div class="grid"></div></div>`;
function ui(){
  if(q(".tour-cap"))return;
  const d=document.createElement("div");d.innerHTML=`<div class="tour-cap"><div class="no"><b></b><span></span></div><div class="tx"><div class="grp"></div><div class="tt"></div><div class="dd"></div></div><div class="ctl"></div><i class="pb"></i></div>
  <div class="tour-ring"></div><div class="tour-trail"><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="tour-halo"></div><svg class="tour-cur" viewBox="0 0 24 24"><path d="M4 2l15 11.5-6.6 1.1 3.9 7.6-3 1.5-3.9-7.7L4 20.6z" fill="#fff" stroke="#0e1930" stroke-width="1.5" stroke-linejoin="round"/></svg><div class="tour-rip"></div><div class="tour-rip r2"></div><div class="tour-progress"></div>
  <div class="splash" id="spIntro">${BG}<div class="lgw">${BP.LOGO(132)}</div><div class="w">${chs("PLAN")}<b>${chs("EX")}</b></div><div class="s">PLANLA · İZLE · YÖNET.</div><div class="t">${QA?`Planlamacının her gün sorduğu ${NQ} soru, tek ekranda cevaplanıyor`:"Üretim planlama, MRP ve üretim takip portalı"}</div>
   <div class="pills"><span>ERP</span><span>BI</span><span>MES</span><span class="hl">tek ekranda</span></div><div class="disc">Demo · videodaki tüm rakamlar, kodlar, müşteri ve sipariş bilgileri temsilidir</div></div>
  <div class="splash" id="spOutro">${BG}<div class="lgw">${BP.LOGO(96)}</div><div class="w ow">${QA?`${wds(NQ+" soru. Tek ekran.")}<br>${wds("Anında cevap.")}`:`${wds("Excel tablolarından")}<br>${wds("tek bir planlama portalına.")}`}</div>
   <div class="chips"><div class="chip"><b data-to="30" data-suf="+">30+</b>ekran ve görünüm</div><div class="chip"><b>1+ site</b>tek veya çok tesisli yapıya uyumlu</div><div class="chip"><b>ERP · BI · MES</b>tek portalda</div><div class="chip"><b>Anlık</b>her an güncel veri</div><div class="chip"><b>Rol bazlı</b>erişim & ortak notlar</div></div>
   <div class="cta"><span>Demoyu kendiniz gezin</span><b>yarentuncel55.github.io/planex</b></div>
   <div class="disc">Demo sürüm · tüm veriler rastgele üretilmiştir, gerçek bir fabrikaya ait değildir</div></div>
  <div class="chap" id="spChap">${BG}<div class="cbig"></div><div class="cin"><div class="cno"></div><div class="cline"></div><div class="ctt"></div><div class="csub"></div></div></div><div class="chedge"></div>`;
  [...d.children].forEach(c=>document.body.appendChild(c));if(QA)document.documentElement.classList.add("qa-mode");
  if(!BP.rec){q(".tour-cap .ctl").innerHTML=`<button id="tPrev">‹ Önceki</button><button id="tPause">❚❚ Duraklat</button><button id="tNext">Sonraki ›</button><button id="tStop">✕ Kapat</button>`;
    q("#tPrev").onclick=()=>jump(prevPage(cur));q("#tNext").onclick=()=>jump(nextPage(cur));q("#tStop").onclick=stop;
    q("#tPause").onclick=()=>{paused=!paused;if(paused)pauseAt=performance.now();else T0+=performance.now()-pauseAt;q("#tPause").textContent=paused?"▶ Devam":"❚❚ Duraklat"};
    document.addEventListener("keydown",e=>{if(!live)return;if(e.key==="ArrowRight")jump(nextPage(cur));if(e.key==="ArrowLeft")jump(prevPage(cur));if(e.key==="Escape")stop()})}
}
const nextPage=i=>{let k=i+1;while(k<S.length-1&&S[k].chapter)k++;return Math.min(S.length-1,k)};
const prevPage=i=>{let k=i-1;while(k>1&&S[k].chapter)k--;return Math.max(1,k)};
function nav(h){history.replaceState(null,"",location.pathname+location.search+h);BP.render();window.scrollTo(0,0)}
function el(sel){if(!sel)return null;try{return q(sel)}catch(e){return null}}
function center(e,a){const r=e.getBoundingClientRect();return [r.left+Math.min(r.width/2,a&&a.type?40:r.width/2),r.top+Math.min(r.height/2,22)]}
let curPos=[window.innerWidth*.6,window.innerHeight*.7], from=null, hist=[];
/* dikkat çekici imleç: sarı ışık halesi, hareket izi, tıklamada çift dalga */
const TIP=[6.3,3.2];
function ptr(on){["tour-halo","tour-trail"].forEach(c=>{const e=q("."+c);if(e)e.style.display=on?"block":"none"});if(!on)hist=[]}
function drawPtr(sec,press){
  const x=curPos[0]+TIP[0],y=curPos[1]+TIP[1];
  const h=q(".tour-halo"),pl=1+.09*Math.sin(sec*5.2);
  h.style.transform=`translate(${x}px,${y}px) scale(${pl*(press<1?.72+.28*press:1)})`;h.style.opacity=press<1?1:.92;
  hist.push([x,y]);if(hist.length>14)hist.shift();
  $$(".tour-trail i").forEach((g,k)=>{const j=hist.length-1-(k+1)*2;if(j<0){g.style.opacity=0;return}
    const [gx,gy]=hist[j],d=Math.hypot(x-gx,y-gy);g.style.opacity=Math.min(1,d/50)*(1-(k+1)/7)*.85;g.style.transform=`translate(${gx}px,${gy}px) scale(${1-k*.12})`});
  const r=(BP.now()-ripT)/650;
  $$(".tour-rip").forEach((rp,k)=>{const t=r-k*.2;if(t>=0&&t<1){rp.style.opacity=(1-t)*.95;rp.style.left=ripXY[0]+"px";rp.style.top=ripXY[1]+"px";rp.style.transform=`scale(${.3+1.9*ease(t)})`}else rp.style.opacity=0})}
function resetMain(){const m=q(".main");if(m){m.style.transform="";m.style.opacity="";m.style.transformOrigin=""}}
function setStep(i){cur=i;fired=new Set();const s=S[i];
  if(s.chapter){const c=q("#spChap");c.classList.add("on");c.classList.toggle("qa",!!s.question);
    if(s.question){q("#spChap .cno").textContent=`SORU ${pad(s.no)} / ${pad(NQ)}`;q("#spChap .cbig").textContent="?";
      q("#spChap .ctt").innerHTML=("“"+s.question+"”").split(" ").map(w=>`<span class="wq">${chs(w)}</span>`).join(" ")+'<i class="caret"></i>';q("#spChap .csub").innerHTML=`<span class="ans">✓ Cevap</span>${s.ans}`}
    else{q("#spChap .cno").textContent="BÖLÜM "+pad(s.no);q("#spChap .cbig").textContent=pad(s.no);
      q("#spChap .ctt").innerHTML=chs(s.chapter);q("#spChap .csub").textContent=CH[s.chapter]||""}
    q(".tour-cap").classList.remove("on");q(".tour-cap").style.opacity=0;q(".tour-ring").classList.remove("on");q(".tour-ring").style.opacity=0;q(".tour-cur").style.display="none";return}
  q("#spIntro").classList.toggle("on",s.splash==="intro");q("#spOutro").classList.toggle("on",s.splash==="outro");
  $$(".splash").forEach(x=>{if(!x.classList.contains("on"))x.style.opacity=0});
  if(!(S[i-1]&&S[i-1].chapter)){q("#spChap").classList.remove("on");q(".chedge").style.display="none"}
  resetMain();
  if(s.splash){q(".tour-cap").classList.remove("on");q(".tour-ring").classList.remove("on");q(".tour-cur").style.display="none";if(s.splash==="intro")nav("#/");return}
  const here=location.hash.replace(/#kayit$/,"");
  if(!(s.stay&&(here===s.h||here.startsWith(s.h))))nav(s.h);
  const pg=S.filter(x=>!x.splash&&!x.stay&&!x.chapter),N=pg.length;let n=0;for(let k=0;k<=i;k++)if(!S[k].splash&&!S[k].stay&&!S[k].chapter)n++;
  q(".tour-cap .no b").textContent=pad(n);q(".tour-cap .no span").textContent="/ "+N;
  q(".tour-cap .grp").textContent=QA?"✓ Cevap · "+s.grp:s.grp;q(".tour-cap .tt").innerHTML=wds(s.t);q(".tour-cap .dd").textContent=s.d;
  q(".tour-cap").classList.remove("on");q(".tour-ring").classList.remove("on");q(".tour-cur").style.display="block";
}
function doAct(a){
  if(a.js){try{(new Function(a.js))()}catch(e){}}
  if(a.click&&!a.noclick){const e=el(a.click);if(e){e.dispatchEvent(new MouseEvent("click",{bubbles:true}));const [x,y]=center(e,a);rip(x,y)}}
}
let ripT=-9,ripXY=[0,0];function rip(x,y){ripT=BP.now();ripXY=[x,y]}
function kmFill(t){if(t!=="@KM")return t;const r=BP.D.tumSiparis().find(x=>x.ie&&x.durum==="Normal"&&x.kalan>0&&x.hazir<60&&BP.daysBetween(BP.today,x.termin)>18)||BP.D.tumSiparis().find(x=>x.ie&&x.kalan>0);return r?r.no.split("/")[0]:"*126500"}
/* arka plan: süzülen ışık lekeleri ve kayan ızgara */
function bg(root,t){const b=$$(".bgfx i",root),g=root.querySelector(".bgfx .grid");
  if(b[0])b[0].style.transform=`translate(${Math.sin(t*.45)*7}vw,${Math.cos(t*.37)*5}vw)`;
  if(b[1])b[1].style.transform=`translate(${Math.cos(t*.4)*-6}vw,${Math.sin(t*.5)*-5}vw)`;
  if(b[2])b[2].style.transform=`translate(${Math.sin(t*.6+1)*8}vw,${Math.cos(t*.5+2)*-6}vh)`;
  if(g)g.style.transform=`translate(${(t*14)%60}px,${(t*9)%60}px)`}
function logo(sp,u,a){
  const lw=sp.querySelector(".lgw"),pl=back(cl((u-a)/.6));lw.style.opacity=cl((u-a)/.25);lw.style.transform=`scale(${.55+.45*pl})`;
  $$(".lb",sp).forEach((e,k)=>{const p=ease(cl((u-a-.2-k*.22)/.4));e.style.strokeDasharray="1 1";e.style.strokeDashoffset=1-p;e.style.opacity=p>0?1:0});
  sp.querySelector(".ld").style.transform=`scale(${back(cl((u-a-.72)/.35))})`}
function intro(sp,u,s,sec){
  bg(sp,sec);logo(sp,u,.05);
  $$(".w .ch",sp).forEach((e,k)=>show(e,ease(cl((u-.62-k*.055)/.45)),46,12));
  sp.querySelector(".w").style.transform=`scale(${1+u*.01})`;
  const so=sp.querySelector(".s"),ps=P(u,1.2,.7);so.style.opacity=ps;so.style.letterSpacing=(6+(1-ps)*12)+"px";
  show(sp.querySelector(".t"),P(u,1.5,.5),18);
  $$(".pills span",sp).forEach((e,k)=>{const p=back(cl((u-1.85-k*.12)/.4));e.style.opacity=cl((u-1.85-k*.12)/.2);e.style.transform=`scale(${.6+.4*p})`});
  sp.querySelector(".disc").style.opacity=P(u,2.2,.6)*.9;
  const toChap=S[cur+1]&&S[cur+1].chapter;
  sp.style.opacity=cl(u/.35)*(toChap?1:1-cl((u-(s.dur-.55))/.55));
}
function outro(sp,u,s,sec){
  bg(sp,sec);sp.style.opacity=cl(u/.5);logo(sp,u,.15);
  $$(".ow .wd",sp).forEach((e,k)=>show(e,ease(cl((u-.45-k*.09)/.45)),34,8));
  $$(".chip",sp).forEach((c,k)=>{const a=1.45+k*.15,p=back(cl((u-a)/.45));c.style.opacity=cl((u-a)/.25);c.style.transform=`translateY(${(1-p)*22}px) scale(${.9+.1*p})`;
    const b=c.querySelector("b[data-to]");if(b)b.textContent=Math.round(+b.dataset.to*ease(cl((u-a)/1.1)))+(b.dataset.suf||"")});
  const ct=sp.querySelector(".cta"),pc=back(cl((u-2.75)/.5));ct.style.opacity=cl((u-2.75)/.25);ct.style.transform=`scale(${.85+.15*pc})`;
  const cb=ct.querySelector("b");cb.style.boxShadow=`0 0 ${18+14*Math.sin(u*3.2)}px rgba(226,61,54,${.45+.2*Math.sin(u*3.2)})`;
  sp.querySelector(".disc").style.opacity=P(u,3.2,.6)*.9;
}
function edge(p){const ed=q(".chedge");ed.style.display=p>0&&p<1?"block":"none";ed.style.left=`calc(${p*100}vw - 7px)`}
function chapter(c,u,s,sec){
  bg(c,sec);const p=ease(cl(u/.42));c.style.clipPath=`inset(0 ${(1-p)*100}% 0 0)`;edge(p);
  show(c.querySelector(".cno"),P(u,.22,.4),16);c.querySelector(".cline").style.width=(160*P(u,.3,.55))+"px";
  if(s.question){/* soru harf harf yazılır, imleç yanıp söner, sonra cevap etiketi gelir */
    const ch=$$(".ctt .ch",c),t0=.3,dt=Math.min(.03,.95/ch.length),tEnd=t0+ch.length*dt;
    let lastOn=null;ch.forEach((e,k)=>{const p=cl((u-t0-k*dt)/.12);e.style.display=u>=t0+k*dt?"inline-block":"none";if(e.style.display!=="none")lastOn=e;e.style.opacity=.35+.65*p;e.style.transform=p>=1?"":`translateY(${(1-p)*10}px)`});
    const cr=c.querySelector(".caret");if(cr){if(lastOn&&lastOn.nextSibling!==cr)lastOn.after(cr);cr.style.opacity=u<tEnd?1:(Math.floor((u-tEnd)*3.4)%2?0:1)}
    const ps=back(cl((u-tEnd-.12)/.4)),cs=c.querySelector(".csub");cs.style.opacity=cl((u-tEnd-.12)/.2);cs.style.transform=`translateY(${(1-ps)*18}px) scale(${.9+.1*ps})`;
    const bgp=P(u,.05,.6),cb=c.querySelector(".cbig");cb.style.opacity=bgp;cb.style.transform=`rotate(${-14+8*Math.sin(u*2.2)}deg) scale(${.7+.3*back(cl(u/.7))})`;return}
  $$(".ctt .ch",c).forEach((e,k)=>show(e,ease(cl((u-.3-k*.035)/.4)),56,8));
  show(c.querySelector(".csub"),P(u,.6,.45),18);
  const bgp=P(u,.1,.9),cb=c.querySelector(".cbig");cb.style.opacity=bgp;cb.style.transform=`translateX(${(1-bgp)*120+(u*14)}px)`;
}
BP.tour = {
  update(sec){
    let i=0;while(i<S.length-1&&sec>=starts[i+1])i++;
    if(i!==cur)setStep(i);
    const s=S[i],u=sec-starts[i],prev=S[i-1];
    q(".tour-progress").style.width=(sec/total*100)+"%";
    if(s.chapter){ptr(false);chapter(q("#spChap"),u,s,sec);return}
    if(s.splash){ptr(false);(s.splash==="intro"?intro:outro)(q(s.splash==="intro"?"#spIntro":"#spOutro"),u,s,sec);return}
    ptr(true);
    /* bölüm kartından çıkış: perde sağa doğru açılır */
    const ch=q("#spChap");
    if(prev&&prev.chapter&&u<.6){const p=ease(cl(u/.55));ch.classList.add("on");ch.style.clipPath=`inset(0 0 0 ${p*100}%)`;bg(ch,sec);edge(p)}
    else if(ch.classList.contains("on")){ch.classList.remove("on");edge(1)}
    /* alt yazı */
    const cap=q(".tour-cap"),co=Math.max(0,Math.min(1,(u-.35)/.4,(s.dur-.2-u)/.3)),ci=ease(cl((u-.35)/.45));cap.classList.add("on");cap.style.opacity=co;cap.style.transform=`translateX(${(1-ci)*-46}px)`;
    $$(".tt .wd",cap).forEach((w,k)=>{const p=ease(cl((u-.5-k*.07)/.35));w.style.opacity=p;w.style.transform=p>=1?"":`translateY(${(1-p)*14}px)`});
    show(cap.querySelector(".dd"),P(u,.8,.45),8);show(cap.querySelector(".grp"),P(u,.4,.35),6);
    cap.querySelector(".no b").style.transform=`scale(${.4+.6*back(cl((u-.38)/.4))})`;
    cap.querySelector(".pb").style.width=(cl(u/s.dur)*100)+"%";
    const acts=s.acts||[];
    /* eylemler */
    acts.forEach((a,k)=>{const key=k;
      if(a.type){const e=el(a.type);if(e&&u>=a.at){const txt=kmFill(a.text);const nch=Math.min(txt.length,Math.floor((u-a.at)/(a.len||1)*txt.length+1e-6)+0);const want=txt.slice(0,nch);if(e.value!==want){e.value=want;e.dispatchEvent(new Event("input",{bubbles:true}))}if(u>=a.at+(a.len||1)&&!fired.has(key)){fired.add(key);e.value=txt;e.dispatchEvent(new Event("input",{bubbles:true}));e.dispatchEvent(new KeyboardEvent("keydown",{key:"Enter",bubbles:true}))}}}
      else if(a.scroll){const e=el(a.scroll);if(e&&u>=a.at&&u<=a.at+(a.len||1)+.05){if(!a._y0||a._s!==cur){a._s=cur;a._y0=window.scrollY;a._y1=Math.max(0,window.scrollY+e.getBoundingClientRect().top-(a.off||90))}const p=ease(Math.min(1,(u-a.at)/(a.len||1)));window.scrollTo(0,a._y0+(a._y1-a._y0)*p)}}
      else if(u>=a.at&&!fired.has(key)){fired.add(key);doAct(a)}});
    /* sayfa girişi + vurgulanan alana yumuşak yakınlaşma */
    const main=q(".main");let ty=0,mo=1,z=1;
    if(!s.stay){const p=ease(cl(u/.55));ty=(1-p)*30;mo=.2+.8*p}
    const ra=acts.find(a=>a.ring&&u>=a.at&&u<a.at+(a.len||2));
    if(ra&&main){if(ra._z!==cur){ra._z=cur;main.style.transform="";const e=el(ra.ring);if(e){const r=e.getBoundingClientRect(),mr=main.getBoundingClientRect();ra._ox=r.left-mr.left+r.width/2;ra._oy=r.top-mr.top+Math.min(r.height/2,200);ra._amp=(r.width>mr.width*.55||r.height>innerHeight*.55)?.035:.085}else ra._amp=0}
      const p=ease(cl(Math.min((u-ra.at)/.6,(ra.at+(ra.len||2)-u)/.5)));z=1+(ra._amp||0)*p;main.style.transformOrigin=`${ra._ox}px ${ra._oy}px`}
    if(main){main.style.transform=(ty||z!==1)?`translateY(${ty}px) scale(${z})`:"";main.style.opacity=mo<1?mo:""}
    /* vurgu halkası */
    const ring=q(".tour-ring");
    if(ra){const e=el(ra.ring);if(e){const r=e.getBoundingClientRect();Object.assign(ring.style,{left:(r.left-6)+"px",top:(Math.max(64,r.top)-6)+"px",width:(r.width+12)+"px",height:(Math.min(r.bottom,innerHeight-150)-Math.max(64,r.top)+12)+"px"});ring.classList.add("on");ring.style.opacity=Math.max(0,Math.min(1,(u-ra.at)/.35,(ra.at+(ra.len||2)-u)/.35))}}else{ring.classList.remove("on");ring.style.opacity=0}
    /* imleç: bir sonraki hedefe doğru süzülür, tıklamada basılır */
    const tg=acts.map(a=>({a,at:a.at,sel:a.click||a.type||a.ring})).filter(x=>x.sel);
    let nx=tg.find(x=>x.at>=u-.05), pv=[...tg].reverse().find(x=>x.at<u-.05);
    let target=null;if(nx){const e=el(nx.sel);if(e){target=center(e,nx.a)}}
    if(!target&&pv){const e=el(pv.sel);if(e)target=center(e,pv.a)}
    if(!target)target=[innerWidth*.62,innerHeight*.62];
    if(nx&&target){const st=Math.max(pv?pv.at+.25:0,nx.at-1.1);const p=ease(Math.max(0,Math.min(1,(u-st)/(nx.at-st||1))));if(!from||from.k!==cur+":"+nx.at){from={k:cur+":"+nx.at,p:curPos.slice()}}curPos=[from.p[0]+(target[0]-from.p[0])*p,from.p[1]+(target[1]-from.p[1])*p]}
    else curPos=target;
    let press=1;acts.forEach(a=>{if(a.click){const d=u-a.at;if(d>-.12&&d<.2)press=Math.min(press,.78+.22*Math.abs(d<0?d/.12:d/.2))}});
    q(".tour-cur").style.transform=`translate(${curPos[0]}px,${curPos[1]}px) scale(${press})`;
    drawPtr(sec,press);
  },
  start(){ui();live=true;paused=false;document.documentElement.classList.add("touring");T0=performance.now()-starts[1]*1000;cur=-1;
    const loop=()=>{if(!live)return;if(!paused)BP.tour.update((performance.now()-T0)/1000);if((performance.now()-T0)/1000>=total-.05&&!paused){stop();return}raf=requestAnimationFrame(loop)};loop()},
  rec(){ui();document.documentElement.classList.add("rec");cur=-1}
};
function jump(i){T0=performance.now()-starts[i]*1000;if(paused){pauseAt=performance.now()}cur=-1}
function stop(){live=false;cancelAnimationFrame(raf);if(q(".tour-cap"))q(".tour-cap").style.opacity=0;if(q(".tour-ring"))q(".tour-ring").style.opacity=0;["tour-cap","tour-ring"].forEach(c=>q("."+c)&&q("."+c).classList.remove("on"));q(".tour-cur")&&(q(".tour-cur").style.display="none");ptr(false);$$(".splash").forEach(x=>x.classList.remove("on"));q("#spChap")&&q("#spChap").classList.remove("on");q(".chedge")&&(q(".chedge").style.display="none");resetMain();q(".tour-progress")&&(q(".tour-progress").style.width=0);document.documentElement.classList.remove("touring");BP.closeDrawer();location.hash=location.hash||"#/"}
})();
