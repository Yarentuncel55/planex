/* PLANEX demo — çekirdek: yönlendirme, menü, bileşenler, sahte veri.
   Bu dosyadaki TÜM veriler rastgele üretilmiş temsili verilerdir. */
(function(){
"use strict";
const BP = window.BP = {routes:{}, pages:[]};

/* ------------------------------------------------ saat (tur kaydında sanal) */
BP.rec = /[?&#]kayit\b/.test(location.href);
BP._vt = 0;
BP.now = () => BP.rec ? BP._vt : performance.now();
BP.today = BP.rec ? new Date(2027,0,12,9,40) : new Date();

/* ------------------------------------------------ yardımcılar */
const $ = BP.$ = (s,r=document)=>r.querySelector(s);
const $$ = BP.$$ = (s,r=document)=>[...r.querySelectorAll(s)];
BP.esc = s => String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const nf = {}; const fmtN = (d)=> nf[d] || (nf[d]=new Intl.NumberFormat("tr-TR",{minimumFractionDigits:d,maximumFractionDigits:d}));
BP.n = (x,d=0)=> (x==null||isNaN(x))?"–":fmtN(d).format(x);
BP.sn = (x,d=0)=> (x>0?"+":"")+BP.n(x,d);
BP.pct = (x,d=0)=> "%"+BP.n(x,d);
BP.money = (x,cur="₺")=> cur+" "+(Math.abs(x)>=1e6?BP.n(x/1e6,1)+" M":BP.n(x));
const AYLAR = BP.AYLAR = ["Ocak","Şubat","Mart","Nisan","Mayıs","Haziran","Temmuz","Ağustos","Eylül","Ekim","Kasım","Aralık"];
const AYK = BP.AYK = ["Oca","Şub","Mar","Nis","May","Haz","Tem","Ağu","Eyl","Eki","Kas","Ara"];
BP.addDays = (d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
BP.d = d => String(d.getDate()).padStart(2,"0")+"."+String(d.getMonth()+1).padStart(2,"0")+"."+d.getFullYear();
BP.dk = d => String(d.getDate()).padStart(2,"0")+"."+String(d.getMonth()+1).padStart(2,"0");
BP.ayAd = (d)=> AYLAR[d.getMonth()]+" "+d.getFullYear();
BP.week = d => {const t=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()));const n=t.getUTCDay()||7;t.setUTCDate(t.getUTCDate()+4-n);const y=new Date(Date.UTC(t.getUTCFullYear(),0,1));return Math.ceil(((t-y)/864e5+1)/7)};
BP.daysBetween = (a,b)=>Math.round((b-a)/864e5);

/* deterministik rastgele */
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
BP.rng = (seed)=>{let s=typeof seed==="string"?[...seed].reduce((h,c)=>Math.imul(h^c.charCodeAt(0),16777619),2166136261):seed;const r=mulberry(s);
  r.int=(a,b)=>Math.floor(a+r()*(b-a+1)); r.pick=arr=>arr[Math.floor(r()*arr.length)]; r.f=(a,b)=>a+r()*(b-a); r.chance=p=>r()<p;
  r.shuffle=arr=>{const x=arr.slice();for(let i=x.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[x[i],x[j]]=[x[j],x[i]]}return x}; return r};

/* ------------------------------------------------ ikonlar */
const P = {
 home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
 mrp:'<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>',
 plan:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4M7 13h4M7 17h7"/>',
 lot:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>',
 chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
 cog:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
 menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
 refresh:'<path d="M21 12a9 9 0 1 1-2.6-6.4M21 4v5h-5"/>',
 bulb:'<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>',
 help:'<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
 moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
 dl:'<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
 truck:'<path d="M1 4h14v12H1zM15 9h4l3 3v4h-7"/><circle cx="5.5" cy="18.5" r="2"/><circle cx="18.5" cy="18.5" r="2"/>',
 brain:'<path d="M9 3a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V6a3 3 0 0 0-3-3zM15 3a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1"/>',
 box:'<path d="M21 8l-9-5-9 5v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
 reel:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v6M12 15v6M3 12h6M15 12h6"/>',
 alert:'<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
 cal:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
 factory:'<path d="M2 20V9l6 4V9l6 4V5h6v15z"/><path d="M6 17h2M11 17h2M16 17h2"/>',
 users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
 lock:'<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
 eye:'<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
 db:'<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.7-4 3-9 3s-9-1.3-9-3M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5"/>',
 sliders:'<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
 info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
 check:'<path d="M20 6L9 17l-5-5"/>',
 x:'<path d="M18 6L6 18M6 6l12 12"/>',
 clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
 layers:'<path d="M12 2l10 5-10 5L2 7z"/><path d="M2 17l10 5 10-5M2 12l10 5 10-5"/>',
 target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
 flow:'<circle cx="5" cy="6" r="3"/><circle cx="19" cy="6" r="3"/><circle cx="12" cy="18" r="3"/><path d="M7.5 7.5L10.5 16M16.5 7.5L13.5 16M8 6h8"/>',
 trend:'<path d="M23 6l-9.5 9.5-5-5L1 18"/><path d="M17 6h6v6"/>',
 play:'<path d="M6 4l14 8-14 8z"/>',
 note:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
 coin:'<circle cx="12" cy="12" r="9"/><path d="M15 9.5c-.5-1-1.6-1.5-3-1.5-1.7 0-3 .9-3 2s1.3 1.7 3 2 3 .9 3 2-1.3 2-3 2c-1.4 0-2.5-.5-3-1.5M12 6v2M12 16v2"/>'
};
BP.ic = (n,extra="")=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" ${extra}>${P[n]||P.info}</svg>`;
BP.LOGO = (sz=40)=>`<svg viewBox="0 0 64 64" width="${sz}" height="${sz}" class="lg" aria-label="PLANEX"><defs><linearGradient id="pg${sz}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#16294d"/><stop offset="1" stop-color="#0b1528"/></linearGradient></defs><rect width="64" height="64" rx="15" fill="url(#pg${sz})"/><line class="lb" x1="18" y1="18" x2="46" y2="46" stroke="#fff" stroke-opacity=".9" stroke-width="9" stroke-linecap="round" pathLength="1"/><line class="lb" x1="18" y1="46" x2="46" y2="18" stroke="#2C74E0" stroke-width="9" stroke-linecap="round" pathLength="1"/><circle class="ld" cx="32" cy="32" r="6.4" fill="#E23D36" stroke="#0f1d38" stroke-width="3"/></svg>`;

/* ------------------------------------------------ SAHTE VERİ */
const D = BP.D = {};
D.SITES = ["A","B","C","D"];
D.SITE_AD = {A:"Site A",B:"Site B",C:"Site C",D:"Site D"};
D.SITE_RENK = {A:"#E8890B",B:"#2C74E0",C:"#7B4FE0",D:"#0BA36B"};
D.HATLAR = {
 A:["Hat A1","Hat A2","Hat A3","Hat A4","Hat A5","Hat A6","Hat A7","Hat A8","Hat A9","Hat A10","Hat A11"],
 B:["Hat B1","Hat B2","Hat B3","Hat B4","Hat B5","Hat B6","Hat B7"],
 C:["Hat C1","Hat C2","Hat C3","Hat C4","Hat C5","Hat C6","Hat C7","Hat C8"],
 D:["Hat D1","Hat D2","Hat D3","Hat D4","Hat D5","Hat D6"]};
D.URUNLER = {
 A:["Ürün A-101","Ürün A-102","Ürün A-103","Ürün A-104","Ürün A-105","Ürün A-106","Ürün A-107","Ürün A-108","Ürün A-109","Ürün A-110","Ürün A-111","Ürün A-112","Ürün A-113"],
 B:["Ürün B-101","Ürün B-102","Ürün B-103","Ürün B-104","Ürün B-105","Ürün B-106","Ürün B-107","Ürün B-108","Ürün B-109"],
 C:["Ürün C-101","Ürün C-102","Ürün C-103","Ürün C-104","Ürün C-105","Ürün C-106","Ürün C-107","Ürün C-108","Ürün C-109"],
 D:["Ürün D-101","Ürün D-102","Ürün D-103","Ürün D-104","Ürün D-105"]};
D.MUSTERI = ["Müşteri 01","Müşteri 02","Müşteri 03","Müşteri 04","Müşteri 05","Müşteri 06","Müşteri 07","Müşteri 08","Müşteri 09","Müşteri 10","Müşteri 11","Müşteri 12","Müşteri 13","Müşteri 14","Müşteri 15","Müşteri 16","Müşteri 17","Müşteri 18"];
D.MALZEME = [
 ["HM-1021","Hammadde R-01","A","Hammadde","kg"],["HM-1022","Hammadde R-02","A","Hammadde","kg"],["HM-1034","Hammadde R-03","C","Hammadde","kg"],
 ["HM-1050","Hammadde R-04","C","Hammadde","kg"],["HM-1080","Hammadde R-05","A","Hammadde","kg"],["HM-2210","Karışım K-01","A","Hammadde","kg"],
 ["HM-2245","Karışım K-02","A","Hammadde","kg"],["HM-2260","Karışım K-03","A","Hammadde","kg"],["HM-3102","Karışım K-04","B","Hammadde","kg"],
 ["HM-3110","Karışım K-05","D","Hammadde","kg"],["HM-4010","Hammadde R-06","B","Hammadde","kg"],["HM-4022","Hammadde R-07","B","Hammadde","kg"],
 ["HM-5120","Sarf S-01","C","Hammadde","m"],["HM-5140","Sarf S-02","C","Hammadde","m"],["HM-6001","Hammadde R-08","C","Hammadde","kg"],
 ["HM-6020","Hammadde R-09","A","Hammadde","kg"],["HM-7010","Karışım K-06","A","Hammadde","kg"],["HM-7030","Katkı C-01","A","Hammadde","kg"],
 ["HM-7031","Katkı C-02","C","Hammadde","kg"],["HM-8001","Sarf S-03","D","Hammadde","m"],["HM-8010","Sarf S-04","D","Hammadde","kg"],
 ["YM-1100","Yarı mamul Y-01","A","Yarı mamul","m"],["YM-1104","Yarı mamul Y-02","A","Yarı mamul","m"],["YM-2110","Yarı mamul Y-03","B","Yarı mamul","m"],
 ["YM-3105","Yarı mamul Y-04","C","Yarı mamul","m"],["YM-3120","Yarı mamul Y-05","C","Yarı mamul","m"],["YM-4100","Yarı mamul Y-06","D","Yarı mamul","m"],
 ["DG-0100","Etiket Rulosu","A","Diğer","adet"],["DG-0120","Streç Film","B","Diğer","kg"],["DG-0140","Bağlama Şeridi","C","Diğer","adet"]];
D.AMBALAJ = [["AM-0630","Karton Ambalaj T-630","Sıfır"],["AM-0800","Karton Ambalaj T-800","Sıfır"],["AM-1000","Karton Ambalaj T-1000","Sıfır"],["AM-1250","Karton Ambalaj T-1250","Sıfır"],["AM-1400","Karton Ambalaj T-1400","Sıfır"],["AM-1600","Karton Ambalaj T-1600","Sıfır"],["AM-1800","Karton Ambalaj T-1800","Sıfır"],["AM2-1000","2. El Ambalaj T-1000","2. El"],["AM2-1250","2. El Ambalaj T-1250","2. El"],["PL-0800","Plastik Ambalaj T-800","Plastik"],["PL-1000","Plastik Ambalaj T-1000","Plastik"],["KS-0100","Koli Streç Film","Koli"]];
D.TEDARIKCI = ["Tedarikçi 01","Tedarikçi 02","Tedarikçi 03","Tedarikçi 04","Tedarikçi 05","Tedarikçi 06","Tedarikçi 07","Tedarikçi 08"];
D.KULLANICI = [["planlama1","Planlama Uzmanı","Yönetici"],["planlama2","Planlama Uzmanı","Standart"],["satinalma1","Satınalma Uzmanı","Standart"],["uretim.sef","Üretim Şefi","Standart"],["lojistik1","Lojistik Uzmanı","Standart"],["satis.ic","Yurt İçi Satış","Standart"],["satis.dis","Yurt Dışı Satış","Standart"],["kalite1","Kalite Mühendisi","Standart"],["yonetim","Fabrika Yönetimi","Standart"]];

/* üretilmiş veri: sipariş satırları (site bazında, deterministik) */
const _cache = {};
D.siparisler = (site)=>{
  if(_cache["sip"+site]) return _cache["sip"+site];
  const r = BP.rng("sip"+site), T=BP.today, out=[];
  const n = {A:96,B:64,C:78,D:22}[site];
  for(let i=0;i<n;i++){
    const urun=r.pick(D.URUNLER[site]); const mus=r.pick(D.MUSTERI);
    const mt = site==="C"? r.pick([500,1000,1500,2000,3000,5000]) : site==="D"? r.pick([1500,2000,3000,4500,6000]) : r.pick([500,1000,2000,3000,4000,6000,8000,10000]);
    const termin = BP.addDays(T, r.int(-9,50));
    const state = r();
    let sevk=0, rez=0;
    if(state<.18){sevk=mt*r.pick([.25,.5,.6])}
    if(state>.22) rez = Math.round(mt*r.pick([.2,.4,.6,.8,1,1,1])/100)*100;
    if(rez+sevk>mt) rez = mt-sevk;
    const kalan = Math.max(0,mt-sevk-rez);
    const ie = r.chance(.84)? "IE-"+(55000+r.int(100,980)+i*3) : "";
    const kg = mt * ({A:.42,B:.55,C:.09,D:1.6}[site]) * r.f(.6,1.6);
    const no = "*"+(126000+r.int(0,2999))+"/"+r.int(1,14)+"/1";
    out.push({no,mus,urun,site,mt,sevk,rez,kalan,termin,ie,ton:kg/1000,hazir:(sevk+rez)/mt*100,
      hat:r.pick(D.HATLAR[site]),hafta:BP.week(termin),ambalaj:r.pick(["T-800","T-1000","T-1250","T-1400","Koli"]),
      durum: !ie? "İş Emri Yok" : termin<T && kalan>0 ? "Termin Geçti" : "Normal", sira:r.int(1,9)});
  }
  return _cache["sip"+site]=out;
};
D.tumSiparis = ()=>D.SITES.flatMap(D.siparisler);
D.malzemeler = ()=>{
  if(_cache.malz) return _cache.malz;
  const r=BP.rng("malz");
  return _cache.malz = D.MALZEME.map(([kod,ad,site,grup,brm])=>{
    const scale = brm==="m"? r.int(8,60)*1000 : brm==="adet"? r.int(200,3000) : grup==="Yarı mamul"? r.int(5,40)*1000 : (kod.startsWith("HM-40")? r.int(80,180)*1000 : r.int(2,60)*1000);
    const acikIE = Math.round(scale*r.f(.35,.7)); const acilacak = Math.round(scale*r.f(.15,.5));
    const stok = Math.round(scale*r.f(.35,1.1)); const sas = r.chance(.6)? Math.round(scale*r.f(.1,.6)/100)*100 : 0;
    const talep = r.chance(.3)? Math.round(scale*r.f(.1,.3)/100)*100 : 0;
    const net = stok - acikIE - acilacak + sas;
    return {kod,ad,site,grup,brm,acikIE,acilacak,ihtiyac:acikIE+acilacak,stok,sas,talep,net,termin:r.pick([7,10,14,21,30,45]),minsip:Math.round(scale*r.f(.05,.2)/100)*100,
      ort:Math.round(scale*r.f(.25,.45)),frek:r.pick(["Her ay","Her ay","2 ayda bir","Seyrek"]),tedarikci:r.pick(D.TEDARIKCI)};
  });
};
D.ambalajlar = ()=>{
  if(_cache.mak) return _cache.mak;
  const r=BP.rng("mak");
  return _cache.mak = D.SITES.flatMap(site=>D.AMBALAJ.filter(()=>r.chance(.75)).map(([kod,ad,tip])=>{
    const ih = tip==="Koli"? r.int(800,4000) : r.int(20,260); const st=Math.round(ih*r.f(.3,1.3)); const sas=r.chance(.55)?Math.round(ih*r.f(.2,.6)):0;
    const acikIE=Math.round(ih*r.f(.4,.7));
    return {kod,ad,tip,site,brm:tip==="Koli"?"kg":"adet",acikIE,acilacak:ih-acikIE,ihtiyac:ih,stok:st,sas,talep:r.chance(.25)?Math.round(ih*.2):0,net:st-ih+sas,termin:r.pick([10,14,21]),minsip:r.pick([20,40,60]),ort:Math.round(ih*r.f(.5,.9)),frek:"Her ay",tedarikci:r.pick(D.TEDARIKCI.slice(3,5).concat(["Tedarikçi 08"]))};
  }));
};
D.hatVeri = (site, ay=0)=>{
  const r=BP.rng("hat"+site+ay);
  return D.HATLAR[site].map(h=>{
    const hedef = {A:r.int(40,180),B:r.int(60,220),C:r.int(15,60),D:r.int(30,90)}[site]*1000;
    const oran = r.f(.66,1.12); const calis = r.f(150,230); const durus = r.f(12,60);
    return {hat:h, hedef, uretim:Math.round(hedef*oran), oran:oran*100, calis, durus, doluluk:r.f(62,99), is:r.int(18,140), sira:r.f(62,98),
      kalan:r.int(2,16), ie:r.int(4,22), durusNeden:{"Kalıp / ölçü değişimi":r.f(10,40),"Malzeme bekleme":r.f(5,30),"Planlı bakım":r.f(5,25),"Arıza":r.f(3,22),"Kalite kontrol":r.f(2,10)}};
  });
};

/* ------------------------------------------------ animasyon (tur saatine bağlı) */
BP.anims = [];
BP.ease = x=>1-Math.pow(1-x,3);
BP.animate = (root=document)=>{
  const t0 = BP.now();
  $$("[data-count]",root).forEach((el,i)=>{const to=parseFloat(el.dataset.count),d=+(el.dataset.dec||0),pre=el.dataset.pre||"",suf=el.dataset.suf||"";
    BP.anims.push({t0:t0+Math.min(i*40,400),dur:900,f:p=>el.textContent=pre+BP.n(to*p,d)+suf})});
  $$("[data-grow]",root).forEach((el,i)=>{el.style.transformOrigin=el.dataset.grow==="x"?"left center":"center bottom";el.style.transformBox="fill-box";
    const ax=el.dataset.grow==="x"?"X":"Y";const dl=+(el.dataset.delay||0);
    el.style.transform=`scale${ax}(0)`;BP.anims.push({t0:t0+120+dl,dur:800,f:p=>el.style.transform=p>=1?"":`scale${ax}(${p})`})});
  $$("[data-dash]",root).forEach(el=>{const L=+el.dataset.len,v=+el.dataset.dash;BP.anims.push({t0:t0+150,dur:1000,f:p=>el.setAttribute("stroke-dasharray",(L*v*p)+" "+L)})});
  $$("[data-fade]",root).forEach((el,i)=>{el.style.opacity=0;BP.anims.push({t0:t0+80+i*45,dur:420,f:p=>{el.style.opacity=p;el.style.transform=p>=1?"":`translateY(${(1-p)*8}px)`}})});
};
BP.tick = ()=>{const t=BP.now();BP.anims=BP.anims.filter(a=>{const p=Math.max(0,Math.min(1,(t-a.t0)/a.dur));if(t>=a.t0)a.f(BP.ease(p));return p<1})};
if(!BP.rec){(function loop(){BP.tick();requestAnimationFrame(loop)})()}

/* ------------------------------------------------ bileşenler */
BP.kpi = o=>`<div class="kpi ${o.hero?"hero":""}" style="--c:${o.c||"var(--blue)"}" ${o.id?`id="${o.id}"`:""} ${o.act?`data-act="${o.act}"`:""} data-fade>
 <div class="l">${o.l}</div><div class="v">${o.raw?o.v:`<span data-count="${o.v}" data-dec="${o.d||0}" data-pre="${o.pre||""}">${(o.pre||"")+BP.n(o.v,o.d||0)}</span>`}${o.u?`<small>${o.u}</small>`:""}</div>
 ${o.s?`<div class="s">${o.s}</div>`:""}${o.ring!=null?`<div class="rg">${BP.ring(o.ring,o.rc||o.c)}</div>`:""}</div>`;
BP.card = (title,body,o={})=>`<div class="card ${o.cls||""}" ${o.id?`id="${o.id}"`:""} data-fade><div class="hd">${o.ic?`<div class="ic" style="${o.icc?`background:${o.icc}22;color:${o.icc}`:""}">${BP.ic(o.ic)}</div>`:""}<div><h3>${title}</h3>${o.sub?`<div class="hs">${o.sub}</div>`:""}</div>${o.act?`<div class="ha">${o.act}</div>`:""}</div><div class="bd ${o.np?"np":""}">${body}</div></div>`;
BP.badge = (t,k="n")=>`<span class="bdg ${k}">${t}</span>`;
BP.seg = (items,on,attr="seg",lite)=>`<div class="seg ${lite?"lite":""}" data-seg="${attr}">${items.map(x=>{const [v,l]=Array.isArray(x)?x:[x,x];return `<button data-v="${BP.esc(v)}" class="${v===on?"on":""}">${l}</button>`}).join("")}</div>`;
BP.onSeg = (root,attr,fn)=>{const s=$(`[data-seg="${attr}"]`,root);if(!s)return;s.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;$$("button",s).forEach(x=>x.classList.toggle("on",x===b));fn(b.dataset.v)})};
BP.mini = (p,c)=>`<div class="mini"><i style="width:${Math.max(0,Math.min(100,p))}%;background:${c||(p>=90?"var(--green)":p>=60?"var(--orange)":"var(--red)")}" data-grow="x"></i></div>`;
BP.ring = (p,c="var(--blue)",sz=54,sw=6,label)=>{const r=(sz-sw)/2,L=2*Math.PI*r;return `<svg width="${sz}" height="${sz}" viewBox="0 0 ${sz} ${sz}"><circle cx="${sz/2}" cy="${sz/2}" r="${r}" fill="none" stroke="var(--surfaceAlt)" stroke-width="${sw}"/><circle cx="${sz/2}" cy="${sz/2}" r="${r}" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" transform="rotate(-90 ${sz/2} ${sz/2})" stroke-dasharray="${L*Math.min(p,100)/100} ${L}" data-dash="${Math.min(p,100)/100}" data-len="${L}"/>${label?`<text x="50%" y="54%" text-anchor="middle" dominant-baseline="middle" font-size="${sz/4.2}" font-weight="800" fill="var(--text)">${label}</text>`:""}</svg>`};
BP.donut = (parts,sz=170,sw=26,center="")=>{const r=(sz-sw)/2,L=2*Math.PI*r,tot=parts.reduce((a,p)=>a+p.v,0);let acc=0;
  return `<svg width="${sz}" height="${sz}" viewBox="0 0 ${sz} ${sz}"><circle cx="${sz/2}" cy="${sz/2}" r="${r}" fill="none" stroke="var(--surfaceAlt)" stroke-width="${sw}"/>${parts.map(p=>{const len=L*p.v/tot;const s=`<circle cx="${sz/2}" cy="${sz/2}" r="${r}" fill="none" stroke="${p.c}" stroke-width="${sw}" transform="rotate(${-90+acc/tot*360} ${sz/2} ${sz/2})" stroke-dasharray="${len} ${L}" data-dash="${len/L}" data-len="${L}"/>`;acc+=p.v;return s}).join("")}<text x="50%" y="50%" text-anchor="middle" dominant-baseline="middle" font-size="${sz/6.5}" font-weight="800" fill="var(--text)">${center}</text></svg>`};
BP.legend = items=>`<div class="legend">${items.map(([n,c])=>`<span><i style="background:${c}"></i>${n}</span>`).join("")}</div>`;
/* çubuk grafik */
BP.bars = o=>{const W=o.w||760,H=o.h||250,pl=o.pl||44,pb=26,pt=o.pt||18,ser=o.series,lab=o.labels,stacked=o.stacked;
  const tot = lab.map((_,i)=>stacked?ser.reduce((a,s)=>a+s.data[i],0):Math.max(...ser.map(s=>s.data[i])));
  const mx = o.max || niceMax(Math.max(...tot)); const iw=W-pl-8, ih=H-pb-pt, gw=iw/lab.length, bw=stacked?Math.min(gw*.62,46):Math.min(gw*.8/ser.length,26);
  let s=`<svg viewBox="0 0 ${W} ${H}">`;
  for(let k=0;k<=4;k++){const y=pt+ih-ih*k/4;s+=`<line class="gl" x1="${pl}" x2="${W-8}" y1="${y}" y2="${y}"/><text x="${pl-8}" y="${y+4}" text-anchor="end">${o.yf?o.yf(mx*k/4):BP.n(mx*k/4)}</text>`}
  lab.forEach((l,i)=>{const cx=pl+gw*i+gw/2;let acc=0;
    ser.forEach((se,j)=>{const v=se.data[i],h=ih*v/mx;let x,y;
      if(stacked){x=cx-bw/2;y=pt+ih-acc-h;acc+=h}else{x=cx-bw*ser.length/2+j*bw+1;y=pt+ih-h}
      s+=`<rect x="${x}" y="${y}" width="${stacked?bw:bw-2}" height="${Math.max(h,0)}" rx="${stacked?(j===ser.length-1?4:0):3}" fill="${se.c}" data-grow data-delay="${i*35}"><title>${l} · ${se.n}: ${o.vf?o.vf(v):BP.n(v)}</title></rect>`;
      if(o.vals&&!stacked&&h>14)s+=`<text x="${x+(bw-2)/2}" y="${y-5}" text-anchor="middle" font-size="10.5" font-weight="700" fill="${se.c}">${o.vf?o.vf(v):BP.n(v)}</text>`});
    if(o.vals&&stacked)s+=`<text x="${cx}" y="${pt+ih-acc-6}" text-anchor="middle" font-size="11" font-weight="700" style="fill:var(--textDim)">${o.vf?o.vf(tot[i]):BP.n(tot[i])}</text>`;
    s+=`<text x="${cx}" y="${H-7}" text-anchor="middle">${l}</text>`});
  return `<div class="chart">${s}<line class="ax" x1="${pl}" x2="${W-8}" y1="${pt+ih}" y2="${pt+ih}"/></svg></div>`};
function niceMax(v){if(v<=0)return 1;const p=Math.pow(10,Math.floor(Math.log10(v)));const n=v/p;return (n<=1?1:n<=2?2:n<=2.5?2.5:n<=5?5:10)*p}
BP.niceMax = niceMax;
/* çizgi grafik */
BP.line = o=>{const W=o.w||760,H=o.h||230,pl=o.pl||48,pb=26,pt=14,lab=o.labels,ser=o.series;
  const all=ser.flatMap(s=>s.data);const mx=o.max||niceMax(Math.max(...all));const mn=o.min!=null?o.min:0;const iw=W-pl-10,ih=H-pb-pt;
  const X=i=>pl+iw*i/(lab.length-1),Y=v=>pt+ih-ih*(v-mn)/(mx-mn);
  let s=`<svg viewBox="0 0 ${W} ${H}">`;
  for(let k=0;k<=4;k++){const v=mn+(mx-mn)*k/4,y=Y(v);s+=`<line class="gl" x1="${pl}" x2="${W-10}" y1="${y}" y2="${y}"/><text x="${pl-8}" y="${y+4}" text-anchor="end">${o.yf?o.yf(v):BP.n(v)}</text>`}
  const step=Math.ceil(lab.length/12);lab.forEach((l,i)=>{if(i%step===0||i===lab.length-1)s+=`<text x="${X(i)}" y="${H-7}" text-anchor="middle">${l}</text>`});
  ser.forEach((se,j)=>{const pts=se.data.map((v,i)=>`${X(i)},${Y(v)}`).join(" ");
    if(se.area)s+=`<polygon points="${pl},${Y(mn)} ${pts} ${X(lab.length-1)},${Y(mn)}" fill="${se.c}" opacity=".12" data-grow="x"/>`;
    s+=`<polyline points="${pts}" fill="none" stroke="${se.c}" stroke-width="${se.w||2.4}" ${se.dash?`stroke-dasharray="6 5"`:""} stroke-linejoin="round" stroke-linecap="round" data-grow="x"/>`;
    if(se.dots!==false&&lab.length<=16)se.data.forEach((v,i)=>s+=`<circle cx="${X(i)}" cy="${Y(v)}" r="3.4" fill="var(--surface)" stroke="${se.c}" stroke-width="2"><title>${lab[i]} · ${se.n}: ${o.vf?o.vf(v):BP.n(v)}</title></circle>`)});
  return `<div class="chart">${s}</svg></div>`};
BP.hbars = (items,o={})=>items.map(it=>`<div class="hbar" style="grid-template-columns:${o.lw||160}px 1fr ${o.rw||70}px"><div class="nw" style="overflow:hidden;text-overflow:ellipsis;font-weight:600">${it.l}</div><div class="tr"><i style="width:${Math.min(100,it.p)}%;background:${it.c||"var(--blue)"}" data-grow="x"></i>${it.t!=null?`<em style="left:${it.t}%"></em>`:""}</div><div class="r b" style="color:${it.vc||"inherit"}">${it.v}</div></div>`).join("");

/* tablo: sıralama + başlık altı filtre (>5, <10, 2..8) */
BP.table = (host,o)=>{
  const st={sort:o.sort||null,dir:o.dir||-1,f:{},rows:o.rows,limit:o.limit||200};
  const cell=(c,r)=>{const v=r[c.k];return c.f?c.f(v,r):(typeof v==="number"?BP.n(v,c.d||0):BP.esc(v))};
  const match=(v,q)=>{q=q.trim();if(!q)return true;const n=typeof v==="number";
    if(n){let m;if((m=q.match(/^([<>]=?)\s*(-?[\d.,]+)$/))){const x=parseFloat(m[2].replace(/\./g,"").replace(",","."));return m[1]===">"?v>x:m[1]===">="?v>=x:m[1]==="<"?v<x:v<=x}
      if((m=q.match(/^(-?[\d.,]+)\s*\.\.\s*(-?[\d.,]+)$/))){const a=parseFloat(m[1]),b=parseFloat(m[2]);return v>=a&&v<=b}}
    return String(v instanceof Date?BP.d(v):v).toLocaleLowerCase("tr").includes(q.toLocaleLowerCase("tr"))};
  function draw(){
    let rows=st.rows.filter(r=>o.cols.every(c=>!st.f[c.k]||match(c.fv?c.fv(r):r[c.k],st.f[c.k])));
    if(st.sort){const c=o.cols.find(c=>c.k===st.sort);rows=rows.slice().sort((a,b)=>{const x=c&&c.sv?c.sv(a):a[st.sort],y=c&&c.sv?c.sv(b):b[st.sort];return (x>y?1:x<y?-1:0)*st.dir})}
    const tb=$("tbody",host);tb.innerHTML=rows.slice(0,st.limit).map((r,i)=>`<tr class="${o.onRow?"clk":""} ${o.rowCls?o.rowCls(r):""}" data-i="${st.rows.indexOf(r)}">${o.cols.map(c=>`<td class="${c.a||""} ${c.cls?c.cls(r[c.k],r):""}">${cell(c,r)}</td>`).join("")}</tr>`).join("")||`<tr><td colspan="${o.cols.length}" class="c muted" style="padding:28px">Kayıt yok</td></tr>`;
    if(o.foot){$("tfoot",host).innerHTML=`<tr>${o.cols.map((c,i)=>`<td class="${c.a||""}">${o.foot(c,rows,i)||""}</td>`).join("")}</tr>`}
    const inf=$(".tfoot-info",host);if(inf)inf.innerHTML=`<span>${BP.n(rows.length)} satır${rows.length>st.limit?` · ilk ${st.limit} gösteriliyor`:""}</span><span>Başlığa tıkla: sırala · kutuya yaz: filtrele (>5, <10, 2..8)</span>`;
    $$("th[data-k]",host).forEach(th=>{const s=$(".so",th);if(s)s.textContent=st.sort===th.dataset.k?(st.dir>0?"▲":"▼"):"⇅"});
    o.after&&o.after(rows);
  }
  host.innerHTML=`<div class="tw ${o.h===false?"":"h"}" ${o.maxh?`style="max-height:${o.maxh}px"`:""}><table class="t"><thead><tr>${o.cols.map(c=>`<th class="${c.a||""}" data-k="${c.k}" ${c.w?`style="min-width:${c.w}px"`:""}>${c.t}<span class="so"></span></th>`).join("")}</tr>${o.filters===false?"":`<tr class="flt">${o.cols.map(c=>`<th>${c.nf?"":`<input data-f="${c.k}" placeholder="${c.ph||"filtre"}">`}</th>`).join("")}</tr>`}</thead><tbody></tbody>${o.foot?"<tfoot></tfoot>":""}</table></div>${o.info===false?"":`<div class="tfoot-info"></div>`}`;
  $$("th[data-k]",host).forEach(th=>th.onclick=()=>{const k=th.dataset.k;st.dir=st.sort===k?-st.dir:-1;st.sort=k;draw()});
  $$("input[data-f]",host).forEach(inp=>inp.oninput=()=>{st.f[inp.dataset.f]=inp.value;inp.classList.toggle("on",!!inp.value);draw()});
  if(o.onRow)$("tbody",host).addEventListener("click",e=>{if(e.target.closest("[contenteditable],input,button,select"))return;const tr=e.target.closest("tr[data-i]");if(!tr)return;$$("tr.sel",host).forEach(x=>x.classList.remove("sel"));tr.classList.add("sel");o.onRow(st.rows[+tr.dataset.i],tr)});
  draw();
  return {set(rows){st.rows=rows;draw()},filter(k,v){const i=$(`input[data-f="${k}"]`,host);if(i){i.value=v;i.oninput()}},draw};
};
BP.noteCell = (key,def="")=>{const v=localStorage.getItem("bpnot:"+key);return `<span contenteditable="true" data-note="${BP.esc(key)}" spellcheck="false" style="outline:none;display:block;min-height:18px">${BP.esc(v!=null?v:def)}</span>`};
document.addEventListener("input",e=>{const n=e.target.closest&&e.target.closest("[data-note]");if(n)localStorage.setItem("bpnot:"+n.dataset.note,n.textContent)});

/* çekmece (detay paneli) */
BP.drawer = (title,sub,html,after)=>{let o=$(".ovl"),d=$(".drw");
  if(!o){o=document.createElement("div");o.className="ovl";document.body.appendChild(o);d=document.createElement("div");d.className="drw";document.body.appendChild(d);o.onclick=BP.closeDrawer}
  d.innerHTML=`<div class="dh"><div><h2>${title}</h2><div class="ds">${sub||""}</div></div><button class="x" onclick="BP.closeDrawer()">×</button></div><div class="db">${html}</div>`;
  o.classList.add("on");d.classList.add("on");after&&after($(".db",d));BP.animate(d)};
BP.closeDrawer = ()=>{const o=$(".ovl"),d=$(".drw");o&&o.classList.remove("on");d&&d.classList.remove("on")};
document.addEventListener("keydown",e=>{if(e.key==="Escape")BP.closeDrawer()});
BP.toast = (m)=>{let t=$(".toast");if(!t){t=document.createElement("div");t.className="toast";document.body.appendChild(t)}t.textContent=m;t.classList.add("on");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("on"),2400)};
BP.ph = (title,desc,act="")=>`<div class="ph"><div><h1>${title}</h1><div class="d">${desc}</div></div>${act?`<div class="act">${act}</div>`:""}</div>`;
BP.links = items=>`<div class="links">${items.map(([l,h,ic])=>`<a class="lk" href="${h}">${BP.ic(ic||"layers")}${l}</a>`).join("")}</div>`;
BP.siteSeg = (s, base)=>`<div class="seg" data-seg="site">${D.SITES.map(x=>`<button class="${x===s?"on":""}" onclick="location.hash='${base}?s=${x}'">${x}</button>`).join("")}</div>`;

/* ------------------------------------------------ menü + yönlendirme */
const SUBS=[["plan","Sipariş Bazlı Rezerv"],["stok-rezerv","Stok Bazlı Rezerv"],["hat-performans","Hat Performansı"],["sira-uyumu","Üretim & Sıra Uyumu"],["kapatilacak-ie","Kapatılacak İş Emirleri"],["aile-yonlendirme","Satış Yönlendirme"],["hat-durum","Hat Durum (Montaj-Aktarma-Ara ürün)"]];
BP.MENU=[
 {t:"Ana Dashboard",h:"#/",ic:"home"},
 {t:"MRP",h:"#/mrp-durum",ic:"mrp",k:[{t:"Malzeme & Ambalaj İhtiyaç",h:"#/ihtiyac-plani"},{t:"İş Emri / Hat",h:"#/ie-hat"},{t:"Montaj Hesabı",h:"#/montaj"},{t:"Ambalaj Karşılaştırma",h:"#/ambalaj-karsilastirma"},{t:"Kanban",h:"#/kanban"},
   {t:"Satınalma",h:"#/satinalma",k:[{t:"Satınalma Raporu",h:"#/satinalma"},{t:"Satınalma Analizi",h:"#/satinalma-analiz"}]},{t:"Karar Motoru",h:"#/siparis-durum",k:[{t:"Sipariş Durum",h:"#/siparis-durum"}]}]},
 {t:"Planlama",h:"#/site-ozet?s=A",ic:"plan",k:D.SITES.map(s=>({t:"Site "+s+" Plan",h:"#/site-ozet?s="+s,k:SUBS.filter(([p])=>p!=="hat-durum"||s==="A"||s==="C").map(([p,t])=>({t,h:`#/${p}?s=${s}`}))})).concat([{t:"Günlük Üretim & Duruş",h:"#/gunluk-uretim"}])},
 {t:"Lot Takip",h:"#/lot-takip",ic:"lot"},
 {t:"Stok Analizi",h:"#/stok-analizi",ic:"chart",k:[{t:"Stok Masası",h:"#/stok-masasi"}]},
 {t:"Ayarlar",h:"#/ayarlar",ic:"cog"}];
function menuHTML(items,lv){return items.map((m,i)=>{const has=m.k&&m.k.length;return `<div class="nv ${lv?"l"+(lv+1):""}" data-h="${m.h}" data-lv="${lv}">${lv===0?BP.ic(m.ic):""}<span>${m.t}</span>${has?'<span class="car">▶</span>':""}</div>${has?`<div class="sub">${menuHTML(m.k,lv+1)}</div>`:""}`}).join("")}
BP.route = (path,def)=>{BP.routes[path]=def};
BP.cur = {path:"/",q:{}};
function parse(){const h=location.hash.replace(/^#/,"")||"/";const [p,qs]=h.split("?");const q={};(qs||"").split("&").filter(Boolean).forEach(kv=>{const [k,v]=kv.split("=");q[decodeURIComponent(k)]=decodeURIComponent(v||"")});return {path:p||"/",q}}
function setActive(){const {path,q}=BP.cur;const full="#"+path+(q.s?"?s="+q.s:"");
  $$(".nav .nv").forEach(n=>{n.classList.remove("on","par","open")});$$(".nav .sub").forEach(s=>s.classList.remove("open"));
  let best=$$(".nav .nv").filter(n=>n.dataset.h===full).pop()||$$(".nav .nv").filter(n=>n.dataset.h==="#"+path).pop()||$$(".nav .nv").filter(n=>n.dataset.h.split("?")[0]==="#"+path).pop();
  if(path.startsWith("/ayarlar"))best=$$(".nav .nv").find(n=>n.dataset.h==="#/ayarlar");
  if(!best)return;best.classList.add("on");let el=best;
  if(best.nextElementSibling&&best.nextElementSibling.classList.contains("sub")){best.nextElementSibling.classList.add("open");best.classList.add("open")}
  while(el){const sub=el.parentElement.closest(".sub");if(!sub)break;sub.classList.add("open");const head=sub.previousElementSibling;head.classList.add("open","par");el=head}}
BP.go = h=>{location.hash=h};
function render(){
  BP.cur=parse();const def=BP.routes[BP.cur.path]||BP.routes["/"];
  BP.closeDrawer();BP.anims=[];
  const main=$(".main");main.innerHTML="";window.scrollTo(0,0);
  const crumb=typeof def.crumb==="function"?def.crumb(BP.cur.q):def.crumb;
  $(".crumb").innerHTML="PLANEX <span class='muted'>/</span> "+(crumb||"").replace(/([^›]+)$/,"<b>$1</b>");
  document.title=(typeof def.title==="function"?def.title(BP.cur.q):def.title)+" · PLANEX Demo";
  setActive();def.render(main,BP.cur.q);BP.animate(main);
  $$(".nav .nv.on").forEach(n=>n.scrollIntoView({block:"nearest"}));
}
BP.render = render;
BP.shell = ()=>{
  document.body.innerHTML=`<aside class="side"><div class="brand">${BP.LOGO(40)}<div><div class="w">PLAN<b>EX</b></div><div class="s">PLANLA · İZLE · YÖNET.</div></div></div>
   <nav class="nav">${menuHTML(BP.MENU,0)}</nav>
   <div class="me"><div class="av">DK</div><div><div class="n">Demo Kullanıcı</div><div class="r">Planlama · Yönetici</div></div></div></aside>
  <div class="navbg"></div><header class="topbar"><button class="tb" id="btnMenu" title="Menü">${BP.ic("menu")}</button><div class="crumb"></div><div class="sp"></div>
   <span class="tb fx" title="Kur (temsili)">USD/TRY <b>${BP.n(43.18,2)}</b></span><span class="tb fx">EUR/TRY <b>${BP.n(50.62,2)}</b></span>
   <span class="tb ok" title="Veriler kaynak sistemlerden anlık akar"><i></i>Canlı veri · her an güncel</span>
   <button class="tb" id="btnRef">${BP.ic("refresh")}Güncelle</button><button class="tb" id="btnTour" style="color:var(--red);border-color:#f3c3c0">${BP.ic("play")}Rehberli tur</button>
   <button class="tb" title="Öneri" id="btnOneri">${BP.ic("bulb")}Öneri</button><button class="tb" id="btnTheme" title="Tema">${BP.ic("moon")}</button><button class="tb" id="btnHelp" title="Kılavuz" onclick="BP.go('#/ayarlar/kilavuz')">${BP.ic("help")}</button>
   <span class="clock" id="clk"></span></header>
  <main class="main"></main><div class="demo-ribbon">Demo · tüm veriler temsilidir</div>`;
  $(".nav").addEventListener("click",e=>{const n=e.target.closest(".nv");if(!n)return;const sub=n.nextElementSibling;
    if(e.target.closest(".car")&&sub&&sub.classList.contains("sub")){sub.classList.toggle("open");n.classList.toggle("open");return}
    location.hash=n.dataset.h; if(sub&&sub.classList.contains("sub")){sub.classList.add("open");n.classList.add("open")}else document.body.classList.remove("navopen")});
  $("#btnMenu").onclick=()=>document.body.classList.toggle("navopen");$(".navbg").onclick=()=>document.body.classList.remove("navopen");
  $("#btnTheme").onclick=()=>{document.documentElement.classList.toggle("dark");localStorage.setItem("bptema",document.documentElement.classList.contains("dark")?"d":"a");$("#btnTheme").innerHTML=BP.ic(document.documentElement.classList.contains("dark")?"sun":"moon")};
  $("#btnRef").onclick=()=>{BP.toast("Veri arka planda yenileniyor… (demo)");setTimeout(()=>{BP.toast("Veri güncel ✓");render()},1400)};
  $("#btnOneri").onclick=()=>BP.drawer("Öneri / hata bildirimi","Bulunduğunuz sayfa kendiliğinden eklenir ve yöneticiye iletilir.",`<div class="fld"><span>Sayfa</span><input class="inp" value="${BP.esc($(".crumb").textContent)}" disabled></div><div class="fld" style="margin-top:12px"><span>Öneriniz</span><textarea class="inp" style="height:140px;padding:10px" placeholder="Ne görmek istersiniz?"></textarea></div><button class="btn pri" style="margin-top:14px" onclick="BP.closeDrawer();BP.toast('Öneriniz iletildi (demo)')">Gönder</button>`);
  $("#btnTour").onclick=()=>BP.tour&&BP.tour.start();
  if(localStorage.getItem("bptema")==="d"&&!BP.rec){document.documentElement.classList.add("dark");$("#btnTheme").innerHTML=BP.ic("sun")}
  const clk=()=>{const d=BP.rec?BP.today:new Date();$("#clk").textContent=BP.d(d)+" · "+String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0")};clk();setInterval(clk,30000);
  window.addEventListener("hashchange",render);
};
BP.start = ()=>{BP.shell();render();
  if(!BP.rec&&!sessionStorage.getItem("bpwel")){sessionStorage.setItem("bpwel",1);const w=document.createElement("div");w.className="welcome";
    w.innerHTML=`<div class="bx">${BP.LOGO(54)}<h2>PLANEX'e hoş geldiniz</h2><p>Üretim tesisleri için geliştirilmiş planlama, MRP ve üretim takip portalının <b>demo</b> sürümüdür. ERP, BI ve MES verisini tek ekranda birleştirir.</p><p>Bu sürümdeki <b>tüm rakamlar, kodlar, müşteri ve sipariş bilgileri rastgele üretilmiştir</b>; gerçek bir fabrikaya ait değildir.</p><div style="display:flex;gap:10px;margin-top:18px"><button class="btn pri big" id="wT">${BP.ic("play")}Rehberli turu başlat</button><button class="btn big" id="wX">Kendim gezeceğim</button></div></div>`;
    document.body.appendChild(w);$("#wX").onclick=()=>w.remove();$("#wT").onclick=()=>{w.remove();BP.tour&&BP.tour.start()}}};
})();
