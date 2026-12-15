/* Lot Takip, Stok Analizi, Stok Masası, Ayarlar + alt sayfalar (temsili veri) */
(function(){
const {D,n,$,$$}=BP;
const T=BP.today, FX=43.18;
const dAy=d=>String(d.getDate()).padStart(2,"0")+" "+BP.AYK[d.getMonth()];
const saat=d=>String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0");
const dk=(min)=>min<60?n(min)+" dk önce":min<1440?n(min/60,0)+" sa önce":n(min/1440,0)+" gün önce";
const sbtn="height:27px;padding:0 9px;font-size:11.5px;border-radius:7px";

/* ---------------------------------------------- bu sayfalara özel küçük stiller */
const st=document.createElement("style");
st.textContent=`
.lc{background:var(--surface);border:1px solid var(--border);border-radius:12px;box-shadow:var(--shadow);margin-bottom:9px;overflow:hidden}
.lc.gec{border-left:4px solid var(--red)}
.lot-hd{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1.45fr) minmax(0,1.15fr);gap:22px;align-items:center;padding:11px 16px;cursor:pointer}
.lot-hd:hover{background:var(--surfaceAlt)}
.lot-hd .no{font-weight:800;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.lot-hd .no .mono{color:var(--blue);font-weight:700;font-size:13.5px}
.lot-hd .pr{font-size:12.5px;color:var(--textDim);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lmx{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;font-size:12px;color:var(--textDim)}
.lmx span{display:block;font-size:9.5px;font-weight:800;letter-spacing:.7px;color:var(--textMute);text-transform:uppercase}
.lmx b{font-size:13.5px;color:var(--text)}
.pst{display:flex;height:7px;border-radius:99px;overflow:hidden;background:var(--surfaceAlt);margin-top:6px;border:1px solid var(--border)}
.pst i{display:block;height:100%}
.lbd{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end;align-items:center}
.lot-car{width:18px;color:var(--textMute);transition:transform .2s;font-size:10px;text-align:center}
.lc.open .lot-car{transform:rotate(90deg)}
.lot-bd{display:none;border-top:1px solid var(--border);background:var(--surfaceAlt);padding:13px 16px}
.lc.open .lot-bd{display:block}.lc.open{box-shadow:0 2px 4px rgba(21,32,47,.06),0 10px 24px rgba(21,32,47,.10)}
.iegrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(235px,1fr));gap:10px}
.ieb{background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:10px 12px;cursor:pointer;font-size:12.5px}
.ieb:hover{border-color:var(--borderStrong)}
.ieb.on{border-color:var(--blue);box-shadow:0 0 0 3px rgba(44,116,224,.16)}
.ieb .t{display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:3px}
.lotT{margin-top:12px;background:var(--surface);border:1px solid var(--border);border-radius:10px;overflow:hidden}
.formul{display:inline-flex;gap:6px;align-items:center;font-size:12.5px;color:var(--textDim);background:var(--surfaceAlt);border:1px dashed var(--borderStrong);border-radius:8px;padding:5px 11px;white-space:nowrap}
.sh{font-size:10.5px;font-weight:800;letter-spacing:.7px;color:var(--textMute);text-transform:uppercase}
.acard{display:flex;gap:14px;align-items:flex-start;padding:18px;background:var(--surface);border:1px solid var(--border);border-radius:12px;box-shadow:var(--shadow);cursor:pointer;color:var(--text);transition:border-color .15s,transform .15s;min-height:104px}
.acard:hover{border-color:var(--blue);transform:translateY(-1px)}
.acard .ai{width:44px;height:44px;border-radius:12px;display:flex;align-items:center;justify-content:center;flex:none}
.acard .ai svg{width:22px;height:22px}
.acard h4{margin:0 0 4px;font-size:15px;font-weight:800;display:flex;gap:8px;align-items:center}
.acard p{margin:0;font-size:12.5px;color:var(--textDim);line-height:1.45}
.srow{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:18px;align-items:center;padding:12px 0;border-bottom:1px solid var(--border)}
.srow:last-child{border-bottom:0}
.srow .t{font-weight:700;font-size:13.5px}.srow .x{font-size:12px;color:var(--textMute);margin-top:1px}
.rng{accent-color:var(--blue);width:100%}
.tagin{height:28px;border:1px dashed var(--borderStrong);border-radius:7px;background:transparent;padding:0 9px;font:inherit;font-size:12.5px;color:var(--text);width:120px;margin:3px;outline:none}
.tagin:focus{border-color:var(--blue);border-style:solid}
.oneri{border:1px solid var(--border);border-radius:12px;background:var(--surface);padding:13px 16px;margin-bottom:10px;box-shadow:var(--shadow)}
.oneri .rp{margin-top:9px;background:var(--surfaceAlt);border-left:3px solid var(--blue);border-radius:6px;padding:7px 12px;font-size:12.5px;color:var(--textDim)}
.mtree{font-size:13px}.mtree ul{list-style:none;margin:0;padding-left:16px;border-left:2px solid var(--border)}.mtree>ul{border-left:0;padding-left:0}
.mtree li{padding:4px 0 4px 10px;position:relative}.mtree ul ul li::before{content:"";position:absolute;left:-16px;top:15px;width:14px;border-top:2px solid var(--border)}
.spin{animation:bpspin .8s linear infinite;display:inline-block}@keyframes bpspin{to{transform:rotate(360deg)}}
table.t td[contenteditable="true"]{background:#FFF8E1;color:#121E30;outline:1px solid #ecc94b}
.gmod{display:flex;gap:14px;padding:16px;border:1px solid var(--border);border-radius:12px;background:var(--surface);box-shadow:var(--shadow)}
.gmod .ai{width:40px;height:40px;border-radius:11px;display:flex;align-items:center;justify-content:center;flex:none}.gmod .ai svg{width:20px;height:20px}
.gmod h4{margin:0;font-size:15px;font-weight:800}.gmod .ne{font-size:13px;color:var(--text);margin:4px 0 6px}.gmod ul{margin:0 0 8px;padding-left:18px;font-size:12.5px;color:var(--textDim)}
.gmod .lks{display:flex;gap:6px;flex-wrap:wrap}.gmod .lks a{font-size:12px;font-weight:600;border:1px solid var(--border);border-radius:7px;padding:3px 9px}
.gmod .lks a:hover{border-color:var(--blue)}
html.ts-sik table.t td{padding:5px 9px}html.ts-rahat table.t td{padding:11px 12px}
.sel.sm{height:28px;font-size:12px;padding:0 24px 0 9px}`;
document.head.appendChild(st);
{const ts=localStorage.getItem("bpayar:tablo");if(ts&&ts!=="normal")document.documentElement.classList.add("ts-"+ts)}

/* ====================================================== LOT TAKİP */
const LC={};
function lotVeri(s){
  if(LC[s])return LC[s];
  const LOK={A:["A-MAM-1","A-MAM-2","A-MAM-3"],B:["B-MAM-1","B-MAM-2","B-SAHA"],C:["C-MAM-1","C-MAM-2"],D:["D-MAM-1","D-MAM-2"]}[s];
  return LC[s]=D.siparisler(s).map((o,i)=>{
    const r=BP.rng("lt"+s+i), ies=[];
    if(o.ie){const k=o.mt>=4000?r.int(1,3):o.mt>=1500?r.int(1,2):1;
      for(let j=0;j<k;j++)ies.push({no:j?"IE-"+(56000+r.int(0,1999)):o.ie,hat:j?r.pick(D.HATLAR[s]):o.hat,lots:[]})}
    else if(o.rez+o.sevk>0)ies.push({no:"Stoktan rezerv",hat:"İş emri bağlı değil",lots:[],pseudo:1});
    const parca=tot=>{if(tot<=0)return[];const k=tot<=1000?1:tot<=4000?r.int(1,2):r.int(2,3);const out=[];let left=tot;
      for(let j=0;j<k;j++){const p=j===k-1?left:Math.max(100,Math.round(tot/k/100)*100);if(p>0)out.push(p);left-=p}return out};
    const lots=[];
    parca(o.sevk).forEach(p=>{const g=r.int(2,18),sv=BP.addDays(T,-r.int(1,20));lots.push({lot:"L"+r.int(250000,269999),lok:"Sevk edildi",mt:p,stokta:0,gun:g,giris:BP.addDays(sv,-g),sevkT:sv})});
    parca(o.rez).forEach(p=>{const g=r.chance(.24)?r.int(31,78):r.int(0,30);lots.push({lot:"L"+r.int(250000,269999),lok:r.pick(LOK)+"-"+String(r.int(1,24)).padStart(2,"0"),mt:p,stokta:1,gun:g,giris:BP.addDays(T,-g)})});
    lots.forEach((l,k)=>{const ie=k<ies.length?ies[k]:ies[r.int(0,ies.length-1)];if(ie){ie.lots.push(l);l.ie=ie.no}});
    ies.forEach(ie=>{const lt=ie.lots.reduce((a,l)=>a+l.mt,0);
      if(ie.pseudo){ie.durum="Stok rezervi";ie.uretilen=lt;ie.plan=lt;return}
      const pay=Math.round(o.kalan/ies.length/100)*100;
      if(o.kalan===0||(!pay&&lt)){ie.durum="Tamamlandı";ie.uretilen=lt;ie.plan=lt||100}
      else{ie.durum=r.pick(["Üretimde","Üretimde","Planlandı","Malzeme bekliyor"]);const wip=ie.durum==="Üretimde"?Math.round(pay*r.f(.1,.7)/100)*100:0;ie.uretilen=lt+wip;ie.plan=lt+Math.max(pay,100)}});
    const stok=lots.filter(l=>l.stokta);
    return {i,o,ies,lots,stok,maxG:stok.length?Math.max(...stok.map(l=>l.gun)):-1,
      ara:[o.no,o.mus,o.urun,...ies.map(x=>x.no),...lots.map(l=>l.lot)].join(" ").toLocaleLowerCase("tr")};
  });
}
const IED={"Üretimde":"b","Planlandı":"n","Malzeme bekliyor":"o","Tamamlandı":"g","Stok rezervi":"v"};
const gunB=g=>BP.badge(g+" gün",g>30?"r":g>15?"o":"g");

BP.route("/lot-takip",{title:"Lot Takip",crumb:"Lot Takip",render(m,q){
  const s=D.SITES.includes(q.s)?q.s:"A", data=lotVeri(s);
  let qf="tum",ara="",sira="termin";
  const QFN={tum:()=>true,stok:x=>x.stok.length>0,g30:x=>x.maxG>30,gec:x=>x.o.termin<T&&x.o.kalan>0,ure:x=>x.ies.some(i=>i.durum==="Üretimde"),ieyok:x=>!x.o.ie};
  const cnt=k=>data.filter(QFN[k]).length;
  const QF=[["tum","Tümü"],["stok","Stokta bekleyen"],["g30","30+ gün"],["gec","Termini geçen"],["ure","Üretimde"],["ieyok","İş emri yok"]].map(([k,l])=>[k,`${l} <span style="opacity:.6;margin-left:3px">${cnt(k)}</span>`]);
  const SORT={termin:(a,b)=>a.o.termin-b.o.termin,bekleme:(a,b)=>b.maxG-a.maxG,kalan:(a,b)=>b.o.kalan-a.o.kalan,rez:(a,b)=>b.o.rez-a.o.rez,no:(a,b)=>a.o.no.localeCompare(b.o.no)};
  const ieSay=data.reduce((a,x)=>a+x.ies.filter(i=>!i.pseudo).length,0), acikIE=data.reduce((a,x)=>a+x.ies.filter(i=>!i.pseudo&&i.durum!=="Tamamlandı").length,0);
  const stokL=data.flatMap(x=>x.stok), l30=stokL.filter(l=>l.gun>30), gec=data.filter(QFN.gec);
  m.innerHTML=BP.ph("Lot Takip","Sipariş satırından bağlı iş emirlerine, oradan stoğa alınan lotlara kadar izler; her lotun stokta kaç gündür beklediğini gösterir.",BP.siteSeg(s,"#/lot-takip"))+
  `<div class="g g5 mb">
    ${BP.kpi({l:"Açık sipariş satırı",v:data.length,u:"satır",hero:1,s:`<b>${n(data.reduce((a,x)=>a+x.o.kalan,0))}</b> m kalan · ${n(new Set(data.map(x=>x.o.mus)).size)} müşteri`,act:"tum"})}
    ${BP.kpi({l:"Bağlı iş emri",v:ieSay,u:"İE",c:"var(--violet)",s:`<b>${acikIE}</b> açık · ${ieSay-acikIE} tamamlandı`,act:"ure"})}
    ${BP.kpi({l:"Bekleyen lot (stokta)",v:stokL.length,u:"lot",c:"var(--blue)",s:`<b>${n(stokL.reduce((a,l)=>a+l.mt,0))}</b> m rezerve, sevk bekliyor`,act:"stok"})}
    ${BP.kpi({l:"30+ gün bekleyen",v:l30.length,u:"lot",c:"var(--orange)",s:`<b>${n(l30.reduce((a,l)=>a+l.mt,0))}</b> m · en uzun <b>${Math.max(0,...stokL.map(l=>l.gun))} gün</b>`,act:"g30"})}
    ${BP.kpi({l:"Termini geçen",v:gec.length,u:"satır",c:"var(--red)",s:`<b>${n(gec.reduce((a,x)=>a+x.o.kalan,0))}</b> m kalan üretilmedi / rezerve edilmedi`,act:"gec"})}
  </div>
  <div class="card mb" data-fade><div class="bd" style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;padding:10px 14px">
    <div style="position:relative"><span style="position:absolute;left:11px;top:9px;color:var(--textMute)">${BP.ic("search",'width="16" height="16"')}</span><input class="inp" id="ltAra" placeholder="Sipariş no, müşteri, ürün, İE veya lot ara…" style="width:310px;padding-left:34px"></div>
    ${BP.seg(QF,"tum","ltq",1)}
    <select class="sel" id="ltSira"><option value="termin">Sırala: Termin (yakın önce)</option><option value="bekleme">Sırala: Lot bekleme (uzun önce)</option><option value="kalan">Sırala: Kalan miktar</option><option value="rez">Sırala: Rezerve miktar</option><option value="no">Sırala: Sipariş no</option></select>
  </div></div>
  <div style="display:flex;gap:14px;align-items:center;margin:0 2px 8px;font-size:12px" class="muted"><span id="ltInfo"></span><span style="margin-left:auto">${BP.legend([["Sevk","var(--green)"],["Rezerve (stokta)","var(--blue)"],["Kalan","var(--borderStrong)"]])}</span><span class="formul"><b style="color:var(--text)">Kalan</b> = Sipariş − Sevk − Rezerve</span></div>
  <div id="lotListe" data-fade></div>`;
  const card=x=>{const o=x.o,g=o.termin<T&&o.kalan>0,acik=x.ies.filter(i=>!i.pseudo&&i.durum!=="Tamamlandı").length;
    return `<div class="lc ${g?"gec":""}" data-i="${x.i}"><div class="lot-hd">
     <div><div class="no"><span class="mono">${o.no}</span> · ${BP.esc(o.mus)}</div><div class="pr">${o.urun} · ${o.hat} · ${o.ambalaj}</div></div>
     <div><div class="lmx"><div><span>Sipariş</span><b>${n(o.mt)}</b> m</div><div><span>Sevk</span><b>${n(o.sevk)}</b> m</div><div><span>Rezerve</span><b style="color:var(--blue)">${n(o.rez)}</b> m</div><div><span>Kalan</span><b style="color:${o.kalan>0?"var(--orange)":"var(--green)"}">${n(o.kalan)}</b> m</div></div>
      <div class="pst"><i style="width:${o.sevk/o.mt*100}%;background:var(--green)"></i><i style="width:${o.rez/o.mt*100}%;background:var(--blue)"></i></div></div>
     <div class="lbd">${o.ie?(acik?BP.badge(acik+" açık iş emri","b"):BP.badge("İE tamamlandı","n")):BP.badge("İş emri yok","o")}${x.stok.length?BP.badge(`${x.stok.length} lot · ${x.maxG} g`,x.maxG>30?"r":x.maxG>15?"o":"g"):""}${BP.badge("Termin "+dAy(o.termin),g?"r":"n")}${BP.badge(o.hazir>=100?"Sevke hazır":"Yayınlandı",o.hazir>=100?"g":"v")}<span class="lot-car">▶</span></div>
    </div><div class="lot-bd"></div></div>`};
  function draw(){
    let rows=data.filter(QFN[qf]);
    if(ara){const a=ara.toLocaleLowerCase("tr");rows=rows.filter(x=>x.ara.includes(a))}
    rows=rows.slice().sort(SORT[sira]);const N=40;
    $("#ltInfo",m).textContent=`${n(rows.length)} sipariş satırı${rows.length>N?` · ilk ${N} gösteriliyor`:""} · başlığa tıkla: iş emirleri · iş emrine tıkla: lotlar`;
    $("#lotListe",m).innerHTML=rows.slice(0,N).map(card).join("")||`<div class="card"><div class="empty">Eşleşen sipariş satırı yok</div></div>`;
  }
  function lots(host,ie){
    if(!ie.lots.length){host.innerHTML=`<div class="empty" style="padding:18px">${ie.no} için henüz stoğa lot alınmadı · üretilen ${n(ie.uretilen)} m hat üzerinde (yarı mamul / işlemde)</div>`;return}
    BP.table(host,{rows:ie.lots,filters:false,info:false,h:false,sort:"gun",cols:[
      {k:"lot",t:"Lot no",a:"l",cls:()=>"code"},{k:"lok",t:"Lokasyon",a:"l",f:(v,l)=>l.stokta?`<span class="mono">${v}</span>`:BP.badge("Sevk edildi","g")},
      {k:"mt",t:"Miktar (m)"},{k:"giris",t:"Stoğa giriş",a:"c",f:BP.d,sv:l=>+l.giris},
      {k:"gun",t:"Bekleme",a:"c",f:(v,l)=>l.stokta?gunB(v):`<span class="muted">${v} gün · sevk ${BP.dk(l.sevkT)}</span>`},
      {k:"stokta",t:"Durum",a:"l",f:(v,l)=>v?(l.gun>30?BP.badge("Stokta · uzun bekleme","r"):BP.badge("Stokta · rezerve","b")):BP.badge("Müşteriye çıktı","n")}]});
  }
  function body(x,el,sel=0){
    if(!x.ies.length){el.innerHTML=`<div class="muted">Bu satır için iş emri açılmamış ve stoktan rezerv yapılmamış. <a href="#/plan?s=${s}">Sipariş Bazlı Rezerv →</a></div>`;return}
    el.innerHTML=`<div style="display:flex;gap:8px;align-items:center;margin-bottom:9px"><span class="sh">Bağlı iş emirleri</span><span class="muted" style="font-size:12px">· kutuya tıkla: o iş emrinden stoğa alınan lotlar</span><span class="muted" style="margin-left:auto;font-size:12px">Müşteri: <b class="dim">${BP.esc(x.o.mus)}</b> · Termin ${BP.d(x.o.termin)} · Hafta ${x.o.hafta}</span></div>
     <div class="iegrid">${x.ies.map((ie,j)=>{const sk=ie.lots.filter(l=>l.stokta).length;return `<div class="ieb ${j===sel?"on":""}" data-j="${j}">
      <div class="t"><b class="mono" style="color:var(--blue)">${ie.no}</b>${BP.badge(ie.durum,IED[ie.durum])}</div>
      <div class="muted">${ie.hat}${ie.pseudo?"":" · plan "+n(ie.plan)+" m"}</div>
      <div style="display:flex;justify-content:space-between;margin:6px 0 4px"><span class="dim">Üretilen</span><b>${n(ie.uretilen)} m</b></div>${BP.mini(ie.plan?ie.uretilen/ie.plan*100:100)}
      <div class="muted" style="margin-top:5px;font-size:11.5px">${ie.lots.length} lot · ${sk} stokta${sk?" · en uzun "+Math.max(...ie.lots.filter(l=>l.stokta).map(l=>l.gun))+" gün":""}</div></div>`}).join("")}</div><div class="lotT"></div>`;
    lots($(".lotT",el),x.ies[sel]);
  }
  const lst=$("#lotListe",m);
  lst.addEventListener("click",e=>{const c=e.target.closest(".lc");if(!c)return;const x=data[+c.dataset.i];
    const ib=e.target.closest(".ieb");
    if(ib){$$(".ieb",c).forEach(b=>b.classList.toggle("on",b===ib));lots($(".lotT",c),x.ies[+ib.dataset.j]);return}
    if(e.target.closest(".lot-hd")){c.classList.toggle("open");if(c.classList.contains("open"))body(x,$(".lot-bd",c))}});
  const setQf=v=>{qf=v;$$('[data-seg="ltq"] button',m).forEach(b=>b.classList.toggle("on",b.dataset.v===v));draw()};
  BP.onSeg(m,"ltq",v=>{qf=v;draw()});
  $("#ltAra",m).oninput=e=>{ara=e.target.value.trim();draw()};
  $("#ltSira",m).onchange=e=>{sira=e.target.value;draw()};
  m.addEventListener("click",e=>{const k=e.target.closest("[data-act]");if(k){setQf(k.dataset.act);lst.scrollIntoView({behavior:"smooth",block:"start"})}});
  draw();
}});

/* ====================================================== STOK ANALİZİ */
BP.route("/stok-analizi",{title:"Stok Analizi",crumb:"Stok Analizi",render(m){
  const r=BP.rng("sa"+T.getMonth());
  const KAT=[["Hammadde","#2C74E0","box"],["Yarı mamul","#7B4FE0","layers"],["Mamul","#0BA36B","reel"],["Ambalaj","#E8890B","truck"]];
  const BAZ={A:[9.8,3.1,7.4,.9],B:[6.2,2.0,5.1,.7],C:[2.4,1.1,2.6,.3],D:[3.1,1.4,2.2,.4]};
  const sk=D.SITES.map(s=>({s,v:BAZ[s].map(x=>x*r.f(.9,1.1))}));
  sk.forEach(x=>{KAT.forEach(([k],j)=>x[k]=x.v[j]);x.top=x.v.reduce((a,b)=>a+b,0)});
  const katTop=KAT.map((_,j)=>sk.reduce((a,x)=>a+x.v[j],0)), top=katTop.reduce((a,b)=>a+b,0);
  const lab=[];for(let i=11;i>=0;i--){const d=new Date(T.getFullYear(),T.getMonth()-i,1);lab.push(BP.AYK[d.getMonth()]+" "+String(d.getFullYear()).slice(2))}
  const trend=katTop.map(v=>{const a=[v];for(let i=0;i<11;i++)a.unshift(a[0]*r.f(.94,1.07));return a});
  const ay1=trend.reduce((a,t)=>a+t[10],0), deg=(top/ay1-1)*100;
  const top15=[...D.MALZEME.filter(x=>x[3]!=="Diğer").map(x=>[x[0]+" · "+x[1],x[3],x[2]]),...D.SITES.flatMap(s=>D.URUNLER[s].slice(0,4).map((u,i)=>["MM-"+s.slice(0,2)+(100+i*7)+" · "+u,"Mamul",s]))]
    .map(([l,k,s])=>({l,k,s,v:(k==="Hammadde"?(l.includes("R-0")?r.f(.8,3.4):r.f(.1,.9)):k==="Mamul"?r.f(.3,1.6):r.f(.1,.8))})).sort((a,b)=>b.v-a.v).slice(0,15);
  const son=BP.addDays(T,0);son.setHours(2,34,0,0);
  m.innerHTML=BP.ph("Stok Analizi","Stoğun maliyet karşılığını kategori, site ve kalem bazında gösterir; 12 aylık eğilimle stokta biriken değeri izlemeye yarar.",
    `<select class="sel"><option>USD bazında</option><option>TL bazında</option></select><button class="btn pri" id="saYen">${BP.ic("refresh")}Şimdi Yenile</button>`)+
  BP.links([["Stok Masası (azaltma çalışması)","#/stok-masasi","target"],["Lot Takip","#/lot-takip","lot"],["Malzeme & Ambalaj İhtiyaç","#/ihtiyac-plani","mrp"]])+
  `<div class="card mb" data-fade style="border-left:4px solid var(--cyan)"><div class="bd" style="display:flex;gap:12px;align-items:center;padding:10px 14px;font-size:12.5px">
    <span style="color:var(--cyan);width:18px;height:18px;flex:none">${BP.ic("info",'width="18" height="18"')}</span>
    <span>Bu sayfa, portal dışında ayrıca üretilen <b>Stok Maliyet Raporu</b>'nun portal içindeki görünümüdür. Rapor her gece ERP stok miktarları × güncel birim maliyetle yeniden hesaplanır; tutarlar ay sonu kuruyla USD'ye çevrilir.</span>
    <span class="bdg g" id="saDurum" style="margin-left:auto"><span class="dot" style="background:var(--green)"></span>Son üretim ${BP.d(son)} ${saat(son)} · ${n(12418)} satır</span></div></div>
  <div class="g g5 mb">
    ${BP.kpi({l:"Toplam stok",v:top,d:1,pre:"$",u:"M",hero:1,s:`≈ <b>₺${n(top*FX,0)} M</b> · geçen aya göre <b>${deg>=0?"▲":"▼"} %${n(Math.abs(deg),1)}</b>`})}
    ${KAT.map(([k,c],j)=>BP.kpi({l:k,v:katTop[j],d:1,pre:"$",u:"M",c,s:`Payı <b>%${n(katTop[j]/top*100,1)}</b> · ₺${n(katTop[j]*FX,0)} M`})).join("")}
  </div>
  <div class="g g21 mb">
    ${BP.card("Stok maliyeti · 12 aylık eğilim",BP.line({w:900,h:335,labels:lab,series:KAT.map(([k,c],j)=>({n:k,c,data:trend[j]})),yf:v=>"$"+n(v,0)+"M",vf:v=>"$"+n(v,2)+"M"})+BP.legend(KAT.map(([k,c])=>[k,c])),{ic:"trend",sub:"Ay sonu stok değeri · milyon USD · kategori bazında"})}
    ${BP.card("Kategori payı",`<div style="display:flex;justify-content:center;margin:4px 0 12px">${BP.donut(KAT.map(([k,c],j)=>({v:katTop[j],c})),190,28,"$"+n(top,1)+"M")}</div>`+
      KAT.map(([k,c,ic],j)=>`<div style="display:flex;align-items:center;gap:9px;padding:6px 0;border-top:1px solid var(--border);font-size:13px"><span class="dot" style="background:${c}"></span><b>${k}</b><span class="muted" style="margin-left:auto">%${n(katTop[j]/top*100,1)}</span><b style="width:70px;text-align:right">$${n(katTop[j],2)}M</b></div>`).join(""),{ic:"chart",sub:"Bugünkü değer"})}
  </div>
  <div class="g g2 mb">
    ${BP.card("Site × kategori",`<div id="saT"></div>`,{ic:"factory",sub:"Milyon USD · satıra tıkla: o sitenin stok masası",np:1})}
    ${BP.card("En yüksek değerli 15 kalem",`<div style="padding:4px 0">${BP.hbars(top15.map(x=>({l:`${x.l} <span class="muted" style="font-weight:500">· ${x.s}</span>`,p:x.v/top15[0].v*100,v:"$"+n(x.v,2)+"M",c:KAT.find(k=>k[0]===x.k)[1]})),{lw:330,rw:72})}</div>`,{ic:"coin",sub:"Kalem bazında stok değeri · renk = kategori"})}
  </div>`;
  BP.table($("#saT",m),{rows:sk,filters:false,info:false,h:false,onRow:()=>BP.go("#/stok-masasi"),cols:[
    {k:"s",t:"Site",a:"l",f:v=>`<span class="dot" style="background:${D.SITE_RENK[v]};margin-right:8px"></span><b>${v}</b> <span class="muted">${D.SITE_AD[v]}</span>`},
    ...KAT.map(([k])=>({k,t:k,f:v=>n(v,2)})),{k:"top",t:"Toplam",f:v=>`<b>${n(v,2)}</b>`},{k:"top",t:"Pay",f:v=>`<div class="cellbar">${BP.pct(v/top*100,1)} ${BP.mini(v/top*100*2.2,"var(--blue)")}</div>`}],
    foot:(c,rs,i)=>i===0?"Toplam":c.t==="Pay"?"%100":n(rs.reduce((a,x)=>a+x[c.k],0),2)});
  $("#saYen",m).onclick=e=>{const b=e.currentTarget;b.disabled=true;b.innerHTML=`<span class="spin">${BP.ic("refresh")}</span>Rapor üretiliyor…`;BP.toast("Stok maliyet raporu arka planda yeniden üretiliyor… (demo)");
    setTimeout(()=>{b.disabled=false;b.innerHTML=BP.ic("refresh")+"Şimdi Yenile";const d=new Date();$("#saDurum",m).innerHTML=`<span class="dot" style="background:var(--green)"></span>Son üretim ${BP.d(d)} ${saat(d)} · ${n(12431)} satır`;BP.toast("Rapor güncel ✓")},1800)};
}});

/* ====================================================== STOK MASASI */
const BANT=[["0-30",0,30,"#0BA36B"],["31-90",31,90,"#0891B2"],["91-180",91,180,"#F5A524"],["181-365",181,365,"#E8890B"],["365+",366,9999,"#E23D36"]];
const KATS={"Atıl":["#E23D36","180+ gündür hareket yok","alert"],"Kalite bekliyor":["#DB2777","Karantina / kalite onayı bekleyen lotlar","eye"],"Fazla stok":["#E8890B","Stok, 6 aylık ihtiyacın üzerinde","layers"],"Yavaş dönen":["#F5A524","Kapsama 6–12 ay, tüketim düşük","clock"],"Rezervsiz mamul":["#7B4FE0","Siparişe bağlı olmayan mamul","reel"],"Normal":["#0BA36B","Devri sağlıklı, aksiyon gerekmez","check"]};
const AKD={"Açık":"n","Satışa yönlendirildi":"b","Hurdaya ayrıldı":"r","Kullanılacak":"g"};
let SMC=null;const AKS=(()=>{try{return BP.rec?{}:JSON.parse(localStorage.getItem("bpsm")||"{}")}catch(e){return {}}})();
function smVeri(){
  if(SMC)return SMC;const r=BP.rng("smv");const out=[];
  const LK={A:"A",B:"B",C:"C",D:"D"};
  const add=(kod,ad,site,grup,brm,fiyat,miktar)=>{
    const kat=grup==="Mamul"&&r.chance(.42)?"Rezervsiz mamul":r.pick(["Normal","Normal","Normal","Atıl","Atıl","Kalite bekliyor","Fazla stok","Fazla stok","Yavaş dönen","Yavaş dönen"]);
    const mx={"Atıl":r.int(200,620),"Yavaş dönen":r.int(95,320),"Fazla stok":r.int(25,210),"Kalite bekliyor":r.int(12,130),"Rezervsiz mamul":r.int(15,280),"Normal":r.int(3,85)}[kat];
    const k=r.int(1,5),lots=[];let left=miktar;
    for(let j=0;j<k;j++){const q=j===k-1?left:Math.round(miktar/k*r.f(.6,1.3));if(q<=0)break;left-=q;const g=j===0?mx:kat==="Atıl"?r.int(Math.min(mx,190),mx):r.int(0,mx);
      lots.push({lot:"L"+r.int(200000,269999),lok:kat==="Kalite bekliyor"&&j<2?r.pick(["KALİTE-BEKLE","KARANTİNA"]):`${LK[site]}-${grup==="Mamul"?"MAM":grup==="Ambalaj"?"AMB":grup==="Yarı mamul"?"YM":"HM"}-${String.fromCharCode(65+r.int(0,3))}${String(r.int(1,30)).padStart(2,"0")}`,miktar:q,tl:q*fiyat,gun:g,giris:BP.addDays(T,-g)})}
    const sonHrk=kat==="Atıl"?r.int(181,420):kat==="Yavaş dönen"?r.int(45,170):r.int(0,40);
    const ayl=kat==="Atıl"?0:miktar/({"Yavaş dönen":r.f(6,12),"Fazla stok":r.f(6.5,11),"Kalite bekliyor":r.f(1,4),"Rezervsiz mamul":r.f(2,9),"Normal":r.f(.5,2.6)}[kat]);
    const tuk=Array.from({length:12},(_,i)=>kat==="Atıl"&&i>4?0:Math.round(Math.max(0,(kat==="Atıl"?miktar*.08:ayl)*r.f(.4,1.6))));
    out.push({kod,ad,site,grup,brm,fiyat,miktar,tl:miktar*fiyat,lots,yas:Math.max(...lots.map(l=>l.gun)),sonHrk,kat,tuk,ayl,ih3:Math.round(ayl*3*r.f(.6,1.3)),kap:ayl?miktar/ayl:999});
  };
  D.malzemeler().forEach(x=>{const cu=/^HM-(10|60|80)/.test(x.kod),al=/^HM-40/.test(x.kod);
    const f=x.brm==="m"?(x.grup==="Yarı mamul"?r.f(18,160):r.f(2,9)):x.brm==="adet"?r.f(40,300):cu?r.f(430,520):al?r.f(140,175):r.f(45,120);
    add(x.kod,x.ad,x.site,x.grup==="Diğer"?"Ambalaj":x.grup,x.brm,f,x.stok)});
  D.SITES.forEach(s=>D.URUNLER[s].forEach((u,i)=>add("MM-"+s.slice(0,2)+(100+i*7),u,s,"Mamul","m",{A:r.f(25,420),B:r.f(40,380),C:r.f(8,60),D:r.f(300,1400)}[s],r.int(1,24)*500)));
  D.AMBALAJ.slice(0,9).forEach(([kod,ad])=>add(kod,ad,r.pick(D.SITES),"Ambalaj","adet",r.int(1400,7800),r.int(20,220)));
  out.forEach(p=>p.durum=(AKS[p.kod]||{}).d||"Açık");
  return SMC=out;
}
BP.route("/stok-masasi",{title:"Stok Masası",crumb:"Stok Analizi › Stok Masası",render(m){
  const P=smVeri();let cur="TL",tab="urun",katF="";
  const cv=v=>cur==="TL"?v:v/FX, sym=()=>cur==="TL"?"₺":"$";
  const fm=v=>sym()+n(cv(v)/1e6,1)+"M";
  const r=BP.rng("smf");
  const lotAll=P.flatMap(p=>p.lots.map(l=>({...l,kod:p.kod,ad:p.ad,site:p.site,kat:p.kat,brm:p.brm})));
  const fifo=r.shuffle(P.filter(p=>p.lots.length>=2&&p.kat!=="Atıl")).slice(0,11).map(p=>{const ls=p.lots.slice().sort((a,b)=>b.gun-a.gun);const yeni=ls[ls.length-1],eski=ls[0];const tT=BP.addDays(T,-r.int(0,26));
    return {kod:p.kod,ad:p.ad,site:p.site,tuk:"L"+r.int(270000,279999),tukG:BP.addDays(tT,-r.int(1,12)),tukT:tT,eski:eski.lot,eskiG:eski.giris,fark:BP.daysBetween(eski.giris,tT),ie:"IE-"+r.int(56000,57999),miktar:Math.round(eski.miktar*r.f(.2,.6))}});
  m.innerHTML=BP.ph("Stok Masası","Stok azaltma çalışma alanı: yaşlanan, atıl ve fazla stoğu bulur, ürün bazında aksiyon (satış, hurda, kullanım) kaydeder.",
    BP.seg([["TL","₺ TL"],["USD","$ USD"]],"TL","cur")+`<button class="btn" onclick="BP.toast('Excel dosyası hazırlandı (demo)')">${BP.ic("dl")}Excel</button>`)+`<div id="smB"></div>`;
  function draw(){
    const bands=BANT.map(([l,a,b,c])=>({l,c,lots:lotAll.filter(x=>x.gun>=a&&x.gun<=b)})).map(x=>({...x,tl:x.lots.reduce((s,l)=>s+l.tl,0)}));
    const top=bands.reduce((a,b)=>a+b.tl,0);
    const kats=Object.keys(KATS).map(k=>{const ps=P.filter(p=>p.kat===k);return {k,ps,tl:ps.reduce((a,p)=>a+p.tl,0)}});
    const aks=P.filter(p=>p.durum!=="Açık");
    $("#smB",m).innerHTML=`<div class="g g6 mb">
      ${BP.kpi({l:"Toplam stok",v:cv(top)/1e6,d:1,pre:sym(),u:"M",hero:1,s:`<b>${n(lotAll.length)}</b> lot · <b>${P.length}</b> ürün · 180+ g <b>${fm(bands[3].tl+bands[4].tl)}</b>`})}
      ${bands.map(b=>BP.kpi({l:b.l+" gün",v:cv(b.tl)/1e6,d:1,pre:sym(),u:"M",c:b.c,s:`<b>%${n(b.tl/top*100,1)}</b> · ${b.lots.length} lot`,act:"band:"+b.l})).join("")}
    </div>
    <div class="g g32 mb">
      ${BP.card("Stok yaşı · site bazında",BP.bars({w:760,h:262,labels:D.SITES,stacked:1,vals:1,series:bands.map(b=>({n:b.l+" gün",c:b.c,data:D.SITES.map(s=>cv(b.lots.filter(l=>l.site===s).reduce((a,l)=>a+l.tl,0))/1e6)})),yf:v=>sym()+n(v,0)+"M",vf:v=>sym()+n(v,1)+"M"})+
        `<div style="display:flex;height:12px;border-radius:99px;overflow:hidden;margin:10px 0 8px">${bands.map(b=>`<i style="width:${b.tl/top*100}%;background:${b.c}" data-grow="x" title="${b.l}"></i>`).join("")}</div>`+BP.legend(bands.map(b=>[`${b.l} gün · %${n(b.tl/top*100,0)}`,b.c])),{ic:"clock",sub:`Lot giriş tarihine göre yaş bantları · milyon ${cur}`})}
      ${BP.card("Öneri kategorileri",`<div id="smKat">${kats.map(x=>`<div class="kt" data-kat="${x.k}" style="display:flex;align-items:center;gap:11px;padding:9px 16px;border-bottom:1px solid var(--border);cursor:pointer;${katF===x.k?"background:var(--blueBg)":""}">
          <div class="ic" style="width:30px;height:30px;border-radius:8px;display:flex;align-items:center;justify-content:center;background:${KATS[x.k][0]}1f;color:${KATS[x.k][0]}">${BP.ic(KATS[x.k][2],'width="16" height="16"')}</div>
          <div style="min-width:0"><b style="font-size:13.5px">${x.k}</b><div class="muted" style="font-size:12px">${KATS[x.k][1]}</div></div>
          <div style="margin-left:auto;text-align:right"><b style="font-size:15px">${fm(x.tl)}</b><div class="muted" style="font-size:11.5px">${x.ps.length} ürün</div></div></div>`).join("")}</div>`,{ic:"bulb",icc:"#E8890B",np:1,sub:"Tıkla: ürün listesini o kategoriye süz",act:katF?`<button class="btn" id="katX" style="${sbtn}">Süzgeci kaldır ×</button>`:""})}
    </div>
    ${BP.card("Stok listesi",`<div id="smTablo"></div>`,{ic:"box",np:1,sub:"Ürün satırına tıkla: ihtiyaç, tüketim, lotlar, ürün ağacı ve aksiyon",act:BP.seg([["urun","Ürün"],["lot","Lot"],["lok","Lokasyon"]],tab,"smtab",1),cls:"mb"})}
    ${BP.card("FIFO denetimi",`<div style="display:flex;gap:22px;align-items:center;padding:12px 16px;border-bottom:1px solid var(--border);flex-wrap:wrap">
        <div style="display:flex;gap:12px;align-items:center">${BP.ring(91.6,"var(--green)",58,7,"%92")}<div><b style="font-size:15px">FIFO uyumu %91,6</b><div class="muted" style="font-size:12px">Son 30 günde ${n(412)} lot tüketiminden <b class="dn">${n(fifo.length+23)}</b>'i sıra dışı</div></div></div>
        <div class="muted" style="font-size:12.5px;max-width:640px">Aynı üründe daha eski bir lot stokta beklerken yeni lotun tüketildiği hareketler. Eski lot yaşlanmaya devam eder ve stok masasında "Yavaş dönen / Atıl" kategorisine düşer.</div></div><div id="smFifo"></div>`,{ic:"flow",icc:"#E23D36",np:1,sub:"Sıra dışı tüketilen lotlar · son 30 gün"})}`;
    tablo();
    BP.table($("#smFifo",m),{rows:fifo,sort:"fark",filters:false,maxh:380,cols:[{k:"kod",t:"Ürün",a:"l",cls:()=>"code"},{k:"ad",t:"Ad",a:"l"},{k:"site",t:"Site",a:"c"},
      {k:"tuk",t:"Tüketilen lot (yeni)",a:"l",f:(v,x)=>`<span class="mono">${v}</span> <span class="muted">giriş ${BP.dk(x.tukG)}</span>`},{k:"tukT",t:"Tüketim",a:"c",f:BP.d,sv:x=>+x.tukT},
      {k:"eski",t:"Bekleyen eski lot",a:"l",f:(v,x)=>`<span class="mono" style="color:var(--red)">${v}</span> <span class="muted">giriş ${BP.dk(x.eskiG)}</span>`},
      {k:"fark",t:"Yaş farkı",a:"c",f:v=>gunB(v)},{k:"ie",t:"Tüketen İE",a:"l",cls:()=>"code"},{k:"kod",t:"Not",a:"l",nf:1,cls:()=>"note",f:v=>BP.noteCell("fifo:"+v)}]});
    BP.animate($("#smB",m));
    BP.onSeg(m,"smtab",v=>{tab=v;tablo()});
    $$("[data-kat]",m).forEach(el=>el.onclick=()=>{katF=katF===el.dataset.kat?"":el.dataset.kat;tab="urun";draw();$("#smTablo",m).scrollIntoView({behavior:"smooth",block:"center"})});
    const kx=$("#katX",m);if(kx)kx.onclick=e=>{e.stopPropagation();katF="";draw()};
  }
  let tbl=null;
  function tablo(){
    const h=$("#smTablo",m);
    if(tab==="urun"){const rows=P.filter(p=>!katF||p.kat===katF).map(p=>Object.assign(p,{dg:cv(p.tl)}));
      tbl=BP.table(h,{rows,sort:"dg",maxh:470,onRow:p=>detay(p),cols:[
        {k:"kod",t:"Kod",a:"l",cls:()=>"code"},{k:"ad",t:"Ürün / malzeme",a:"l"},{k:"site",t:"Site",a:"c"},{k:"grup",t:"Grup",a:"l"},
        {k:"miktar",t:"Miktar",f:(v,p)=>n(v)+` <span class="muted">${p.brm}</span>`},{k:"dg",t:"Değer ("+sym()+")",f:v=>`<b>${n(v)}</b>`},
        {k:"yas",t:"En eski lot",cls:v=>v>180?"neg":"",f:v=>n(v)+" g"},{k:"sonHrk",t:"Son hareket",f:v=>n(v)+" g önce"},
        {k:"ih3",t:"3 ay ihtiyaç",f:(v,p)=>v?n(v):`<span class="muted">–</span>`},{k:"kap",t:"Kapsama",f:v=>v>=999?"∞":n(v,1)+" ay",cls:v=>v>12?"neg":v<=3?"pos":""},
        {k:"kat",t:"Öneri",a:"l",f:v=>`<span class="bdg n"><span class="dot" style="background:${KATS[v][0]}"></span>${v}</span>`},
        {k:"durum",t:"Aksiyon",a:"l",f:v=>BP.badge(v,AKD[v])}],
        foot:(c,rs,i)=>i===0?"Toplam":c.k==="dg"?n(rs.reduce((a,x)=>a+x.dg,0)):""});}
    else if(tab==="lot"){tbl=null;BP.table(h,{rows:lotAll.map(l=>({...l,dg:cv(l.tl)})),sort:"gun",maxh:470,cols:[
        {k:"lot",t:"Lot",a:"l",cls:()=>"code"},{k:"kod",t:"Kod",a:"l"},{k:"ad",t:"Ürün / malzeme",a:"l"},{k:"site",t:"Site",a:"c"},{k:"lok",t:"Lokasyon",a:"l",f:v=>/KALİTE|KARANTİNA/.test(v)?BP.badge(v,"r"):`<span class="mono">${v}</span>`},
        {k:"miktar",t:"Miktar",f:(v,l)=>n(v)+` <span class="muted">${l.brm}</span>`},{k:"dg",t:"Değer ("+sym()+")"},{k:"giris",t:"Giriş",a:"c",f:BP.d,sv:l=>+l.giris},
        {k:"gun",t:"Yaş (gün)",a:"c",f:v=>BP.badge(n(v)+" g",v>365?"r":v>180?"o":v>90?"v":"g")},{k:"kat",t:"Öneri",a:"l"}]});}
    else{tbl=null;const g={};lotAll.forEach(l=>{const k=l.lok.replace(/\d+$/,"");(g[k]=g[k]||{lok:k,site:l.site,lot:0,tl:0,gs:0,o180:0,urun:new Set()});const x=g[k];x.lot++;x.tl+=l.tl;x.gs+=l.gun;if(l.gun>180)x.o180+=l.tl;x.urun.add(l.kod)});
      const rows=Object.values(g).map(x=>({lok:x.lok,site:x.site,lot:x.lot,urun:x.urun.size,dg:cv(x.tl),ort:x.gs/x.lot,o180:cv(x.o180),pay:x.o180/x.tl*100}));
      BP.table(h,{rows,sort:"dg",maxh:470,cols:[{k:"lok",t:"Lokasyon (raf grubu)",a:"l",f:v=>`<b class="mono">${v}*</b>`},{k:"site",t:"Site",a:"c"},{k:"urun",t:"Ürün"},{k:"lot",t:"Lot"},
        {k:"dg",t:"Değer ("+sym()+")"},{k:"ort",t:"Ort. yaş (gün)",d:0,cls:v=>v>180?"neg":""},{k:"o180",t:"180+ gün değer"},{k:"pay",t:"180+ payı",f:v=>`<div class="cellbar">${BP.pct(v)} ${BP.mini(v,v>40?"var(--red)":v>20?"var(--orange)":"var(--green)")}</div>`}]});}
  }
  function detay(p){
    const ay=[];for(let i=11;i>=0;i--){const d=new Date(T.getFullYear(),T.getMonth()-i,1);ay.push(BP.AYK[d.getMonth()])}
    const a=AKS[p.kod]||{};
    const agac=p.grup==="Mamul"?`<ul><li><b>${p.ad}</b> <span class="muted">${p.kod}</span><ul>
        <li>YM-1100 Yarı mamul Y-01 <span class="muted">· yarı mamul</span><ul>
          <li>HM-1021 Hammadde R-01 <span class="muted">· hammadde</span></li>
          <li>HM-2210 Karışım K-01 <span class="muted">· karışım</span></li></ul></li>
        <li>HM-5140 Sarf S-02 <span class="muted">· sarf</span></li>
        <li>AM-1000 Karton Ambalaj T-1000 <span class="muted">· ambalaj</span></li></ul></li></ul>`
      :`<div class="muted" style="font-size:12px;margin-bottom:6px">Bu kalemin kullanıldığı mamuller (ters ağaç):</div><ul><li><b>${p.ad}</b><ul>${BP.rng(p.kod).shuffle(D.URUNLER[p.site]).slice(0,4).map(u=>`<li>${u} <span class="muted">· ${p.site}</span></li>`).join("")}</ul></li></ul>`;
    BP.drawer(`${p.kod} · ${p.ad}`,`${p.site} · ${p.grup} · ${p.lots.length} lot · öneri: <b>${p.kat}</b>`,
      `<div class="g g4 mb">${BP.kpi({l:"Stok",v:p.miktar,u:p.brm,c:"var(--blue)"})}${BP.kpi({l:"Değer",v:cv(p.tl)/1e3,d:0,pre:sym(),u:"K",c:"var(--violet)"})}${BP.kpi({l:"3 ay ihtiyaç",v:p.ih3,u:p.brm,c:"var(--green)",s:"MRP · açık İE + açılacak"})}${BP.kpi({l:"Kapsama",v:p.kap>=999?"∞":n(p.kap,1),raw:1,u:"ay",c:p.kap>12?"var(--red)":"var(--orange)"})}</div>
      ${BP.card("Tüketim · son 12 ay",BP.line({w:680,h:200,labels:ay,series:[{n:"Tüketim",c:"#2C74E0",area:1,data:p.tuk},{n:"Ortalama",c:"#8996AD",dash:1,dots:false,data:p.tuk.map(()=>p.tuk.reduce((x,y)=>x+y,0)/12)}],vf:v=>n(v)+" "+p.brm}),{ic:"trend",cls:"mb",sub:`Aylık ${p.brm} · son hareket ${p.sonHrk} gün önce`})}
      ${BP.card("Lotlar",`<div id="dLot"></div>`,{ic:"lot",np:1,cls:"mb"})}
      <div class="g g2 mb">${BP.card("Ürün ağacı",`<div class="mtree">${agac}</div>`,{ic:"flow"})}
      ${BP.card("Aksiyon",`<label class="fld"><span>Durum</span><select class="sel" id="akD">${Object.keys(AKD).map(k=>`<option ${k===p.durum?"selected":""}>${k}</option>`).join("")}</select></label>
        <label class="fld" style="margin-top:10px"><span>Not</span><textarea class="inp" id="akN" style="height:80px;padding:8px 10px;width:100%;resize:vertical" placeholder="Örn. Yurt dışı satışa teklif edildi, müşteri dönüşü bekleniyor">${BP.esc(a.n||"")}</textarea></label>
        <div style="display:flex;gap:8px;align-items:center;margin-top:10px"><button class="btn pri" id="akK">${BP.ic("check")}Kaydet</button><span class="muted" style="font-size:12px">${a.t?"Son: "+a.t:"Henüz aksiyon girilmedi"}</span></div>`,{ic:"note",icc:"#0BA36B"})}</div>`,
      el=>{BP.table($("#dLot",el),{rows:p.lots,sort:"gun",filters:false,info:false,h:false,cols:[{k:"lot",t:"Lot",a:"l",cls:()=>"code"},{k:"lok",t:"Lokasyon",a:"l"},{k:"miktar",t:"Miktar ("+p.brm+")"},{k:"tl",t:"Değer ("+sym()+")",f:v=>n(cv(v))},{k:"giris",t:"Giriş",a:"c",f:BP.d,sv:l=>+l.giris},{k:"gun",t:"Yaş",a:"c",f:v=>BP.badge(v+" g",v>365?"r":v>180?"o":v>90?"v":"g")}]});
        $("#akK",el).onclick=()=>{const d=$("#akD",el).value,nt=$("#akN",el).value;const ts=BP.d(new Date())+" "+saat(new Date())+" · Demo Kullanıcı";
          AKS[p.kod]={d,n:nt,t:ts};p.durum=d;if(!BP.rec)localStorage.setItem("bpsm",JSON.stringify(AKS));
          BP.closeDrawer();BP.toast(`${p.kod} → ${d} olarak kaydedildi`);if(tbl)tbl.draw()}});
  }
  BP.onSeg(m,"cur",v=>{cur=v;draw()});
  m.addEventListener("click",e=>{const k=e.target.closest("[data-act]");if(!k)return;const b=k.dataset.act.split(":")[1];if(!b)return;const bd=BANT.find(x=>x[0]===b);
    BP.drawer(`${b} gün yaş bandındaki lotlar`,`Değere göre sıralı · ${cur}`,`<div id="bl"></div>`,el=>BP.table($("#bl",el),{rows:lotAll.filter(l=>l.gun>=bd[1]&&l.gun<=bd[2]).map(l=>({...l,dg:cv(l.tl)})),sort:"dg",maxh:700,cols:[{k:"lot",t:"Lot",a:"l",cls:()=>"code"},{k:"ad",t:"Ürün",a:"l"},{k:"site",t:"Site",a:"c"},{k:"lok",t:"Lokasyon",a:"l"},{k:"dg",t:"Değer"},{k:"gun",t:"Yaş"}]}))});
  draw();
}});

/* ====================================================== AYARLAR */
const AY=[["gorunum","Görünüm","eye","#2C74E0","Tema, menü konumu, tablo sıklığı, açılış sayfası ve varsayılan site.",0],
 ["gizlilik","Gizlilik ve güvenlik","lock","#0BA36B","Şifre değiştirme, açık oturumlar ve giriş geçmişiniz.",0],
 ["kullanicilar","Kullanıcılar ve roller","users","#7B4FE0","Hesap ekleme, rol atama, pasife alma, şifre sıfırlama.",1],
 ["kullanim","Kullanım istatistikleri","chart","#0891B2","Kim, hangi ekranı, ne sıklıkla kullanıyor; günlük aktif kullanıcı.",1],
 ["oneriler","Öneriler","bulb","#E8890B","Kullanıcılardan gelen istek ve hata bildirimleri, durum ve yanıtlar.",0],
 ["veri","Veri durumu","db","#DB2777","Her rapor kaynağının son üretim saati, durumu ve elle yenileme.",0],
 ["parametreler","Planlama parametreleri","sliders","#E23D36","MRP hariç tutma kuralları, seyrek tüketim eşiği, min sipariş ve termin.",1],
 ["hakkinda","Hakkında","info","#516079","Sürüm, derleme tarihi ve son değişiklikler.",0]];
const ayNav=cur=>`<div class="mb" data-fade>${BP.seg([["","Tüm ayarlar"]].concat(AY.map(a=>[a[0],a[1]])).concat([["kilavuz","Kılavuz"]]),cur,"aynav",1)}</div>`;
function ayRoute(slug,title,desc,body,act=""){
  BP.route("/ayarlar/"+slug,{title,crumb:"Ayarlar › "+title,render(m,q){m.innerHTML=BP.ph(title,desc,act)+ayNav(slug)+`<div id="ayb"></div>`;BP.onSeg(m,"aynav",v=>BP.go("#/ayarlar"+(v?"/"+v:"")));body($("#ayb",m),m,q)}});
}
const ys=k=>localStorage.getItem("bpayar:"+k), yset=(k,v)=>localStorage.setItem("bpayar:"+k,v);
const srow=(t,x,c)=>`<div class="srow"><div><div class="t">${t}</div><div class="x">${x}</div></div><div>${c}</div></div>`;

/* --- veri kaynakları (ana sayfa ve veri durumu ortak) */
const KAYNAK=[["Sipariş raporu","ERP","Saatlik",12,"OK · 4.812 satır · 41 sn"],["İhtiyaç raporu","BI","Her gün 07:00",158,"OK · 18.240 satır · 2 dk 12 sn"],["İş emri tahsis","ERP","Saatlik",27,"OK · 9.611 satır · 58 sn"],
 ["Stok","ERP","Saatlik",12,"OK · 31.077 satır · 1 dk 04 sn"],["Satınalma (SAS)","ERP","Her gün 22:00",668,"Uyarı · tedarikçi termin alanı 14 satırda boş"],["Hat performansı","MES","Her gün 06:30",186,"OK · 42 hat · 19 sn"],
 ["Duruş (MES)","MES","15 dakikada bir",8,"OK · 312 duruş kaydı · 6 sn"],["Stok maliyet","Rapor servisi","Her gece 02:30",422,"OK · 12.418 satır · 4 dk 40 sn"],["Lot takip","ERP","Saatlik",31,"OK · 2.904 lot · 33 sn"],
 ["Kanban","Portal","Saatlik",36,"OK · 64 kart · 3 sn"],["Rezerv","ERP","Saatlik",14,"OK · 6.150 rezerv · 47 sn"],["Planlama sırası (APS)","APS","Her gün 06:00",215,"HATA · bağlantı zaman aşımı (30 sn) — önceki veri kullanılıyor"],
 ["Ürün ağacı","ERP","Haftalık (Pzt)",2880,"OK · 1.204 ürün yapısı · 3 dk 10 sn"],["Döviz kuru","Merkez Bankası","Her gün 09:00",41,"OK · USD, EUR"]].map(([ad,sis,sik,dkk,log])=>({ad,sis,sik,dkk,log,hata:/^HATA/.test(log)}));
const kDur=k=>k.hata?["Hata","r","var(--red)"]:k.dkk>360&&!/Haftalık/.test(k.sik)?["6 saatten eski","o","var(--orange)"]:["Güncel","g","var(--green)"];

BP.route("/ayarlar",{title:"Ayarlar",crumb:"Ayarlar",render(m){
  const kd=KAYNAK.map(kDur);
  m.innerHTML=BP.ph("Ayarlar","Kişisel görünüm tercihleri, güvenlik, kullanıcı yönetimi, veri kaynaklarının durumu ve planlama parametreleri tek yerde.")+ayNav("")+
  `<div class="g g4 mb">${AY.map(([s,t,ic,c,d,y])=>`<a class="acard" href="#/ayarlar/${s}" data-fade><div class="ai" style="background:${c}1c;color:${c}">${BP.ic(ic)}</div><div><h4>${t}${y?BP.badge("Yönetici","v"):""}</h4><p>${d}</p></div></a>`).join("")}</div>
  <div class="g g3 mb">
   ${BP.card("Hesabım",`<dl class="kv"><dt>Kullanıcı</dt><dd>Demo Kullanıcı (planlama1)</dd><dt>Rol</dt><dd>${BP.badge("Yönetici","v")}</dd><dt>Birim</dt><dd>Planlama</dd><dt>Varsayılan site</dt><dd>${ys("site")||"A"}</dd><dt>Son giriş</dt><dd>${BP.d(T)} 07:52 · 10.0.12.41</dd><dt>Şifre değişimi</dt><dd>${n(38)} gün önce</dd></dl>`,{ic:"users",icc:"#7B4FE0"})}
   ${BP.card("Veri kaynakları",`<div style="display:flex;gap:10px;margin-bottom:10px">${[["Güncel","g"],["6 saatten eski","o"],["Hata","r"]].map(([l,k])=>`<div style="flex:1;border:1px solid var(--border);border-radius:10px;padding:9px 11px"><div class="sh">${l}</div><b style="font-size:22px">${kd.filter(x=>x[0]===l).length}</b></div>`).join("")}</div>
     ${KAYNAK.filter((k,i)=>kd[i][0]!=="Güncel").map(k=>`<div style="display:flex;gap:8px;align-items:center;font-size:12.5px;padding:3px 0"><span class="dot" style="background:${kDur(k)[2]}"></span><b>${k.ad}</b><span class="muted" style="margin-left:auto">${dk(k.dkk)}</span></div>`).join("")}
     <a class="btn" href="#/ayarlar/veri" style="margin-top:10px">Veri durumuna git →</a>`,{ic:"db",icc:"#DB2777"})}
   ${BP.card("Yardım ve kısayollar",`<div style="display:flex;flex-direction:column;gap:8px">
     <a class="lk" href="#/ayarlar/kilavuz">${BP.ic("help")}Kullanıcı kılavuzu — her modül ne işe yarar</a>
     <a class="lk" href="javascript:void(0)" onclick="BP.tour&&BP.tour.start()">${BP.ic("play")}Rehberli turu başlat</a>
     <a class="lk" href="javascript:void(0)" onclick="document.getElementById('btnOneri').click()">${BP.ic("bulb")}Öneri / hata bildir</a>
     <a class="lk" href="#/ayarlar/hakkinda">${BP.ic("info")}Sürüm notları · PLANMERKEZ 4.6</a></div>
     <div class="muted" style="font-size:12px;margin-top:10px">İpucu: tablolarda başlığa tıklayarak sıralayın, başlık altındaki kutuya <b>&gt;5</b>, <b>&lt;10</b> veya <b>2..8</b> yazarak süzün. <b>Esc</b> açık paneli kapatır.</div>`,{ic:"help",icc:"#0891B2"})}
  </div>`;
  BP.onSeg(m,"aynav",v=>BP.go("#/ayarlar"+(v?"/"+v:"")));
}});

/* --- Görünüm */
function temaUygula(v){const dark=v==="koyu"||(v==="sistem"&&matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.classList.toggle("dark",dark);localStorage.setItem("bptema",dark?"d":"a");const b=$("#btnTheme");if(b)b.innerHTML=BP.ic(dark?"sun":"moon")}
ayRoute("gorunum","Görünüm","Portalın size nasıl görüneceğini belirler; tercihler bu tarayıcıda saklanır.",h=>{
  const tema=ys("tema")||(document.documentElement.classList.contains("dark")?"koyu":"acik");
  const sel=(k,opts,def)=>`<select class="sel" data-ys="${k}" style="min-width:200px">${opts.map(([v,l])=>`<option value="${v}" ${(ys(k)||def)===v?"selected":""}>${l}</option>`).join("")}</select>`;
  const sw=(k,def)=>`<div class="sw ${(ys(k)||def)==="1"?"on":""}" data-sw="${k}"></div>`;
  h.innerHTML=`<div class="g g21 mb">${BP.card("Görünüm tercihleri",
    srow("Tema","Açık, koyu veya işletim sisteminin ayarını izle",BP.seg([["acik","☀ Açık"],["koyu","☾ Koyu"],["sistem","Sistem"]],tema,"tema"))+
    srow("Menü konumu","Ana menünün yerleşimi",BP.seg([["sol","Sol kenar"],["ust","Üst şerit"]],ys("menu")||"sol","menu",1))+
    srow("Tablo sıklığı","Satır yüksekliği · sık görünüm ekrana daha fazla satır sığdırır",BP.seg([["rahat","Rahat"],["normal","Normal"],["sik","Sık"]],ys("tablo")||"normal","tablo",1))+
    srow("Menü açılışta","Portal açıldığında alt menüler açık gelsin",sw("menuac","1"))+
    srow("Varsayılan site","Site seçimi olan sayfalar bu siteyle açılır",sel("site",D.SITES.map(s=>[s,s+" · "+D.SITE_AD[s]]),"A"))+
    srow("Açılış sayfası","Giriş yaptıktan sonra ilk açılacak ekran",sel("acilis",[["/","Ana Dashboard"],["/mrp-durum","MRP Durum"],["/site-ozet","Site Genel Bakış"],["/lot-takip","Lot Takip"],["/stok-masasi","Stok Masası"]],"/"))+
    srow("Sayı animasyonları","Kutulardaki rakamlar açılışta sayarak gelsin",sw("anim","1"))+
    srow("Ondalık ayırıcı","Excel'e aktarımda kullanılacak biçim",sel("ondalik",[["tr","1.234,5 (Türkçe)"],["en","1,234.5 (İngilizce)"]],"tr")),{ic:"eye"})}
   <div>${BP.card("Sıfırlama",
    srow("Kayıtlı filtrelerimi sıfırla","Tablolarda kaydettiğiniz süzgeç ve sıralamalar silinir (<b>7</b> kayıt)",`<button class="btn dan" data-rs="flt">Sıfırla</button>`)+
    srow("Kutu düzenini sıfırla","Dashboard'da sürükleyerek değiştirdiğiniz kutu sırası varsayılana döner",`<button class="btn dan" data-rs="kutu">Sıfırla</button>`)+
    srow("Hücre notlarım","Sarı not hücrelerine yazdıklarınız bu tarayıcıda saklanır",`<button class="btn" data-rs="not">Dışa aktar</button>`),{ic:"refresh",icc:"#E23D36",cls:"mb"})}
    ${BP.card("Önizleme",`<div style="border:1px solid var(--border);border-radius:10px;overflow:hidden"><div style="background:var(--navy);color:#fff;padding:8px 12px;font-weight:800;font-size:12px">PLAN<span style="color:var(--red)">MERKEZ</span></div><div style="padding:10px;display:flex;gap:8px">${BP.kpi({l:"Örnek kutu",v:1284,u:"ton",c:"var(--green)",raw:0})}</div></div>`,{ic:"eye",sub:"Seçtiğiniz tema anında uygulanır"})}</div></div>`;
  BP.onSeg(h,"tema",v=>{yset("tema",v);temaUygula(v);BP.toast("Tema: "+({acik:"Açık",koyu:"Koyu",sistem:"Sistem"})[v])});
  BP.onSeg(h,"menu",v=>{yset("menu",v);BP.toast(v==="ust"?"Üst şerit menü bir sonraki girişte uygulanır (demo)":"Menü sol kenarda")});
  BP.onSeg(h,"tablo",v=>{yset("tablo",v);document.documentElement.classList.remove("ts-sik","ts-rahat");if(v!=="normal")document.documentElement.classList.add("ts-"+v);BP.toast("Tablo sıklığı: "+({rahat:"Rahat",normal:"Normal",sik:"Sık"})[v])});
  $$("[data-sw]",h).forEach(s=>s.onclick=()=>{s.classList.toggle("on");yset(s.dataset.sw,s.classList.contains("on")?"1":"0");BP.toast("Kaydedildi")});
  $$("[data-ys]",h).forEach(s=>s.onchange=()=>{yset(s.dataset.ys,s.value);BP.toast("Kaydedildi: "+s.options[s.selectedIndex].text)});
  $$("[data-rs]",h).forEach(b=>b.onclick=()=>BP.toast({flt:"7 kayıtlı filtre silindi",kutu:"Kutu düzeni varsayılana döndü",not:"Notlar Excel'e aktarıldı (demo)"}[b.dataset.rs]));
});

/* --- Gizlilik */
ayRoute("gizlilik","Gizlilik ve güvenlik","Hesabınızın şifresini, açık oturumlarını ve giriş geçmişini yönetin.",h=>{
  const r=BP.rng("giris");const CIH=["Windows · Edge","Windows · Chrome","Android · Chrome","iOS · Safari","Windows · Edge"];
  const gg=Array.from({length:22},(_,i)=>{const d=new Date(+T-(i?(Math.floor(i*1.4)*1440+r.int(-200,300)):r.int(3,40))*6e4);const ok=!r.chance(.12);return {t:d,ip:"10.0."+r.pick([12,12,14,31])+"."+r.int(10,220),cihaz:r.pick(CIH),yer:r.pick(["Samsun ofis","Samsun ofis","İstanbul ofis","VPN"]),ok,neden:ok?"–":r.pick(["Hatalı şifre","Hatalı şifre","Oturum süresi doldu"])}});
  const ot=[["Windows · Edge","10.0.12.41","Samsun ofis","Şu an (bu oturum)",1],["Android · Chrome","10.0.31.88","VPN","2 sa önce",0],["Windows · Chrome","10.0.14.102","İstanbul ofis","dün 17:40",0]];
  h.innerHTML=`<div class="g g2 mb">${BP.card("Şifre değiştir",`<div style="display:grid;gap:10px;max-width:420px">
      <label class="fld"><span>Mevcut şifre</span><input class="inp" type="password" id="p0" autocomplete="off"></label>
      <label class="fld"><span>Yeni şifre</span><input class="inp" type="password" id="p1" autocomplete="off"></label>
      <label class="fld"><span>Yeni şifre (tekrar)</span><input class="inp" type="password" id="p2" autocomplete="off"></label>
      <div class="muted" style="font-size:12px">En az 10 karakter, bir büyük harf ve bir rakam. Son 5 şifre tekrar kullanılamaz.</div>
      <div><button class="btn pri" id="pK">${BP.ic("lock")}Şifreyi güncelle</button></div></div>`,{ic:"lock",icc:"#0BA36B",sub:`Son değişiklik ${n(38)} gün önce · 90 günde bir zorunlu`})}
    ${BP.card("Açık oturumlarım",`${ot.map(([c,ip,y,z,bu])=>`<div style="display:flex;gap:12px;align-items:center;padding:10px 0;border-bottom:1px solid var(--border)"><div class="ic" style="width:34px;height:34px;border-radius:9px;background:var(--surfaceAlt);display:flex;align-items:center;justify-content:center;color:var(--textDim)">${BP.ic(c.startsWith("Android")?"target":"layers",'width="17" height="17"')}</div><div><b>${c}</b> ${bu?BP.badge("Bu cihaz","g"):""}<div class="muted" style="font-size:12px">${ip} · ${y} · ${z}</div></div>${bu?"":`<button class="btn" style="margin-left:auto;${sbtn}" data-ok>Kapat</button>`}</div>`).join("")}
      <div style="display:flex;gap:10px;align-items:center;margin-top:12px"><button class="btn dan" id="tumK">${BP.ic("x")}Tüm oturumlarımı kapat</button><span class="muted" style="font-size:12px">Bu cihaz dışındaki tüm oturumlar sonlandırılır.</span></div>
      <div class="srow" style="margin-top:6px"><div><div class="t">Yeni cihazdan girişte e-posta bildirimi</div><div class="x">Tanınmayan IP / cihazdan giriş olduğunda haber ver</div></div><div class="sw on" data-tg></div></div>
      <div class="srow"><div><div class="t">Oturum zaman aşımı</div><div class="x">Hareketsizlikte otomatik çıkış</div></div><select class="sel"><option>30 dakika</option><option selected>2 saat</option><option>8 saat</option></select></div>`,{ic:"users",sub:"3 aktif oturum"})}</div>
    ${BP.card("Giriş geçmişim",`<div id="gT"></div>`,{ic:"clock",np:1,sub:"Son 30 gün · başarısız denemeler kırmızı"})}`;
  BP.table($("#gT",h),{rows:gg,sort:"t",maxh:420,cols:[{k:"t",t:"Tarih / saat",a:"l",f:d=>BP.d(d)+" "+saat(d),sv:x=>+x.t,fv:x=>BP.d(x.t)},{k:"ip",t:"IP adresi",a:"l",cls:()=>"code"},{k:"cihaz",t:"Cihaz / tarayıcı",a:"l"},{k:"yer",t:"Konum",a:"l"},
    {k:"ok",t:"Sonuç",a:"c",f:v=>v?BP.badge("Başarılı","g"):BP.badge("Başarısız","r"),fv:x=>x.ok?"Başarılı":"Başarısız"},{k:"neden",t:"Açıklama",a:"l"}]});
  $("#pK",h).onclick=()=>{const a=$("#p1",h).value,b=$("#p2",h).value;if(!$("#p0",h).value)return BP.toast("Mevcut şifreyi girin");if(a.length<10)return BP.toast("Yeni şifre en az 10 karakter olmalı");if(a!==b)return BP.toast("Yeni şifreler eşleşmiyor");$$("input",h).forEach(i=>i.value="");BP.toast("Şifreniz güncellendi (demo)")};
  $("#tumK",h).onclick=()=>{$$("[data-ok]",h).forEach(b=>b.closest("div[style]").remove());BP.toast("Diğer 2 oturum kapatıldı")};
  $$("[data-ok]",h).forEach(b=>b.onclick=()=>{b.parentElement.remove();BP.toast("Oturum kapatıldı")});
  $$("[data-tg]",h).forEach(s=>s.onclick=()=>{s.classList.toggle("on");BP.toast("Kaydedildi")});
});

/* --- Kullanıcılar */
const KUL=(()=>{const r=BP.rng("kul");const ek=[["planlama3","Planlama Uzmanı","Standart"],["depo.sef","Depo Sorumlusu","Standart"],["bakim1","Bakım Mühendisi","Standart"],["finans1","Finansal Kontrol","Standart"],["satinalma2","Satınalma Uzmanı","Standart"],["kalite2","Kalite Teknisyeni","Standart"]];
  return D.KULLANICI.concat(ek).map(([k,u,rol],i)=>{const g=i===12?r.int(60,90):r.chance(.2)?r.int(2,9):r.int(0,1);const d=new Date(+T-(g*1440+r.int(4,320))*6e4);
    return {k,u,rol,durum:i===12||i===14?"Pasif":"Aktif",son:d,site:r.pick(D.SITES),olus:BP.addDays(T,-r.int(60,700))}})})();
const HIST=[["planlama1","Rol değiştirildi: satis.dis → Standart",3,"#7B4FE0"],["planlama1","Yeni kullanıcı: kalite2 (Kalite Teknisyeni)",9,"#0BA36B"],["planlama1","Pasife alındı: bakim1 (90 gün giriş yok)",14,"#E8890B"],["sistem","Şifre sıfırlama bağlantısı gönderildi: lojistik1",21,"#2C74E0"],["planlama1","Oturumlar kapatıldı: satinalma2",33,"#E23D36"],["sistem","Yeni kullanıcı: finans1 (Finansal Kontrol)",47,"#0BA36B"]].map(([a,t,g,c])=>({a,t,g,c}));
ayRoute("kullanicilar","Kullanıcılar ve roller","Portal hesaplarını yönetin: rol atayın, pasife alın, şifre sıfırlayın, oturumları kapatın.",(h,m)=>{
  const kpi=()=>`${BP.kpi({l:"Toplam kullanıcı",v:KUL.length,hero:1,s:`<b>${KUL.filter(x=>x.rol==="Yönetici").length}</b> yönetici`})}${BP.kpi({l:"Aktif",v:KUL.filter(x=>x.durum==="Aktif").length,c:"var(--green)",s:"Giriş yapabilir"})}${BP.kpi({l:"Pasif",v:KUL.filter(x=>x.durum==="Pasif").length,c:"var(--orange)",s:"90 gün giriş yoksa otomatik"})}${BP.kpi({l:"Son 24 saatte giriş",v:KUL.filter(x=>BP.daysBetween(x.son,T)<1).length,c:"var(--blue)",s:"Farklı kullanıcı"})}`;
  h.innerHTML=`<div class="g g4 mb" id="kK">${kpi()}</div>${BP.card("Kullanıcılar",`<div id="uT"></div>`,{ic:"users",icc:"#7B4FE0",np:1,cls:"mb",sub:"Satırdaki düğmelerle işlem yapın"})}
   <div class="g g2 mb">${BP.card("Hesap geçmişi",`<div class="tl" id="uH"></div>`,{ic:"clock",sub:"Kullanıcı ve rol değişiklikleri"})}
   ${BP.card("Rol yetkileri",`<table class="t"><thead><tr><th class="l">Yetki</th><th class="c">Yönetici</th><th class="c">Standart</th></tr></thead><tbody>${[["Tüm raporları görüntüleme",1,1],["Not / aksiyon yazma",1,1],["Stok masası aksiyonu",1,1],["Planlama parametrelerini değiştirme",1,0],["Kullanıcı ve rol yönetimi",1,0],["Kullanım istatistikleri",1,0],["Veri kaynağını elle yenileme",1,1],["Önerilere yanıt verme",1,0]].map(([a,b,c])=>`<tr><td class="l">${a}</td><td class="c">${b?"<b class='up'>✓</b>":"<span class='muted'>—</span>"}</td><td class="c">${c?"<b class='up'>✓</b>":"<span class='muted'>—</span>"}</td></tr>`).join("")}</tbody></table>`,{ic:"lock",np:1})}</div>`;
  const hist=()=>$("#uH",h).innerHTML=HIST.map(x=>`<div class="it" style="--c:${x.c}"><b style="font-size:13px">${x.t}</b><div class="muted" style="font-size:12px">${x.g?BP.d(BP.addDays(T,-x.g)):"Şimdi"} · ${x.a}</div></div>`).join("");
  const log=(t,c)=>{HIST.unshift({a:"planlama1",t,g:0,c});hist();$("#kK",h).innerHTML=kpi()};
  const t=BP.table($("#uT",h),{rows:KUL,sort:"son",maxh:520,cols:[
    {k:"k",t:"Kullanıcı",a:"l",f:(v,x)=>`<span style="display:inline-flex;align-items:center;gap:9px"><span style="width:28px;height:28px;border-radius:50%;background:${D.SITE_RENK[x.site]}22;color:${D.SITE_RENK[x.site]};display:inline-flex;align-items:center;justify-content:center;font-weight:800;font-size:11px">${v.slice(0,2).toUpperCase()}</span><b>${v}</b></span>`},
    {k:"u",t:"Ünvan / birim",a:"l"},{k:"site",t:"Site",a:"c"},{k:"rol",t:"Rol",a:"c",f:v=>BP.badge(v,v==="Yönetici"?"v":"n")},{k:"durum",t:"Durum",a:"c",f:v=>BP.badge(v,v==="Aktif"?"g":"o")},
    {k:"son",t:"Son giriş",a:"l",f:d=>BP.d(d)+" "+saat(d),sv:x=>+x.son,fv:x=>BP.d(x.son)},{k:"olus",t:"Oluşturma",a:"c",f:BP.d,sv:x=>+x.olus},
    {k:"k",t:"İşlemler",nf:1,f:(v,x)=>`<div style="display:flex;gap:4px;justify-content:flex-end"><button class="btn" style="${sbtn}" data-ua="rol" data-u="${v}">Rol değiştir</button><button class="btn" style="${sbtn}" data-ua="dur" data-u="${v}">${x.durum==="Aktif"?"Pasife al":"Aktif et"}</button><button class="btn" style="${sbtn}" data-ua="sif" data-u="${v}">Şifre sıfırla</button><button class="btn dan" style="${sbtn}" data-ua="ot" data-u="${v}">Oturumları kapat</button></div>`}]});
  hist();
  $("#uT",h).addEventListener("click",e=>{const b=e.target.closest("[data-ua]");if(!b)return;const x=KUL.find(u=>u.k===b.dataset.u),a=b.dataset.ua;
    if(a==="rol"){x.rol=x.rol==="Yönetici"?"Standart":"Yönetici";log(`Rol değiştirildi: ${x.k} → ${x.rol}`,"#7B4FE0");BP.toast(`${x.k} artık ${x.rol}`)}
    if(a==="dur"){x.durum=x.durum==="Aktif"?"Pasif":"Aktif";log(`${x.durum==="Pasif"?"Pasife alındı":"Aktif edildi"}: ${x.k}`,"#E8890B");BP.toast(`${x.k} → ${x.durum}`)}
    if(a==="sif"){log(`Şifre sıfırlama bağlantısı gönderildi: ${x.k}`,"#2C74E0");BP.toast(`${x.k} için sıfırlama bağlantısı e-postayla gönderildi (demo)`)}
    if(a==="ot"){log(`Oturumlar kapatıldı: ${x.k}`,"#E23D36");BP.toast(`${x.k} kullanıcısının tüm oturumları kapatıldı`)}
    t.draw()});
  $("#uEkle",m).onclick=()=>BP.drawer("Kullanıcı ekle","Yeni hesap oluşturulur; geçici şifre kullanıcıya e-postayla gider.",`<div style="display:grid;gap:12px">
     <label class="fld"><span>Kullanıcı adı</span><input class="inp" id="nk" placeholder="örn. planlama4"></label>
     <label class="fld"><span>Ünvan / birim</span><input class="inp" id="nu" placeholder="örn. Planlama Uzmanı"></label>
     <label class="fld"><span>E-posta</span><input class="inp" placeholder="kullanici@ornek.com.tr"></label>
     <div class="g g2"><label class="fld"><span>Rol</span><select class="sel" id="nr"><option>Standart</option><option>Yönetici</option></select></label><label class="fld"><span>Varsayılan site</span><select class="sel" id="ns">${D.SITES.map(s=>`<option>${s}</option>`).join("")}</select></label></div>
     <div class="srow"><div><div class="t">Geçici şifreyi e-postayla gönder</div><div class="x">İlk girişte şifre değiştirme zorunlu</div></div><div class="sw on" onclick="this.classList.toggle('on')"></div></div>
     <div><button class="btn pri" id="nK">${BP.ic("check")}Kullanıcıyı oluştur</button></div></div>`,el=>{
     $("#nK",el).onclick=()=>{const k=$("#nk",el).value.trim()||"yeni.kullanici";KUL.unshift({k,u:$("#nu",el).value.trim()||"Planlama Uzmanı",rol:$("#nr",el).value,durum:"Aktif",son:new Date(T),site:$("#ns",el).value,olus:new Date(T)});
       BP.closeDrawer();t.set(KUL);log(`Yeni kullanıcı: ${k}`,"#0BA36B");BP.toast(`${k} oluşturuldu (demo)`)}});
},`<button class="btn pri" id="uEkle">${BP.ic("users")}Kullanıcı ekle</button>`);

/* --- Kullanım istatistikleri */
const EKRAN=[["Ana Dashboard",100],["Sipariş Bazlı Rezerv",78],["Malzeme & Ambalaj İhtiyaç",64],["Lot Takip",51],["Hat Performansı",44],["Sipariş Durum",39],["Stok Masası",31],["Satınalma Raporu",27],["Kanban",22],["Günlük Üretim & Duruş",19]];
ayRoute("kullanim","Kullanım istatistikleri","Portalın kimler tarafından, hangi ekranlarda ve ne sıklıkla kullanıldığını gösterir; ekran önceliklendirmesi için kullanılır.",(h,m)=>{
  h.innerHTML=`<div id="kuB"></div>`;
  function ciz(N){const r=BP.rng("ku"+N);const gun=[];for(let i=N-1;i>=0;i--)gun.push(BP.addDays(T,-i));
    const dau=gun.map(d=>{const w=d.getDay();return w===0?r.int(0,2):w===6?r.int(2,5):r.int(9,14)});
    const us=KUL.map((u,i)=>{const f=u.durum==="Pasif"?0:r.pick([.95,.9,.8,.55,.35,.12,.05]);const ag=Math.round(N*5/7*f);return {...u,ag,ot:Math.round(ag*r.f(1.2,3.2)),sure:r.int(6,48),ekran:r.pick(EKRAN.slice(0,7))[0],sik:ag/(N*5/7)>.75?"Her gün":ag/(N*5/7)>.35?"Haftada birkaç":ag>0?"Ara sıra":"Kullanmadı"}});
    const saatler=Array.from({length:13},(_,i)=>i+7), sd=saatler.map(s=>Math.round((s===8||s===9?r.f(70,95):s===14||s===15?r.f(55,75):s===12?r.f(15,25):s>17?r.f(5,15):r.f(30,55))*N/30));
    const top=us.reduce((a,x)=>a+x.ot,0);
    $("#kuB",h).innerHTML=`<div class="g g5 mb">${BP.kpi({l:"Toplam kullanıcı",v:KUL.length,hero:1,s:`${KUL.filter(x=>x.durum==="Aktif").length} aktif hesap`})}${BP.kpi({l:`Aktif (son ${N} gün)`,v:us.filter(x=>x.ag>0).length,c:"var(--green)",s:"En az bir kez giriş yapan"})}${BP.kpi({l:"Ort. günlük aktif",v:dau.reduce((a,b)=>a+b,0)/dau.filter((_,i)=>gun[i].getDay()%6).length,d:1,c:"var(--blue)",s:"İş günleri ortalaması"})}${BP.kpi({l:"Hat A11 açılışı",v:top*r.int(6,9),c:"var(--violet)",s:`${n(top)} oturum · ort. ${r.int(14,26)} dk`})}${BP.kpi({l:"En yoğun saat",v:"08:00–10:00",raw:1,c:"var(--orange)",s:"Sabah planlama toplantısı öncesi"})}</div>
     <div class="g g21 mb">${BP.card("Günlük aktif kullanıcı",BP.line({w:900,h:250,labels:gun.map((d,i)=>{const st=Math.ceil(N/12),k=(N-1)%st;return k&&k<st/2&&i===N-1-k?"":BP.dk(d)}),series:[{n:"Aktif kullanıcı",c:"#2C74E0",area:1,data:dau,dots:N<=30}],vf:v=>n(v)+" kişi"}),{ic:"trend",sub:`Son ${N} gün · hafta sonları düşük`})}
      ${BP.card("Saat dağılımı",BP.bars({w:440,h:250,labels:saatler.map(s=>String(s).padStart(2,"0")),series:[{n:"Hat A11 açılışı",c:"#0891B2",data:sd}]}),{ic:"clock",icc:"#0891B2",sub:"Hat A11 açılışlarının günün saatine göre dağılımı"})}</div>
     <div class="g g12 mb">${BP.card("En çok açılan ekranlar",BP.hbars(EKRAN.map(([e,p])=>({l:e,p,v:n(p*N*1.9*r.f(.97,1.03))})),{lw:190}),{ic:"layers",sub:`Son ${N} gün · açılış sayısı`})}
      ${BP.card("Kullanıcı bazında sıklık",`<div id="kuT"></div>`,{ic:"users",np:1,sub:"Her gün: iş günlerinin %75+ · Haftada birkaç: %35–75"})}</div>`;
    BP.table($("#kuT",h),{rows:us,sort:"ag",maxh:420,filters:false,cols:[{k:"k",t:"Kullanıcı",a:"l",f:v=>`<b>${v}</b>`},{k:"u",t:"Ünvan",a:"l"},{k:"ag",t:"Aktif gün"},{k:"ot",t:"Oturum"},{k:"sure",t:"Ort. süre (dk)"},{k:"ekran",t:"En çok açtığı ekran",a:"l"},
      {k:"sik",t:"Sıklık",a:"c",f:v=>BP.badge(v,{"Her gün":"g","Haftada birkaç":"b","Ara sıra":"o","Kullanmadı":"r"}[v]),sv:x=>x.ag}]});
    BP.animate($("#kuB",h));}
  BP.onSeg(m,"gun",v=>ciz(+v));ciz(30);
},BP.seg([["7","7 gün"],["30","30 gün"],["90","90 gün"]],"30","gun"));

/* --- Öneriler */
const ONR=[["lojistik1","Lot Takip","30 günü geçen stok lotları için haftalık e-posta özeti gelsin; sevk planlamasında unutulan lotlar oluyor.","Yeni","",1],
 ["satinalma1","Kanban","Kanban kartları tedarikçiye göre gruplanabilsin, sipariş verirken tek seferde görmek istiyoruz.","İnceleniyor","Tedarikçi grubu sütunu eklendi, kart görünümü üzerinde çalışılıyor.",3],
 ["uretim.sef","Hat Performansı","Hat performansında vardiya (A/B/C) kırılımı olsun.","Tamamlandı","4.5 sürümünde eklendi; Hat Performansı › Vardiya sekmesi.",9],
 ["satis.ic","Sipariş Durum","Excel'e aktarırken tablodaki filtreler korunsun, şu an tüm satırlar iniyor.","Tamamlandı","Düzeltildi: aktarım artık ekrandaki süzülmüş satırları alıyor.",12],
 ["kalite1","Stok Masası","Hurdaya ayrılan ürünler ayrı bir listede tarih ve tutarla görülsün; aylık kalite raporuna lazım.","İnceleniyor","Aksiyon geçmişi raporu olarak planlandı.",5],
 ["yonetim","Ana Dashboard","Ana sayfada ciro EUR bazında da gösterilsin.","Uygulanmayacak","Ciro finans raporlarında takip ediliyor; dashboard'da tek para birimi tutulacak.",18],
 ["planlama2","Montaj Hesabı","Montaj hesabında ambalaj tipine göre otomatik ambalaj önerisi gelsin.","Yeni","",2],
 ["satis.dis","Genel","Telefonda menü açıldıktan sonra kapanmıyor.","Tamamlandı","Mobil menü düzeltildi (4.4).",25],
 ["satinalma2","Satınalma Analizi","Tedarikçi bazında termin sapması (söz verilen vs gerçekleşen) grafiği olsun.","İnceleniyor","Veri kaynağı hazır; ekran tasarımı yapılıyor.",7],
 ["planlama3","Ayarlar","Koyu tema olsun, akşam vardiyasında göz yoruyor.","Tamamlandı","Ayarlar › Görünüm altında Koyu ve Sistem seçenekleri eklendi.",31],
 ["depo.sef","Lot Takip","Lot kartında lokasyon değişim geçmişi görünsün.","Yeni","",0]].map(([u,s,t,d,y,g],i)=>({i,u,s,t,d,y,g}));
const OND={"Yeni":"b","İnceleniyor":"o","Tamamlandı":"g","Uygulanmayacak":"n"};
ayRoute("oneriler","Öneriler","Kullanıcıların portal içinden gönderdiği istek ve hata bildirimleri; yönetici durumunu günceller ve yanıt yazar.",(h,m)=>{
  let f="";
  const kp=()=>Object.keys(OND).map(k=>BP.kpi({l:k,v:ONR.filter(x=>x.d===k).length,u:"öneri",c:{"Yeni":"var(--blue)","İnceleniyor":"var(--orange)","Tamamlandı":"var(--green)","Uygulanmayacak":"var(--textMute)"}[k],s:{"Yeni":"Yanıt bekliyor","İnceleniyor":"Geliştirme planında","Tamamlandı":"Son 90 gün","Uygulanmayacak":"Gerekçesiyle yanıtlandı"}[k],act:"of:"+k})).join("");
  h.innerHTML=`<div class="g g4 mb" id="oK">${kp()}</div><div style="display:flex;gap:10px;align-items:center;margin-bottom:10px">${BP.seg([["","Tümü"],...Object.keys(OND).map(k=>[k,k])],"","of",1)}<span class="muted" style="margin-left:auto;font-size:12px">Üst çubuktaki <b>Öneri</b> düğmesiyle her sayfadan gönderilebilir</span></div><div id="oL"></div>`;
  function ciz(){$("#oL",h).innerHTML=ONR.filter(x=>!f||x.d===f).map(x=>`<div class="oneri" data-o="${x.i}"><div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
      <span style="width:30px;height:30px;border-radius:50%;background:var(--surfaceAlt);display:inline-flex;align-items:center;justify-content:center;font-weight:800;font-size:11px;color:var(--textDim)">${x.u.slice(0,2).toUpperCase()}</span>
      <b>${x.u}</b><span class="muted" style="font-size:12px">${BP.d(BP.addDays(T,-x.g))}</span>${BP.badge(x.s,"n")}
      <span style="margin-left:auto;display:flex;gap:8px;align-items:center">${BP.badge(x.d,OND[x.d])}<select class="sel sm" data-od="${x.i}">${Object.keys(OND).map(k=>`<option ${k===x.d?"selected":""}>${k}</option>`).join("")}</select></span></div>
    <div style="margin:8px 0 0 40px;font-size:13.5px">${x.t}</div>
    <div style="margin-left:40px">${x.y?`<div class="rp"><b style="color:var(--text)">Yönetici yanıtı:</b> ${x.y}</div>`:`<div style="display:flex;gap:8px;margin-top:9px"><input class="inp" placeholder="Yanıt yazın…" style="flex:1" data-oy="${x.i}"><button class="btn" data-og="${x.i}">Yanıtla</button></div>`}</div></div>`).join("")||`<div class="card"><div class="empty">Bu durumda öneri yok</div></div>`}
  ciz();
  BP.onSeg(h,"of",v=>{f=v;ciz()});
  h.addEventListener("change",e=>{const s=e.target.closest("[data-od]");if(!s)return;ONR[+s.dataset.od].d=s.value;$("#oK",h).innerHTML=kp();ciz();BP.toast("Durum güncellendi: "+s.value)});
  h.addEventListener("click",e=>{const b=e.target.closest("[data-og]");if(b){const i=+b.dataset.og,v=$(`[data-oy="${i}"]`,h).value.trim();if(!v)return BP.toast("Önce yanıt yazın");ONR[i].y=v;if(ONR[i].d==="Yeni")ONR[i].d="İnceleniyor";$("#oK",h).innerHTML=kp();ciz();BP.toast("Yanıt kullanıcıya iletildi");return}
    const k=e.target.closest("[data-act]");if(k){f=k.dataset.act.slice(3);$$('[data-seg="of"] button',h).forEach(x=>x.classList.toggle("on",x.dataset.v===f));ciz()}});
});

/* --- Veri durumu */
ayRoute("veri","Veri durumu","Portaldaki her raporun hangi kaynaktan, en son ne zaman üretildiğini ve son çalışmanın sonucunu gösterir; gerekirse elle yenilenir.",(h,m)=>{
  const sayac=()=>{const kd=KAYNAK.map(kDur);return `${BP.kpi({l:"Rapor kaynağı",v:KAYNAK.length,hero:1,s:"ERP, BI, MES, APS ve portal içi"})}${BP.kpi({l:"Güncel",v:kd.filter(x=>x[0]==="Güncel").length,c:"var(--green)",s:"Son 6 saat içinde üretildi"})}${BP.kpi({l:"6 saatten eski",v:kd.filter(x=>x[0]==="6 saatten eski").length,c:"var(--orange)",s:"Günlük kaynaklarda normal olabilir"})}${BP.kpi({l:"Hata",v:kd.filter(x=>x[0]==="Hata").length,c:"var(--red)",s:"Önceki başarılı veri kullanılıyor"})}`};
  h.innerHTML=`<div class="g g4 mb" id="vK">${sayac()}</div>${BP.card("Rapor kaynakları",`<div id="vT"></div>`,{ic:"db",icc:"#DB2777",np:1,cls:"mb",sub:"Yeşil: güncel · turuncu: 6 saatten eski · kırmızı: son çalışma hatalı",act:`<button class="btn" id="vTum" style="height:30px">${BP.ic("refresh")}Tümünü yenile</button>`})}
   <div class="muted" style="font-size:12px">Zamanlanmış görevler her sabah 07:00'de zincir halinde çalışır: Stok → Sipariş → İş emri tahsis → Rezerv → İhtiyaç → Lot takip. Bir adım hata verirse sonraki adımlar önceki başarılı veriyle devam eder.</div>`;
  const t=BP.table($("#vT",h),{rows:KAYNAK,maxh:640,cols:[
    {k:"ad",t:"Rapor / kaynak",a:"l",f:(v,k)=>`<span class="dot" style="background:${kDur(k)[2]};margin-right:9px"></span><b>${v}</b>`},{k:"sis",t:"Sistem",a:"l",f:v=>BP.badge(v,"n")},{k:"sik",t:"Çalışma sıklığı",a:"l"},
    {k:"dkk",t:"Son üretim",a:"l",f:v=>{const d=new Date(T-v*6e4);return `${BP.d(d)} ${saat(d)} <span class="muted">· ${dk(v)}</span>`}},
    {k:"dkk",t:"Durum",a:"c",f:(v,k)=>{const x=kDur(k);return k.run?BP.badge("Çalışıyor…","b"):BP.badge(x[0],x[1])},sv:k=>k.hata?1e9:k.dkk},
    {k:"log",t:"Son çalışma kaydı",a:"l",cls:(v,k)=>k.hata?"neg":"",f:v=>`<span class="mono" style="font-size:12px">${v}</span>`},
    {k:"ad",t:"",nf:1,f:(v,k)=>`<button class="btn" style="${sbtn}" data-yen="${BP.esc(v)}" ${k.run?"disabled":""}>${k.run?`<span class="spin">${BP.ic("refresh")}</span>`:"⟳"} Yenile</button>`}]});
  const yen=k=>{if(k.run)return;k.run=1;t.draw();setTimeout(()=>{k.run=0;k.dkk=0;k.hata=false;k.log=`OK · elle yenilendi · ${BP.rng(k.ad).int(4,70)} sn`;t.draw();$("#vK",h).innerHTML=sayac();BP.toast(k.ad+" yenilendi ✓")},1300)};
  $("#vT",h).addEventListener("click",e=>{const b=e.target.closest("[data-yen]");if(b)yen(KAYNAK.find(k=>k.ad===b.dataset.yen))});
  $("#vTum",h).onclick=()=>{KAYNAK.forEach((k,i)=>setTimeout(()=>yen(k),i*120));BP.toast("Tüm kaynaklar sırayla yenileniyor…")};
});

/* --- Planlama parametreleri */
const PRM={gr:[["MRP dışı malzeme grupları","Bu gruplar ihtiyaç hesabına ve satınalma önerisine girmez.","mrp",["Numune malzemeleri","Ofis sarf","Test karışımı","Kampanya etiketleri"]],
  ["İhtiyaçtan hariç lokasyonlar","Bu lokasyonlardaki stok kullanılabilir stok sayılmaz.","box",["KARANTİNA","HURDA","İADE-GİRİŞ","NUMUNE"]],
  ["Montaj hesabına girmeyen ambalajlar","Bu ambalaj kodları montaj hesabına dahil edilmez.","reel",["AM-0630","PL-0800","KS-0100"]],
  ["Kanban ile yönetilen malzemeler","MRP yerine kanban kartı ile tetiklenir.","layers",["HM-7030","HM-7031","DG-0100","DG-0120","DG-0140"]],
  ["Sipariş durumdan hariç ürün aileleri","Karar motoru ve sipariş durum ekranında gösterilmez.","note",["Hurda satışı","Hizmet kalemleri"]],
  ["Lot takipte izlenmeyen müşteriler","İç siparişler ve numuneler lot takibine girmez.","lot",["İç sipariş (stok)","Numune gönderimi"]]],
  seyrek:3,emniyet:1.2,geri:[],
  min:D.malzemeler().slice(0,12).map(x=>({kod:x.kod,ad:x.ad,ted:x.tedarikci,min:x.minsip,brm:x.brm,termin:x.termin})),
  log:[["planlama1","Seyrek tüketim eşiği 2 → 3 ay",2,"#2C74E0"],["planlama1","Hariç lokasyon eklendi: NUMUNE",6,"#0BA36B"],["planlama2","HM-2245 min sipariş 4.000 → 5.000 kg",11,"#E8890B"],["planlama1","Kanban'a eklendi: DG-0140",19,"#0BA36B"],["planlama1","MRP dışı grup kaldırıldı: Eski ambalaj",27,"#E23D36"]].map(([a,t,g,c])=>({a,t,g,c}))};
ayRoute("parametreler","Planlama parametreleri","MRP ve planlama hesaplarının kurallarını belirler; değişiklik bir sonraki hesaplamada (her saat) devreye girer ve kayıt altına alınır.",(h,m)=>{
  const plog=(t,c)=>{PRM.log.unshift({a:"planlama1",t,g:0,c});$("#pLog",h).innerHTML=logH()};
  const logH=()=>PRM.log.slice(0,9).map(x=>`<div class="it" style="--c:${x.c}"><b style="font-size:13px">${x.t}</b><div class="muted" style="font-size:12px">${x.g?BP.d(BP.addDays(T,-x.g)):"Şimdi"} · ${x.a}</div></div>`).join("");
  const tagH=i=>PRM.gr[i][3].map(t=>`<span class="tag">${BP.esc(t)}<button data-rm="${i}" data-t="${BP.esc(t)}" title="Kaldır">×</button></span>`).join("")+`<input class="tagin" placeholder="＋ Ekle" data-add="${i}">`;
  h.innerHTML=`<div class="g g3 mb">${PRM.gr.map(([t,d,ic],i)=>BP.card(t,`<div id="tg${i}">${tagH(i)}</div><div class="muted" style="font-size:12px;margin-top:8px">${d}</div>`,{ic,act:`<button class="btn" data-geri="${i}" style="${sbtn}">↶ Geri al</button>`})).join("")}</div>
   <div class="g g3 mb">${BP.card("Eşikler",`<div class="srow" style="display:block"><div style="display:flex;justify-content:space-between"><div class="t">Seyrek tüketim eşiği</div><b id="sV" style="color:var(--blue)">${PRM.seyrek} ay</b></div>
      <input type="range" class="rng" min="1" max="12" value="${PRM.seyrek}" id="sR"><div class="x">Son 12 ayda tüketim olan ay sayısı bu değerin altındaysa malzeme <b>Seyrek</b> sayılır; otomatik satınalma önerisine girmez, stok masasında "Yavaş dönen" olarak işaretlenir.</div></div>
     <div class="srow" style="display:block"><div style="display:flex;justify-content:space-between"><div class="t">Emniyet stoku çarpanı</div><b id="eV" style="color:var(--blue)">${n(PRM.emniyet,1)} ×</b></div>
      <input type="range" class="rng" min="5" max="25" value="${PRM.emniyet*10}" id="eR"><div class="x">Emniyet stoku = ortalama aylık tüketim × tedarik süresi (ay) × çarpan.</div></div>
     <div style="display:flex;gap:8px;margin-top:10px"><button class="btn pri" id="eK">${BP.ic("check")}Kaydet</button><button class="btn" id="eD">Varsayılana dön</button></div>`,{ic:"sliders",icc:"#E23D36"})}
    <div style="grid-column:span 2">${BP.card("Min sipariş ve termin listesi",`<div class="tw" style="max-height:400px"><table class="t" id="mT"><thead><tr><th class="l">Malzeme</th><th class="l">Ad</th><th class="l">Tedarikçi</th><th>Min sipariş</th><th class="l">Birim</th><th>Termin (gün)</th><th class="c">İşlem</th></tr></thead><tbody></tbody></table></div>`,{ic:"cal",np:1,sub:"✎ ile satırı düzenleyin · satınalma önerisi bu değerlere yuvarlanır",act:`<button class="btn" id="mY" style="${sbtn}">＋ Yeni satır</button>`})}</div></div>
   <div class="g g2 mb">${BP.card("Değişiklik kaydı",`<div class="tl" id="pLog">${logH()}</div>`,{ic:"clock",sub:"Son değişiklikler · kim, ne zaman"})}
    ${BP.card("Sabit kurallar",`<div class="muted" style="font-size:12.5px;margin-bottom:8px">Aşağıdaki kurallar hesaplama motoruna gömülüdür, bu ekrandan değiştirilemez:</div><ul style="margin:0;padding-left:18px;font-size:13px;line-height:1.9">
      <li><b>Net ihtiyaç</b> = Stok − Açık İE ihtiyacı − Açılacak İE ihtiyacı + Açık satınalma (SAS)</li><li><b>Kalan</b> = Sipariş − Sevk − Rezerve</li><li>Rezervasyon önce işletme sarf lokasyonundan, sonra üretim stoğundan; lot sırası <b>FIFO</b></li>
      <li>Termini geçen satırlar bir sonraki iş gününe değil, <b>bugüne</b> ihtiyaç olarak yazılır</li><li>Yarı mamul ihtiyacı ürün ağacından iki seviye açılır</li><li>Kur: Merkez Bankası döviz satış, günlük</li></ul>`,{ic:"lock",icc:"#516079"})}</div>`;
  const mt=()=>{$("#mT tbody",h).innerHTML=PRM.min.map((x,i)=>`<tr data-mi="${i}" class="${x.ed?"edt":""}"><td class="l code">${x.ed&&x.yeni?`<span contenteditable="true" data-f="kod">${x.kod}</span>`:x.kod}</td><td class="l" ${x.ed&&x.yeni?'contenteditable="true" data-f="ad"':""}>${BP.esc(x.ad)}</td><td class="l" ${x.ed?'contenteditable="true" data-f="ted"':""}>${BP.esc(x.ted)}</td><td ${x.ed?'contenteditable="true" data-f="min"':""}>${n(x.min)}</td><td class="l">${x.brm}</td><td ${x.ed?'contenteditable="true" data-f="termin"':""}>${x.termin}</td>
     <td class="c"><button class="btn" style="${sbtn}" data-me="${i}" title="${x.ed?"Kaydet":"Düzenle"}">${x.ed?"✓":"✎"}</button> <button class="btn dan" style="${sbtn}" data-md="${i}" title="Sil">🗑</button></td></tr>`).join("")};
  mt();
  h.addEventListener("keydown",e=>{const a=e.target.closest("[data-add]");if(a&&e.key==="Enter"){const v=a.value.trim();if(!v)return;const i=+a.dataset.add;if(PRM.gr[i][3].includes(v))return BP.toast("Zaten listede");PRM.gr[i][3].push(v);$("#tg"+i,h).innerHTML=tagH(i);$(`[data-add="${i}"]`,h).focus();plog(`${PRM.gr[i][0]}: eklendi ${v}`,"#0BA36B");BP.toast(`"${v}" eklendi`)}});
  h.addEventListener("click",e=>{let b;
    if(b=e.target.closest("[data-rm]")){const i=+b.dataset.rm,t=b.dataset.t;PRM.gr[i][3]=PRM.gr[i][3].filter(x=>x!==t);PRM.geri.push([i,t]);$("#tg"+i,h).innerHTML=tagH(i);plog(`${PRM.gr[i][0]}: kaldırıldı ${t}`,"#E23D36");BP.toast(`"${t}" kaldırıldı · geri almak için ↶ Geri al`);return}
    if(b=e.target.closest("[data-geri]")){const i=+b.dataset.geri;const k=PRM.geri.map(x=>x[0]).lastIndexOf(i);if(k<0)return BP.toast("Geri alınacak değişiklik yok");const [,t]=PRM.geri.splice(k,1)[0];PRM.gr[i][3].push(t);$("#tg"+i,h).innerHTML=tagH(i);plog(`${PRM.gr[i][0]}: geri alındı ${t}`,"#2C74E0");BP.toast(`Geri alındı: "${t}"`);return}
    if(b=e.target.closest("[data-me]")){const i=+b.dataset.me,x=PRM.min[i],tr=b.closest("tr");
      if(x.ed){$$("[data-f]",tr).forEach(c=>{const f=c.dataset.f,v=c.textContent.trim();if(f==="min"||f==="termin"){const z=parseInt(v.replace(/\./g,""));if(!isNaN(z))x[f]=z}else if(v)x[f]=v});x.ed=0;x.yeni=0;mt();plog(`${x.kod} min sipariş ${n(x.min)} ${x.brm} · termin ${x.termin} gün`,"#E8890B");BP.toast(x.kod+" kaydedildi")}
      else{x.ed=1;mt();const c=$(`tr[data-mi="${i}"] [contenteditable]`,h);c&&c.focus()}return}
    if(b=e.target.closest("[data-md]")){const x=PRM.min.splice(+b.dataset.md,1)[0];mt();plog(`Min sipariş satırı silindi: ${x.kod}`,"#E23D36");BP.toast(x.kod+" silindi");return}});
  $("#mY",h).onclick=()=>{PRM.min.unshift({kod:"HM-____",ad:"Yeni malzeme",ted:"Tedarikçi",min:0,brm:"kg",termin:14,ed:1,yeni:1});mt();$("#mT",h).closest(".tw").scrollTop=0;const c=$('tr[data-mi="0"] [contenteditable]',h);c&&c.focus()};
  $("#sR",h).oninput=e=>$("#sV",h).textContent=e.target.value+" ay";
  $("#eR",h).oninput=e=>$("#eV",h).textContent=n(e.target.value/10,1)+" ×";
  $("#eK",h).onclick=()=>{const s=+$("#sR",h).value,em=$("#eR",h).value/10;if(s!==PRM.seyrek)plog(`Seyrek tüketim eşiği ${PRM.seyrek} → ${s} ay`,"#2C74E0");if(em!==PRM.emniyet)plog(`Emniyet stoku çarpanı ${n(PRM.emniyet,1)} → ${n(em,1)}`,"#2C74E0");PRM.seyrek=s;PRM.emniyet=em;BP.toast("Eşikler kaydedildi · sonraki hesaplamada uygulanır")};
  $("#eD",h).onclick=()=>{$("#sR",h).value=3;$("#eR",h).value=12;$("#sV",h).textContent="3 ay";$("#eV",h).textContent=n(1.2,1)+" ×";PRM.seyrek=3;PRM.emniyet=1.2;plog("Eşikler varsayılana döndürüldü","#516079");BP.toast("Varsayılan değerler yüklendi")};
});

/* --- Hakkında */
ayRoute("hakkinda","Hakkında","Sürüm bilgisi ve son değişiklikler.",h=>{
  const CL=[["4.6","Stok Masası: ürün bazında aksiyon (satışa yönlendir / hurda / kullanılacak) ve FIFO denetimi","Lot Takip: lot bekleme günü renklendirmesi, 30+ gün hızlı filtresi","Veri durumu ekranında elle yenileme",6],
   ["4.5","Hat Performansı: vardiya kırılımı","Planlama parametreleri: değişiklik kaydı ve geri alma","Kullanım istatistikleri: saat dağılımı",34],
   ["4.4","Koyu tema ve sistem temasını izleme","Mobil menü düzeltmesi","Sipariş Durum: Excel aktarımında süzgeçler korunuyor",71],
   ["4.3","Karar Motoru · Sipariş Durum ekranı","Ambalaj Karşılaştırma ve Montaj Hesabı","Kanban kartları",118],
   ["4.2","Stok Analizi (maliyet raporu) portala eklendi","Öneri / hata bildirimi düğmesi",160]];
  h.innerHTML=`<div class="g g12 mb">${BP.card("PLANMERKEZ",`<div style="display:flex;gap:16px;align-items:center;margin-bottom:14px">${BP.LOGO(64)}<div><div style="font-weight:900;font-size:26px;letter-spacing:-.6px">PLAN<span style="color:var(--red)">MERKEZ</span> 4.6</div><div class="muted" style="font-weight:700;letter-spacing:2px;font-size:11px">HER ADIM PLANLI.</div></div></div>
     <dl class="kv"><dt>Sürüm</dt><dd>4.6.2 · demo</dd><dt>Derleme</dt><dd>${BP.d(BP.addDays(T,-6))} 18:42</dd><dt>Ortam</dt><dd>${BP.badge("Demo · temsili veri","o")}</dd><dt>Veri kaynakları</dt><dd>ERP · BI · MES · APS</dd><dt>Tarayıcı</dt><dd>Edge / Chrome (güncel)</dd><dt>Destek</dt><dd>Planlama ekibi · Öneri düğmesi</dd></dl>
     <div class="muted" style="font-size:12px;margin-top:14px">Bu demo sürümdeki tüm sipariş, müşteri, stok ve üretim verileri rastgele üretilmiştir; gerçek bir işletmeye ait değildir.</div>`,{ic:"info"})}
   ${BP.card("Son değişiklikler",`<div class="tl">${CL.map(([v,...r])=>{const g=r.pop();return `<div class="it" style="--c:${v==="4.6"?"var(--red)":"var(--blue)"}"><div style="display:flex;gap:8px;align-items:center"><b style="font-size:14px">Sürüm ${v}</b>${v==="4.6"?BP.badge("Güncel","g"):""}<span class="muted" style="font-size:12px">${BP.d(BP.addDays(T,-g))}</span></div><ul style="margin:4px 0 0;padding-left:18px;font-size:13px;color:var(--textDim)">${r.map(x=>`<li>${x}</li>`).join("")}</ul></div>`}).join("")}</div>`,{ic:"note",sub:"Değişiklik günlüğü"})}</div>`;
});

/* --- Kılavuz */
ayRoute("kilavuz","Kullanıcı kılavuzu","Her modülün ne işe yaradığını ve hangi ekranlardan oluştuğunu özetler; bağlantılar ilgili sayfayı açar.",h=>{
  const MOD=[["Ana Dashboard","home","#2C74E0","Dört sitenin ciro, sipariş, üretim ve kritik durumlarını tek ekranda gösterir.",["Kutulara tıklayınca arkasındaki sipariş satırları açılır","Site karnesi: termin uyumu, hazır oranı, geciken satır","Özel stoklar: karantina, rework, hurda tutarları"],[["Ana Dashboard","#/"]]],
   ["MRP","mrp","#7B4FE0","Malzeme ve ambalaj ihtiyacını açık / açılacak iş emirlerinden hesaplar, net ihtiyacı ve satınalma önerisini çıkarır.",["Net = Stok − Açık İE − Açılacak İE + SAS","Sökük ve ambalaj karşılaştırma ile ambalaj ihtiyacı","Kanban ile yönetilen sarf malzemeleri"],[["MRP Durum","#/mrp-durum"],["Malzeme & Ambalaj İhtiyaç","#/ihtiyac-plani"],["İş Emri / Hat","#/ie-hat"],["Sökük","#/montaj"],["Kanban","#/kanban"],["Satınalma","#/satinalma"],["Sipariş Durum","#/siparis-durum"]]],
   ["Planlama","plan","#0BA36B","Site bazında siparişleri, rezervleri, hat performansını ve üretim sırasını izler.",["Sipariş / stok bazlı rezerv ile sevke hazırlık","Hat performansı ve duruş nedenleri (MES)","Kapatılacak iş emirleri ve satış yönlendirme"],[["Site A Plan","#/site-ozet?s=A"],["Sipariş Bazlı Rezerv","#/plan?s=A"],["Hat Performansı","#/hat-performans?s=A"],["Sıra Uyumu","#/sira-uyumu?s=A"],["Günlük Üretim & Duruş","#/gunluk-uretim"]]],
   ["Lot Takip","lot","#E8890B","Sipariş satırı → iş emri → stoğa alınan lot zincirini izler, lotun kaç gündür beklediğini gösterir.",["Kalan = Sipariş − Sevk − Rezerve","30+ gün bekleyen ve termini geçen hızlı filtreleri","Karta tıkla: iş emirleri; iş emrine tıkla: lotlar"],[["Lot Takip","#/lot-takip"]]],
   ["Stok Analizi","chart","#DB2777","Stoğun maliyet karşılığını ve yaşını gösterir; Stok Masası ile azaltma aksiyonları yönetilir.",["Kategori ve site bazında 12 aylık maliyet eğilimi","Yaş bantları, öneri kategorileri, FIFO denetimi","Ürün bazında aksiyon: satış, hurda, kullanım"],[["Stok Analizi","#/stok-analizi"],["Stok Masası","#/stok-masasi"]]],
   ["Ayarlar","cog","#516079","Kişisel tercihler, güvenlik, kullanıcı yönetimi, veri durumu ve planlama parametreleri.",["Tema, tablo sıklığı, açılış sayfası","Veri kaynaklarının son üretim saati ve elle yenileme","MRP kuralları ve min sipariş / termin listesi"],[["Görünüm","#/ayarlar/gorunum"],["Veri durumu","#/ayarlar/veri"],["Parametreler","#/ayarlar/parametreler"],["Öneriler","#/ayarlar/oneriler"]]]];
  h.innerHTML=`<div class="g g3 mb">${MOD.map(([t,ic,c,ne,li,lk])=>`<div class="gmod" data-fade><div class="ai" style="background:${c}1c;color:${c}">${BP.ic(ic)}</div><div style="min-width:0"><h4>${t}</h4><div class="ne"><b class="muted" style="font-size:11px;letter-spacing:.6px">NE İŞE YARAR · </b>${ne}</div><ul>${li.map(x=>`<li>${x}</li>`).join("")}</ul><div class="lks">${lk.map(([l,u])=>`<a href="${u}">${l} →</a>`).join("")}</div></div></div>`).join("")}</div>
   <div class="g g3 mb">${BP.card("Tablolar",`<ul style="margin:0;padding-left:18px;font-size:13px;line-height:1.85"><li>Başlığa tıkla: sırala (▲▼)</li><li>Başlık altındaki kutu: süz — <span class="mono">&gt;5</span>, <span class="mono">&lt;10</span>, <span class="mono">2..8</span> veya metin</li><li>Sarı hücreler not alanıdır, yazdığınız saklanır</li><li>Satıra tıkla: sağdan detay paneli açılır, <b>Esc</b> kapatır</li></ul>`,{ic:"layers"})}
    ${BP.card("Renkler",`<div style="display:grid;gap:8px;font-size:13px">${[["var(--green)","Normal / güncel / hedefte"],["var(--orange)","Dikkat — eşiğe yaklaşıyor"],["var(--red)","Kritik — termin geçti, hata, 30+ gün"],["var(--blue)","Bilgi / rezerve / seçili"],["var(--violet)","Durum etiketi (yayınlandı, yönetici)"]].map(([c,t])=>`<div style="display:flex;gap:9px;align-items:center"><span class="dot" style="background:${c};width:11px;height:11px"></span>${t}</div>`).join("")}</div>`,{ic:"eye"})}
    ${BP.card("Veri ve güncellik",`<div style="font-size:13px;line-height:1.7">Veriler her sabah 07:00'de ve gün içinde saatlik yenilenir. Üst çubuktaki yeşil rozet son veri saatini gösterir; kaynak bazında ayrıntı <a href="#/ayarlar/veri">Veri durumu</a> sayfasındadır. Sorun ya da istek için üst çubuktaki <b>Öneri</b> düğmesini kullanın.</div>`,{ic:"db"})}</div>`;
});
})();
