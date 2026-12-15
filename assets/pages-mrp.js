/* MRP sayfaları: Genel Bakış, İhtiyaç, İE/Hat, Sökük, Ambalaj Karşılaştırma, Kanban, Satınalma, Karar Motoru.
   Tüm veriler rastgele üretilmiş temsili verilerdir. */
(function(){
"use strict";
const {D,n,$,$$}=BP; const T=BP.today; const KUR=43.18;
const esc=BP.esc, sum=(a,f)=>a.reduce((s,x)=>s+f(x),0);

/* ---------------------------------------------------------------- küçük stil eki */
(function(){if(document.getElementById("mrpcss"))return;const s=document.createElement("style");s.id="mrpcss";s.textContent=`
.mfx{display:flex;align-items:center;gap:10px;flex-wrap:wrap;background:var(--blueBg);border:1px dashed color-mix(in srgb,var(--blue) 45%,transparent);border-radius:10px;padding:9px 14px;font-size:13px;color:var(--text)}
.mfx svg{width:16px;height:16px;color:var(--blue);flex:none}.mfx b{color:var(--blue)}.mfx .op{color:var(--textMute);font-weight:700}
.mfx .tm{background:var(--surface);border:1px solid var(--border);border-radius:7px;padding:2px 9px;font-weight:600}
.msplit{display:flex;height:9px;border-radius:99px;overflow:hidden;margin:8px 0 4px;background:rgba(255,255,255,.2)}.msplit i{display:block;height:100%}
.hgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(205px,1fr));gap:12px}
.hk{background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:12px 14px;cursor:pointer;box-shadow:var(--shadow);position:relative;border-top:3px solid var(--c,var(--blue))}
.hk:hover{border-color:var(--blue)}.hk.on{box-shadow:0 0 0 2px var(--blue),var(--shadow);background:var(--blueBg)}
.hk h4{margin:0 0 6px;font-size:14px;font-weight:800;display:flex;align-items:center;gap:6px}.hk h4 .bdg{margin-left:auto}
.hk .kk{display:grid;grid-template-columns:1fr 1fr 1fr;gap:4px;font-size:11px;color:var(--textMute);margin-bottom:8px}.hk .kk b{display:block;font-size:15px;color:var(--text);font-weight:800}
.kmflow{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:18px}
.kmst{background:var(--surface);border:1px solid var(--border);border-radius:12px;box-shadow:var(--shadow);padding:13px 14px;position:relative;border-top:4px solid var(--c,var(--green))}
.kmst:not(:last-child)::after{content:"";position:absolute;right:-15px;top:50%;width:12px;height:12px;border-top:3px solid var(--borderStrong);border-right:3px solid var(--borderStrong);transform:translateY(-50%) rotate(45deg)}
.kmst .no{width:24px;height:24px;border-radius:50%;background:var(--c,var(--green));color:#fff;font-weight:800;font-size:12px;display:inline-flex;align-items:center;justify-content:center;margin-right:7px}
.kmst h4{margin:0 0 9px;font-size:14px;font-weight:800;display:flex;align-items:center}
.kmst .ln{display:flex;justify-content:space-between;gap:8px;font-size:12.5px;padding:4px 0;border-bottom:1px dashed var(--border)}.kmst .ln:last-child{border-bottom:0}
.kmst .ln span:first-child{color:var(--textDim)}.kmst .ln span:last-child{font-weight:700;text-align:right}
.kmv{display:flex;align-items:center;gap:16px;border-radius:12px;padding:16px 20px;color:#fff;font-size:14px}
.kmv b.t{font-size:22px;font-weight:900;letter-spacing:-.4px;display:block}.kmv svg{width:34px;height:34px;flex:none}
.chips{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.chipk{border:1px solid var(--border);background:var(--surface);border-radius:99px;padding:5px 12px;font-size:12.5px;font-weight:600;cursor:pointer;font-family:"Cascadia Mono",Consolas,monospace;color:var(--blue)}
.chipk:hover{border-color:var(--blue);background:var(--blueBg)}
.mrng{display:flex;align-items:center;gap:10px}.mrng input[type=range]{flex:1;accent-color:var(--blue)}.mrng b{min-width:52px;text-align:right;font-size:15px}
.lst .it{display:flex;gap:10px;align-items:flex-start;padding:8px 0;border-bottom:1px solid var(--border);font-size:13px}.lst .it:last-child{border-bottom:0}
.cal div .dn{font-weight:800;font-size:12px}#mCal{grid-template-columns:repeat(7,minmax(0,1fr))}#mCal div{min-height:54px}#mCal div.h{min-height:auto}.mfx>span{line-height:2}
`;document.head.appendChild(s)})();

const fx=(html,note)=>`<div class="mfx" data-fade>${BP.ic("info")}<span>${html}</span>${note?`<span class="muted" style="margin-left:auto;font-size:12px">${note}</span>`:""}</div>`;
const tm=t=>`<span class="tm">${t}</span>`, op=t=>`<span class="op">${t}</span>`;
const sinif=x=>x.tip?"Ambalaj · "+x.tip:/Hammadde R-/.test(x.ad)?"Hammadde":/Karışım|Katkı/.test(x.ad)?"Karışım / Katkı":/Sarf S-/.test(x.ad)?"Sarf":x.grup==="Yarı mamul"?"Yarı mamul":"Ambalaj / Sarf";
const netCls=v=>v<0?"neg":v>0?"pos":"";
/* malzeme ↔ sipariş eşleşmesi (arama için) */
let _sm=null;const sipMap=()=>_sm||(_sm=(()=>{const o={};D.malzemeler().concat(D.ambalajlar()).forEach(x=>{const r=BP.rng("sm"+x.kod+x.site);o[x.kod+"|"+x.site]=D.siparisler(x.site).filter(()=>r.chance(.14))});return o})());
const sasNo=r=>"SAS-"+(26000+r.int(100,4999)), tlpNo=r=>"TLP-"+(81000+r.int(10,8999));
const weekEnd=()=>{const d=new Date(T);d.setHours(23,59,0,0);return BP.addDays(d,(7-(d.getDay()||7)))};

/* ====================================================== 1. MRP GENEL BAKIŞ */
BP.route("/mrp-durum",{title:"MRP Genel Bakış",crumb:"MRP › Genel Bakış",render(m){
  const r=BP.rng("mrpd"), mal=D.malzemeler(), mak=D.ambalajlar();
  const sites=D.SITES.map(s=>{const q=BP.rng("cost"+s);const hm={A:7.9,B:5.6,C:2.1,D:2.4}[s]*q.f(.92,1.08),amb={A:.62,B:.48,C:.21,D:.33}[s]*q.f(.9,1.1);return {s,hm,amb,top:hm+amb}});
  const top=sum(sites,x=>x.top), hmT=sum(sites,x=>x.hm), ambT=sum(sites,x=>x.amb);
  const uyHM=mal.filter(x=>x.grup==="Hammadde"&&x.acikIE>x.stok), uyAmb=mak.filter(x=>x.acikIE>x.stok);
  const mtip=["Sıfır","2. El","Plastik"].map(t=>{const x=mak.filter(y=>y.tip===t);const st=sum(x,y=>y.stok),kul=sum(x,y=>Math.min(y.stok,y.ihtiyac));return {t,st,kul,atil:st-kul,kod:x.length}});
  const atil=sum(mtip,x=>x.atil);
  const sas=Array.from({length:9},(_,i)=>{const q=BP.rng("ws"+i);const x=q.pick(mal.concat(mak));return {no:sasNo(q),kod:x.kod,ad:x.ad,site:x.site,brm:x.brm,mik:Math.max(100,Math.round(x.ihtiyac*q.f(.15,.4)/100)*100),ted:x.tedarikci,gir:BP.addDays(T,q.int(-2,5)),dur:q.pick(["Yolda","Yolda","Gümrükte","Teslim alındı","Onaylandı"])}}).sort((a,b)=>a.gir-b.gir);
  const tlp=Array.from({length:8},(_,i)=>{const q=BP.rng("tl"+i);const x=q.pick(mal.concat(mak));return {no:tlpNo(q),kod:x.kod,ad:x.ad,site:x.site,brm:x.brm,mik:Math.max(50,Math.round(x.ihtiyac*q.f(.1,.3)/50)*50),tar:BP.addDays(T,q.int(-12,-1)),ist:BP.addDays(T,q.int(3,30)),sah:q.pick(["planlama1","planlama2","uretim.sef"]),dur:q.pick(["Onay bekliyor","Onay bekliyor","Teklif aşamasında","SAS'a dönüşmedi"])}});
  const dolgu=[["HM-7010","Karışım K-06",14],["HM-2210","Karışım K-01",9],["HM-2245","Karışım K-02",21],["HM-2260","Karışım K-03",35],["HM-3102","Karışım K-04",42],["HM-3110","Karışım K-05",30]].map(([kod,ad,ter],i)=>{const q=BP.rng("dg"+kod);const gunluk=q.int(18,95)*100;const gun=[6,24,12,58,31,47][i]*q.f(.9,1.1);return {kod,ad,stok:Math.round(gunluk*gun),gunluk,gun,termin:ter,sas:q.chance(.6)?BP.addDays(T,q.int(4,26)):null}});
  const form=[["F-K-01","Karışım reçetesi 01"],["F-K-02","Karışım reçetesi 02"],["F-K-03","Karışım reçetesi 03"],["F-K-04","Karışım reçetesi 04"],["F-K-05","Karışım reçetesi 05"]].map(([kod,ad])=>{const q=BP.rng("fr"+kod);const hft=q.int(12,60)*1000;const st=Math.round(hft*q.f(.4,2.6));return {kod,ad,st,hft,kap:st/hft,son:BP.addDays(T,-q.int(1,9))}});

  m.innerHTML=BP.ph("MRP Genel Bakış","Stok maliyeti, ambalaj durumu, kritik malzeme uyarıları ve bu haftanın satınalma hareketleri — MRP'nin günlük başlangıç ekranı.",
     `<select class="sel"><option>Bugün · ${BP.d(T)} 07:30</option><option>Dün</option><option>Geçen hafta</option></select>`)+
   BP.links([["Malzeme & Ambalaj İhtiyaç","#/ihtiyac-plani","box"],["Sipariş Durum","#/siparis-durum","brain"],["Kanban","#/kanban","layers"],["Satınalma","#/satinalma","truck"],["İş Emri / Hat","#/ie-hat","factory"],["Montaj Hesabı","#/montaj","reel"]])+
   `<div class="g g5 mb">
    ${BP.kpi({l:"Toplam stok maliyeti",v:top,d:2,pre:"$",u:"M USD",hero:1,id:"kStokMal",s:`≈ ₺${n(top*KUR,0)} M<div class="msplit"><i style="width:${hmT/top*100}%;background:#fff" data-grow="x"></i><i style="width:${ambT/top*100}%;background:#F5A524"></i></div>Hammadde <b>%${n(hmT/top*100,0)}</b> · Ambalaj <b>%${n(ambT/top*100,0)}</b>`})}
    ${BP.kpi({l:"Stok uyarısı",v:uyHM.length+uyAmb.length,u:"kalem",c:"var(--red)",act:"uyari",s:`Açık İE ihtiyacı stoğu aşan · <b>${uyHM.length}</b> hammadde · <b>${uyAmb.length}</b> ambalaj`})}
    ${BP.kpi({l:"Atıl ambalaj",v:atil,u:"adet",c:"var(--orange)",act:"ambalaj",s:`İş emrine bağlanmamış stok · ≈ $${n(atil*38/1000,1)} K`})}
    ${BP.kpi({l:"Bu hafta gelecek SAS",v:sas.filter(x=>x.dur!=="Teslim alındı").length,u:"satır",c:"var(--green)",act:"sas",s:`Hafta ${BP.week(T)} · <b>${sas.filter(x=>x.dur==="Teslim alındı").length}</b> satır teslim alındı`})}
    ${BP.kpi({l:"Bekleyen talep",v:tlp.length,u:"talep",c:"var(--violet)",act:"talep",s:`SAS'a dönüşmemiş · en eski <b>${Math.max(...tlp.map(x=>BP.daysBetween(x.tar,T)))} gün</b>`})}
   </div>
   <div class="g g21 mb">
    ${BP.card("Stok maliyeti · site bazında",`<div id="mCost"></div>`,{ic:"coin",sub:`USD ve TL · kur ${n(KUR,2)} (temsili) · satıra tıkla: en yüksek değerli kalemler`,np:1})}
    ${BP.card("Ambalaj özeti",`<div id="mMak"></div>`,{ic:"reel",icc:"#E8890B",sub:"Kullanılacak = açık + açılacak iş emrine bağlı · atıl = kalan",np:1})}
   </div>
   <div class="g g2 mb">
    ${BP.card("Stok uyarıları",`<div id="mUy"></div>`,{ic:"alert",icc:"#E23D36",sub:"Satın alınan kalemler · açık İE ihtiyacı > stok",np:1,id:"cUyari",act:BP.seg([["hm","Hammadde"],["amb","Ambalaj"]],"hm","uy",1)})}
    ${BP.card("Dolgu / karışım yeterliliği",`<div id="mDg"></div>`,{ic:"clock",icc:"#7B4FE0",sub:"Stok ÷ günlük tüketim, tedarik termini ile karşılaştırılır",np:1})}
   </div>
   <div class="g g2 mb">
    ${BP.card("Ürettiğimiz formüllerin stokları",`<div id="mFr"></div>`,{ic:"flow",icc:"#0891B2",sub:"İç karışım hattında üretilen karışımlar · kapsama (hafta)",np:1})}
    ${BP.card("Bekleyen talepler",`<div id="mTl"></div>`,{ic:"note",icc:"#7B4FE0",sub:"Satınalmaya iletilmiş, henüz SAS'a dönüşmemiş",np:1,id:"cTalep"})}
   </div>
   <div class="g g2">
    ${BP.card("Bu haftanın satınalma siparişleri (SAS)",`<div id="mSas"></div>`,{ic:"truck",icc:"#0BA36B",sub:`Hafta ${BP.week(T)} planlı girişler`,np:1,id:"cSas"})}
    ${BP.card("Not takvimi · "+BP.ayAd(T),`<div class="cal" id="mCal"></div><div style="margin-top:12px;font-size:11px;font-weight:800;letter-spacing:.6px;color:var(--textMute)">YAKLAŞAN NOTLAR</div><div class="lst" id="mCalL"></div>`,{ic:"cal",sub:"Güne tıkla: not yaz — ekipçe görülür (demo: tarayıcıda saklanır)",id:"cTakvim"})}
   </div>`;

  BP.table($("#mCost",m),{rows:sites,filters:false,info:false,h:false,onRow:x=>costDrawer(x.s),cols:[
    {k:"s",t:"Site",a:"l",f:v=>`<span class="dot" style="background:${D.SITE_RENK[v]};margin-right:8px"></span><b>${v}</b> <span class="muted">${D.SITE_AD[v]}</span>`},
    {k:"hm",t:"Hammadde ($M)",f:v=>n(v,2)},{k:"amb",t:"Ambalaj ($M)",f:v=>n(v,2)},{k:"top",t:"Toplam ($M)",f:v=>`<b>${n(v,2)}</b>`},
    {k:"tl",t:"Toplam (₺M)",f:(v,x)=>n(x.top*KUR,1),sv:x=>x.top},{k:"pay",t:"Pay",w:150,f:(v,x)=>`<div class="cellbar">${BP.pct(x.top/top*100,1)} ${BP.mini(x.top/top*100/0.45,D.SITE_RENK[x.s])}</div>`,sv:x=>x.top}],
    foot:(c,rs,i)=>i===0?"Toplam":c.k==="hm"?n(hmT,2):c.k==="amb"?n(ambT,2):c.k==="top"?n(top,2):c.k==="tl"?n(top*KUR,1):c.k==="pay"?"%100":""});
  {const lab=[],hm=[],am=[];let a=hmT*1.08,b=ambT*.94;for(let i=11;i>=0;i--){lab.push("H"+BP.week(BP.addDays(T,-7*i)));hm.push(i?a=a+r.f(-.32,.24):hmT);am.push(i?b=b+r.f(-.04,.05):ambT)}
   $("#mCost",m).insertAdjacentHTML("beforeend",`<div style="padding:12px 16px 10px"><div style="display:flex;align-items:center;margin-bottom:4px"><b style="font-size:12.5px">Son 12 hafta · stok maliyeti ($M)</b><span style="margin-left:auto">${BP.legend([["Hammadde","#2C74E0"],["Ambalaj","#F5A524"]])}</span></div>${BP.line({w:820,h:150,labels:lab,series:[{n:"Hammadde",c:"#2C74E0",area:1,data:hm},{n:"Ambalaj",c:"#F5A524",data:am}],yf:v=>n(v,0),vf:v=>"$"+n(v,2)+"M"})}</div>`)}
  BP.table($("#mMak",m),{rows:mtip,filters:false,info:false,h:false,cols:[{k:"t",t:"Tip",a:"l",f:v=>`<b>${v}</b>`},{k:"st",t:"Stok"},{k:"kul",t:"Kullanılacak"},{k:"atil",t:"Atıl",cls:v=>v>0?"neg":""},
    {k:"oran",t:"Kullanım",f:(v,x)=>BP.pct(x.kul/x.st*100),sv:x=>x.kul/x.st}],foot:(c,rs,i)=>i===0?"Toplam":c.k==="st"?n(sum(rs,x=>x.st)):c.k==="kul"?n(sum(rs,x=>x.kul)):c.k==="atil"?n(sum(rs,x=>x.atil)):""});
  $("#mMak",m).insertAdjacentHTML("beforeend",`<div style="padding:12px 16px">${BP.bars({w:520,h:150,labels:mtip.map(x=>x.t),series:[{n:"Kullanılacak",c:"#0BA36B",data:mtip.map(x=>x.kul)},{n:"Atıl",c:"#E8890B",data:mtip.map(x=>x.atil)}],stacked:1,vals:1})}${BP.legend([["Kullanılacak","#0BA36B"],["Atıl","#E8890B"]])}</div>`);
  const uyCols=[{k:"kod",t:"Kod",a:"l",cls:()=>"code"},{k:"ad",t:"Malzeme",a:"l",f:(v,x)=>`${esc(v)} <span class="muted">· ${x.site}</span>`},{k:"stok",t:"Stok"},{k:"acikIE",t:"Açık İE"},{k:"eks",t:"Eksik",f:(v,x)=>n(x.stok-x.acikIE),sv:x=>x.stok-x.acikIE,cls:()=>"neg"},{k:"sas",t:"SAS",f:v=>v?n(v):"–"}];
  const uy=v=>BP.table($("#mUy",m),{rows:(v==="hm"?uyHM:uyAmb).slice().sort((a,b)=>(a.stok-a.acikIE)-(b.stok-b.acikIE)),filters:false,maxh:330,cols:uyCols,onRow:x=>BP.go("#/ihtiyac-plani")});
  uy("hm");BP.onSeg(m,"uy",uy);
  BP.table($("#mDg",m),{rows:dolgu,filters:false,info:false,h:false,sort:"gun",dir:1,cols:[{k:"ad",t:"Malzeme",a:"l",f:(v,x)=>`<b>${esc(v)}</b><div class="muted" style="font-size:11.5px">Stok ${n(x.stok)} kg · ${n(x.gunluk)} kg/gün</div>`},
    {k:"gun",t:"Kaç gün yeter",f:v=>`<b>${n(v)}</b> gün`},{k:"termin",t:"Termin",f:v=>v+" gün"},
    {k:"dur",t:"Durum",a:"c",f:(v,x)=>x.gun<x.termin?BP.badge("Yetişmiyor","r"):x.gun<x.termin*1.4?BP.badge("Sınırda","o"):BP.badge("Yeterli","g"),sv:x=>x.gun-x.termin}]});
  BP.table($("#mFr",m),{rows:form,filters:false,info:false,h:false,cols:[{k:"kod",t:"Formül",a:"l",f:(v,x)=>`<span class="code" style="color:var(--blue);font-weight:600">${v}</span><div class="muted" style="font-size:11.5px">${x.ad}</div>`},
    {k:"st",t:"Stok (kg)"},{k:"hft",t:"Haftalık (kg)"},{k:"kap",t:"Kapsama",w:120,f:v=>`<div class="cellbar">${n(v,1)} hf ${BP.mini(v/3*100,v<1?"var(--red)":v<1.6?"var(--orange)":"var(--green)")}</div>`}]});
  BP.table($("#mTl",m),{rows:tlp,filters:false,info:false,h:false,cols:[{k:"no",t:"Talep",a:"l",cls:()=>"code"},{k:"ad",t:"Malzeme",a:"l",f:(v,x)=>`${esc(v)}<div class="muted" style="font-size:11.5px">${x.site} · @${x.sah}</div>`},{k:"mik",t:"Miktar",f:(v,x)=>n(v)+" "+x.brm},{k:"tar",t:"Talep",a:"c",f:BP.dk,sv:x=>+x.tar},{k:"ist",t:"İstenen",a:"c",f:BP.dk,sv:x=>+x.ist},{k:"dur",t:"Durum",a:"l",f:v=>BP.badge(v,v==="SAS'a dönüşmedi"?"r":v==="Onay bekliyor"?"o":"b")}]});
  BP.table($("#mSas",m),{rows:sas,filters:false,info:false,h:false,cols:[{k:"no",t:"SAS",a:"l",cls:()=>"code"},{k:"ad",t:"Malzeme",a:"l",f:(v,x)=>`${esc(v)}<div class="muted" style="font-size:11.5px">${x.ted}</div>`},{k:"mik",t:"Miktar",f:(v,x)=>n(v)+" "+x.brm},{k:"gir",t:"Planlı giriş",a:"c",f:BP.dk,sv:x=>+x.gir,cls:v=>v<T?"neg":""},{k:"dur",t:"Durum",a:"l",f:v=>BP.badge(v,v==="Teslim alındı"?"g":v==="Gümrükte"?"o":"b")}]});
  takvim();
  m.addEventListener("click",e=>{const k=e.target.closest("[data-act]");if(!k)return;const a=k.dataset.act;
    if(a==="uyari")$("#cUyari",m).scrollIntoView({behavior:"smooth",block:"center"});if(a==="sas")$("#cSas",m).scrollIntoView({behavior:"smooth",block:"center"});
    if(a==="talep")$("#cTalep",m).scrollIntoView({behavior:"smooth",block:"center"});if(a==="ambalaj")BP.go("#/ihtiyac-plani?t=ambalaj")});
  function costDrawer(s){const fiy=x=>{const q=BP.rng("fy"+x.kod);return x.brm==="m"?q.f(.05,.4):x.brm==="adet"?q.f(18,140):/R-0[1-5]|R-08/.test(x.ad)?q.f(9,10.4):/R-0[67]/.test(x.ad)?q.f(2.6,3.1):q.f(1.2,2.8)};
    const rows=mal.concat(mak).filter(x=>x.site===s).map(x=>({...x,bf:fiy(x),val:x.stok*fiy(x)})).sort((a,b)=>b.val-a.val);
    BP.drawer(`${s} · stok değeri`,`${D.SITE_AD[s]} · birim fiyatlar temsilidir`,`<div id="cd"></div>`,el=>BP.table($("#cd",el),{rows,maxh:700,cols:[{k:"kod",t:"Kod",a:"l",cls:()=>"code"},{k:"ad",t:"Malzeme",a:"l"},{k:"stok",t:"Stok",f:(v,x)=>n(v)+" "+x.brm},{k:"bf",t:"Birim ($)",d:2},{k:"val",t:"Değer ($)"},{k:"tl",t:"Değer (₺)",f:(v,x)=>n(x.val*KUR),sv:x=>x.val}]}))}
  function takvim(){const y=T.getFullYear(),mo=T.getMonth(),first=new Date(y,mo,1),off=(first.getDay()+6)%7,days=new Date(y,mo+1,0).getDate();
    const q=BP.rng("cal"+y+mo),def={};["Karışım sevkiyatı (Tedarikçi 02)","!R-01 stoğu kritik","Envanter sayımı · Ambalaj","Bakım: Hat A4","Ambalaj iadesi · 2. el","!K-04 SAS gecikti","Kanban gözden geçirme"].forEach(t=>def[q.int(1,days)]=t);
    const key=d=>`cal:${y}-${mo+1}-${d}`,get=d=>{const v=localStorage.getItem("bpnot:"+key(d));return v!=null?v:(def[d]||"")};
    let h=["Pzt","Sal","Çar","Per","Cum","Cmt","Paz"].map(x=>`<div class="h">${x}</div>`).join("");
    for(let i=0;i<off;i++)h+=`<div class="mut"><span class="dn">${new Date(y,mo,1-off+i).getDate()}</span></div>`;
    for(let d=1;d<=days;d++){const t=get(d);h+=`<div data-day="${d}" class="${d===T.getDate()?"td":""}"><span class="dn">${d}</span>${t?`<span class="nt ${t[0]==="!"?"r":""}">${esc(t.replace(/^!/,""))}</span>`:""}</div>`}
    const cal=$("#mCal",m);cal.innerHTML=h;
    const up=[];for(let d=T.getDate();d<=days;d++){const t=get(d);if(t)up.push([d,t])}
    $("#mCalL",m).innerHTML=up.length?up.map(([d,t])=>`<div class="it"><span class="bdg ${t[0]==="!"?"r":"b"}">${String(d).padStart(2,"0")}.${String(mo+1).padStart(2,"0")}</span><span>${esc(t.replace(/^!/,""))}</span></div>`).join(""):`<div class="empty">Yaklaşan not yok</div>`;
    cal.onclick=e=>{const c=e.target.closest("[data-day]");if(!c)return;const d=+c.dataset.day;
      BP.drawer(`Not · ${String(d).padStart(2,"0")}.${String(mo+1).padStart(2,"0")}.${y}`,"Başına ! koyarsanız not kırmızı (kritik) görünür.",`<div class="fld"><span>Not</span><textarea class="inp" id="calTx" style="height:150px;padding:10px">${esc(get(d))}</textarea></div><div style="display:flex;gap:8px;margin-top:14px"><button class="btn pri" id="calOk">${BP.ic("check")}Kaydet</button><button class="btn dan" id="calDel">Notu sil</button></div>`,el=>{
        $("#calOk",el).onclick=()=>{localStorage.setItem("bpnot:"+key(d),$("#calTx",el).value);BP.closeDrawer();takvim();BP.toast("Not kaydedildi")};
        $("#calDel",el).onclick=()=>{localStorage.setItem("bpnot:"+key(d),"");BP.closeDrawer();takvim();BP.toast("Not silindi")}})}}
}});

/* ====================================================== 2. MALZEME & AMBALAJ İHTİYAÇ */
BP.route("/ihtiyac-plani",{title:"Malzeme & Ambalaj İhtiyaç",crumb:"MRP › Malzeme & Ambalaj İhtiyaç",render(m,q){
  const st={tab:q.t==="ambalaj"?"ambalaj":"malzeme",site:q.s||"Tümü",grp:"Hepsi",sinif:"",yil:"",ay:"",hafta:"",goster:"t",durum:"",acik:false,ara:""};
  const ay0=T.getMonth();
  const ayOpt=Array.from({length:6},(_,i)=>{const d=new Date(T.getFullYear(),ay0+i,1);return [d.getFullYear()+"-"+d.getMonth(),BP.ayAd(d)]});
  const hfOpt=Array.from({length:8},(_,i)=>BP.week(BP.addDays(T,i*7)));
  const opt=(a,on)=>a.map(x=>{const [v,l]=Array.isArray(x)?x:[x,x];return `<option value="${esc(v)}" ${v===on?"selected":""}>${l}</option>`}).join("");
  m.innerHTML=BP.ph("Malzeme & Ambalaj İhtiyaç","Açık ve açılacak iş emirlerinin malzeme / ambalaj ihtiyacını stok ve SAS ile karşılaştırır; Net + SAS negatifse satınalma açığı vardır.",
     `<select class="sel" id="ihArs"><option>Arşiv: güncel (${BP.dk(T)} 07:30)</option>${[1,2,3,7].map(d=>`<option>${BP.d(BP.addDays(T,-d))} 07:30</option>`).join("")}</select><button class="btn" id="ihYen">${BP.ic("refresh")}Veriyi yenile</button><button class="btn pri" id="ihXls">${BP.ic("dl")}Excel indir</button>`)+
   `<div class="card mb" data-fade><div class="bd">
     <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:12px">
      ${BP.seg([["malzeme","Malzeme"],["ambalaj","Ambalaj"]],st.tab,"ihTab")}
      ${BP.seg(["B","A","C","D","Tümü"],st.site,"ihSite",1)}
      <span id="ihGrpH"></span>
      <div style="margin-left:auto;position:relative;flex:1;max-width:420px;min-width:260px"><input class="inp" id="ihtAra" style="width:100%;padding-left:34px" placeholder="Kod, ad, sınıf · sipariş no / iş emri no"><span style="position:absolute;left:11px;top:9px;width:16px;color:var(--textMute)">${BP.ic("search")}</span></div>
     </div>
     <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:flex-end">
      <label class="fld"><span>Sınıf</span><select class="sel" id="fSinif" style="min-width:170px"></select></label>
      <label class="fld"><span>Yıl</span><select class="sel" id="fYil">${opt([["","Tümü"],String(T.getFullYear()),String(T.getFullYear()+1)],"")}</select></label>
      <label class="fld"><span>Ay</span><select class="sel" id="fAy" style="min-width:140px">${opt([["","Tümü"]].concat(ayOpt),"")}</select></label>
      <label class="fld"><span>Hafta</span><select class="sel" id="fHf">${opt([["","Tümü"]].concat(hfOpt.map(w=>[String(w),"Hafta "+w])),"")}</select></label>
      <label class="fld"><span>Göster</span><select class="sel" id="fGos" style="min-width:170px">${opt([["t","Tüm ihtiyaç"],["a","Yalnız açık İE"],["y","Yalnız açılacak İE"]],"t")}</select></label>
      <label class="fld"><span>Durum</span><select class="sel" id="fDur">${opt([["","Tümü"],["eksik","Eksik (Net+SAS<0)"],["yeter","Yeterli"],["sas","SAS bekleyen"],["talep","Talebi olan"]],"")}</select></label>
      <label style="display:flex;align-items:center;gap:7px;font-size:13px;font-weight:600;height:34px;cursor:pointer"><input type="checkbox" id="fAcik" style="width:16px;height:16px;accent-color:var(--red)">Yalnız açık verenler (Net+SAS&lt;0)</label>
      <button class="btn" id="fSif" style="margin-left:auto">Sıfırla</button>
     </div></div></div>
   <div class="g g5 mb" id="ihK"></div>
   <div class="mb">${fx(`<b>Net + SAS</b> = ${tm("Kullanılabilir stok")} ${op("−")} ${tm("Açık İE")} ${op("−")} ${tm("Açılacak İE")} ${op("+")} ${tm("SAS")}`,"Negatif → satınalma gerekir · pozitif → ihtiyaç karşılanıyor")}</div>
   ${BP.card("İhtiyaç tablosu",`<div id="ihtTablo"></div>`,{ic:"box",sub:"Satıra tıkla: aylık ihtiyaç, SAS / talep ve stok lotları · Not hücresi düzenlenebilir",np:1,id:"cIht"})}`;

  function grpSeg(){const items=st.tab==="malzeme"?["Hammadde","Yarı mamul","Diğer","Hepsi"]:["Sıfır","2. El","Plastik","Koli","Hepsi"];
    $("#ihGrpH",m).innerHTML=BP.seg(items,st.grp,"ihGrp",1);BP.onSeg($("#ihGrpH",m),"ihGrp",v=>{st.grp=v;draw()});
    const base=st.tab==="malzeme"?D.malzemeler():D.ambalajlar();const cl=[...new Set(base.map(sinif))].sort();
    $("#fSinif",m).innerHTML=opt([["","Tümü"]].concat(cl),"");st.sinif=""}
  function rows(){
    let b=(st.tab==="malzeme"?D.malzemeler():D.ambalajlar()).filter(x=>st.site==="Tümü"||x.site===st.site);
    if(st.grp!=="Hepsi")b=b.filter(x=>(st.tab==="malzeme"?x.grup:x.tip)===st.grp);
    const per=st.hafta?"h"+st.hafta:st.ay?"a"+st.ay:st.yil?"y"+st.yil:"";
    let out=b.map(x=>{let f=1,fa=1;if(per){const r=BP.rng(x.kod+x.site+per);f=st.hafta?r.f(.08,.25):st.ay?r.f(.2,.5):r.f(.7,.95);fa=st.hafta?r.f(.3,.7):1}
      let acikIE=Math.round(x.acikIE*fa),acilacak=Math.round(x.acilacak*f);if(st.goster==="a")acilacak=0;if(st.goster==="y")acikIE=0;
      return {...x,sinif:sinif(x),acikIE,acilacak,ihtiyac:acikIE+acilacak,net:x.stok-acikIE-acilacak+x.sas,src:x}});
    if(st.sinif)out=out.filter(x=>x.sinif===st.sinif);
    if(st.durum==="eksik"||st.acik)out=out.filter(x=>x.net<0);if(st.durum==="yeter")out=out.filter(x=>x.net>=0);if(st.durum==="sas")out=out.filter(x=>x.sas>0);if(st.durum==="talep")out=out.filter(x=>x.talep>0);
    const a=st.ara.trim().replace(/^\*/,"").toLocaleLowerCase("tr");
    if(a){const sm=sipMap();out=out.filter(x=>[x.kod,x.ad,x.sinif].some(s=>s.toLocaleLowerCase("tr").includes(a))||(sm[x.kod+"|"+x.site]||[]).some(o=>o.no.slice(1).startsWith(a)||o.ie.toLocaleLowerCase("tr").includes(a)))}
    return out}
  const tbl=BP.table($("#ihtTablo",m),{rows:[],sort:"net",dir:1,maxh:600,limit:300,onRow:x=>ihtDrawer(x),rowCls:x=>x.net<0?"":"",cols:[
    {k:"kod",t:"Kod",a:"l",cls:()=>"code"},{k:"ad",t:"Malzeme",a:"l",w:200,f:(v,x)=>`<b style="font-weight:600">${esc(v)}</b><div class="muted" style="font-size:11px">${x.sinif}</div>`},
    {k:"site",t:"Site",a:"c",f:v=>`<span class="bdg n"><span class="dot" style="background:${D.SITE_RENK[v]}"></span>${v}</span>`},{k:"brm",t:"Brm",a:"c"},
    {k:"stok",t:"Kullanılabilir stok"},{k:"acikIE",t:"Açık İE"},{k:"acilacak",t:"Açılacak İE"},{k:"ihtiyac",t:"Toplam ihtiyaç",f:v=>`<b>${n(v)}</b>`},
    {k:"sas",t:"SAS",f:v=>v?n(v):"–"},{k:"net",t:"Net+SAS",cls:netCls},{k:"talep",t:"Talep",f:v=>v?n(v):"–"},{k:"termin",t:"Termin (gün)"},{k:"minsip",t:"Min Sip"},{k:"ort",t:"Ort. tüketim"},{k:"frek",t:"Frekans",a:"l"},
    {k:"not",t:"Not",a:"l",nf:1,cls:()=>"note",f:(v,x)=>BP.noteCell("iht:"+x.kod+":"+x.site,BP.rng("nt"+x.kod).chance(.18)?BP.rng("nt2"+x.kod).pick(["Tedarikçi teyidi bekleniyor","Alternatif tedarikçi sorulacak","Ay sonu girişi planlı","Kalite onayı bekliyor"]):"")}],
    foot:(c,rs,i)=>i===0?"Toplam":["acikIE","acilacak","ihtiyac","sas","talep"].includes(c.k)?n(sum(rs,x=>x[c.k])):c.k==="net"?`<span class="${sum(rs,x=>x.net)<0?"dn":"up"}">${n(sum(rs,x=>x.net))}</span>`:""});
  function draw(){const rs=rows();tbl.set(rs);const neg=rs.filter(x=>x.net<0);
    $("#ihK",m).innerHTML=BP.kpi({l:st.tab==="malzeme"?"Malzeme kalemi":"Ambalaj kalemi",v:rs.length,u:"kalem",c:"var(--blue)",s:`${st.site} · ${st.grp} · <b>${new Set(rs.map(x=>x.site)).size}</b> site`})+
      BP.kpi({l:"Açık veren",v:neg.length,u:"kalem",c:"var(--red)",s:`Net+SAS &lt; 0 · toplam açık <b>${n(-sum(neg,x=>x.net))}</b>`})+
      BP.kpi({l:"Toplam ihtiyaç",v:sum(rs,x=>x.ihtiyac),u:"brm",c:"var(--violet)",s:`Açık İE <b>${n(sum(rs,x=>x.acikIE))}</b> · açılacak <b>${n(sum(rs,x=>x.acilacak))}</b>`})+
      BP.kpi({l:"Bekleyen SAS",v:sum(rs,x=>x.sas),u:"brm",c:"var(--green)",s:`<b>${rs.filter(x=>x.sas>0).length}</b> kalemde açık satınalma siparişi`})+
      BP.kpi({l:"Açık talep",v:rs.filter(x=>x.talep>0).length,u:"kalem",c:"var(--orange)",s:`SAS'a dönüşmemiş · <b>${n(sum(rs,x=>x.talep))}</b> brm`});BP.animate($("#ihK",m))}
  grpSeg();draw();
  BP.onSeg(m,"ihTab",v=>{st.tab=v;st.grp="Hepsi";grpSeg();draw()});BP.onSeg(m,"ihSite",v=>{st.site=v;draw()});
  $("#ihtAra",m).oninput=e=>{st.ara=e.target.value;draw()};
  [["fSinif","sinif"],["fYil","yil"],["fAy","ay"],["fHf","hafta"],["fGos","goster"],["fDur","durum"]].forEach(([id,k])=>$("#"+id,m).onchange=e=>{st[k]=e.target.value;draw()});
  $("#fAcik",m).onchange=e=>{st.acik=e.target.checked;draw()};
  $("#fSif",m).onclick=()=>{Object.assign(st,{sinif:"",yil:"",ay:"",hafta:"",goster:"t",durum:"",acik:false,ara:""});["fSinif","fYil","fAy","fHf","fDur"].forEach(i=>$("#"+i,m).value="");$("#fGos",m).value="t";$("#fAcik",m).checked=false;$("#ihtAra",m).value="";draw()};
  $("#ihYen",m).onclick=()=>{BP.toast("ERP + BI ihtiyaç verisi yenileniyor… (demo)");setTimeout(()=>BP.toast("Veri güncel ✓ "+BP.dk(T)+" 07:30"),1300)};
  $("#ihXls",m).onclick=()=>BP.toast(`İhtiyaç_${st.tab}_${st.site}_${BP.d(T)}.xlsx hazırlandı (demo)`);
  $("#ihArs",m).onchange=e=>BP.toast(e.target.selectedIndex?"Arşiv görünümü: "+e.target.value+" (demo)":"Güncel veriye dönüldü");
}});
function ihtDrawer(x){
  const r=BP.rng("dr"+x.kod+x.site), lab=[];for(let i=0;i<6;i++){const d=new Date(T.getFullYear(),T.getMonth()+i,1);lab.push(BP.AYK[d.getMonth()]+" "+String(d.getFullYear()).slice(2))}
  const w=[.45,.25,.12,.08,.06,.04].map(v=>v*r.f(.8,1.2)),ws=sum(w,v=>v);
  const acik=lab.map((_,i)=>i===0?Math.round(x.acikIE*.75):i===1?Math.round(x.acikIE*.25):0),acl=lab.map((_,i)=>Math.round(x.acilacak*w[i]/ws));
  const docs=[];if(x.sas)docs.push(...Array.from({length:r.int(1,3)},()=>{const mk=Math.round(x.sas*r.f(.3,.7)/10)*10,gl=r.chance(.3)?Math.round(mk*r.f(.2,.6)):0;return {no:sasNo(r),tur:"SAS",ted:x.tedarikci,mik:mk,gel:gl,kal:mk-gl,ter:BP.addDays(T,r.int(-4,30)),dur:gl?"Kısmi geldi":"Açık"}}));
  if(x.talep)docs.push({no:tlpNo(r),tur:"Talep",ted:"–",mik:x.talep,gel:0,kal:x.talep,ter:BP.addDays(T,r.int(7,40)),dur:"Onay bekliyor"});
  const lots=Array.from({length:r.int(3,8)},()=>({lot:"L"+r.int(240000,259999),lok:r.pick(["Hammadde depo A","Hammadde depo B","Hat başı stok","Açık saha","Karantina"]),mik:Math.round(x.stok*r.f(.06,.3)),gir:BP.addDays(T,-r.int(2,120))}));
  const sip=(sipMap()[x.kod+"|"+x.site]||[]).slice(0,12);
  BP.drawer(`${x.kod} · ${esc(x.ad)}`,`${x.site} · ${D.SITE_AD[x.site]} · birim ${x.brm} · ${x.tedarikci} · termin ${x.termin} gün`,
   `<div class="g g4 mb">${BP.kpi({l:"Stok",v:x.stok,u:x.brm})}${BP.kpi({l:"Toplam ihtiyaç",v:x.ihtiyac,u:x.brm,c:"var(--violet)"})}${BP.kpi({l:"SAS",v:x.sas,u:x.brm,c:"var(--green)"})}${BP.kpi({l:"Net+SAS",v:x.net,u:x.brm,c:x.net<0?"var(--red)":"var(--green)"})}</div>
    <div class="mb">${BP.seg([["ih","İhtiyaç"],["sas","SAS ve Talep"],["stok","Stok"]],"ih","dt")}</div><div id="dtc"></div>`,el=>{
    const show=v=>{const h=$("#dtc",el);
      if(v==="ih"){h.innerHTML=BP.card("Aylık ihtiyaç",BP.bars({w:680,h:250,labels:lab,series:[{n:"Açık İE",c:"#2C74E0",data:acik},{n:"Açılacak İE",c:"#9DBBEA",data:acl}],stacked:1,vals:1})+BP.legend([["Açık İE","#2C74E0"],["Açılacak İE (BI ihtiyaç raporu)","#9DBBEA"]]),{ic:"chart",sub:`Ort. aylık tüketim ${n(x.ort)} ${x.brm}`})+
        `<div style="height:14px"></div>`+BP.card("Bağlı siparişler",`<div id="dsp"></div>`,{ic:"box",np:1,sub:"Bu malzemeyi kullanan sipariş satırları (örnek)"});BP.sipTablo($("#dsp",h),sip,{maxh:300})}
      if(v==="sas"){h.innerHTML=`<div id="dss"></div>`;BP.table($("#dss",h),{rows:docs,filters:false,cols:[{k:"no",t:"Belge",a:"l",cls:()=>"code"},{k:"tur",t:"Tür",a:"c",f:v=>BP.badge(v,v==="SAS"?"b":"v")},{k:"ted",t:"Tedarikçi",a:"l"},{k:"mik",t:"Miktar"},{k:"gel",t:"Gelen"},{k:"kal",t:"Kalan"},{k:"ter",t:"Termin",a:"c",f:BP.d,sv:r=>+r.ter,cls:v=>v<T?"neg":""},{k:"dur",t:"Durum",a:"l"}]})}
      if(v==="stok"){h.innerHTML=`<div id="dst"></div>`;BP.table($("#dst",h),{rows:lots,filters:false,sort:"gir",dir:1,cols:[{k:"lot",t:"Lot",a:"l",cls:()=>"code"},{k:"lok",t:"Lokasyon",a:"l",f:v=>v==="Karantina"?BP.badge(v,"r"):v},{k:"mik",t:"Miktar ("+x.brm+")"},{k:"gir",t:"Giriş",a:"c",f:BP.d,sv:r=>+r.gir},{k:"yas",t:"Yaş (gün)",f:(v,r)=>n(BP.daysBetween(r.gir,T)),sv:r=>-r.gir,cls:(v,r)=>BP.daysBetween(r.gir,T)>90?"neg":""}]})}
      BP.animate(h)};
    show("ih");BP.onSeg(el,"dt",show)})}

/* ====================================================== 3. İŞ EMRİ / HAT */
const OPS0=["Hazırlık","Operasyon 1","Operasyon 2","Montaj","Test & Paketleme"],OPS={A:OPS0,B:OPS0,C:OPS0,D:OPS0};
const woCache={};
function hatWO(s,hat,cnt){const key=s+hat;if(woCache[key])return woCache[key];
  const r=BP.rng("wo"+key),ords=r.shuffle(D.siparisler(s).filter(x=>x.ie)).slice(0,cnt);
  const mats=D.malzemeler().filter(x=>x.site===s&&x.grup!=="Diğer"),tel=D.malzemeler().filter(x=>/Hammadde R-/.test(x.ad)&&(x.site===s||(s==="D"&&x.site==="A")));
  const pick=(arr)=>r.shuffle(arr).slice(0,2);const gm=pick(mats.filter(x=>!/Hammadde R-/.test(x.ad)).length?mats.filter(x=>!/Hammadde R-/.test(x.ad)):mats),tm2=pick(tel.length?tel:mats);
  const mk=["T-800 Karton","T-1000 Karton","T-1250 Karton","T-1000 Plastik","Koli streç"];
  let gun=0;const rows=ords.map((o,i)=>{gun+=r.f(.3,1.4);const k=o.ton*1000;return {sira:i+1,ie:o.ie,no:o.no,urun:o.urun,mus:o.mus,mt:o.mt,gun:BP.addDays(T,Math.floor(gun)),ym:r.pick(["hazır","hazır","hazır","bekliyor","yok"]),
    g:{mal:r.pick(gm),iht:Math.round(k*r.f(.15,.4))},m:{mal:{ad:r.pick(mk),kod:"",brm:"adet"},iht:Math.max(1,Math.round(o.mt/r.pick([500,1000,1500])))},l:{mal:r.pick(tm2),iht:Math.round(k*r.f(.5,.85))}}});
  ["g","m","l"].forEach(v=>{const pool={};rows.forEach(x=>{const id=x[v].mal.ad;pool[id]=(pool[id]||0)+x[v].iht});const stok={};Object.keys(pool).forEach(id=>stok[id]=Math.round(pool[id]*r.f(.45,1.15)));
    const used={};rows.forEach(x=>{const id=x[v].mal.ad;const once=used[id]||0;x[v].stok=stok[id];x[v].once=once;x[v].kalan=stok[id]-once;x[v].kar=x[v].kalan>=x[v].iht?"Tam":x[v].kalan>0?"Kısmi":"Yok";used[id]=once+x[v].iht})});
  return woCache[key]=rows}
BP.route("/ie-hat",{title:"İş Emri / Hat",crumb:"MRP › İş Emri / Hat",render(m,q){
  const s=q.s||"A",hv=D.hatVeri(s);let view="g",cur=0;
  const cards=hv.map(h=>{const rows=hatWO(s,h.hat,Math.max(6,Math.min(16,h.ie)));return {...h,rows,eks:rows.filter(x=>x.g.kar!=="Tam").length,kap:Math.round(h.hedef/26),yuk:h.kalan}});
  m.innerHTML=BP.ph("İş Emri / Hat","Her hattın sıradaki iş emirlerini malzeme stoğuyla sırayla eşleştirir: sıra gelince stok yetecek mi, hangi iş emri eksik kalacak?",
     BP.siteSeg(s,"#/ie-hat")+BP.seg([["g","Gün Bazlı İhtiyaç"],["m","Ambalaj"],["l","Ara ürün"]],"g","ieV"))+
   `<div class="g g4 mb">
    ${BP.kpi({l:"Hat sayısı",v:cards.length,u:"hat",s:`${D.SITE_AD[s]} · <b>${n(sum(cards,x=>x.rows.length))}</b> sıradaki iş emri`})}
    ${BP.kpi({l:"Ort. iş yükü",v:sum(cards,x=>x.yuk)/cards.length,d:1,u:"gün",c:"var(--violet)",s:`En yüklü: <b>${cards.slice().sort((a,b)=>b.yuk-a.yuk)[0].hat}</b>`})}
    ${BP.kpi({l:"Eksik malzemeli İE",v:sum(cards,x=>x.eks),u:"iş emri",c:"var(--red)",s:"Sıra geldiğinde stok yetmeyecek (kısmi + yok)"})}
    ${BP.kpi({l:"Yarı mamul bekleyen",v:sum(cards,x=>x.rows.filter(y=>y.ym!=="hazır").length),u:"iş emri",c:"var(--orange)",s:"Önceki operasyon girdisi hazır değil"})}
   </div>
   <div class="hgrid mb" id="hatKartlar">${cards.map((h,i)=>{const c=h.eks>3?"var(--red)":h.eks>0?"var(--orange)":"var(--green)";return `<div class="hk ${i===0?"on":""}" data-i="${i}" style="--c:${c}" data-fade><h4>${BP.ic("factory",'width="15" height="15" style="color:var(--textMute)"')}${h.hat}${h.eks?BP.badge(h.eks+" eksik",h.eks>3?"r":"o"):BP.badge("Tam","g")}</h4>
     <div class="kk"><div>Kapasite<b>${n(h.kap/1000,1)}<small style="font-size:10px;color:var(--textMute)"> bin m/g</small></b></div><div>İş yükü<b>${h.yuk} gün</b></div><div>İş emri<b>${h.rows.length}</b></div></div>
     <div style="display:flex;align-items:center;gap:8px;font-size:11.5px;color:var(--textDim)">Doluluk ${BP.mini(h.doluluk)} <b>${BP.pct(h.doluluk)}</b></div></div>`}).join("")}</div>
   ${BP.card(`<span id="hatAd">${cards[0].hat}</span> · iş emri sırası`,`<div id="hatT"></div>`,{ic:"layers",sub:"Önce çekilen = sırada öndeki iş emirlerinin aynı kaynaktan çektiği miktar · satıra tıkla: malzemeler",np:1,id:"cHatT",act:`<span id="hatLeg"></span>`})}`;
  const KN={g:"Malzeme",m:"Ambalaj",l:"Ara ürün"};
  const host=$("#hatT",m);
  function draw(){const h=cards[cur];$("#hatAd",m).textContent=h.hat;const rs=h.rows.map(x=>({...x,...x[view],kaynak:x[view].mal.ad,brm:x[view].mal.brm}));
    $("#hatLeg",m).innerHTML=`${BP.badge("Tam: "+rs.filter(x=>x.kar==="Tam").length,"g")} ${BP.badge("Kısmi: "+rs.filter(x=>x.kar==="Kısmi").length,"o")} ${BP.badge("Yok: "+rs.filter(x=>x.kar==="Yok").length,"r")}`;
    BP.table(host,{rows:rs,sort:"sira",dir:1,maxh:520,onRow:x=>woDrawer(s,h.hat,x),cols:[
      {k:"sira",t:"Sıra",a:"c",f:v=>`<b>${v}</b>`},{k:"ie",t:"İş emri",a:"l",cls:()=>"code"},{k:"no",t:"Sipariş",a:"l"},{k:"urun",t:"Ürün",a:"l"},
      {k:"gun",t:view==="g"?"Planlı gün":"Planlı",a:"c",f:BP.dk,sv:x=>+x.gun},{k:"kaynak",t:KN[view],a:"l",f:(v,x)=>`${esc(v)} <span class="muted">${x.brm}</span>`},
      {k:"iht",t:"Kalan ihtiyaç"},{k:"stok",t:"Stok"},{k:"once",t:"Önce çekilen"},{k:"kalan",t:"Sıra gelince kalan stok",cls:netCls},
      {k:"kar",t:"Karşılanma",a:"c",f:v=>BP.badge(v,v==="Tam"?"g":v==="Kısmi"?"o":"r")},
      {k:"ym",t:"Yarı mamul girdi",a:"c",f:v=>BP.badge(v==="hazır"?"✓ hazır":v==="bekliyor"?"◷ bekliyor":"✕ yok",v==="hazır"?"g":v==="bekliyor"?"o":"r")}]});BP.animate(host)}
  draw();
  $("#hatKartlar",m).onclick=e=>{const c=e.target.closest(".hk");if(!c)return;$$(".hk",m).forEach(x=>x.classList.toggle("on",x===c));cur=+c.dataset.i;draw()};
  BP.onSeg(m,"ieV",v=>{view=v;draw()});
}});
function woDrawer(s,hat,x){const r=BP.rng("wd"+x.ie),ops=OPS[s],hk=ops.findIndex(o=>hat.toLocaleLowerCase("tr").startsWith(o.split(/[ (]/)[0].toLocaleLowerCase("tr"))),k=hk>=0?hk:r.int(0,ops.length-2);
  const mkKod=a=>/streç/i.test(a)?"KS-0100":(/Plastik/.test(a)?"PL-":"AM-")+(a.match(/\d+/)||["0"])[0].padStart(4,"0");
  const mats=[{kod:x.g.mal.kod,ad:x.g.mal.ad,brm:x.g.mal.brm,iht:x.g.iht,stok:x.g.kalan,kar:x.g.kar},{kod:x.l.mal.kod,ad:x.l.mal.ad,brm:x.l.mal.brm,iht:x.l.iht,stok:x.l.kalan,kar:x.l.kar},{kod:mkKod(x.m.mal.ad),ad:x.m.mal.ad,brm:"adet",iht:x.m.iht,stok:x.m.kalan,kar:x.m.kar}]
    .concat(D.malzemeler().filter(y=>y.site===s&&y.grup==="Diğer").slice(0,1).map(y=>({kod:y.kod,ad:y.ad,brm:y.brm,iht:r.int(2,20),stok:y.stok,kar:"Tam"})));
  BP.drawer(`${x.ie} · ${esc(x.urun)}`,`${x.no} · ${esc(x.mus)} · ${n(x.mt)} m · ${hat} sırası ${x.sira}`,
   BP.card("Operasyon zinciri",`<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">${ops.map((o,i)=>BP.badge((i<k?"✓ ":i===k?"▶ ":"")+o,i<k?"g":i===k?"b":"n")+(i<ops.length-1?'<span class="muted">→</span>':"")).join("")}</div>`,{ic:"flow"})+`<div style="height:14px"></div>`+
   BP.card("Malzeme tahsisi",`<div id="wm"></div>`,{ic:"box",np:1,sub:"Stok = bu iş emrine sıra geldiğinde kalan"}),el=>BP.table($("#wm",el),{rows:mats,filters:false,info:false,cols:[{k:"kod",t:"Kod",a:"l",cls:()=>"code"},{k:"ad",t:"Malzeme",a:"l"},{k:"iht",t:"İhtiyaç",f:(v,y)=>n(v)+" "+y.brm},{k:"stok",t:"Kalan stok",cls:netCls},{k:"kar",t:"Durum",a:"c",f:v=>BP.badge(v==="Tam"?"✓ Tahsis edildi":v==="Kısmi"?"⚠ Kısmi":"✕ Eksik",v==="Tam"?"g":v==="Kısmi"?"o":"r")}]}))}

/* ====================================================== 4. MONTAJ HESABI */
BP.route("/montaj",{title:"Montaj Hesabı",crumb:"MRP › Montaj Hesabı",render(m){
  const KK=[["M63","Karton T-630","Sıfır"],["M80","Karton T-800","Sıfır"],["M100","Karton T-1000","Sıfır"],["M125","Karton T-1250","Sıfır"],["M140","Karton T-1400","Sıfır"],["M160","Karton T-1600","Sıfır"],["M180","Karton T-1800","Sıfır"],["K80","Plastik T-800","Plastik"],["K100","Plastik T-1000","Plastik"],["E100","2. el T-1000","2. El"],["E125","2. el T-1250","2. El"]];
  const det=[];KK.forEach(([kk,ad,tip])=>D.SITES.forEach(s=>{const r=BP.rng("dm"+kk+s);if(!r.chance(.7))return;const ih=r.int(8,120);
    det.push({kk,ad,tip,site:s,kod:(tip==="Plastik"?"PL-":tip==="2. El"?"AM2-":"AM-")+kk.replace(/\D/g,"").padStart(3,"0")+"0-"+r.pick(["D","D","DT"]),dem:Math.round(ih*r.f(.2,.9)),mon:Math.round(ih*r.f(0,.35)),acik:Math.round(ih*r.f(.4,.7)),acil:Math.round(ih*r.f(.1,.5)),ted:r.pick(["Tedarikçi 04","Tedarikçi 05","Tedarikçi 08"]),sas:r.chance(.5)?r.int(10,60):0})}));
  det.forEach(x=>{x.kul=x.dem+x.mon;x.net=x.kul-(x.acik+x.acil)});
  const oz=KK.map(([kk,ad,tip])=>{const x=det.filter(y=>y.kk===kk);return {kk,ad,tip,n:x.length,dem:sum(x,y=>y.dem),mon:sum(x,y=>y.mon),kul:sum(x,y=>y.kul),acik:sum(x,y=>y.acik),acil:sum(x,y=>y.acil),sas:sum(x,y=>y.sas),net:sum(x,y=>y.net)}}).filter(x=>x.n);
  const neg=oz.filter(x=>x.net<0);
  m.innerHTML=BP.ph("Montaj Hesabı","Sökük gelen ambalaj takımlarının montajlı stokla birlikte iş emri ihtiyacını karşılayıp karşılamadığını kısa kod bazında hesaplar.",BP.seg([["oz","Kısa Kod Özeti"],["det","Ambalaj Bazlı Detay"]],"oz","dmV"))+
   `<div class="g g4 mb">
    ${BP.kpi({l:"Kısa kod",v:oz.length,u:"kod",s:`<b>${det.length}</b> ambalaj kodu · 4 site`})}
    ${BP.kpi({l:"Gelmesi gereken",v:neg.length,u:"kısa kod",c:"var(--red)",s:`Toplam eksik <b>${n(-sum(neg,x=>x.net))}</b> takım`})}
    ${BP.kpi({l:"Sökük stok",v:sum(det,x=>x.dem),u:"takım",c:"var(--orange)",s:`Montaj bekleyen · montajlı <b>${n(sum(det,x=>x.mon))}</b> adet`})}
    ${BP.kpi({l:"İş emri ihtiyacı",v:sum(det,x=>x.acik+x.acil),u:"adet",c:"var(--violet)",s:`Açık İE <b>${n(sum(det,x=>x.acik))}</b> · açılmamış <b>${n(sum(det,x=>x.acil))}</b>`})}
   </div>
   <div class="mb">${fx(`<b>Net</b> = ${tm("Kullanılabilir stok")} ${op("−")} ( ${tm("Açık İE")} ${op("+")} ${tm("İE açılmamış")} )`,"Kullanılabilir = sökük takım + montajlı ambalaj · negatif → gelmesi gerekir")}</div>
   <div class="g" style="grid-template-columns:minmax(0,3fr) minmax(0,1.15fr)"><div id="dmBody"></div>
   ${BP.card("Karşılama oranı",`<div id="dmBar"></div>`,{ic:"reel",icc:"#E8890B",sub:"Kullanılabilir stok ÷ toplam ihtiyaç"})}</div>`;
  $("#dmBar",m).innerHTML=BP.hbars(oz.slice().sort((a,b)=>a.kul/(a.acik+a.acil)-b.kul/(b.acik+b.acil)).map(x=>{const p=x.kul/(x.acik+x.acil)*100;return {l:`${x.kk} <span class="muted" style="font-weight:500">${x.ad}</span>`,p,v:BP.pct(p),c:p<100?"var(--red)":p<120?"var(--orange)":"var(--green)",t:100/1.6}}).map(x=>({...x,p:x.p/1.6})),{lw:170})+`<div class="muted" style="font-size:11.5px;margin-top:6px">Dikey çizgi: %100 karşılama</div>`;
  const body=$("#dmBody",m);
  const show=v=>{if(v==="oz"){body.innerHTML=BP.card("Kısa kod özeti",`<div id="dmT"></div>`,{ic:"layers",np:1,sub:"Satıra tıkla: o kısa kodun ambalaj bazlı kırılımı"});
      BP.table($("#dmT",body),{rows:oz,sort:"net",dir:1,onRow:x=>BP.drawer(`${x.kk} · ${x.ad}`,"Ambalaj bazlı kırılım",`<div id="dd"></div>`,el=>detT($("#dd",el),det.filter(y=>y.kk===x.kk))),cols:[
        {k:"kk",t:"Kısa kod",a:"l",cls:()=>"code"},{k:"ad",t:"Açıklama",a:"l"},{k:"tip",t:"Tip",a:"c",f:v=>BP.badge(v,v==="Sıfır"?"b":v==="2. El"?"v":"o")},{k:"dem",t:"Sökük"},{k:"mon",t:"Montajlı"},{k:"kul",t:"Kullanılabilir",f:v=>`<b>${n(v)}</b>`},
        {k:"acik",t:"Açık İE"},{k:"acil",t:"İE açılmamış"},{k:"net",t:"Net",cls:netCls},{k:"sas",t:"Açık SAS",f:v=>v?n(v):"–"},{k:"dur",t:"Durum",a:"c",f:(v,x)=>x.net<0?BP.badge(x.net+x.sas<0?"Gelmeli":"SAS ile kapanıyor",x.net+x.sas<0?"r":"o"):BP.badge("Yeterli","g"),sv:x=>x.net}],
        foot:(c,rs,i)=>i===0?"Toplam":["dem","mon","kul","acik","acil","net","sas"].includes(c.k)?n(sum(rs,x=>x[c.k])):""})}
    else{body.innerHTML=BP.card("Ambalaj bazlı detay",`<div id="dmD"></div>`,{ic:"reel",np:1,sub:"Site ve ambalaj kodu kırılımı"});detT($("#dmD",body),det)}BP.animate(body)};
  function detT(h,rows){BP.table(h,{rows,sort:"net",dir:1,maxh:560,cols:[{k:"kod",t:"Ambalaj kodu",a:"l",cls:()=>"code"},{k:"kk",t:"Kısa kod",a:"c"},{k:"site",t:"Site",a:"c"},{k:"ted",t:"Tedarikçi",a:"l"},{k:"dem",t:"Sökük"},{k:"mon",t:"Montajlı"},{k:"kul",t:"Kullanılabilir"},{k:"acik",t:"Açık İE"},{k:"acil",t:"İE açılmamış"},{k:"net",t:"Net",cls:netCls},{k:"sas",t:"SAS",f:v=>v?n(v):"–"},{k:"not",t:"Not",a:"l",nf:1,cls:()=>"note",f:(v,x)=>BP.noteCell("dm:"+x.kod+x.site)}]})}
  show("oz");BP.onSeg(m,"dmV",show);
}});

/* ====================================================== 5. AMBALAJ KARŞILAŞTIRMA */
BP.route("/ambalaj-karsilastirma",{title:"Ambalaj Karşılaştırma",crumb:"MRP › Ambalaj Karşılaştırma",render(m){
  const r=BP.rng("mkk"),MR=["Kuzey","Doğu","Birlik"],OL=["T-800","T-1000","T-1250","T-1400","T-1600"],KUL=["planlama1","planlama2","satis.ic","satis.dis","uretim.sef"];
  const rows=r.shuffle(D.tumSiparis()).slice(0,90).map(o=>{const ol=r.pick(OL),mr=r.pick(MR),sip=`${ol} Karton · ${mr}`;let tur="Aynı",ie=sip;const p=r();
    if(!o.ie){tur="İE yok";ie=""}else if(p<.16){tur="Ölçü farklı";ie=`${r.pick(OL.filter(x=>x!==ol))} Karton · ${mr}`}else if(p<.28){tur="Marka farklı";ie=`${ol} Karton · ${r.pick(MR.filter(x=>x!==mr))}`}
    const deg=tur!=="İE yok"&&r.chance(.14);return {no:o.no,mus:o.mus,urun:o.urun,site:o.site,ie:o.ie,sip,iem:ie,kutu:ie?r.pick(["–","–","Karton koli 40×40","Palet"]):"",shr:ie?r.pick(["Var","Yok","Yok"]):"",tur,deg,degT:deg?BP.addDays(T,-r.int(1,12)):null,kim:r.pick(KUL),k:"mk:"+o.no}});
  const F=[["tum","Tümü",()=>true],["ayni","Aynı",x=>x.tur==="Aynı"],["farkli","Farklı",x=>x.tur==="Ölçü farklı"||x.tur==="Marka farklı"],["ieyok","İş emri olmayanlar",x=>x.tur==="İE yok"],["olcu","Ölçü farklı",x=>x.tur==="Ölçü farklı"],["marka","Marka farklı",x=>x.tur==="Marka farklı"],["deg","Sonradan değişen",x=>x.deg]];
  const nd=k=>localStorage.getItem("bpnot:"+k+":t");
  m.innerHTML=BP.ph("Ambalaj Karşılaştırma","Siparişte istenen ambalaj ile iş emrine yazılan ambalaj / kutu / streç bilgisini karşılaştırır; farklı veya sonradan değişen kayıtları yakalar.",`<button class="btn" onclick="BP.toast('Ambalaj_Karsilastirma.xlsx hazırlandı (demo)')">${BP.ic("dl")}Excel</button>`)+
   `<div class="g g4 mb">
    ${BP.kpi({l:"Karşılaştırılan satır",v:rows.length,u:"satır",s:`<b>${n(new Set(rows.map(x=>x.mus)).size)}</b> müşteri · 4 site`})}
    ${BP.kpi({l:"Uyumlu",v:rows.filter(x=>x.tur==="Aynı").length/rows.length*100,pre:"%",c:"var(--green)",ring:rows.filter(x=>x.tur==="Aynı").length/rows.length*100,s:"Sipariş ve iş emri ambalajı aynı"})}
    ${BP.kpi({l:"Farklı",v:rows.filter(x=>F[2][2](x)).length,u:"satır",c:"var(--red)",s:`Ölçü <b>${rows.filter(x=>x.tur==="Ölçü farklı").length}</b> · marka <b>${rows.filter(x=>x.tur==="Marka farklı").length}</b>`})}
    ${BP.kpi({l:"Sonradan değişen",v:rows.filter(x=>x.deg).length,u:"satır",c:"var(--orange)",s:"İş emri açıldıktan sonra siparişte ambalaj değişti"})}
   </div>
   <div class="bar-tools">${BP.seg(F.map(([v,l,f])=>[v,`${l} <span style="opacity:.7">(${rows.filter(f).length})</span>`]),"tum","mkF")}</div>
   ${BP.card("Sipariş ↔ iş emri ambalaj bilgisi",`<div id="mkT"></div>`,{ic:"reel",np:1,sub:"Not hücresine yazın — tarih otomatik güncellenir"})}`;
  const tbl=BP.table($("#mkT",m),{rows,maxh:600,cols:[{k:"no",t:"Sipariş / müşteri",a:"l",fv:x=>x.no+" "+x.mus,f:(v,x)=>`<span class="mono b" style="color:var(--blue)">${v}</span><div class="muted" style="font-size:11.5px">${esc(x.mus)}</div>`},{k:"urun",t:"Ürün",a:"l"},{k:"sip",t:"Siparişteki ambalaj",a:"l"},
    {k:"iem",t:"İş emrindeki ambalaj",a:"l",f:(v,x)=>v?(x.tur!=="Aynı"?`<b style="color:var(--red)">${v}</b>`:v):`<span class="muted">—</span>`},{k:"kutu",t:"Kutu / streç",a:"l",f:(v,x)=>x.iem?`${v} <span class="muted">·</span> ${x.shr==="Var"?BP.badge("streç","b"):`<span class="muted">streç yok</span>`}`:""},
    {k:"tur",t:"Fark",a:"c",f:(v,x)=>BP.badge(v,v==="Aynı"?"g":v==="İE yok"?"n":"r")+(x.deg?" "+`<b style="color:var(--orange)" title="Sonradan değişti: ${BP.d(x.degT)}">✎</b>`:"")},{k:"kim",t:"Ekleyen",a:"l",f:v=>`<span class="muted">@</span>${v}`},
    {k:"k",t:"Not",a:"l",nf:1,cls:()=>"note",f:(v,x)=>BP.noteCell(v,x.tur==="Ölçü farklı"&&BP.rng(v).chance(.5)?"Müşteri onayı ile değişti":"")},{k:"nt",t:"Not tarihi",a:"c",nf:1,f:(v,x)=>`<span data-nt="${x.k}">${nd(x.k)||(x.tur==="Ölçü farklı"&&BP.rng(x.k).chance(.5)?BP.d(BP.addDays(T,-3)):"")}</span>`}]});
  BP.onSeg(m,"mkF",v=>tbl.set(rows.filter(F.find(f=>f[0]===v)[2])));
  $("#mkT",m).addEventListener("input",e=>{const nn=e.target.closest("[data-note]");if(!nn)return;const k=nn.dataset.note,d=BP.d(new Date());localStorage.setItem("bpnot:"+k+":t",d);const c=$(`[data-nt="${CSS.escape(k)}"]`,m);if(c)c.textContent=d});
}});

/* ====================================================== 6. KANBAN */
BP.route("/kanban",{title:"Kanban",crumb:"MRP › Kanban",render(m){
  const P={sap:15,dal:20,pay:10,pen:90};
  const all=D.malzemeler().filter(x=>x.grup!=="Yarı mamul").concat(D.ambalajlar().filter(x=>x.tip!=="Koli"));
  const mk=x=>({kod:x.kod,ad:x.ad,site:x.site,brm:x.brm,base:x.ort/(x.tip?24:17),stok:x.stok,sas:x.sas,termin:x.termin,minsip:Math.max(x.brm==="adet"?10:100,x.minsip),h:[...x.kod+x.site].reduce((a,c)=>a+c.charCodeAt(0),0)});
  let kb=all.filter(x=>x.grup==="Hammadde").slice(0,12).concat(all.filter(x=>x.tip&&BP.rng("kb"+x.kod+x.site).chance(.3)).slice(0,5)).map(mk);
  m.innerHTML=BP.ph("Kanban","Sürekli kullanılan malzemelerde stok + açık SAS, güvenlik payı eklenmiş kanban düzeyinin altına düştüğünde otomatik talep önerir.")+
   `<div class="g mb" style="grid-template-columns:minmax(0,1fr) minmax(0,1.35fr) minmax(0,1fr)">
    ${BP.card("Parametreler",`<div style="display:grid;gap:13px">${[["sap","Termin sapma","%",0,60],["dal","Tüketim dalgalanma","%",0,60],["pay","Sipariş payı","%",0,40],["pen","Tüketim penceresi","gün",30,180]].map(([k,l,u,a,b])=>`<label class="fld"><span>${l}</span><div class="mrng"><input type="range" min="${a}" max="${b}" step="${k==="pen"?15:5}" value="${P[k]}" data-p="${k}"><b id="pv_${k}">${u==="%"?"%"+P[k]:P[k]+" gün"}</b></div></label>`).join("")}</div>`,{ic:"sliders",sub:"Değiştirince tablo anında yeniden hesaplanır",id:"cKbPar"})}
    <div style="display:grid;gap:12px;align-content:start">
     ${fx(`<b>Düzey</b> = ${tm("Günlük tük.")} ${op("×")} ${tm("Termin")} ${op("×")} ${tm("(1+sapma)")} ${op("×")} ${tm("(1+dalgalanma)")}`)}
     ${fx(`<b>Açılması gereken</b> = ${tm("Stok")} ${op("+")} ${tm("Açık SAS")} ${op("−")} ${tm("Düzey")}`,"Negatif → talep aç · miktar = açık × (1 + sipariş payı), min. sipariş katına yuvarlanır")}
     <div class="g g3" id="kbK"></div>
    </div>
    ${BP.card("Kanbana ürün ekle / çıkar",`<div class="mb">${BP.seg([["ekle","➕ Ürün ekle"],["cik","➖ Ürün çıkar"]],"ekle","kbE")}</div><div id="kbF"></div>`,{ic:"box",icc:"#0BA36B",sub:"Değişiklik kanban parametre tablosuna yazılır",id:"cKbEkle"})}
   </div>
   ${BP.card("Kanban listesi",`<div id="kbT"></div>`,{ic:"layers",np:1,sub:"Günlük tüketim = seçilen penceredeki ortalama çıkış · en kritik kalemler üstte",id:"cKb"})}`;
  const calc=()=>kb.map(x=>{const g=x.base*(1+.14*Math.sin(x.h+P.pen/23));const duz=g*x.termin*(1+P.sap/100)*(1+P.dal/100);const ac=x.stok+x.sas-duz;
    return {...x,g,duz,ac,ta:ac<0?Math.ceil(-ac*(1+P.pay/100)/x.minsip)*x.minsip:0}});
  const tbl=BP.table($("#kbT",m),{rows:[],sort:"ac",dir:1,maxh:520,cols:[{k:"kod",t:"Kod",a:"l",cls:()=>"code"},{k:"ad",t:"Malzeme",a:"l"},{k:"site",t:"Site",a:"c"},{k:"g",t:"Günlük tük.",f:(v,x)=>n(v,x.brm==="adet"?1:0)},{k:"termin",t:"Termin (gün)"},
    {k:"stok",t:"Stok"},{k:"sas",t:"Açık SAS",f:v=>v?n(v):"–"},{k:"duz",t:"Düzey",f:v=>`<b>${n(v)}</b>`},{k:"ac",t:"Açılması gereken",cls:netCls},{k:"ta",t:"Öneri",a:"c",f:(v,x)=>v?`${BP.badge("Talep aç","r")} <b>${n(v)}</b> ${x.brm}`:BP.badge("Yeterli","g"),sv:x=>x.ac}]});
  function draw(){const rs=calc();tbl.set(rs);const neg=rs.filter(x=>x.ac<0);
    $("#kbK",m).innerHTML=BP.kpi({l:"Kanban kalemi",v:rs.length,u:"kalem"})+BP.kpi({l:"Talep açılacak",v:neg.length,u:"kalem",c:"var(--red)"})+BP.kpi({l:"Yeterli",v:rs.length-neg.length,u:"kalem",c:"var(--green)"})}
  draw();
  $$("[data-p]",m).forEach(i=>i.oninput=()=>{const k=i.dataset.p;P[k]=+i.value;$("#pv_"+k,m).textContent=k==="pen"?P[k]+" gün":"%"+P[k];draw()});
  const f=$("#kbF",m);
  function form(v){if(v==="ekle"){const av=all.filter(x=>!kb.some(y=>y.kod===x.kod&&y.site===x.site));
      f.innerHTML=`<div style="display:grid;gap:11px"><label class="fld"><span>Malzeme</span><select class="sel" id="kbS">${av.map((x,i)=>`<option value="${i}">${x.kod} · ${esc(x.ad)} (${x.site})</option>`).join("")}</select></label>
        <div class="g g2" style="gap:10px"><label class="fld"><span>Termin (gün)</span><input class="inp" id="kbTer" type="number" value="14"></label><label class="fld"><span>Min. sipariş</span><input class="inp" id="kbMin" type="number" value="500"></label></div>
        <label class="fld"><span>Gerekçe</span><input class="inp" id="kbG" placeholder="ör. sürekli tüketim, tek tedarikçi"></label>
        <button class="btn pri" id="kbAdd">${BP.ic("check")}Kanbana ekle</button><div class="muted" style="font-size:12px">${av.length} uygun malzeme · eklenen ürün listede hemen hesaplanır</div></div>`;
      $("#kbAdd",f).onclick=()=>{const x=av[+$("#kbS",f).value];if(!x)return;const o=mk(x);o.termin=+$("#kbTer",f).value||x.termin;o.minsip=+$("#kbMin",f).value||o.minsip;kb.push(o);draw();form("ekle");BP.toast(`${x.kod} kanbana eklendi`)}}
    else{f.innerHTML=`<div style="display:grid;gap:11px"><label class="fld"><span>Kanbandaki ürün</span><select class="sel" id="kbR">${kb.map((x,i)=>`<option value="${i}">${x.kod} · ${esc(x.ad)} (${x.site})</option>`).join("")}</select></label>
        <label class="fld"><span>Çıkarma nedeni</span><select class="sel"><option>Tüketim düştü</option><option>Ürün devreden çıktı</option><option>Proje bazlı alıma geçildi</option></select></label>
        <button class="btn dan" id="kbDel">${BP.ic("x")}Kanbandan çıkar</button><div class="muted" style="font-size:12px">${kb.length} ürün kanbanda</div></div>`;
      $("#kbDel",f).onclick=()=>{const i=+$("#kbR",f).value;const x=kb[i];if(!x)return;kb.splice(i,1);draw();form("cik");BP.toast(`${x.kod} kanbandan çıkarıldı`)}}}
  form("ekle");BP.onSeg(m,"kbE",form);
}});

/* ====================================================== 7. SATINALMA RAPORU */
let _sat=null;
const satData=()=>_sat||(_sat=(()=>{const r=BP.rng("sat"),src=D.malzemeler().concat(D.ambalajlar()),we=weekEnd();
  return Array.from({length:52},(_,i)=>{const x=r.pick(src),talepT=BP.addDays(T,r.int(-35,24)),sas=r.chance(.76);const mik=Math.max(x.brm==="adet"?20:200,Math.round(x.ihtiyac*r.f(.15,.5)/(x.brm==="adet"?10:100))*(x.brm==="adet"?10:100));
    const st=sas?BP.addDays(talepT,r.chance(.45)?r.int(1,21):r.int(-6,0)):null;const gel=sas&&r.chance(.3)?Math.round(mik*r.f(.2,.7)/10)*10:0;const deg=r.chance(.18);
    const ref=st||talepT;return {tur:sas?"SAS":"Talep",no:sas?sasNo(r):tlpNo(r),tlp:tlpNo(r),kod:x.kod,ad:x.ad,site:x.site,brm:x.brm,ted:sas?x.tedarikci:"—",mik,gel,kal:mik-gel,talepT,st,kay:!!(st&&st>talepT),deg,eskiT:deg?BP.addDays(talepT,-r.int(3,15)):null,
      grp:ref<T?"gec":ref<=we?"hft":"ileri",k:"sat:"+i}})})());
BP.route("/satinalma",{title:"Satınalma Raporu",crumb:"MRP › Satınalma › Satınalma Raporu",render(m){
  const rows=satData(),c=g=>rows.filter(x=>x.grp===g);
  m.innerHTML=BP.ph("Satınalma Raporu","Açık satınalma siparişleri (SAS) ve henüz SAS'a dönüşmemiş talepler; termin kaymaları ve sonradan değişen talep tarihleri işaretlenir.",
    `<button class="btn" onclick="BP.go('#/satinalma-analiz')">${BP.ic("chart")}Satınalma Analizi</button><button class="btn pri" onclick="BP.toast('Satinalma_Raporu.xlsx hazırlandı (demo)')">${BP.ic("dl")}Excel indir</button>`)+
   `<div class="g g5 mb">
    ${BP.kpi({l:"Termini geçmiş",v:c("gec").length,u:"satır",c:"var(--red)",act:"gec",s:`Kalan <b>${n(sum(c("gec"),x=>x.kal))}</b> brm · gelmesi gecikti`})}
    ${BP.kpi({l:"Bu hafta",v:c("hft").length,u:"satır",c:"var(--orange)",act:"hft",s:`Hafta ${BP.week(T)} · ${BP.dk(T)}–${BP.dk(weekEnd())}`})}
    ${BP.kpi({l:"İleri tarihli",v:c("ileri").length,u:"satır",c:"var(--green)",act:"ileri",s:"Önümüzdeki haftalar"})}
    ${BP.kpi({l:"SAS'a dönüşmemiş talep",v:rows.filter(x=>x.tur==="Talep").length,u:"talep",c:"var(--violet)",act:"talep",s:"Satınalma onayı bekleyen"})}
    ${BP.kpi({l:"Termin kayması",v:rows.filter(x=>x.kay).length,u:"satır",c:"var(--blue)",act:"kay",s:`↩ SAS termini talepten sonra · ✎ <b>${rows.filter(x=>x.deg).length}</b> talep tarihi değişti`})}
   </div>
   <div class="bar-tools">${BP.seg([["tum","Tümü"],["gec","Termini geçmiş"],["hft","Bu hafta"],["ileri","İleri tarihli"],["talep","Yalnız talepler"],["kay","↩ Kayanlar"],["deg","✎ Değişenler"]],"tum","saF")}
    <span class="muted" style="font-size:12px;margin-left:auto"><b style="color:var(--red)">↩</b> SAS termini talep tarihinden sonraya kaymış · <b style="color:var(--orange)">✎</b> talep tarihi sonradan değiştirilmiş</span></div>
   ${BP.card("Açık SAS ve talepler",`<div id="saT"></div>`,{ic:"truck",np:1,sub:"Not hücresine yazın — tarih otomatik eklenir"})}`;
  const tbl=BP.table($("#saT",m),{rows,sort:"ref",dir:1,maxh:620,rowCls:x=>"",cols:[
    {k:"tur",t:"Tür",a:"c",f:v=>BP.badge(v,v==="SAS"?"b":"v")},{k:"no",t:"Belge",a:"l",cls:()=>"code"},{k:"tlp",t:"Talep no",a:"l",f:v=>`<span class="muted mono">${v}</span>`},{k:"kod",t:"Kod",a:"l"},{k:"ad",t:"Malzeme",a:"l"},{k:"site",t:"Site",a:"c"},{k:"ted",t:"Tedarikçi",a:"l"},
    {k:"mik",t:"Miktar",f:(v,x)=>n(v)+" <span class='muted'>"+x.brm+"</span>"},{k:"gel",t:"Gelen",f:v=>v?n(v):"–"},{k:"kal",t:"Kalan",f:v=>`<b>${n(v)}</b>`},
    {k:"talepT",t:"Talep tarihi",a:"c",f:(v,x)=>BP.d(v)+(x.deg?` <b style="color:var(--orange)" title="Eski: ${BP.d(x.eskiT)}">✎</b>`:""),sv:x=>+x.talepT,fv:x=>BP.d(x.talepT)},
    {k:"ref",t:"SAS termini",a:"c",f:(v,x)=>x.st?BP.d(x.st)+(x.kay?` <b style="color:var(--red)" title="+${BP.daysBetween(x.talepT,x.st)} gün">↩</b>`:""):`<span class="muted">SAS yok</span>`,sv:x=>+(x.st||x.talepT),fv:x=>x.st?BP.d(x.st):"",cls:(v,x)=>x.grp==="gec"?"neg":""},
    {k:"k",t:"Not",a:"l",nf:1,cls:()=>"note",f:v=>BP.noteCell(v,BP.rng(v).chance(.15)?BP.rng(v+1).pick(["Tedarikçi yeni termin verdi","Kısmi sevk geliyor","Fiyat onayı bekleniyor"]):"")},
    {k:"nt",t:"Not tarihi",a:"c",nf:1,f:(v,x)=>`<span data-nt="${x.k}">${localStorage.getItem("bpnot:"+x.k+":t")||""}</span>`}]});
  const flt=v=>v==="tum"?rows:v==="talep"?rows.filter(x=>x.tur==="Talep"):v==="kay"?rows.filter(x=>x.kay):v==="deg"?rows.filter(x=>x.deg):rows.filter(x=>x.grp===v);
  BP.onSeg(m,"saF",v=>tbl.set(flt(v)));
  m.addEventListener("click",e=>{const k=e.target.closest("[data-act]");if(!k)return;const v=k.dataset.act;tbl.set(flt(v));$$('[data-seg="saF"] button',m).forEach(b=>b.classList.toggle("on",b.dataset.v===v))});
  $("#saT",m).addEventListener("input",e=>{const nn=e.target.closest("[data-note]");if(!nn)return;const d=BP.d(new Date());localStorage.setItem("bpnot:"+nn.dataset.note+":t",d);const c=$(`[data-nt="${CSS.escape(nn.dataset.note)}"]`,m);if(c)c.textContent=d});
}});

/* ====================================================== 8. SATINALMA ANALİZİ */
BP.route("/satinalma-analiz",{title:"Satınalma Analizi",crumb:"MRP › Satınalma › Satınalma Analizi",render(m){
  const st={site:"Tümü",don:"6",sah:"Tümü",tab:"gec"};const SAH=["planlama1","planlama2","uretim.sef","satinalma1"];
  m.innerHTML=BP.ph("Satınalma Analizi","Talepten SAS'a, SAS'tan teslimata kadar miktar ve tarih sapmalarını; ürün ve tedarikçi bazında zamanında teslim performansını ölçer.")+
   `<div class="card mb" data-fade><div class="bd" style="display:flex;gap:12px;flex-wrap:wrap;align-items:flex-end">
     <label class="fld"><span>Site</span><select class="sel" id="aS">${["Tümü"].concat(D.SITES).map(x=>`<option>${x}</option>`).join("")}</select></label>
     <label class="fld"><span>Dönem</span><select class="sel" id="aD"><option value="3">Son 3 ay</option><option value="6" selected>Son 6 ay</option><option value="12">Son 12 ay</option></select></label>
     <label class="fld"><span>Talep sahibi</span><select class="sel" id="aT">${["Tümü"].concat(SAH).map(x=>`<option>${x}</option>`).join("")}</select></label>
     <div class="muted" style="margin-left:auto;font-size:12px;max-width:520px;display:flex;gap:7px;align-items:center"><span style="width:15px;color:var(--blue)">${BP.ic("info")}</span>Teslim tarihi = siparişin <b>%98'inin</b> geldiği gün (kalan kırıntı miktar teslimi geciktirmez).</div></div></div>
   <div class="g g5 mb" id="aK"></div>
   <div class="bar-tools">${BP.seg([["gec","Termini geçen açık talepler"],["mik","Talep → SAS miktar farkı"],["tp","Talep termini ↔ planlı giriş"],["pt","Planlı giriş ↔ teslim"],["urun","Ürün bazlı"],["ted","Tedarikçi bazlı"]],"gec","aTab")}</div>
   <div class="g g21" id="aB"></div>`;
  const buck=[["≤ −7",-999,-7],["−6…−1",-6,-1],["0",0,0],["1…3",1,3],["4…7",4,7],["8…14",8,14],["> 14",15,999]];
  function data(){const r=BP.rng("an"+st.site+st.don+st.sah),src=D.malzemeler().concat(D.ambalajlar()).filter(x=>st.site==="Tümü"||x.site===st.site),N=Math.round(+st.don*(st.site==="Tümü"?24:9)*(st.sah==="Tümü"?1:.4));
    return Array.from({length:N},()=>{const x=r.pick(src),tt=BP.addDays(T,-r.int(5,+st.don*30)),tm=r.f(.8,1.25),q=Math.round(x.ihtiyac*r.f(.1,.4)/10)*10+10;const tedOn=D.TEDARIKCI.indexOf(x.tedarikci)%3;
      const pl=BP.addDays(tt,r.int(-3,tedOn===0?6:14)+r.int(10,30)),ter=BP.addDays(tt,r.int(10,30)),tes=r.chance(.88)?BP.addDays(pl,r.chance(tedOn===1?.5:.78)?r.int(-5,0):r.int(1,tedOn===1?18:8)):null;
      return {kod:x.kod,ad:x.ad,site:x.site,ted:x.tedarikci,sah:st.sah==="Tümü"?r.pick(SAH):st.sah,talepT:tt,ter,tq:q,sq:Math.round(q*tm/10)*10,pl,tes,acik:!tes,no:tlpNo(r),sas:sasNo(r)}})}
  function draw(){const d=data(),tsl=d.filter(x=>x.tes),zam=tsl.filter(x=>BP.daysBetween(x.pl,x.tes)<=0),gecA=d.filter(x=>x.acik&&x.ter<T);
    $("#aK",m).innerHTML=BP.kpi({l:"Talep",v:d.length,u:"satır",s:`${st.site} · son ${st.don} ay`})+BP.kpi({l:"Zamanında teslim",v:zam.length/tsl.length*100,pre:"%",c:"var(--green)",ring:zam.length/tsl.length*100,s:"Planlı giriş tarihine göre"})+
      BP.kpi({l:"Ort. talep → giriş",v:sum(d,x=>BP.daysBetween(x.talepT,x.pl))/d.length,d:1,u:"gün",c:"var(--violet)",s:"Talep tarihinden planlı girişe"})+
      BP.kpi({l:"Ort. teslim sapması",v:sum(tsl,x=>BP.daysBetween(x.pl,x.tes))/tsl.length,d:1,u:"gün",c:"var(--orange)",s:"Pozitif = geç teslim"})+BP.kpi({l:"Termini geçen açık",v:gecA.length,u:"talep",c:"var(--red)",s:"Henüz teslim alınmamış"});
    const B=$("#aB",m),hist=(arr,f)=>buck.map(([l,a,b])=>arr.filter(x=>{const v=f(x);return v>=a&&v<=b}).length);
    const chart=(t,sub,html)=>BP.card(t,html,{ic:"chart",sub}),tab=(t,sub)=>BP.card(t,`<div id="aTb"></div>`,{ic:"note",np:1,sub});
    const tcol=(extra)=>[{k:"no",t:"Talep",a:"l",cls:()=>"code"},{k:"ad",t:"Malzeme",a:"l"},{k:"site",t:"Site",a:"c"},{k:"ted",t:"Tedarikçi",a:"l"},{k:"sah",t:"Sahibi",a:"l"}].concat(extra);
    const bc=["#0BA36B","#0BA36B","#2C74E0","#F5A524","#E8890B","#E23D36","#B4231D"];
    const histChart=(v)=>BP.bars({w:760,h:250,labels:buck.map(x=>x[0]),series:[{n:"Satır",c:"#2C74E0",data:v}],vals:1})+`<div class="muted" style="font-size:12px">Gün farkı · negatif = erken, pozitif = geç</div>`;
    if(st.tab==="gec"){const by=SAH.map(s=>gecA.filter(x=>x.sah===s).length);
      B.innerHTML=tab("Termini geçen açık talepler","Teslim alınmamış ve talep termini geçmiş")+chart("Talep sahibine göre","Satır sayısı",BP.hbars(SAH.map((s,i)=>({l:s,p:by[i]/Math.max(1,...by)*100,v:n(by[i]),c:"var(--red)"})),{lw:110}));
      BP.table($("#aTb",B),{rows:gecA,sort:"g",maxh:520,cols:tcol([{k:"ter",t:"Talep termini",a:"c",f:BP.d,sv:x=>+x.ter},{k:"g",t:"Gecikme (gün)",f:(v,x)=>n(BP.daysBetween(x.ter,T)),sv:x=>BP.daysBetween(x.ter,T),cls:()=>"neg"},{k:"tq",t:"Miktar"}])})}
    if(st.tab==="mik"){const rs=d.map(x=>({...x,f:(x.sq-x.tq)/x.tq*100}));
      B.innerHTML=tab("Talep → SAS miktar farkı","SAS miktarı talepten farklı olanlar")+chart("Fark dağılımı","% fark aralığı",BP.bars({w:420,h:250,labels:["<−15","−15…−5","±5","5…15",">15"],series:[{n:"Satır",c:"#7B4FE0",data:[[-999,-15],[-15,-5],[-5,5],[5,15],[15,999]].map(([a,b])=>rs.filter(x=>x.f>a&&x.f<=b).length)}],vals:1})+`<div class="muted" style="font-size:12px">Satır sayısı · SAS miktarı ÷ talep miktarı − 1</div>`);
      BP.table($("#aTb",B),{rows:rs.filter(x=>Math.abs(x.f)>5),sort:"f",maxh:520,cols:tcol([{k:"tq",t:"Talep miktarı"},{k:"sq",t:"SAS miktarı"},{k:"f",t:"Fark %",f:v=>BP.sn(v,1),cls:v=>v<-5?"neg":v>15?"neg":""}])})}
    if(st.tab==="tp"){const f=x=>BP.daysBetween(x.ter,x.pl);B.innerHTML=chart("Talep termini ↔ planlı giriş","Planlı giriş, talep termininden kaç gün sonra",histChart(hist(d,f)))+tab("Detay","Kayma büyükten küçüğe");
      B.style.gridTemplateColumns="minmax(0,1fr) minmax(0,1fr)";BP.table($("#aTb",B),{rows:d.map(x=>({...x,g:f(x)})),sort:"g",maxh:420,cols:tcol([{k:"ter",t:"Talep termini",a:"c",f:BP.d,sv:x=>+x.ter},{k:"pl",t:"Planlı giriş",a:"c",f:BP.d,sv:x=>+x.pl},{k:"g",t:"Fark (gün)",f:v=>BP.sn(v),cls:v=>v>7?"neg":v<=0?"pos":""}])})}
    if(st.tab==="pt"){const f=x=>BP.daysBetween(x.pl,x.tes);B.innerHTML=chart("Planlı giriş ↔ teslim","Teslim (%98 geliş günü) − planlı giriş",histChart(hist(tsl,f)))+tab("Detay","Teslim alınmış satırlar");
      B.style.gridTemplateColumns="minmax(0,1fr) minmax(0,1fr)";BP.table($("#aTb",B),{rows:tsl.map(x=>({...x,g:f(x)})),sort:"g",maxh:420,cols:tcol([{k:"pl",t:"Planlı giriş",a:"c",f:BP.d,sv:x=>+x.pl},{k:"tes",t:"Teslim",a:"c",f:BP.d,sv:x=>+x.tes},{k:"g",t:"Fark (gün)",f:v=>BP.sn(v),cls:v=>v>3?"neg":v<=0?"pos":""}])})}
    if(st.tab==="urun"||st.tab==="ted"){const key=st.tab==="urun"?"ad":"ted";const g=[...new Set(d.map(x=>x[key]))].map(k=>{const a=d.filter(x=>x[key]===k),t=a.filter(x=>x.tes),z=t.filter(x=>BP.daysBetween(x.pl,x.tes)<=0);
        return {k,n:a.length,tes:t.length,zam:t.length?z.length/t.length*100:0,ort:t.length?sum(t,x=>BP.daysBetween(x.pl,x.tes))/t.length:0,ac:a.length-t.length,ted:a[0].ted}}).sort((a,b)=>b.zam-a.zam);
      B.style.gridTemplateColumns="";B.innerHTML=tab(st.tab==="urun"?"Ürün bazlı performans":"Tedarikçi bazlı performans","Zamanında teslim = planlı giriş günü veya öncesi")+chart("Zamanında teslim oranı","Hedef %90 (dikey çizgi)",BP.hbars(g.slice(0,12).map(x=>({l:esc(x.k),p:x.zam,v:BP.pct(x.zam),t:90,c:x.zam>=90?"var(--green)":x.zam>=75?"var(--orange)":"var(--red)"})),{lw:st.tab==="urun"?190:150}));
      BP.table($("#aTb",B),{rows:g,sort:"zam",maxh:520,cols:[{k:"k",t:st.tab==="urun"?"Malzeme":"Tedarikçi",a:"l",f:v=>`<b>${esc(v)}</b>`},{k:"n",t:"Satır"},{k:"tes",t:"Teslim"},{k:"ac",t:"Açık"},{k:"zam",t:"Zamanında %",f:v=>`<div class="cellbar">${BP.pct(v)} ${BP.mini(v)}</div>`},{k:"ort",t:"Ort. sapma (gün)",f:v=>BP.sn(v,1),cls:v=>v>3?"neg":v<=0?"pos":""}]})}
    if(st.tab==="gec"||st.tab==="mik")B.style.gridTemplateColumns="";
    BP.animate(m)}
  draw();
  BP.onSeg(m,"aTab",v=>{st.tab=v;draw()});
  [["aS","site"],["aD","don"],["aT","sah"]].forEach(([id,k])=>$("#"+id,m).onchange=e=>{st[k]=e.target.value;draw()});
}});

/* ====================================================== 9. KARAR MOTORU · SİPARİŞ DURUM */
let kmPend=null;
BP.kmSorgula=no=>{if(BP.cur.path!=="/siparis-durum"||!$("#kmAra")){kmPend=no;BP.go("#/siparis-durum");return}$("#kmAra").value=no;kmRun(no)};
function kmHow(){return `<div class="g g21">${BP.card("Nasıl kullanılır",`<div class="lst">${[["1","Sipariş numarasını yazın","Baştaki * olmadan da olur; sadece ilk rakamlar yazılırsa ilk eşleşen satır açılır (ör. 127345 veya *127345/3/1)."],["2","Sorgula'ya basın","Motor siparişi iş emrine, hattaki sıraya, hammadde ve ambalaj stoğuna, açık SAS'lara bağlar."],["3","Zinciri okuyun","Her adım ✓ / ⚠ ile işaretlenir; eksik malzemenin geliş tarihi gösterilir."],["4","Karara bakın","Tahmini çıkış tarihi termine göre gün payı ile değerlendirilir: Termine uygun · Riskli · Gecikecek."]].map(([a,b,c])=>`<div class="it"><span class="bdg b" style="min-width:26px;justify-content:center">${a}</span><div><b>${b}</b><div class="muted" style="font-size:12.5px">${c}</div></div></div>`).join("")}</div>`,{ic:"help"})}
   ${BP.card("Motorun kontrol ettikleri",`<div class="lst">${[["box","Sipariş","Kalan miktar, rezerv, termin"],["factory","İş emri","Hat, tezgah sırası, operasyon zinciri"],["db","Hammadde","Stok + SAS geliş tarihi"],["reel","Ambalaj","Tip / ölçü stoğu"],["clock","Tahmini çıkış","Sıra + eksik geliş + üretim süresi"]].map(([i,b,c])=>`<div class="it"><span style="width:18px;color:var(--blue)">${BP.ic(i)}</span><div><b>${b}</b> <span class="muted">· ${c}</span></div></div>`).join("")}</div>`,{ic:"brain",icc:"#7B4FE0"})}</div>`}
function kmRun(qs){const h=$("#kmSonuc");if(!h)return;const q=String(qs||"").trim().replace(/^\*/,"");
  if(!q){h.innerHTML=kmHow();BP.animate(h);return}
  const all=D.tumSiparis(),hits=all.filter(x=>x.no.slice(1)===q).concat(all.filter(x=>x.no.slice(1)!==q&&x.no.slice(1).startsWith(q)));
  if(!hits.length){h.innerHTML=`<div class="card" data-fade><div class="empty"><div style="width:44px;margin:0 auto 10px;color:var(--textMute)">${BP.ic("search")}</div><b style="font-size:16px;color:var(--text)">"${esc(q)}" için sipariş bulunamadı</b><div style="margin-top:6px">Numarayı kontrol edin ya da yukarıdaki örnek siparişlerden birini deneyin. Kapanmış / sevk edilmiş siparişler motorda yer almaz.</div></div></div>`;BP.animate(h);return}
  kmShow(h,hits[0],hits)}
function kmShow(h,o,hits){const r=BP.rng("km"+o.no),s=o.site,ops=OPS[s],done=o.ie?r.int(0,ops.length-2):0,y=r.int(8,22),x=o.ie?r.int(1,y-2):null;
  const mats=r.shuffle(D.malzemeler().filter(z=>z.site===s&&z.grup==="Hammadde").concat(D.malzemeler().filter(z=>z.site===s&&z.grup==="Yarı mamul").slice(0,1))).slice(0,4).map(z=>{const ok=r.chance(.68);return {ad:z.ad,kod:z.kod,ok,gel:ok?null:BP.addDays(T,r.int(2,16)),sas:ok?"":sasNo(r)}});
  const mkOk=r.chance(.75),mkGel=mkOk?null:BP.addDays(T,r.int(3,12)),hazir=o.hazir>=100;
  const kuyruk=o.ie?Math.ceil(x*r.f(.35,.7)):4,kalanOp=ops.length-done,uretim=Math.ceil(kalanOp*r.f(.8,1.6));
  const engel=Math.max(0,...mats.filter(z=>!z.ok).map(z=>BP.daysBetween(T,z.gel)),mkGel?BP.daysBetween(T,mkGel)-uretim+1:0);
  const cikis=hazir?T:BP.addDays(T,Math.max(kuyruk,engel)+uretim),pay=BP.daysBetween(cikis,o.termin);
  const V=hazir?["Sevke hazır","g","check","Satır %100 rezerve; sevk planına alınabilir."]:pay>=3?["Termine uygun","g","check",`Tahmini çıkış termine <b>${pay} gün</b> pay bırakıyor.`]:pay>=0?["Riskli","o","alert",`Gün payı yalnız <b>${pay} gün</b>; ${mats.some(z=>!z.ok)?"eksik malzemenin gelişi":"hat sırası"} izlenmeli.`]:["Gecikecek","r","x",`Tahmini çıkış termini <b>${-pay} gün</b> aşıyor; ${mats.some(z=>!z.ok)?"eksik malzeme için SAS hızlandırma veya ":""}sıra öne alma değerlendirilmeli.`];
  const vc={g:"linear-gradient(135deg,#0b8a5c,#0BA36B)",o:"linear-gradient(135deg,#c87306,#E8890B)",r:"linear-gradient(135deg,#b4231d,#E23D36)"}[V[1]];
  const ln=(a,b)=>`<div class="ln"><span>${a}</span><span>${b}</span></div>`,cc=k=>k==="g"?"var(--green)":k==="o"?"var(--orange)":"var(--red)";
  const st=[
    {t:"Sipariş",k:"g",b:ln("Satır",o.no.split("/").slice(1).join("/"))+ln("Kalan",n(o.kalan)+" m")+ln("Rezerv",n(o.rez)+" m")+ln("Hazır",BP.pct(o.hazir))},
    {t:"İş emri",k:o.ie?"g":"r",b:o.ie?ln("İş emri",`<span class="mono">${o.ie}</span>`)+ln("Hat",o.hat)+ln("Tezgah sırası",`<b>${x}</b> / ${y}`)+`<div style="margin-top:8px;display:flex;gap:4px;flex-wrap:wrap">${ops.map((p,i)=>BP.badge((i<done?"✓ ":i===done?"▶ ":"")+p,i<done?"g":i===done?"b":"n")).join("")}</div>`:`<div style="padding:6px 0">${BP.badge("⚠ İş emri açılmamış","r")}</div><div class="muted" style="font-size:12px">Planlama iş emri açtığında sıraya girer · +4 gün varsayıldı</div>`},
    {t:"Hammadde",k:mats.every(z=>z.ok)?"g":"o",b:mats.map(z=>ln(esc(z.ad),z.ok?`<span class="up">✓ stokta</span>`:`<span class="wn">⚠ eksik · ${BP.dk(z.gel)}</span>`)).join("")},
    {t:"Ambalaj",k:mkOk?"g":"o",b:ln("İstenen",o.ambalaj==="Koli"?"Koli (streç)":o.ambalaj+" karton")+ln("Adet",n(Math.max(1,Math.round(o.kalan/1000))))+ln("Durum",mkOk?`<span class="up">✓ stokta</span>`:`<span class="wn">⚠ ${BP.dk(mkGel)} gelecek</span>`)},
    {t:"Tahmini çıkış",k:V[1],b:ln("Tarih",`<b style="font-size:15px">${BP.d(cikis)}</b>`)+ln("Termin",BP.d(o.termin))+ln("Gün payı",`<span class="${pay<0?"dn":pay<3?"wn":"up"}">${BP.sn(pay)} gün</span>`)+ln("Hesap",`sıra ${kuyruk}g · üretim ${uretim}g`)}];
  const others=[...new Set(hits.map(z=>z.no))].filter(z=>z!==o.no).slice(0,8);
  h.innerHTML=`<div class="card mb" data-fade><div class="bd" style="display:flex;gap:26px;align-items:center;flex-wrap:wrap">
     <div><div class="muted" style="font-size:11px;font-weight:800;letter-spacing:.7px">SİPARİŞ</div><div class="mono" style="font-size:22px;font-weight:800;color:var(--blue)">${o.no}</div></div>
     <dl class="kv" style="grid-template-columns:auto 1fr auto 1fr auto 1fr;flex:1;margin:0"><dt>Müşteri</dt><dd>${esc(o.mus)}</dd><dt>Ürün</dt><dd>${esc(o.urun)}</dd><dt>Site</dt><dd>${s} · ${D.SITE_AD[s]}</dd>
      <dt>Miktar</dt><dd>${n(o.mt)} m</dd><dt>Termin</dt><dd>${BP.d(o.termin)} <span class="muted">(hf ${o.hafta})</span></dd><dt>Durum</dt><dd>${BP.badge(o.durum,o.durum==="Normal"?"g":o.durum==="Termin Geçti"?"r":"o")}</dd></dl></div>
     ${others.length?`<div class="bd" style="border-top:1px solid var(--border);padding:9px 16px;font-size:12.5px"><span class="muted">Aynı önekle eşleşen diğer satırlar:</span> ${others.map(z=>`<button class="chipk" data-km="${z.slice(1)}">${z}</button>`).join(" ")}</div>`:""}</div>
   <div class="kmflow mb">${st.map((z,i)=>`<div class="kmst" style="--c:${cc(z.k)}" data-fade><h4><span class="no">${i+1}</span>${z.t}<span style="margin-left:auto">${BP.badge(z.k==="g"?"✓":z.k==="o"?"⚠":"✕",z.k)}</span></h4>${z.b}</div>`).join("")}</div>
   <div class="kmv" style="background:${vc}" data-fade>${BP.ic(V[2])}<div><b class="t">${V[0]}</b>${V[3]}</div><div style="margin-left:auto;text-align:right;font-size:12.5px;opacity:.9">Karar motoru · ${BP.dk(T)} 07:30 verisi<br>Sıra, stok ve SAS tarihlerinden türetildi</div></div>`;
  BP.animate(h)}
BP.route("/siparis-durum",{title:"Sipariş Durum",crumb:"MRP › Karar Motoru › Sipariş Durum",render(m){
  const ex=["A","B","C","D","A"].map((s,i)=>D.siparisler(s).filter(x=>x.ie&&x.kalan>0)[i*3+2]).filter(Boolean).map(x=>x.no);
  m.innerHTML=BP.ph("Karar Motoru · Sipariş Durum","Bir sipariş numarası yazın: motor iş emri, hat sırası, hammadde, ambalaj ve SAS bilgisini birleştirip termine yetişip yetişmeyeceğini söyler.")+
   `<div class="card mb" data-fade><div class="bd" style="padding:18px 20px">
     <div style="display:flex;gap:10px;align-items:center"><div style="position:relative;flex:1;max-width:720px"><input class="inp big" id="kmAra" style="width:100%;padding-left:46px" placeholder="Sipariş no · ör. ${ex[0]||"*127345/3/1"}" autocomplete="off"><span style="position:absolute;left:15px;top:13px;width:20px;color:var(--textMute)">${BP.ic("search")}</span></div>
     <button class="btn pri big" id="kmBtn">${BP.ic("brain")}Sorgula</button></div>
     <div class="chips" style="margin-top:12px"><span class="muted" style="font-size:12px;font-weight:700">ÖRNEK SİPARİŞLER:</span>${ex.map(x=>`<button class="chipk" data-km="${x.slice(1)}">${x}</button>`).join("")}</div></div></div>
   <div id="kmSonuc"></div>`;
  $("#kmBtn",m).onclick=()=>kmRun($("#kmAra",m).value);
  $("#kmAra",m).onkeydown=e=>{if(e.key==="Enter")kmRun(e.target.value)};
  m.addEventListener("click",e=>{const c=e.target.closest("[data-km]");if(!c)return;$("#kmAra",m).value=c.dataset.km;kmRun(c.dataset.km)});
  if(kmPend!=null){const p=kmPend;kmPend=null;$("#kmAra",m).value=p;kmRun(p)}else kmRun("");
}});
})();
