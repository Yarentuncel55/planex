/* PLANMERKEZ demo — rehberli tur. Aynı senaryo hem sitedeki "Rehberli tur" düğmesini
   hem de video kaydını (index.html#kayit) sürer. Zaman saniye cinsindendir. */
(function(){
const {$,$$}=BP;
const q = s=>document.querySelector(s);
/* ------------------------------------------------ SENARYO */
const S = BP.TOUR_STEPS;
/* ------------------------------------------------ motor */
let T0=0, total=0, starts=[], cur=-1, fired=new Set(), live=false, paused=false, pauseAt=0, raf=0;
S.forEach(s=>{starts.push(total);total+=s.dur});
BP.TOUR_DUR = total;
const ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
function ui(){
  if(q(".tour-cap"))return;
  const d=document.createElement("div");d.innerHTML=`<div class="tour-cap"><div class="no"><b></b><span></span></div><div class="tx"><div class="grp"></div><div class="tt"></div><div class="dd"></div></div><div class="ctl"></div></div>
  <div class="tour-ring"></div><svg class="tour-cur" viewBox="0 0 24 24"><path d="M4 2l15 11.5-6.6 1.1 3.9 7.6-3 1.5-3.9-7.7L4 20.6z" fill="#fff" stroke="#0e1930" stroke-width="1.6" stroke-linejoin="round"/></svg><div class="tour-rip"></div><div class="tour-progress"></div>
  <div class="splash" id="spIntro">${BP.LOGO(120)}<div class="w">PLAN<b>MERKEZ</b></div><div class="s">HER ADIM PLANLI.</div><div class="t">Üretim planlama, MRP ve üretim takip portalı.<br><span style="color:#8ea2c4;font-size:22px">ERP · BI · MES verisi tek ekranda</span></div><div class="disc">Demo · videodaki tüm rakamlar, kodlar, müşteri ve sipariş bilgileri temsilidir</div></div>
  <div class="splash" id="spOutro">${BP.LOGO(96)}<div class="w" style="font-size:66px">Excel tablolarından<br>tek bir planlama portalına.</div>
   <div class="chips"><div class="chip"><b>30+</b>ekran ve görünüm</div><div class="chip"><b>4</b>üretim sitesi</div><div class="chip"><b>ERP · BI · MES</b>tek portalda</div><div class="chip"><b>07:00</b>her sabah otomatik güncelleme</div><div class="chip"><b>Rol bazlı</b>erişim & ortak notlar</div></div>
   <div class="disc">Demo sürüm · tüm veriler rastgele üretilmiştir, gerçek bir fabrikaya ait değildir</div></div>`;
  [...d.children].forEach(c=>document.body.appendChild(c));
  if(!BP.rec){q(".tour-cap .ctl").innerHTML=`<button id="tPrev">‹ Önceki</button><button id="tPause">❚❚ Duraklat</button><button id="tNext">Sonraki ›</button><button id="tStop">✕ Kapat</button>`;
    q("#tPrev").onclick=()=>jump(Math.max(1,cur-1));q("#tNext").onclick=()=>jump(Math.min(S.length-1,cur+1));q("#tStop").onclick=stop;
    q("#tPause").onclick=()=>{paused=!paused;if(paused)pauseAt=performance.now();else T0+=performance.now()-pauseAt;q("#tPause").textContent=paused?"▶ Devam":"❚❚ Duraklat"};
    document.addEventListener("keydown",e=>{if(!live)return;if(e.key==="ArrowRight")jump(Math.min(S.length-1,cur+1));if(e.key==="ArrowLeft")jump(Math.max(1,cur-1));if(e.key==="Escape")stop()})}
}
function nav(h){history.replaceState(null,"",location.pathname+location.search+h);BP.render();window.scrollTo(0,0)}
function el(sel){if(!sel)return null;try{return q(sel)}catch(e){return null}}
function center(e,a){const r=e.getBoundingClientRect();return [r.left+Math.min(r.width/2,a&&a.type?40:r.width/2),r.top+Math.min(r.height/2,22)]}
let curPos=[window.innerWidth*.6,window.innerHeight*.7], from=null;
function setStep(i){cur=i;fired=new Set();const s=S[i];
  q("#spIntro").classList.toggle("on",s.splash==="intro");q("#spOutro").classList.toggle("on",s.splash==="outro");
  $$(".splash").forEach(x=>{if(!x.classList.contains("on"))x.style.opacity=0});
  if(s.splash){q(".tour-cap").classList.remove("on");q(".tour-ring").classList.remove("on");q(".tour-cur").style.display="none";if(s.splash==="intro")nav("#/");return}
  const here=location.hash.replace(/#kayit$/,"");
  if(!(s.stay&&(here===s.h||here.startsWith(s.h))))nav(s.h);
  const pg=S.filter(x=>!x.splash&&!x.stay),N=pg.length;let n=0;for(let k=0;k<=i;k++)if(!S[k].splash&&!S[k].stay)n++;
  q(".tour-cap .no b").textContent=String(n).padStart(2,"0");q(".tour-cap .no span").textContent="/ "+N;
  q(".tour-cap .grp").textContent=s.grp;q(".tour-cap .tt").textContent=s.t;q(".tour-cap .dd").textContent=s.d;
  q(".tour-cap").classList.remove("on");q(".tour-ring").classList.remove("on");q(".tour-cur").style.display="block";
}
function doAct(a){
  if(a.js){try{(new Function(a.js))()}catch(e){}}
  if(a.click&&!a.noclick){const e=el(a.click);if(e){e.dispatchEvent(new MouseEvent("click",{bubbles:true}));const [x,y]=center(e,a);rip(x,y)}}
}
let ripT=-9,ripXY=[0,0];function rip(x,y){ripT=BP.now();ripXY=[x,y]}
function kmFill(t){if(t!=="@KM")return t;const r=BP.D.tumSiparis().find(x=>x.ie&&x.durum==="Normal"&&x.kalan>0&&x.hazir<60&&BP.daysBetween(BP.today,x.termin)>18)||BP.D.tumSiparis().find(x=>x.ie&&x.kalan>0);return r?r.no.split("/")[0]:"*126500"}
BP.tour = {
  update(sec){
    let i=0;while(i<S.length-1&&sec>=starts[i+1])i++;
    if(i!==cur)setStep(i);
    const s=S[i],u=sec-starts[i];
    q(".tour-progress").style.width=(sec/total*100)+"%";
    if(s.splash){const sp=q(s.splash==="intro"?"#spIntro":"#spOutro");const o=Math.min(1,u/.6)*(s.splash==="intro"?1-Math.max(0,(u-(s.dur-.6))/.6):1);sp.style.opacity=o;
      [...sp.children].forEach((c,k)=>{if(c.classList.contains("disc"))return;const p=ease(Math.max(0,Math.min(1,(u-.2-k*.25)/.7)));c.style.opacity=p;c.style.transform=`translateY(${(1-p)*18}px)`});
      $$(".chip",sp).forEach((c,k)=>{const p=ease(Math.max(0,Math.min(1,(u-1.6-k*.18)/.5)));c.style.opacity=p;c.style.transform=`translateY(${(1-p)*14}px)`});return}
    const cap=q(".tour-cap"),co=Math.max(0,Math.min(1,(u-.45)/.4,(s.dur-.2-u)/.3));cap.classList.add("on");cap.style.opacity=co;cap.style.transform=`translateY(${(1-co)*14}px)`;
    const acts=s.acts||[];
    /* eylemler */
    acts.forEach((a,k)=>{const key=k;
      if(a.type){const e=el(a.type);if(e&&u>=a.at){const txt=kmFill(a.text);const nch=Math.min(txt.length,Math.floor((u-a.at)/(a.len||1)*txt.length+1e-6)+0);const want=txt.slice(0,nch);if(e.value!==want){e.value=want;e.dispatchEvent(new Event("input",{bubbles:true}))}if(u>=a.at+(a.len||1)&&!fired.has(key)){fired.add(key);e.value=txt;e.dispatchEvent(new Event("input",{bubbles:true}));e.dispatchEvent(new KeyboardEvent("keydown",{key:"Enter",bubbles:true}))}}}
      else if(a.scroll){const e=el(a.scroll);if(e&&u>=a.at&&u<=a.at+(a.len||1)+.05){if(!a._y0||a._s!==cur){a._s=cur;a._y0=window.scrollY;a._y1=Math.max(0,window.scrollY+e.getBoundingClientRect().top-(a.off||90))}const p=ease(Math.min(1,(u-a.at)/(a.len||1)));window.scrollTo(0,a._y0+(a._y1-a._y0)*p)}}
      else if(u>=a.at&&!fired.has(key)){fired.add(key);doAct(a)}});
    /* vurgu halkası */
    const ra=acts.find(a=>a.ring&&u>=a.at&&u<a.at+(a.len||2));const ring=q(".tour-ring");
    if(ra){const e=el(ra.ring);if(e){const r=e.getBoundingClientRect();Object.assign(ring.style,{left:(r.left-6)+"px",top:(Math.max(64,r.top)-6)+"px",width:(r.width+12)+"px",height:(Math.min(r.bottom,innerHeight-150)-Math.max(64,r.top)+12)+"px"});ring.classList.add("on");ring.style.opacity=Math.max(0,Math.min(1,(u-ra.at)/.35,(ra.at+(ra.len||2)-u)/.35))}}else{ring.classList.remove("on");ring.style.opacity=0}
    /* imleç: bir sonraki hedefe doğru süzülür */
    const tg=acts.map(a=>({a,at:a.at,sel:a.click||a.type||a.ring})).filter(x=>x.sel);
    let nx=tg.find(x=>x.at>=u-.05), pv=[...tg].reverse().find(x=>x.at<u-.05);
    let target=null;if(nx){const e=el(nx.sel);if(e){target=center(e,nx.a)}}
    if(!target&&pv){const e=el(pv.sel);if(e)target=center(e,pv.a)}
    if(!target)target=[innerWidth*.62,innerHeight*.62];
    if(nx&&target){const st=Math.max(pv?pv.at+.25:0,nx.at-1.1);const p=ease(Math.max(0,Math.min(1,(u-st)/(nx.at-st||1))));if(!from||from.k!==cur+":"+nx.at){from={k:cur+":"+nx.at,p:curPos.slice()}}curPos=[from.p[0]+(target[0]-from.p[0])*p,from.p[1]+(target[1]-from.p[1])*p]}
    else curPos=target;
    const c=q(".tour-cur");c.style.transform=`translate(${curPos[0]}px,${curPos[1]}px)`;
    const rp=q(".tour-rip"),rt=(BP.now()-ripT)/450;if(rt>=0&&rt<1){rp.style.opacity=1-rt;rp.style.left=ripXY[0]+"px";rp.style.top=ripXY[1]+"px";rp.style.transform=`scale(${.4+rt})`}else rp.style.opacity=0;
  },
  start(){ui();live=true;paused=false;document.documentElement.classList.add("touring");T0=performance.now()-starts[1]*1000;cur=-1;
    const loop=()=>{if(!live)return;if(!paused)BP.tour.update((performance.now()-T0)/1000);if((performance.now()-T0)/1000>=total-.05&&!paused){stop();return}raf=requestAnimationFrame(loop)};loop()},
  rec(){ui();document.documentElement.classList.add("rec");cur=-1}
};
function jump(i){T0=performance.now()-starts[i]*1000;if(paused){pauseAt=performance.now()}cur=-1}
function stop(){live=false;cancelAnimationFrame(raf);if(q(".tour-cap"))q(".tour-cap").style.opacity=0;if(q(".tour-ring"))q(".tour-ring").style.opacity=0;["tour-cap","tour-ring"].forEach(c=>q("."+c)&&q("."+c).classList.remove("on"));q(".tour-cur")&&(q(".tour-cur").style.display="none");$$(".splash").forEach(x=>x.classList.remove("on"));q(".tour-progress")&&(q(".tour-progress").style.width=0);document.documentElement.classList.remove("touring");BP.closeDrawer();location.hash=location.hash||"#/"}
})();
