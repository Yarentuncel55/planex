/* Ana Dashboard + Site Genel Bakış (temsili veri) */
(function(){
const {D,n,$,$$}=BP;

/* sipariş listesi tablosu (çekmecelerde ortak) */
BP.sipTablo = (host,rows,extra={})=>BP.table(host,{rows,limit:300,maxh:extra.maxh||620,onRow:extra.onRow,cols:[
  {k:"no",t:"Sipariş",a:"l",cls:()=>"code"},{k:"mus",t:"Müşteri",a:"l"},{k:"urun",t:"Ürün",a:"l"},
  {k:"mt",t:"Sipariş (m)"},{k:"kalan",t:"Kalan (m)"},{k:"hazir",t:"Hazır %",f:v=>`<div class="cellbar">${BP.pct(v)} ${BP.mini(v)}</div>`},
  {k:"termin",t:"Termin",a:"c",f:v=>BP.d(v),sv:r=>+r.termin,fv:r=>BP.d(r.termin),cls:(v,r)=>v<BP.today&&r.kalan>0?"neg":""},
  {k:"ie",t:"İş Emri",a:"l",f:v=>v||BP.badge("İE yok","r")},{k:"durum",t:"Durum",a:"l",f:v=>BP.badge(v,v==="Normal"?"g":v==="Termin Geçti"?"r":"o")}]});
BP.sipDrawer = (title,rows,sub)=>BP.drawer(title,sub||(n(rows.length)+" satır · temsili veri"),`<div id="dt"></div>`,el=>BP.sipTablo($("#dt",el),rows));

/* ====================================================== ANA DASHBOARD */
BP.route("/",{title:"Ana Dashboard",crumb:"Ana Dashboard",render(m){
  const T=BP.today, r=BP.rng("ana"+T.getMonth());
  const sites=D.SITES.map(s=>{const rows=D.siparisler(s);const rr=BP.rng("k"+s);
    const ciro={A:68.4,B:41.7,C:22.9,D:14.6}[s]*rr.f(.9,1.1), onceki={A:63.1,B:44.2,C:20.3,D:12.9}[s];
    const ton={A:1240,B:1610,C:212,D:540}[s]*rr.f(.92,1.06);
    const geciken=rows.filter(x=>x.durum==="Termin Geçti");
    const uyum=rr.f(78,96), hazir=rows.reduce((a,x)=>a+x.hazir,0)/rows.length;
    const karne=uyum>87?["İyi","g"]:uyum>80?["Dikkat","o"]:["Kritik","r"];
    return {s,ciro,onceki,ton,uyum,hazir,geciken:geciken.length,acik:rows.length,karne,rows}});
  const topCiro=sites.reduce((a,x)=>a+x.ciro,0), topTon=sites.reduce((a,x)=>a+x.ton,0);
  const gunler=[];for(let i=24;i>=0;i--){const d=BP.addDays(T,-i);if(d.getDay()!==0)gunler.push(d)}
  const gunluk=D.SITES.map(s=>({n:s,c:D.SITE_RENK[s],data:gunler.map(d=>{const q=BP.rng(s+d.getDate()+d.getMonth());return Math.round({A:62,B:78,C:10,D:26}[s]*q.f(.7,1.25))})}));
  m.innerHTML=BP.ph("Planlama Kontrol Merkezi","Tüm sitelerin ciro, sipariş, üretim ve kritik durumları tek ekranda; tek veya çok tesisli yapıya uyumlu. Kutulara, çubuklara ve satırlara tıklayınca arkasındaki kayıtlar açılır.",
    BP.seg([["genel","Genel"],["ozel","Özel stoklar"]],"genel","tab")+`<select class="sel"><option>${BP.ayAd(T)} (bu ay)</option><option>${BP.ayAd(BP.addDays(T,-31))}</option><option>Son 3 ay yan yana</option></select>`)+
  `<div class="card mb" data-fade><div class="bd" style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;padding:10px 14px"><b style="font-size:11px;letter-spacing:.7px;color:var(--textMute)">VERİ GÜVENİ</b>
    ${[["ERP · Sipariş & stok","canlı","g"],["BI · İhtiyaç raporu","canlı","g"],["MES · Duruş","canlı","g"],["ERP · İş emri tahsis","canlı","g"],["Satınalma (SAS)","canlı","g"],["Kur","canlı","g"]].map(([a,b,k])=>`<span class="bdg ${k}"><span class="dot" style="background:${k==="g"?"var(--green)":"var(--orange)"}"></span>${a} · ${b}</span>`).join("")}
    <span class="muted" style="margin-left:auto;font-size:12px">Kaynak sistemlerden anlık akar · her an güncel</span></div></div>
  <div id="pGenel">
  <div class="g g5 mb">
   ${BP.kpi({l:"Güncel ciro",v:topCiro,d:1,pre:"₺",u:"M",c:"var(--blue)",hero:1,s:`Ayın 1'inden bugüne · <b>▲ %${n(6.8,1)}</b> geçen aya göre`,act:"ciro",id:"kCiro"})}
   ${BP.kpi({l:"Hazır siparişler",v:topCiro*.31,d:1,pre:"₺",u:"M",c:"var(--green)",s:`<b>${n(184)}</b> satır sevke hazır (rezerve tamam)`,act:"hazir"})}
   ${BP.kpi({l:"Bu ay sevk edilebilir",v:topCiro*.52,d:1,pre:"₺",u:"M",c:"var(--violet)",s:"Hazır + ay sonuna kadar üretilecek"})}
   ${BP.kpi({l:"Üretim (ay içi)",v:topTon,u:"ton",c:"var(--orange)",s:`Toplam ton · <b class="dn">▼ %${n(1.4,1)}</b> hedefin altında`})}
   ${BP.kpi({l:"Termini geçen",v:sites.reduce((a,x)=>a+x.geciken,0),u:"satır",c:"var(--red)",s:"Kalanı olan ve termini geçmiş satırlar",act:"gecik"})}
  </div>
  <div class="g g21 mb">
   ${BP.card("Site karnesi",`<div id="karne"></div>`,{ic:"target",sub:"Termin uyumu, hazır oranı ve gecikmeler — satıra tıkla: sitenin Genel Bakış'ı",np:1,id:"cKarne"})}
   ${BP.card("Site bazında ciro",BP.bars({w:520,h:268,labels:sites.map(x=>x.s),series:[{n:"Geçen ay",c:"#B7C6DD",data:sites.map(x=>x.onceki)},{n:"Bu ay",c:"#2C74E0",data:sites.map(x=>x.ciro)}],vals:1,vf:v=>n(v,1),yf:v=>n(v)})+BP.legend([["Geçen ay","#B7C6DD"],["Bu ay","#2C74E0"]]),{ic:"coin",sub:"Milyon ₺ · kardeş şirket hariç"})}
  </div>
  <div class="g g32 mb">
   ${BP.card("Günlük üretim · site bazında",BP.bars({w:820,h:280,labels:gunler.map(BP.dk),series:gunluk,stacked:1,yf:v=>n(v)})+BP.legend(D.SITES.map(s=>[s,D.SITE_RENK[s]])),{ic:"factory",sub:"Toplam ton · pazar hariç son 25 gün",id:"cGunluk"})}
   ${BP.card("Hat doluluğu · en yüklü hatlar",`<div id="hatlar"></div>`,{ic:"layers",sub:"İş listesi / günlük kapasite",act:`<a class="btn" href="#/hat-performans?s=A">Hat Performansı →</a>`})}
  </div></div>
  <div id="pOzel" style="display:none"></div>`;
  BP.table($("#karne",m),{rows:sites,filters:false,info:false,h:false,onRow:x=>BP.go("#/site-ozet?s="+x.s),cols:[
    {k:"s",t:"Site",a:"l",f:(v)=>`<span class="dot" style="background:${D.SITE_RENK[v]};margin-right:8px"></span><b>${v}</b> <span class="muted">${D.SITE_AD[v]}</span>`},
    {k:"ciro",t:"Ciro (₺M)",f:v=>n(v,1)},{k:"ton",t:"Üretim (ton)"},{k:"acik",t:"Açık satır"},
    {k:"uyum",t:"Termin uyumu",f:v=>`<div class="cellbar">${BP.pct(v)} ${BP.mini(v)}</div>`},{k:"hazir",t:"Hazır %",f:v=>BP.pct(v)},
    {k:"geciken",t:"Termini geçen",cls:v=>v>10?"neg":""},{k:"karne",t:"Karne",a:"c",f:v=>BP.badge(v[0],v[1]),sv:r=>r.uyum}]});
  const hl=D.SITES.flatMap(s=>D.hatVeri(s).map(h=>({...h,s}))).sort((a,b)=>b.doluluk-a.doluluk).slice(0,9);
  $("#hatlar",m).innerHTML=BP.hbars(hl.map(h=>({l:`${h.hat} <span class="muted" style="font-weight:500">· ${h.s}</span>`,p:h.doluluk,v:BP.pct(h.doluluk),c:h.doluluk>92?"var(--red)":h.doluluk>80?"var(--orange)":"var(--green)"})),{lw:190});
  m.addEventListener("click",e=>{const k=e.target.closest("[data-act]");if(!k)return;const a=k.dataset.act;const all=D.tumSiparis();
    if(a==="gecik")BP.sipDrawer("Termini geçen satırlar",all.filter(x=>x.durum==="Termin Geçti"));
    if(a==="hazir")BP.sipDrawer("Sevke hazır siparişler",all.filter(x=>x.hazir>=100));
    if(a==="ciro")BP.drawer("Ciro kırılımı","Site ve ürün ailesi bazında · temsili",BP.bars({w:680,h:300,labels:sites.map(x=>x.s),series:[{n:"Ciro",c:"#2C74E0",data:sites.map(x=>x.ciro)}],vals:1,vf:v=>"₺"+n(v,1)+"M"}))});
  BP.onSeg(m,"tab",v=>{$("#pGenel",m).style.display=v==="genel"?"":"none";const o=$("#pOzel",m);o.style.display=v==="ozel"?"":"none";if(v==="ozel"&&!o.innerHTML)ozel(o)});
  function ozel(o){const kat=[["Karantina","var(--red)",4.8],["Uygunsuz","var(--orange)",2.1],["Rework","var(--violet)",3.6],["Hurda","#64748B",.9],["Şartlı kabul","var(--cyan)",1.7]];
    const lab=[];for(let i=29;i>=0;i--)lab.push(BP.dk(BP.addDays(T,-i)));
    o.innerHTML=`<div class="g g5 mb">${kat.map(([l,c,v])=>BP.kpi({l,v,d:1,pre:"₺",u:"M",c,s:`${BP.rng(l).int(12,90)} lot · ort. ${BP.rng(l+1).int(6,40)} gün`})).join("")}</div>`+
     BP.card("Özel stok tutarı · günlük",BP.line({w:1200,h:260,labels:lab,series:kat.map(([l,c,v])=>{const q=BP.rng("oz"+l);let x=v*.8;return {n:l,c,data:lab.map(()=>x=Math.max(.2,x+q.f(-.25,.3)))}}),yf:v=>"₺"+n(v,1)+"M",vf:v=>"₺"+n(v,2)+"M"})+BP.legend(kat.map(([l,c])=>[l,c])),{ic:"alert",sub:"Karantina, uygunsuz, rework, hurda ve şartlı kabul lokasyonları"});BP.animate(o)}
}});

/* ====================================================== SİTE GENEL BAKIŞ */
BP.route("/site-ozet",{title:q=>(q.s||"A")+" Plan",crumb:q=>"Planlama › "+(q.s||"A")+" Plan",render(m,q){
  const s=q.s||"A", rows=D.siparisler(s), r=BP.rng("oz"+s), T=BP.today;
  const kalanTon=rows.reduce((a,x)=>a+x.ton*x.kalan/x.mt,0), gec=rows.filter(x=>x.durum==="Termin Geçti"), ieYok=rows.filter(x=>!x.ie);
  const hazirRows=rows.filter(x=>x.hazir>=100), uyum=r.f(72,93);
  const aylar=[];for(let i=5;i>=0;i--){const d=new Date(T.getFullYear(),T.getMonth()-i,1);aylar.push(BP.AYK[d.getMonth()]+" "+String(d.getFullYear()).slice(2))}
  const u=aylar.map(()=>{const a=r.f(45,75),b=r.f(10,30);return [a,b,100-a-b]});
  const sub=[["Sipariş Bazlı Rezerv","plan","box"],["Stok Bazlı Rezerv","stok-rezerv","layers"],["Hat Performansı","hat-performans","chart"],["Üretim & Sıra Uyumu","sira-uyumu","flow"],["Kapatılacak İş Emirleri","kapatilacak-ie","check"],["Satış Yönlendirme","aile-yonlendirme","trend"]];
  const flt=["Termini geçen","Tarih","Kalan eksik","Yıl","Ay","Mamul / ara ürün","Ürün ailesi","Müşteri","Koordinatör","Durum","İş emri"];
  m.innerHTML=BP.ph(`${s} Plan · Genel Bakış`,`${D.SITE_AD[s]} — içerideki siparişler, termin performansı, hazır oranı ve bekleyen (rework / karantina) ürünler.`,BP.siteSeg(s,"#/site-ozet"))+
   BP.links(sub.map(([l,p,ic])=>[l,`#/${p}?s=${s}`,ic]))+
   `<div class="card mb" data-fade><div class="bd" style="display:flex;gap:10px;flex-wrap:wrap;align-items:flex-end">${flt.map((f,i)=>`<label class="fld"><span>${f}</span><select class="sel" ${f==="Müşteri"?'id="fMus"':""} style="min-width:${i<2?170:118}px">${i===0?"<option>Plan sevk tarihi geçmiş</option><option>Söz verilen üretim haftası</option>":i===1?"<option>Söz verilen üretim</option><option>Planlı sevk</option>":f==="Müşteri"?`<option value="">Tümü</option>${[...new Set(rows.map(x=>x.mus))].sort().map(x=>`<option>${x}</option>`).join("")}`:"<option>Tümü</option>"}</select></label>`).join("")}<button class="btn" style="margin-left:auto">Sıfırla</button><span class="muted" style="font-size:12px">${n(rows.length)} satır · ${n(new Set(rows.map(x=>x.no.split("/")[0])).size)} sipariş</span></div></div>
   <div class="g g4 mb">
    ${BP.kpi({l:"İçerideki sipariş",v:kalanTon,u:"ton kalan",hero:1,s:`<b>${n(rows.length)}</b> satır · <b>${n(new Set(rows.map(x=>x.mus)).size)}</b> müşteri · toplam ${n(rows.reduce((a,x)=>a+x.ton,0))} ton`,act:"tum",id:"kIcer"})}
    ${BP.kpi({l:"Termini geçen",v:gec.reduce((a,x)=>a+x.ton*x.kalan/x.mt,0),d:1,u:"ton kalan",c:"var(--red)",s:`<b>${gec.length}</b> satır · ort. gecikme <b>${r.int(4,12)} gün</b> · en uzun ${r.int(20,45)} gün`,act:"gec"})}
    ${BP.kpi({l:"Termine uyum",v:uyum,d:0,pre:"%",u:"son 3 ay",c:"var(--green)",ring:uyum,s:`Erken <b>%${n(r.f(8,22),0)}</b> · gecikmeli <b>%${n(r.f(8,20),0)}</b>`,act:"uyum"})}
    ${BP.kpi({l:"Hazır oranı",v:rows.reduce((a,x)=>a+x.hazir,0)/rows.length,pre:"%",u:"bugün + termini geçen",c:"var(--violet)",ring:rows.reduce((a,x)=>a+x.hazir,0)/rows.length,s:`<b>${hazirRows.length}</b> satır %100 hazır`,act:"hazir"})}
    ${BP.kpi({l:"Hazır / kalan ton",v:kalanTon*.38,u:"ton hazır",c:"var(--blue)",s:`Kalan <b>${n(kalanTon*.62)}</b> ton üretimde / planda`})}
    ${BP.kpi({l:"İş emri yok",v:ieYok.reduce((a,x)=>a+x.ton,0),d:1,u:"ton",c:"var(--orange)",s:`<b>${ieYok.length}</b> satır için iş emri açılmamış`,act:"ieyok"})}
    ${BP.kpi({l:"Bekleyen stok",v:r.int(40,190),u:"lot",c:"var(--pink)",s:`Rework <b>${r.int(10,60)}</b> · karantina <b>${r.int(5,40)}</b> · şartlı kabul <b>${r.int(2,20)}</b>`,act:"bek"})}
    ${BP.kpi({l:"Bu hafta sevk planı",v:kalanTon*r.f(.35,.6),d:kalanTon<20?1:0,u:"ton",c:"var(--cyan)",s:`Hafta ${BP.week(T)} · <b>${r.int(20,70)}</b> sipariş`})}
   </div>
   <div class="g g2 mb">
    ${BP.card("Termine uyum",BP.bars({w:640,h:260,labels:aylar,series:[{n:"Uyumlu",c:"#0BA36B",data:u.map(x=>x[0])},{n:"Erken üretim",c:"#2C74E0",data:u.map(x=>x[1])},{n:"Gecikmeli",c:"#E8890B",data:u.map(x=>x[2])}],max:100,vals:1,vf:v=>"%"+n(v),yf:v=>"%"+n(v)})+BP.legend([["Uyumlu","#0BA36B"],["Erken üretim","#2C74E0"],["Gecikmeli + geciken","#E8890B"]]),{ic:"target",icc:"#0BA36B",sub:"Satır %100 hazır olduğu gün, söz verilen üretim haftasına göre",id:"cUyum"})}
    ${BP.card("Sipariş durum dağılımı",`<div id="dagilim"></div>`,{ic:"chart",sub:"Bu ay + termini geçen · kalan tona göre",np:1})}
   </div>
   ${BP.card("Bekleyen ürünler",`<div id="bekleyen"></div>`,{ic:"alert",icc:"#DB2777",sub:"Rework / karantina / şartlı kabul lokasyonlarındaki lotlar — not yazılabilir",np:1})}`;
  const grp=[["Normal","var(--green)"],["İş Emri Yok","var(--orange)"],["Termin Geçti","var(--red)"]].map(([k,c])=>{const x=rows.filter(y=>y.durum===k);return {k,c,satir:x.length,eksik:x.reduce((a,y)=>a+y.kalan,0),ton:x.reduce((a,y)=>a+y.ton*y.kalan/y.mt,0)}});
  const tt=grp.reduce((a,x)=>a+x.ton,0);
  $("#dagilim",m).innerHTML=`<div style="padding:14px 16px 4px"><div style="display:flex;height:14px;border-radius:99px;overflow:hidden">${grp.map(g=>`<i style="width:${g.ton/tt*100}%;background:${g.c}" data-grow="x"></i>`).join("")}</div></div><div id="dgT"></div>`;
  BP.table($("#dgT",m),{rows:grp,filters:false,info:false,h:false,onRow:g=>BP.sipDrawer(g.k,rows.filter(x=>x.durum===g.k)),cols:[{k:"k",t:"Durum",a:"l",f:(v,g)=>`<span class="dot" style="background:${g.c};margin-right:8px"></span>${v}`},{k:"satir",t:"Satır"},{k:"eksik",t:"Eksik (m)"},{k:"ton",t:"Kalan ton",d:1},{k:"ton",t:"Pay",f:v=>BP.pct(v/tt*100)}],
    foot:(c,rs,i)=>i===0?"Toplam":c.t==="Satır"?n(rs.reduce((a,x)=>a+x.satir,0)):c.t==="Kalan ton"?n(tt,1):""});
  const bk=Array.from({length:18},(_,i)=>{const q=BP.rng("bk"+s+i);const o=q.pick(rows);return {lot:"L"+q.int(240000,259999),urun:o.urun,lok:q.pick(["Rework","Karantina","Şartlı kabul","Rework"]),gun:q.int(2,64),kod:q.pick(["Ölçü dışı","Yalıtım direnci","Görsel hata","Baskı hatası","Çap sapması"]),mus:o.mus,no:o.no,mt:q.pick([500,1000,2000,3000]),sevk:BP.addDays(T,q.int(-5,25))}});
  BP.table($("#bekleyen",m),{rows:bk,sort:"gun",maxh:420,cols:[{k:"lot",t:"Lot",a:"l",cls:()=>"code"},{k:"urun",t:"Ürün",a:"l"},{k:"lok",t:"Lokasyon",a:"l",f:v=>BP.badge(v,v==="Karantina"?"r":v==="Rework"?"v":"o")},{k:"gun",t:"Bekleme (gün)",cls:v=>v>30?"neg":""},{k:"kod",t:"Kontrol kodu",a:"l"},{k:"mus",t:"Müşteri",a:"l"},{k:"no",t:"Sipariş",a:"l"},{k:"mt",t:"Miktar"},{k:"sevk",t:"Planlı sevk",a:"c",f:BP.d,sv:r=>+r.sevk},{k:"lot",t:"Not",a:"l",nf:1,cls:()=>"note",f:v=>BP.noteCell("bek:"+v)}]});
  $("#fMus",m).onchange=e=>{const v=e.target.value;BP.toast(v?v+" filtrelendi":"Filtre temizlendi")};
  m.addEventListener("click",e=>{const k=e.target.closest("[data-act]");if(!k)return;const a=k.dataset.act;
    if(a==="tum")BP.sipDrawer(`${s} · içerideki siparişler`,rows);if(a==="gec")BP.sipDrawer("Termini geçen",gec);if(a==="ieyok")BP.sipDrawer("İş emri açılmamış",ieYok);if(a==="hazir")BP.sipDrawer("%100 hazır",hazirRows);
    if(a==="uyum")BP.drawer("Termine uyum · haftalık","Söz verilen üretim haftası ile %100 hazır olunan gün karşılaştırması",BP.line({w:680,h:260,labels:Array.from({length:12},(_,i)=>"H"+(BP.week(T)-11+i+52)%52||52),series:[{n:"Uyum",c:"#0BA36B",area:1,data:Array.from({length:12},()=>r.f(65,95))}],min:0,max:100,yf:v=>"%"+n(v),vf:v=>"%"+n(v,1)}));
    if(a==="bek")$("#bekleyen",m).scrollIntoView({behavior:"smooth"})});
}});
})();
