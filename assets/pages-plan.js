/* Planlama sayfaları (site bazlı alt raporlar) — tüm veriler temsili / rastgele üretilmiştir */
(function(){
const {D,n,$,$$}=BP;

/* ------------------------------------------------ yardımcılar */
const SITE=q=>D.SITES.includes(q.s)?q.s:"A";
const CR=t=>q=>`Planlama › ${SITE(q)} Plan › ${t}`;
const TT=t=>q=>`${SITE(q)} · ${t}`;
const birim=h=>/^Hat (A1|A2|B1|C1|C2)$/.test(h)?"kg":"m";
const GUN=["Paz","Pzt","Sal","Çar","Per","Cum","Cmt"];
const isG=d=>d.getDay()!==0;
const addIsG=(d,k)=>{let x=new Date(d);while(k>0){x=BP.addDays(x,1);if(isG(x))k--}return x};
const saat=d=>String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0");
const note=(html,ic="info",c="var(--blue)")=>`<div class="pl-note" style="--c:${c}" data-fade>${BP.ic(ic)}<div>${html}</div></div>`;
const fx=t=>`<span class="pl-fx">${t}</span>`;
const ieL=v=>v?`<span class="lnk-ie" data-ie="${BP.esc(v)}">${BP.esc(v)}</span>`:BP.badge("İE yok","r");
const aile=u=>{const m=u.match(/([A-D])-1(\d\d)/);return m?"Aile "+m[1]+Math.ceil(+m[2]/3):u.split(" ")[0]};
const kgm={A:.42,B:.55,C:.09,D:1.6};
const NEDEN=[["Kalıp / ölçü değişimi","#2C74E0"],["Malzeme bekleme","#E8890B"],["Planlı bakım","#7B4FE0"],["Arıza","#E23D36"],["Kalite kontrol","#0891B2"]];
const NC=Object.fromEntries(NEDEN);
const LOK={"Mamul Depo":["MD-A01","MD-A04","MD-B07","MD-C12"],"Sevk Alanı":["SVK-01","SVK-02"],"İşletme Sarf":["IS-SARF-1","IS-SARF-2"],"Üretim Çıkış":["URT-CKS-1","URT-CKS-2"]};
const smBtn=t=>`<span class="btn pl-sm">${t}</span>`;
const ax4=v=>{const s=v/4,p=Math.pow(10,Math.floor(Math.log10(s)));const k=s/p;const L=p>=10?[1,1.5,2,2.5,3,4,5,6,8,10]:[1,2,3,4,5,6,8,10];return L.find(x=>x>=k)*p*4};
const sbars=o=>{const mx=Math.max(...o.labels.map((_,i)=>o.series.reduce((a,x)=>a+x.data[i],0)));o.max=ax4(mx*1.08);return BP.bars(o)};

if(!document.getElementById("plCss")){const st=document.createElement("style");st.id="plCss";st.textContent=`
.pl-note{display:flex;gap:10px;align-items:flex-start;background:var(--surface);border:1px solid var(--border);border-left:4px solid var(--c);border-radius:10px;padding:10px 14px;font-size:12.5px;color:var(--textDim);box-shadow:var(--shadow);margin-bottom:16px;line-height:1.6}
.pl-note>svg{width:16px;height:16px;color:var(--c);flex:none;margin-top:3px}.pl-note b{color:var(--text)}
.pl-fx{display:inline-block;font-family:"Cascadia Mono",Consolas,monospace;font-size:12px;background:var(--surfaceAlt);border:1px solid var(--border);border-radius:6px;padding:1px 8px;color:var(--text);font-weight:600;margin:0 6px 0 2px}
.pl-tools{display:flex;gap:12px;align-items:flex-end;flex-wrap:wrap;padding:10px 14px}
.lnk-ie{color:var(--blue);font-weight:700;cursor:pointer;font-family:"Cascadia Mono",Consolas,monospace;font-size:12.5px;border-bottom:1px dashed var(--blue)}
.lnk-ie:hover{background:var(--blueBg)}
.pl-dt{width:112px;flex:none;height:24px;border:1px solid #ecd9a0;border-radius:6px;font:inherit;font-size:12px;background:transparent;color:inherit;padding:0 4px}
.btn.pl-sm{height:26px;padding:0 10px;font-size:12px;border-radius:7px}
.sk-wrap{cursor:pointer;min-width:0}.sk-wrap .card:hover{border-color:var(--borderStrong);box-shadow:0 2px 4px rgba(21,32,47,.06),0 10px 24px rgba(21,32,47,.10)}
.sk-top{display:flex;gap:12px;align-items:center}
.sk-rg{display:flex;flex-direction:column;align-items:center;font-size:10.5px;font-weight:700;color:var(--textMute);letter-spacing:.3px;gap:2px}
.sk-m{display:grid;grid-template-columns:auto auto;gap:1px 10px;font-size:11.5px;margin-left:auto}.sk-m dt{color:var(--textMute);white-space:nowrap}.sk-m dd{white-space:nowrap}.sk-rg{white-space:nowrap}.sk-m dd{margin:0;font-weight:700;text-align:right}
.sk-seq{margin-top:12px;padding-top:10px;border-top:1px dashed var(--border)}
.sk-seq .seqs i{width:12px;height:12px}
.fam-wrap .hd>div:nth-child(2){min-width:0;flex:1}.fam-wrap .hd .hs{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fam-wrap{cursor:pointer;min-width:0}.fam-wrap .card:hover{border-color:var(--borderStrong)}
.fam-big{display:flex;align-items:baseline;gap:8px}.fam-big b{font-size:30px;font-weight:800;letter-spacing:-.8px}
.fam-bar{height:10px;border-radius:99px;background:var(--surfaceAlt);border:1px solid var(--border);overflow:hidden;margin:6px 0 12px;position:relative}
.fam-bar i{display:block;height:100%;border-radius:99px}.fam-bar em{position:absolute;left:calc(100%/1.2);top:-2px;bottom:-2px;width:2px;background:var(--text);opacity:.5}
.fam-kv{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.fam-kv>div{background:var(--surfaceAlt);border:1px solid var(--border);border-radius:9px;padding:7px 10px}
.fam-kv span{display:block;font-size:10.5px;font-weight:800;letter-spacing:.5px;color:var(--textMute);text-transform:uppercase}
.fam-kv b{font-size:15px}
.gt{font-size:12px;min-width:900px}
.gt-row{display:grid;grid-template-columns:170px 1fr;align-items:stretch;border-bottom:1px solid var(--border)}
.gt-lab{padding:7px 12px;font-weight:700;display:flex;flex-direction:column;justify-content:center;background:var(--surface);border-right:1px solid var(--border)}
.gt-lab small{font-weight:500;color:var(--textMute);font-size:11px}
.gt-tr{position:relative;height:42px;background-image:linear-gradient(to right,var(--border) 1px,transparent 1px);background-size:calc(100%/7) 100%}
.gt-b{position:absolute;top:7px;bottom:7px;border-radius:6px;color:#fff;font-size:10.5px;font-weight:700;padding:0 6px;display:flex;align-items:center;overflow:hidden;white-space:nowrap;cursor:pointer;box-shadow:inset 0 0 0 1px rgba(255,255,255,.25)}
.gt-b:hover{filter:brightness(1.08);z-index:2;box-shadow:0 0 0 2px var(--text)}
.gt-hd{display:grid;grid-template-columns:170px 1fr;background:linear-gradient(180deg,var(--th1),var(--th2));color:#fff;font-weight:700;font-size:11.5px}
.gt-hd>div:first-child{padding:8px 12px}
.gt-days{display:grid;grid-template-columns:repeat(7,1fr)}.gt-days div{padding:8px 8px;border-left:1px solid rgba(255,255,255,.15)}
.gt-grp{padding:6px 12px;font-size:10.5px;font-weight:800;letter-spacing:.8px;text-transform:uppercase;color:var(--textMute);background:var(--surfaceAlt);border-bottom:1px solid var(--border)}
.gt-now{position:absolute;left:0;top:0;bottom:0;width:2px;background:var(--red)}
.pl-days{display:flex;gap:4px;flex-wrap:wrap}
`;document.head.appendChild(st)}
document.addEventListener("change",e=>{const t=e.target.closest&&e.target.closest("[data-ntar]");if(t)localStorage.setItem("bpnot:"+t.dataset.ntar,t.value)});
const tarCell=(k,def="")=>{const v=localStorage.getItem("bpnot:"+k);return `<input type="date" class="pl-dt" data-ntar="${BP.esc(k)}" value="${BP.esc(v!=null?v:def)}">`};
const NOTLAR=["Müşteri sevki 2. haftaya kaydırdı","Kısmi sevk onaylandı","Ambalaj T-1250'ye çevrilecek","Lot kontrol sonrası rezerv","Satış ile termin teyit edildi","Etiket müşteri özel","Ön ödeme bekleniyor","Kalite onayı bekleniyor"];
const defNot=no=>{const r=BP.rng("not"+no);if(!r.chance(.22))return null;const d=BP.addDays(BP.today,r.int(-6,12));return [r.pick(NOTLAR),d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")]};
const ieHook=(host,s)=>host.addEventListener("click",e=>{const a=e.target.closest("[data-ie]");if(!a)return;e.stopPropagation();ieDrawer(s,a.dataset.ie)},true);

/* iş emri çekmecesi: hat ve sıra */
function ieDrawer(s,ie){
  const row=D.siparisler(s).find(x=>x.ie===ie)||{hat:D.HATLAR[s][0],urun:D.URUNLER[s][0],mt:1000,sira:3,termin:BP.today};
  const r=BP.rng("q"+ie), poz=Math.min(row.sira,8);let t=new Date(BP.today);
  const q=Array.from({length:9},(_,i)=>{const me=i+1===poz;const mt=me?row.mt:r.pick([1000,2000,3000,4000,6000]);const sa=r.f(2,9);const bas=new Date(t);t=new Date(+t+sa*36e5);
    return {sira:i+1,ie:me?ie:"IE-"+(55000+r.int(100,999)),urun:me?row.urun:r.pick(D.URUNLER[s]),mt,bas,sa,me,durum:i===0?"Çalışıyor":r.chance(.12)?"Malzeme bekliyor":"Sırada"}});
  const uret=Math.round(row.mt*(poz===1?.45:0));
  BP.drawer(`İş emri ${ie}`,`${row.hat} · hat sırası ${poz}. · temsili veri`,
   `<div class="g g3 mb">${BP.kpi({l:"Planlanan",v:row.mt,u:"m",c:"var(--blue)"})}${BP.kpi({l:"Üretilen",v:uret,u:"m",c:"var(--green)"})}${BP.kpi({l:"Tahmini bitiş",raw:1,v:BP.dk(new Date(+q[poz-1].bas+q[poz-1].sa*36e5)),u:saat(new Date(+q[poz-1].bas+q[poz-1].sa*36e5)),c:"var(--violet)"})}</div>
    ${BP.card("İş emri bilgisi",`<dl class="kv"><dt>Ürün</dt><dd>${row.urun}</dd><dt>Hat</dt><dd>${row.hat}</dd><dt>Sipariş termini</dt><dd>${BP.d(row.termin)}</dd><dt>Ambalaj</dt><dd>${row.ambalaj||"T-1000"}</dd><dt>Rota</dt><dd>Hazırlık → Operasyon 1 → Operasyon 2 → Montaj</dd></dl>`,{ic:"note",cls:"mb"})}
    ${BP.card(`${row.hat} · iş sırası`,`<div id="ieq"></div>`,{ic:"flow",np:1,sub:"Planlama sisteminden · seçili iş emri vurgulu"})}`,
   el=>BP.table($("#ieq",el),{rows:q,filters:false,info:false,h:false,rowCls:x=>x.me?"sel":"",cols:[{k:"sira",t:"Sıra",a:"c"},{k:"ie",t:"İş emri",a:"l",cls:()=>"code"},{k:"urun",t:"Ürün",a:"l"},{k:"mt",t:"Miktar (m)"},{k:"bas",t:"Plan başlangıç",a:"c",f:v=>BP.dk(v)+" "+saat(v),sv:x=>+x.bas},{k:"sa",t:"Süre (sa)",d:1},{k:"durum",t:"Durum",a:"l",f:v=>BP.badge(v,v==="Çalışıyor"?"g":v==="Sırada"?"b":"o")}]}));
}

/* ====================================================== 1. SİPARİŞ BAZLI REZERV */
function lotlar(s,x){const r=BP.rng("lot"+x.no+s);const k=r.int(3,8);
  const L=Array.from({length:k},()=>{const grp=r.pick(["Mamul Depo","Mamul Depo","Sevk Alanı","İşletme Sarf","Üretim Çıkış"]);const miktar=x.kalan>0&&r.chance(.35)?Math.round(x.kalan*r.f(1,1.08)/10)*10:r.pick([250,500,750,1000,1500,2000,3000,4000,6000]);
    return {lot:"L"+r.int(240000,259999),grp,lok:r.pick(LOK[grp]),miktar,ambalaj:r.pick(["T-800","T-1000","T-1250","T-1400","Koli"]),tarih:BP.addDays(BP.today,-r.int(1,140))}});
  L.forEach(l=>{l.akt=Math.min(l.miktar,x.kalan);l.u=x.kalan<=0?["Gerek yok","n",3]:l.miktar>=x.kalan&&l.miktar<=x.kalan*1.1?["Uygun miktar","g",0]:l.miktar>x.kalan?["Kesim gerekir","b",1]:["Kısmi","o",2]});
  return L.sort((a,b)=>a.u[2]-b.u[2]||(a.grp==="İşletme Sarf"?-1:0)-(b.grp==="İşletme Sarf"?-1:0)||a.tarih-b.tarih)}
function lotDrawer(s,x){
  BP.drawer(`Sunulabilir stok · ${x.no}`,`${x.mus} · ${x.urun}`,
   `<div class="g g4 mb">${BP.kpi({l:"Sipariş",v:x.mt,u:"m"})}${BP.kpi({l:"Sevk + rezerve",v:x.sevk+x.rez,u:"m",c:"var(--green)"})}${BP.kpi({l:"Kalan",v:x.kalan,u:"m",c:x.kalan>0?"var(--red)":"var(--green)"})}${BP.kpi({l:"Hazır",v:x.hazir,pre:"%",c:"var(--violet)",ring:x.hazir})}</div>
    ${note("Hat A11 yalnızca <b>sorgular</b>; ERP'de rezerv yapılmaz. Uygun miktarlı lotlar üstte, ardından işletme sarf ve en eski (FIFO) lotlar listelenir.","lock","var(--orange)")}
    ${BP.card("Aynı ürün · serbest stok lotları",`<div id="lt"></div>`,{ic:"box",np:1,sub:`Ambalaj talebi: ${x.ambalaj} · aktarım miktarı = min(lot, kalan)`})}`,
   el=>BP.table($("#lt",el),{rows:lotlar(s,x),filters:false,h:false,cols:[{k:"lot",t:"Lot",a:"l",cls:()=>"code"},{k:"grp",t:"Depo grubu",a:"l"},{k:"lok",t:"Lokasyon",a:"l",cls:()=>"mono"},{k:"ambalaj",t:"Ambalaj",a:"c"},{k:"miktar",t:"Miktar (m)"},{k:"akt",t:"Aktarım (m)",cls:v=>v>0?"b":""},{k:"tarih",t:"Üretim",a:"c",f:BP.d,sv:l=>+l.tarih},{k:"u",t:"Uygunluk",a:"l",f:v=>BP.badge(v[0],v[1]),sv:l=>-l.u[2]}]}));
}
BP.route("/plan",{title:TT("Sipariş Bazlı Rezerv"),crumb:CR("Sipariş Bazlı Rezerv"),render(m,q){
  const s=SITE(q), rows=D.siparisler(s), T=BP.today;
  const top=k=>rows.reduce((a,x)=>a+x[k],0);
  const musler=[...new Set(rows.map(x=>x.mus))].sort();
  m.innerHTML=BP.ph(`${s} · Sipariş Bazlı Rezerv`,"Açık sipariş satırlarının ne kadarının sevk edildiğini, rezerve edildiğini ve hâlâ üretilmesi gereken kalanı gösterir; satıra tıklayınca sunulabilir stok lotları açılır.",
    BP.seg([["acik","Açık Siparişler · Rezerv"],["gecmis","Geçmiş Ay Siparişleri"]],"acik","ptab")+BP.siteSeg(s,"#/plan"))+
   `<div id="pAcik">
   <div class="g g5 mb">
    ${BP.kpi({l:"Açık satır",v:rows.length,u:"satır",hero:1,s:`<b>${n(new Set(rows.map(x=>x.no.split("/")[0])).size)}</b> sipariş · <b>${musler.length}</b> müşteri`})}
    ${BP.kpi({l:"Sipariş miktarı",v:top("mt")/1000,d:1,u:"bin m",c:"var(--blue)",s:`≈ <b>${n(top("ton"),0)}</b> ton`})}
    ${BP.kpi({l:"Sevk + rezerve",v:(top("sevk")+top("rez"))/1000,d:1,u:"bin m",c:"var(--green)",s:`Sevk <b>${n(top("sevk")/1000,1)}</b> · rezerve <b>${n(top("rez")/1000,1)}</b> bin m`})}
    ${BP.kpi({l:"Kalan",v:top("kalan")/1000,d:1,u:"bin m",c:"var(--red)",s:`<b>${rows.filter(x=>x.kalan>0).length}</b> satırda üretim / rezerv bekliyor`,act:"kalan"})}
    ${BP.kpi({l:"Ortalama hazır",v:top("hazir")/rows.length,pre:"%",c:"var(--violet)",ring:top("hazir")/rows.length,s:`<b>${rows.filter(x=>x.hazir>=100).length}</b> satır %100 hazır`})}
   </div>
   ${note(`${fx("Kalan = Sipariş − (Sevk + Rezerve)")} ${fx("Hazır % = (Sevk + Rezerve) / Sipariş")} &nbsp;Hat A11 yalnızca sorgular; <b>ERP'de rezerv yapılmaz</b>. Notlar ve not tarihleri tarayıcıda saklanır, ekipçe görülür.`,"info")}
   <div class="card mb" data-fade><div class="pl-tools">
     <label class="fld"><span>Gösterim</span>${BP.seg([["tum","Tümü"],["kalan","Kalanı olan"],["hazir","%100 hazır"],["ieyok","İş emri yok"],["gecti","Termini geçen"]],"tum","pf",1)}</label>
     <label class="fld"><span>Müşteri</span><select class="sel" id="pMus" style="min-width:220px"><option value="">Tümü</option>${musler.map(x=>`<option>${x}</option>`).join("")}</select></label>
     <label class="fld"><span>Ürün ailesi</span><select class="sel" id="pAile" style="min-width:140px"><option value="">Tümü</option>${[...new Set(D.URUNLER[s].map(aile))].map(x=>`<option>${x}</option>`).join("")}</select></label>
     <span class="muted" style="margin-left:auto;font-size:12px">İş emri numarasına tıkla: hat ve iş sırası · satıra tıkla: sunulabilir stok</span></div></div>
   ${BP.card("Sipariş satırları · rezerv durumu",`<div id="planTablo"></div>`,{ic:"box",np:1,sub:"ERP sipariş satırları + rezerv kayıtları · temsili veri",act:`<button class="btn" onclick="BP.toast('Excel dosyası hazırlandı (demo)')">${BP.ic("dl")}Excel</button>`})}
   </div><div id="pGecmis" style="display:none"></div>`;
  const tb=BP.table($("#planTablo",m),{rows,limit:300,maxh:600,sort:"termin",dir:1,onRow:x=>lotDrawer(s,x),cols:[
    {k:"no",t:"Sipariş",a:"l",cls:()=>"code"},{k:"mus",t:"Müşteri",a:"l"},{k:"urun",t:"Ürün",a:"l"},{k:"ambalaj",t:"Ambalaj",a:"c"},
    {k:"mt",t:"Sipariş (m)"},{k:"sevk",t:"Sevk"},{k:"rez",t:"Rezerve"},{k:"kalan",t:"Kalan",cls:v=>v>0?"b":""},
    {k:"hazir",t:"Hazır %",f:v=>`<div class="cellbar">${BP.pct(v)} ${BP.mini(v)}</div>`},
    {k:"termin",t:"Termin",a:"c",f:v=>BP.d(v),sv:r=>+r.termin,fv:r=>BP.d(r.termin),cls:(v,r)=>v<T&&r.kalan>0?"neg":""},
    {k:"ie",t:"İş emri",a:"l",f:ieL},
    {k:"no",t:"Not · tarih",a:"l",nf:1,cls:()=>"note",f:v=>{const d=defNot(v);return `<div style="display:flex;gap:6px;align-items:flex-start">${tarCell("plantar:"+v,d?d[1]:"")}<div style="flex:1;min-width:170px">${BP.noteCell("plan:"+v,d?d[0]:"")}</div></div>`}}],
    foot:(c,rs,i)=>i===0?"Toplam":["mt","sevk","rez","kalan"].includes(c.k)?n(rs.reduce((a,x)=>a+x[c.k],0)):""});
  ieHook($("#planTablo",m),s);
  let pf="tum";const apply=()=>{const mu=$("#pMus",m).value,af=$("#pAile",m).value;
    tb.set(rows.filter(x=>(!mu||x.mus===mu)&&(!af||aile(x.urun)===af)&&(pf==="tum"||pf==="kalan"&&x.kalan>0||pf==="hazir"&&x.hazir>=100||pf==="ieyok"&&!x.ie||pf==="gecti"&&x.durum==="Termin Geçti")))};
  BP.onSeg(m,"pf",v=>{pf=v;apply()});$("#pMus",m).onchange=apply;$("#pAile",m).onchange=apply;
  m.addEventListener("click",e=>{const k=e.target.closest("[data-act]");if(k&&k.dataset.act==="kalan"){pf="kalan";$$('[data-seg="pf"] button',m).forEach(b=>b.classList.toggle("on",b.dataset.v==="kalan"));apply()}});
  BP.onSeg(m,"ptab",v=>{$("#pAcik",m).style.display=v==="acik"?"":"none";const g=$("#pGecmis",m);g.style.display=v==="gecmis"?"":"none";if(v==="gecmis"&&!g.innerHTML)gecmis(g)});
  function gecmis(g){const r=BP.rng("gecmis"+s),bas=new Date(T.getFullYear(),T.getMonth()-1,1),gun=new Date(T.getFullYear(),T.getMonth(),0).getDate();
    const gr=Array.from({length:44},()=>{const mt=r.pick([500,1000,2000,3000,4000,6000]);const termin=new Date(bas.getFullYear(),bas.getMonth(),r.int(1,gun));const gec=r.chance(.7)?r.int(-6,1):r.int(2,14);
      const sevk=r.chance(.82)?mt:Math.round(mt*r.f(.3,.9)/100)*100;return {no:"*"+(125000+r.int(0,2999))+"/"+r.int(1,9)+"/1",mus:r.pick(D.MUSTERI),urun:r.pick(D.URUNLER[s]),mt,sevk,kalan:mt-sevk,termin,st:BP.addDays(termin,gec),gec,durum:sevk>=mt?(gec<=0?"Zamanında":"Gecikmeli"):"Kısmi sevk"}});
    const zam=gr.filter(x=>x.durum==="Zamanında").length;
    g.innerHTML=`<div class="g g4 mb">${BP.kpi({l:BP.ayAd(bas)+" siparişleri",v:gr.length,u:"satır",hero:1,s:`Toplam <b>${n(gr.reduce((a,x)=>a+x.mt,0)/1000,1)}</b> bin m`})}${BP.kpi({l:"Zamanında sevk",v:zam/gr.length*100,pre:"%",c:"var(--green)",ring:zam/gr.length*100,s:`<b>${zam}</b> satır termininde kapandı`})}${BP.kpi({l:"Gecikmeli",v:gr.filter(x=>x.durum==="Gecikmeli").length,u:"satır",c:"var(--orange)",s:`Ort. gecikme <b>${n(gr.filter(x=>x.gec>0).reduce((a,x)=>a+x.gec,0)/Math.max(1,gr.filter(x=>x.gec>0).length),1)} gün</b>`})}${BP.kpi({l:"Kısmi sevk / açık",v:gr.filter(x=>x.kalan>0).length,u:"satır",c:"var(--red)",s:`Kalan <b>${n(gr.reduce((a,x)=>a+x.kalan,0))}</b> m bu aya devretti`})}</div>`+
     BP.card(`Geçmiş ay · ${BP.ayAd(bas)}`,`<div id="gT"></div>`,{ic:"cal",np:1,sub:"Termini geçen ay olan satırlar · sevk tarihi ve gecikme"});
    BP.table($("#gT",g),{rows:gr,sort:"gec",maxh:560,cols:[{k:"no",t:"Sipariş",a:"l",cls:()=>"code"},{k:"mus",t:"Müşteri",a:"l"},{k:"urun",t:"Ürün",a:"l"},{k:"mt",t:"Sipariş (m)"},{k:"sevk",t:"Sevk (m)"},{k:"kalan",t:"Kalan",cls:v=>v>0?"neg":""},
      {k:"termin",t:"Termin",a:"c",f:BP.d,sv:x=>+x.termin},{k:"st",t:"Sevk tarihi",a:"c",f:BP.d,sv:x=>+x.st},{k:"gec",t:"Gecikme (gün)",f:v=>v>0?`<b class="dn">+${v}</b>`:`<span class="up">${v}</span>`},
      {k:"durum",t:"Durum",a:"l",f:v=>BP.badge(v,v==="Zamanında"?"g":v==="Gecikmeli"?"o":"r")}]});BP.animate(g)}
}});

/* ====================================================== 2. STOK BAZLI REZERV */
function stokSatir(s,tab){const r=BP.rng("stk"+s+tab),out=[];
  D.URUNLER[s].forEach((u,i)=>{if(tab==="bos"&&r.chance(.12))return;const k=tab==="bos"?r.int(2,5):r.int(2,8);
    for(let j=0;j<k;j++){const grp=tab==="bos"?r.pick(["Mamul Depo","Mamul Depo","İşletme Sarf"]):r.pick(Object.keys(LOK));
      out.push({lot:"L"+r.int(230000,259999),urun:u,grp,lok:r.pick(LOK[grp]),miktar:tab==="bos"?r.pick([120,180,250,300,450,600,900]):r.pick([300,500,750,1000,1500,2000,3000,4000]),ambalaj:r.pick(["T-800","T-1000","T-1250","Koli"]),yas:tab==="bos"?r.int(60,480):r.int(1,90)})}});
  return out}
BP.route("/stok-rezerv",{title:TT("Stok Bazlı Rezerv"),crumb:CR("Stok Bazlı Rezerv"),render(m,q){
  const s=SITE(q), sip=D.siparisler(s);let tab="kul",grp="",lok="",selU=null;
  m.innerHTML=BP.ph(`${s} · Stok Bazlı Rezerv`,"Depodaki serbest stoğun hangi açık siparişlere verilebileceğini ürün → stok satırı → sipariş sırasıyla gösterir; boş stok için son 12 ayda o ürünü alan müşterileri listeler.",
    BP.seg([["kul","Kullanılabilir stok"],["bos","Boş stok"]],"kul","stab")+BP.siteSeg(s,"#/stok-rezerv"))+
   `<div id="srK" class="g g4 mb"></div>
   <div class="card mb" data-fade><div class="pl-tools">
    <label class="fld"><span>Depo grubu</span><select class="sel" id="sGrp" style="min-width:170px"><option value="">Tümü</option>${Object.keys(LOK).map(x=>`<option>${x}</option>`).join("")}</select></label>
    <label class="fld"><span>Lokasyon</span><select class="sel" id="sLok" style="min-width:150px"></select></label>
    <span class="muted" id="srInfo" style="margin-left:auto;font-size:12px"></span></div></div>
   <div class="g g2 mb">
    ${BP.card("Ürünler",`<div id="srU"></div>`,{ic:"layers",np:1,sub:"Ürüne tıkla → stok satırları",id:"srUc"})}
    ${BP.card("Stok satırları",`<div id="srL"></div>`,{ic:"box",np:1,sub:"Satıra tıkla → verilebileceği siparişler / alıcı müşteriler",id:"srLc"})}
   </div>
   ${note("Öncelik: <b>işletme sarf</b> lokasyonları, ardından üretim çıkışı; aynı grupta en eski lot (FIFO). Boş stok = açık siparişle eşleşmeyen ve 60 günden eski stok.","info")}`;
  const lokOpt=()=>{$("#sLok",m).innerHTML=`<option value="">Tümü</option>`+(grp?LOK[grp]:Object.values(LOK).flat()).map(x=>`<option>${x}</option>`).join("")};lokOpt();
  const uT=BP.table($("#srU",m),{rows:[],maxh:520,sort:"top",onRow:u=>{selU=u.urun;lines()},cols:[{k:"urun",t:"Ürün",a:"l",f:v=>`<b>${v}</b>`},{k:"lot",t:"Lot"},{k:"top",t:"Stok (m)"},{k:"ton",t:"≈ Ton",d:1},{k:"ek",t:"Açık sip. kalan (m)",f:(v,r)=>tab==="bos"?`<span class="muted">${n(r.mus)} müşteri / 12 ay</span>`:n(v)},{k:"esl",t:"Eşleşme",a:"c",f:(v,r)=>tab==="bos"?BP.badge("Sipariş yok","n"):BP.badge(v+" satır",v>0?"g":"n")}]});
  const lT=BP.table($("#srL",m),{rows:[],maxh:520,sort:"yas",onRow:l=>tab==="bos"?musDrawer(l):sipDrawer2(l),cols:[{k:"lot",t:"Lot",a:"l",cls:()=>"code"},{k:"grp",t:"Depo grubu",a:"l"},{k:"lok",t:"Lokasyon",a:"l",cls:()=>"mono"},{k:"ambalaj",t:"Ambalaj",a:"c"},{k:"miktar",t:"Miktar (m)"},{k:"yas",t:"Yaş (gün)",cls:v=>v>180?"neg":""}]});
  function data(){return stokSatir(s,tab).filter(l=>(!grp||l.grp===grp)&&(!lok||l.lok===lok))}
  function draw(){const L=data();const us=[...new Set(L.map(l=>l.urun))].map(u=>{const x=L.filter(l=>l.urun===u),o=sip.filter(y=>y.urun===u&&y.kalan>0);const top=x.reduce((a,l)=>a+l.miktar,0);
      return {urun:u,lot:x.length,top,ton:top*kgm[s]/1000,ek:o.reduce((a,y)=>a+y.kalan,0),esl:o.length,mus:BP.rng("m12"+u).int(3,9)}});
    uT.set(us);if(!us.find(u=>u.urun===selU))selU=us.length?us.slice().sort((a,b)=>b.top-a.top)[0].urun:null;lines();
    const top=L.reduce((a,l)=>a+l.miktar,0),ver=us.reduce((a,u)=>a+Math.min(u.top,u.ek),0);
    $("#srK",m).innerHTML=tab==="kul"?BP.kpi({l:"Kullanılabilir stok",v:top/1000,d:1,u:"bin m",hero:1,s:`<b>${L.length}</b> lot · <b>${us.length}</b> ürün`})+BP.kpi({l:"Siparişe verilebilir",v:ver/Math.max(1,top)*100,pre:"%",c:"var(--green)",ring:ver/Math.max(1,top)*100,s:`<b>${n(ver/1000,1)}</b> bin m açık sipariş kalanını karşılar`})+BP.kpi({l:"İşletme sarf",v:L.filter(l=>l.grp==="İşletme Sarf").length,u:"lot",c:"var(--orange)",s:"Öncelikli verilmesi gereken lotlar"})+BP.kpi({l:"Ort. stok yaşı",v:L.reduce((a,l)=>a+l.yas,0)/Math.max(1,L.length),u:"gün",c:"var(--violet)",s:"Ağırlıksız ortalama"})
      :BP.kpi({l:"Boş stok",v:top/1000,d:2,u:"bin m",hero:1,s:`<b>${L.length}</b> lot · <b>${us.length}</b> ürün`})+BP.kpi({l:"≈ Ağırlık",v:top*kgm[s]/1000,d:1,u:"ton",c:"var(--orange)",s:"Bağlanan sermaye göstergesi"})+BP.kpi({l:"180 günden eski",v:L.filter(l=>l.yas>180).length,u:"lot",c:"var(--red)",s:"Satış ekibine öncelikli liste"})+BP.kpi({l:"Potansiyel alıcı",v:us.reduce((a,u)=>a+u.mus,0),u:"müşteri",c:"var(--green)",s:"Son 12 ayda aynı ürünü alanlar"});
    $("#srInfo",m).textContent=`${n(L.length)} lot · ${n(top)} m`;BP.animate($("#srK",m))}
  function lines(){const L=data().filter(l=>l.urun===selU);lT.set(L);$("#srLc h3",m).textContent=selU?`Stok satırları · ${selU}`:"Stok satırları";
    $$("#srU tbody tr",m).forEach(tr=>{const c=tr.querySelector("td b");tr.classList.toggle("sel",!!c&&c.textContent===selU)})}
  function sipDrawer2(l){const o=sip.filter(y=>y.urun===l.urun&&y.kalan>0).map(y=>({...y,u:l.miktar>=y.kalan?["Tam karşılar","g",0]:["Kısmi","o",1],ver:Math.min(l.miktar,y.kalan)})).sort((a,b)=>a.u[2]-b.u[2]||a.termin-b.termin);
    BP.drawer(`Lot ${l.lot} · verilebileceği siparişler`,`${l.urun} · ${n(l.miktar)} m · ${l.lok}`,(o.length?note("Hat A11 yalnızca sorgular; ERP'de rezerv yapılmaz. Termini en yakın ve tam karşılanan satırlar üstte.","lock","var(--orange)"):note("Bu ürün için açık sipariş yok — boş stok sekmesinden alıcı müşterilere bakın.","alert","var(--red)"))+`<div id="so"></div>`,
     el=>BP.table($("#so",el),{rows:o,filters:false,h:false,cols:[{k:"no",t:"Sipariş",a:"l",cls:()=>"code"},{k:"mus",t:"Müşteri",a:"l"},{k:"ambalaj",t:"Ambalaj",a:"c"},{k:"kalan",t:"Kalan (m)"},{k:"ver",t:"Verilebilir (m)",cls:()=>"b"},{k:"termin",t:"Termin",a:"c",f:BP.d,sv:x=>+x.termin,cls:v=>v<BP.today?"neg":""},{k:"u",t:"Uygunluk",a:"l",f:v=>BP.badge(v[0],v[1]),sv:x=>-x.u[2]}]}))}
  function musDrawer(l){const r=BP.rng("mus12"+l.urun);const ms=r.shuffle(D.MUSTERI).slice(0,r.int(4,9)).map(x=>({mus:x,son:BP.addDays(BP.today,-r.int(8,360)),adet:r.int(1,9),mt:r.int(2,60)*500,bolge:r.pick(["Marmara","Ege","İç Anadolu","Karadeniz","Akdeniz","İhracat"])})).sort((a,b)=>b.son-a.son);
    BP.drawer(`${l.urun} · son 12 ayda alan müşteriler`,`Lot ${l.lot} · ${n(l.miktar)} m · ${l.yas} gündür stokta`,`<div id="mu"></div><button class="btn pri" style="margin-top:14px" onclick="BP.toast('Satış ekibine teklif listesi iletildi (demo)')">${BP.ic("users")}Satış ekibine listeyi gönder</button>`,
     el=>BP.table($("#mu",el),{rows:ms,filters:false,h:false,cols:[{k:"mus",t:"Müşteri",a:"l",f:v=>`<b>${v}</b>`},{k:"bolge",t:"Bölge",a:"l"},{k:"son",t:"Son alım",a:"c",f:BP.d,sv:x=>+x.son},{k:"adet",t:"Sipariş adedi"},{k:"mt",t:"12 ay toplam (m)"}]}))}
  BP.onSeg(m,"stab",v=>{tab=v;selU=null;draw()});
  $("#sGrp",m).onchange=e=>{grp=e.target.value;lok="";lokOpt();draw()};$("#sLok",m).onchange=e=>{lok=e.target.value;draw()};
  draw();
}});

/* ====================================================== 3. HAT PERFORMANSI */
function donem(ay){const T=BP.today,bas=new Date(T.getFullYear(),T.getMonth()-ay,1),sonAy=new Date(T.getFullYear(),T.getMonth()-ay+1,0);
  const all=[];for(let d=new Date(bas);d<=sonAy;d=BP.addDays(d,1))if(isG(d))all.push(new Date(d));
  const gun=ay===0?all.filter(d=>d<new Date(T.getFullYear(),T.getMonth(),T.getDate())):all;const g=gun.length?gun:all.slice(0,1);
  return {bas,son:g[g.length-1],gun:g,frac:g.length/all.length}}
function hpRows(s,ay){const dn=donem(ay);return D.hatVeri(s,ay).map((h,i)=>{const r=BP.rng("hp"+s+ay+i);const gU=Math.round(h.uretim*dn.frac),gH=Math.round(h.hedef*dn.frac);
  const calis=h.calis*dn.frac,durus=h.durus*dn.frac,hiz=gU/Math.max(1,calis);
  return {...h,i,birim:birim(h.hat),donem:BP.dk(dn.bas)+" – "+BP.dk(dn.son),gU,gH,tam:r.f(74,99),kesit:Math.round(r.int(14,64)*dn.frac)+1,malz:Math.round(r.int(20,96)*dn.frac)+2,ieS:Math.round(h.is*dn.frac)+1,
    calisS:calis,durusS:durus,run:calis/(calis+durus)*100,hiz,hHiz:hiz*r.f(1.02,1.24),maxHiz:hiz*r.f(1.3,1.6),dur:Object.fromEntries(Object.entries(h.durusNeden).map(([k,v])=>[k,v*dn.frac]))}})}
function hatGunDrawer(s,ay,h){const dn=donem(ay),r=BP.rng("hg"+s+ay+h.hat);let v=dn.gun.map(()=>r.f(.55,1.3));const sm=v.reduce((a,b)=>a+b,0);v=v.map(x=>x/sm*h.gU);const gh=h.gH/dn.gun.length;
  const lab=dn.gun.map(BP.dk);
  BP.drawer(`${h.hat} · günlük kırılım`,`${h.donem} · birim ${h.birim} · günlük hedef ${n(gh)} ${h.birim}`,
   `<div class="g g3 mb">${BP.kpi({l:"Gerçekleşen",v:h.gU,u:h.birim})}${BP.kpi({l:"Hedef",v:h.gH,u:h.birim,c:"var(--textMute)"})}${BP.kpi({l:"Hedef %",v:h.oran,pre:"%",ring:h.oran,c:h.oran>=100?"var(--green)":h.oran>=85?"var(--orange)":"var(--red)"})}</div>`+
   BP.card("Gün gün üretim",BP.bars({w:700,h:240,labels:lab,series:[{n:"Gerçekleşen",c:"#2C74E0",data:v},{n:"Günlük hedef",c:"#C9D5E6",data:v.map(()=>gh)}],yf:x=>n(x/1000)+"k"})+BP.legend([["Gerçekleşen","#2C74E0"],["Günlük hedef","#C9D5E6"]]),{ic:"chart",cls:"mb",sub:"Pazar günleri hariç"})+
   BP.card("Günün işleri",`<div class="pl-days" id="hgD" style="margin-bottom:10px">${BP.seg(dn.gun.slice(-10).map((d,i)=>[String(dn.gun.length-Math.min(10,dn.gun.length)+i),BP.dk(d)+" "+GUN[d.getDay()]]),String(dn.gun.length-1),"hgun",1)}</div><div id="hgT"></div>`,{ic:"cal",sub:"Gün seç → o gün hatta biten iş emirleri"}),
   el=>{const t=BP.table($("#hgT",el),{rows:[],filters:false,info:false,h:false,cols:[{k:"ie",t:"İş emri",a:"l",cls:()=>"code"},{k:"urun",t:"Ürün",a:"l"},{k:"mt",t:`Miktar (${h.birim})`},{k:"bas",t:"Başlangıç",a:"c"},{k:"bit",t:"Bitiş",a:"c"},{k:"kesit",t:"Ürün değişimi",a:"c",f:v=>v?BP.badge("Var","o"):BP.badge("Yok","n")}]});
     const show=i=>{const q=BP.rng("gj"+h.hat+i+ay);const k=q.int(3,7);let sa=6;const tot=v[i];const w=Array.from({length:k},()=>q.f(.5,1.5));const ws=w.reduce((a,b)=>a+b,0);
       t.set(w.map(x=>{const d=x/ws*22;const b=sa;sa+=d;return {ie:"IE-"+(55000+q.int(100,999)),urun:q.pick(D.URUNLER[s]),mt:Math.round(tot*x/ws),bas:hh(b),bit:hh(sa),kesit:q.chance(.4)}}))};
     const hh=x=>String(Math.floor(x)%24).padStart(2,"0")+":"+String(Math.floor(x%1*60)).padStart(2,"0");
     show(dn.gun.length-1);BP.onSeg(el,"hgun",x=>show(+x))});
}
BP.route("/hat-performans",{title:TT("Hat Performansı"),crumb:CR("Hat Performansı"),render(m,q){
  const s=SITE(q),T=BP.today;let ay=0,hat="",vw="ozet";
  const aylar=Array.from({length:12},(_,i)=>{const d=new Date(T.getFullYear(),T.getMonth()-i,1);return [String(i),BP.AYK[d.getMonth()]+" "+String(d.getFullYear()).slice(2)+(i===0?" (bu ay)":"")]});
  m.innerHTML=BP.ph(`${s} · Hat Performansı`,"Hat bazında aylık üretim miktarının hedefe göre gerçekleşmesini, iş tamamlama, ürün / malzeme değişimi, hız ve duruş nedenlerini karşılaştırır.",BP.siteSeg(s,"#/hat-performans"))+
   `<div class="card mb" data-fade><div class="pl-tools">
    <label class="fld"><span>Dönem</span>${BP.seg(aylar,"0","hpAy",1)}</label>
    <label class="fld"><span>Hat</span><select class="sel" id="hpHat" style="min-width:170px"><option value="">Tüm hatlar</option>${D.HATLAR[s].map(h=>`<option>${h}</option>`).join("")}</select></label>
    <label class="fld"><span>Görünüm</span>${BP.seg([["ozet","Hat Özeti"],["detay","Detay Analiz"],["durus","Duruş Analizi"]],"ozet","hpVw")}</label></div></div>
   ${note(`<b>Hedef</b> = önceki 3 tam ayın pazar dışı günlük ortalaması × dönemdeki iş günü. ${fx("Hedef % = Gerçekleşen / Hedef")} Bu ay için hedef bugüne kadar geçen iş günlerine göre oranlanır.`,"target","var(--green)")}
   <div id="hpBody"></div>`;
  const body=$("#hpBody",m);
  function draw(){const all=hpRows(s,ay),R=all.filter(h=>!hat||h.hat===hat);const mR=R.filter(h=>h.birim==="m"),kR=R.filter(h=>h.birim==="kg");
    const sum=(a,k)=>a.reduce((x,h)=>x+h[k],0);const oranT=sum(R,"gU")/Math.max(1,sum(R,"gH"))*100;
    if(vw==="ozet"){
      body.innerHTML=`<div class="g g5 mb">${BP.kpi({l:"Toplam miktar",v:sum(mR,"gU")/1000,d:1,u:"bin m",hero:1,s:`Hazırlık hatları: <b>${n(sum(kR,"gU")/1000,1)}</b> ton`})}
        ${BP.kpi({l:"Hedef gerçekleşme",v:oranT,pre:"%",c:oranT>=100?"var(--green)":"var(--orange)",ring:oranT,s:`Hedef ${n(sum(mR,"gH")/1000,1)} bin m + ${n(sum(kR,"gH")/1000,1)} ton`})}
        ${BP.kpi({l:"Hedefi tutan hat",v:R.filter(h=>h.oran>=100).length,u:"/ "+R.length,c:"var(--green)",s:`En iyi: <b>${R.slice().sort((a,b)=>b.oran-a.oran)[0].hat}</b>`})}
        ${BP.kpi({l:"Ürün değişimi",v:sum(R,"kesit"),u:"adet",c:"var(--violet)",s:`Malzeme kodu değişimi <b>${n(sum(R,"malz"))}</b>`})}
        ${BP.kpi({l:"Biten iş emri",v:sum(R,"ieS"),u:"adet",c:"var(--cyan)",s:`Ort. iş tamamlanma <b>%${n(sum(R,"tam")/R.length)}</b>`})}</div>
       ${BP.card("Hat özeti",`<div id="hpTablo"></div>`,{ic:"factory",np:1,cls:"mb",sub:"Satıra veya Detay'a tıkla → gün gün kırılım ve günün işleri"})}
       ${BP.card("Gerçekleşen vs hedef",BP.bars({w:1240,h:250,labels:R.map(h=>h.hat),series:[{n:"Gerçekleşen",c:"#2C74E0",data:R.map(h=>h.gU/1000)},{n:"Hedef",c:"#C9D5E6",data:R.map(h=>h.gH/1000)}],vals:R.length<=8,vf:v=>n(v,1),yf:v=>n(v)})+BP.legend([["Gerçekleşen","#2C74E0"],["Hedef","#C9D5E6"],["Birim: bin m (hazırlık hatlarında ton)","transparent"]]),{ic:"chart",sub:"Seçili dönem · hat bazında"})}`;
      BP.table($("#hpTablo",body),{rows:R,filters:false,h:false,info:false,onRow:h=>hatGunDrawer(s,ay,h),cols:[{k:"hat",t:"Hat",a:"l",f:v=>`<b>${v}</b>`},{k:"birim",t:"Birim",a:"c"},{k:"donem",t:"Dönem",a:"c"},{k:"gU",t:"Toplam miktar"},{k:"gH",t:"Hedef"},
        {k:"oran",t:"Hedef %",f:v=>`<div class="cellbar">${BP.pct(v)} ${BP.mini(v,v>=100?"var(--green)":v>=85?"var(--orange)":"var(--red)")}</div>`},{k:"tam",t:"İş tamamlanma %",f:v=>BP.pct(v)},{k:"kesit",t:"Ürün değ."},{k:"malz",t:"Malzeme kodu değ."},{k:"ieS",t:"İş emri"},{k:"hat",t:"",a:"c",nf:1,f:()=>smBtn("Detay")}],
        foot:(c,rs,i)=>i===0?"Toplam":["kesit","malz","ieS"].includes(c.k)?n(rs.reduce((a,x)=>a+x[c.k],0)):c.k==="oran"?BP.pct(oranT):""});
    } else if(vw==="detay"){
      body.innerHTML=`<div class="g g4 mb">${BP.kpi({l:"Çalışma saati",v:sum(R,"calisS"),u:"sa",hero:1,s:`${R.length} hat toplamı`})}${BP.kpi({l:"Run hour oranı",v:sum(R,"calisS")/(sum(R,"calisS")+sum(R,"durusS"))*100,pre:"%",c:"var(--green)",ring:sum(R,"calisS")/(sum(R,"calisS")+sum(R,"durusS"))*100,s:"Çalışma / (çalışma + duruş)"})}${BP.kpi({l:"Hız performansı",v:R.reduce((a,h)=>a+h.hiz/h.hHiz,0)/R.length*100,pre:"%",c:"var(--violet)",s:"Gerçek hız / standart hız ortalaması"})}${BP.kpi({l:"Duruş saati",v:sum(R,"durusS"),u:"sa",c:"var(--red)",s:"MES duruş kayıtları"})}</div>
       <div class="g g21 mb">${BP.card("Hız ve çalışma metrikleri",`<div id="hpDet"></div>`,{ic:"sliders",np:1,sub:"Hız = üretim / çalışma saati"})}
        ${BP.card("Hız performansı",BP.hbars(R.map(h=>{const p=h.hiz/h.hHiz*100;return {l:h.hat,p,v:BP.pct(p),c:p>=90?"var(--green)":p>=80?"var(--orange)":"var(--red)",t:90/1.0}}),{lw:130,rw:50}),{ic:"trend",sub:"Çizgi: %90 eşik"})}</div>
       ${BP.card("Çalışma / duruş saati",sbars({w:1240,h:240,labels:R.map(h=>h.hat),stacked:1,series:[{n:"Çalışma",c:"#0BA36B",data:R.map(h=>h.calisS)},{n:"Duruş",c:"#E23D36",data:R.map(h=>h.durusS)}],vals:1,vf:v=>n(v),yf:v=>n(v)})+BP.legend([["Çalışma (sa)","#0BA36B"],["Duruş (sa)","#E23D36"]]),{ic:"clock"})}`;
      BP.table($("#hpDet",body),{rows:R,filters:false,h:false,info:false,onRow:h=>hatGunDrawer(s,ay,h),cols:[{k:"hat",t:"Hat",a:"l",f:v=>`<b>${v}</b>`},{k:"hiz",t:"Ort. hız (/sa)",f:(v,h)=>n(v)+" "+h.birim},{k:"hHiz",t:"Standart hız",f:(v,h)=>n(v)+" "+h.birim},{k:"maxHiz",t:"Maks. hız",f:(v,h)=>n(v)+" "+h.birim},{k:"calisS",t:"Çalışma (sa)"},{k:"durusS",t:"Duruş (sa)"},{k:"run",t:"Run hour %",f:v=>`<div class="cellbar">${BP.pct(v)} ${BP.mini(v)}</div>`}]});
    } else {
      const tot=NEDEN.map(([k,c])=>({k,c,v:R.reduce((a,h)=>a+h.dur[k],0)})).sort((a,b)=>b.v-a.v);const TT=tot.reduce((a,x)=>a+x.v,0);let cum=0;tot.forEach(x=>{x.p=x.v/TT*100;cum+=x.p;x.cum=cum});
      body.innerHTML=`<div class="g g4 mb">${BP.kpi({l:"Toplam duruş",v:TT,u:"sa",hero:1,s:`${R.length} hat · MES kayıtları`})}${BP.kpi({l:"En büyük neden",raw:1,v:`<span style="font-size:20px">${tot[0].k}</span>`,c:tot[0].c,s:`<b>%${n(tot[0].p)}</b> pay · ${n(tot[0].v)} sa`})}${BP.kpi({l:"Arıza",v:tot.find(x=>x.k==="Arıza").v,u:"sa",c:"var(--red)",s:"Plansız duruş"})}${BP.kpi({l:"En çok duran hat",raw:1,v:`<span style="font-size:20px">${R.slice().sort((a,b)=>Object.values(b.dur).reduce((x,y)=>x+y,0)-Object.values(a.dur).reduce((x,y)=>x+y,0))[0].hat}</span>`,c:"var(--orange)",s:"Toplam duruş saatine göre"})}</div>
       <div class="g g21 mb">${BP.card("Hat bazında duruş · nedenlere göre",sbars({w:860,h:300,labels:R.map(h=>h.hat),stacked:1,series:NEDEN.map(([k,c])=>({n:k,c,data:R.map(h=>h.dur[k])})),vals:1,vf:v=>n(v),yf:v=>n(v)})+BP.legend(NEDEN),{ic:"alert",icc:"#E23D36",sub:"Saat · yığılmış"})}
        ${BP.card("Pareto",`<div id="hpPar"></div>`,{ic:"chart",np:1,sub:"Neden bazında pay ve kümülatif"})}</div>`;
      BP.table($("#hpPar",body),{rows:tot,filters:false,h:false,info:false,cols:[{k:"k",t:"Neden",a:"l",f:(v,x)=>`<span class="dot" style="background:${x.c};margin-right:7px"></span>${v}`},{k:"v",t:"Saat"},{k:"p",t:"Pay",f:v=>BP.pct(v)},{k:"cum",t:"Kümülatif",f:v=>`<div class="cellbar">${BP.pct(v)} ${BP.mini(v,"var(--navy3)")}</div>`}]});
    }
    BP.animate(body)}
  body.addEventListener("click",e=>{if(e.target.closest(".pl-sm")){const tr=e.target.closest("tr");tr&&tr.click()}});
  BP.onSeg(m,"hpAy",v=>{ay=+v;draw()});BP.onSeg(m,"hpVw",v=>{vw=v;draw()});$("#hpHat",m).onchange=e=>{hat=e.target.value;draw()};
  draw();
}});

/* ====================================================== 4. ÜRETİM & SIRA UYUMU */
const SQC={g:["Sırasında çekildi","var(--green)","Sırasında"],o:["Sıra dışı çekildi","var(--orange)","Sıra dışı"],r:["Atlandı","var(--red)","Atlandı"],n:["Sırası gelmedi","var(--borderStrong)","Bekliyor"]};
function siraVeri(s,mod){const hv=D.hatVeri(s,0);return hv.map((h,i)=>{const r=BP.rng("sq"+s+mod+i);const N=mod==="canli"?r.int(8,18):r.int(40,110);const cek=mod==="canli"?r.int(2,Math.max(3,N-3)):N-r.int(0,4);
  const seq=Array.from({length:N},(_,j)=>j<cek?(r.chance(.09)?"r":r.chance(.13)?"o":"g"):"n");
  const c=k=>seq.filter(x=>x===k).length;const hedef=mod==="canli"?Math.round(h.hedef/25):Math.round(h.hedef*donem(0).frac);const ur=Math.round(hedef*r.f(.62,1.12));
  return {hat:h.hat,birim:birim(h.hat),seq,N,g:c("g"),o:c("o"),r:c("r"),nn:c("n"),cek:c("g")+c("o"),uyum:c("g")/Math.max(1,c("g")+c("o"))*100,hedef,ur,hp:ur/hedef*100,tam:Math.max(0,c("g")+c("o")-r.int(0,2)),baska:r.int(0,mod==="canli"?2:6),son:saat(new Date(+BP.today-r.int(5,150)*6e4))}})}
function siraDrawer(s,x,mod){const r=BP.rng("sd"+x.hat+mod);let pc=0;let t=new Date(+BP.today-x.cek*45*6e4);
  const L=x.seq.map((k,j)=>{const ie="IE-"+(55000+r.int(100,999));if(k!=="n")t=new Date(+t+r.int(20,70)*6e4);return {sira:j+1,ie,urun:r.pick(D.URUNLER[s]),mt:r.pick([500,1000,2000,3000,4000]),k,cek:k==="g"||k==="o"?BP.dk(t)+" "+saat(t):"–",kisim:k==="g"||k==="o"?(++pc<=x.tam?"Tamam":"Kısmi"):"–"}});
  BP.drawer(`${x.hat} · iş emri sırası`,`${mod==="canli"?"Bugünkü liste":"Ay özeti"} · sıra uyumu %${n(x.uyum)} · ${x.cek} iş emri çekildi`,BP.legend(Object.values(SQC).map(([a,b])=>[a,b]))+`<div id="sq" style="margin-top:12px"></div>`,
   el=>BP.table($("#sq",el),{rows:L,filters:false,h:false,limit:200,cols:[{k:"sira",t:"Plan sırası",a:"c"},{k:"ie",t:"İş emri",a:"l",cls:()=>"code"},{k:"urun",t:"Ürün",a:"l"},{k:"mt",t:"Miktar (m)"},{k:"cek",t:"Çekilme",a:"c"},{k:"kisim",t:"Tamam/kısmi",a:"c"},{k:"k",t:"Durum",a:"l",f:v=>`<span class="dot" style="background:${SQC[v][1]};margin-right:7px"></span>${SQC[v][2]}`}]}))}
BP.route("/sira-uyumu",{title:TT("Üretim & Sıra Uyumu"),crumb:CR("Üretim & Sıra Uyumu"),render(m,q){
  const s=SITE(q);let mod="canli";
  m.innerHTML=BP.ph(`${s} · Üretim & Sıra Uyumu`,"Hatların hedefe göre üretimini ve iş emirlerinin planlanan sırada çekilip çekilmediğini hat hat izler; sıra dışı ve atlanan işler tek bakışta görünür.",
    BP.seg([["canli","Canlı · bugün"],["ay","Ay özeti"]],"canli","sqm")+BP.siteSeg(s,"#/sira-uyumu"))+`<div id="sqK" class="g g4 mb"></div>
   <div class="card mb" data-fade><div class="bd" style="display:flex;gap:18px;align-items:center;flex-wrap:wrap;padding:10px 16px">${BP.legend(Object.values(SQC).map(([a,b])=>[a,b]))}<span style="margin-left:auto;font-size:12.5px" class="dim">${fx("Sıra uyumu = sırasında çekilen / çekilen")}${fx("Hedef % = üretim / hedef")}</span></div></div>
   <div id="siraKartlar" class="g g4 mb"></div>`;
  function draw(){const V=siraVeri(s,mod);const S=k=>V.reduce((a,x)=>a+x[k],0);const hp=S("ur")/S("hedef")*100,uy=S("g")/Math.max(1,S("cek"))*100;
    $("#sqK",m).innerHTML=BP.kpi({l:"Hedefli hat üretimi",v:hp,pre:"%",hero:1,s:`${mod==="canli"?"Bugün":"Ay içi"} · ${V.length} hat · hedefi tutan <b>${V.filter(x=>x.hp>=100).length}</b>`})+
      BP.kpi({l:"Genel sıra uyumu",v:uy,pre:"%",c:uy>=85?"var(--green)":"var(--orange)",ring:uy,s:`<b>${S("g")}</b> iş emri sırasında çekildi`})+
      BP.kpi({l:"Çekilen iş emri",v:S("cek"),u:"adet",c:"var(--blue)",s:`Sıra dışı <b>${S("o")}</b> · başka hatta <b>${S("baska")}</b>`})+
      BP.kpi({l:"Atlanan iş emri",v:S("r"),u:"adet",c:"var(--red)",s:`Sırası gelmeyen <b>${S("nn")}</b> iş emri bekliyor`});
    const MX=mod==="canli"?40:60;
    $("#siraKartlar",m).innerHTML=V.map((x,i)=>`<div class="sk-wrap" data-sq="${i}">${BP.card(x.hat,
      `<div class="sk-top"><div class="sk-rg">${BP.ring(x.hp,x.hp>=100?"var(--green)":x.hp>=85?"var(--orange)":"var(--red)",56,6,"%"+n(x.hp))}HEDEF</div><div class="sk-rg">${BP.ring(x.uyum,"var(--blue)",56,6,"%"+n(x.uyum))}SIRA UYUMU</div>
       <dl class="sk-m"><dt>Üretim</dt><dd>${n(x.ur)} ${x.birim}</dd><dt>Hedef</dt><dd>${n(x.hedef)} ${x.birim}</dd><dt>Tamam/kısmi</dt><dd>${x.tam} / ${x.cek-x.tam}</dd><dt>Sıra dışı</dt><dd class="${x.o?"wn":""}">${x.o}</dd><dt>Atlanan</dt><dd class="${x.r?"dn":""}">${x.r}</dd><dt>Başka hatta</dt><dd>${x.baska}</dd></dl></div>
       <div class="sk-seq"><div class="seqs">${x.seq.slice(0,MX).map((k,j)=>`<i style="background:${SQC[k][1]}" title="${j+1}. sıra · ${SQC[k][0]}"></i>`).join("")}${x.N>MX?`<span class="muted" style="font-size:11px;margin-left:4px">+${x.N-MX}</span>`:""}</div></div>`,
      {ic:"factory",icc:x.uyum>=85?"#0BA36B":"#E8890B",sub:`${x.N} iş emri · son çekim ${x.son}`,act:BP.badge(x.hp>=100?"Hedefte":x.hp>=85?"Yakın":"Geride",x.hp>=100?"g":x.hp>=85?"o":"r")})}</div>`).join("");
    $$("[data-sq]",m).forEach(el=>el.onclick=()=>siraDrawer(s,V[+el.dataset.sq],mod));BP.animate(m)}
  BP.onSeg(m,"sqm",v=>{mod=v;draw()});draw();
}});

/* ====================================================== 5. KAPATILACAK İŞ EMİRLERİ */
function kieVeri(s){const r=BP.rng("kie"+s);return Array.from({length:s==="D"?18:46},(_,i)=>{const T0=r.pick([1000,2000,3000,4000,6000,8000,10000]);const kap=r.chance(.58);
  const iptal=r.chance(.25)?Math.round(T0*r.f(.05,.3)/100)*100:0;let rez=0,kalan=0,neden="";
  if(!kap){const t=r();if(t<.6){rez=Math.round((T0-iptal)*r.f(.1,.5)/100)*100;neden="Rezerve, sevk bekliyor"}else if(t<.85){kalan=Math.round(T0*r.f(.002,.018));neden="Kalan tolerans içinde (<%2)"}else{rez=Math.round((T0-iptal)*r.f(.05,.2)/100)*100;neden="Satırda iptal + rezerv"}}
  const fat=T0-iptal-rez-kalan;return {ie:"IE-"+(54000+r.int(0,999)+i*7),hat:r.pick(D.HATLAR[s]),urun:r.pick(D.URUNLER[s]),acilis:BP.addDays(BP.today,-r.int(18,160)),satir:r.int(1,6),top:T0,uretilen:Math.round(T0*r.f(1,1.03)),fat,sevk:fat+(neden.startsWith("Rez")?0:0),iptal,rez,kalan,kap,neden:kap?(iptal?"Faturalanan + iptal = sipariş":"Tamamı faturalandı"):neden}})}
BP.route("/kapatilacak-ie",{title:TT("Kapatılacak İş Emirleri"),crumb:CR("Kapatılacak İş Emirleri"),render(m,q){
  const s=SITE(q),A=kieVeri(s),K=A.filter(x=>x.kap),C=A.filter(x=>!x.kap);let tab="k";
  m.innerHTML=BP.ph(`${s} · Kapatılacak İş Emirleri`,"Bağlı sipariş satırları faturalanmış, sevk edilmiş veya iptal edilmiş olduğu hâlde ERP'de açık kalan iş emirlerini kapatma önerisiyle listeler.",BP.siteSeg(s,"#/kapatilacak-ie"))+
   `<div class="g g4 mb">${BP.kpi({l:"Kapatılabilir",v:K.length,u:"iş emri",c:"var(--green)",hero:1,s:"Kalan 0 · rezerv yok · tamamı faturalı / iptal"})}${BP.kpi({l:"Kontrol et",v:C.length,u:"iş emri",c:"var(--orange)",s:`<b>${C.filter(x=>x.rez>0).length}</b> tanesinde sevk bekleyen rezerv var`})}${BP.kpi({l:"Açık kalan iş emri",v:A.length,u:"adet",c:"var(--blue)",s:`Toplam <b>${n(A.reduce((a,x)=>a+x.top,0)/1000,1)}</b> bin m sipariş`})}${BP.kpi({l:"En eski açılış",v:Math.max(...A.map(x=>BP.daysBetween(x.acilis,BP.today))),u:"gün",c:"var(--red)",s:"Kapatılmayı bekleyen en eski iş emri"})}</div>
   ${note("<b>Kalan 0</b>, rezervle karşılanıp sevk beklediğini gösterir; kapatmadan önce kontrol edin. Kapatma işlemi ERP'de yapılır — bu ekran yalnızca öneri listesi üretir.","alert","var(--orange)")}
   ${BP.card("İş emri listesi",`<div style="padding:10px 14px;border-bottom:1px solid var(--border);display:flex;gap:10px;align-items:center">${BP.seg([["k",`Kapatılabilir (${K.length})`],["c",`Kontrol et (${C.length})`]],"k","kt")}<span class="muted" style="font-size:12px">Satıra tıkla → bağlı sipariş satırları</span><button class="btn" style="margin-left:auto" onclick="BP.toast('Kapatma listesi Excel olarak hazırlandı (demo)')">${BP.ic("dl")}Listeyi indir</button></div><div id="kT"></div>`,{ic:"check",icc:"#0BA36B",np:1,sub:"ERP iş emri + sipariş satırı + fatura kayıtları"})}`;
  const tb=BP.table($("#kT",m),{rows:K,maxh:560,sort:"acilis",dir:1,onRow:x=>bagli(x),cols:[{k:"ie",t:"İş emri",a:"l",cls:()=>"code"},{k:"hat",t:"Hat",a:"l"},{k:"urun",t:"Ürün",a:"l"},{k:"acilis",t:"Açılış",a:"c",f:BP.d,sv:x=>+x.acilis,fv:x=>BP.d(x.acilis)},{k:"satir",t:"Bağlı satır"},{k:"top",t:"Sipariş (m)"},{k:"uretilen",t:"Üretilen"},
    {k:"fat",t:"Faturalanan"},{k:"sevk",t:"Sevk"},{k:"iptal",t:"İptal",f:v=>v?n(v):"–"},{k:"rez",t:"Rezerve",f:v=>v?`<b class="wn">${n(v)}</b>`:"–"},{k:"kalan",t:"Kalan",f:v=>v?`<b class="wn">${n(v)}</b>`:"0"},
    {k:"kap",t:"Öneri",a:"l",f:(v,x)=>BP.badge(v?"Kapat":"Kontrol et",v?"g":"o")+` <span class="muted" style="font-size:11.5px">${x.neden}</span>`}]});
  BP.onSeg(m,"kt",v=>{tab=v;tb.set(v==="k"?K:C)});
  function bagli(x){const r=BP.rng("bg"+x.ie);let kal=x.top;const L=Array.from({length:x.satir},(_,i)=>{const mt=i===x.satir-1?kal:Math.round(kal*r.f(.2,.5)/100)*100;kal-=mt;return {no:"*"+(126000+r.int(0,2999))+"/"+(i+1)+"/1",mus:r.pick(D.MUSTERI),mt}});
    let f=x.fat,ip=x.iptal,rz=x.rez,kl=x.kalan;L.forEach(l=>{let k=l.mt;const a=Math.min(k,ip);ip-=a;k-=a;const b=Math.min(k,rz);rz-=b;k-=b;const c=Math.min(k,kl);kl-=c;k-=c;l.iptal=a;l.rez=b;l.kalan=c;l.fat=k;l.durum=b?"Sevk bekliyor":c?"Kalan var":a&&!k?"İptal":"Faturalandı"});
    BP.drawer(`${x.ie} · bağlı sipariş satırları`,`${x.hat} · ${x.urun} · açılış ${BP.d(x.acilis)}`,`<div class="g g3 mb">${BP.kpi({l:"Öneri",raw:1,v:x.kap?"Kapat":"Kontrol et",c:x.kap?"var(--green)":"var(--orange)",s:x.neden})}${BP.kpi({l:"Faturalanan",v:x.fat,u:"m",c:"var(--blue)"})}${BP.kpi({l:"Rezerve + kalan",v:x.rez+x.kalan,u:"m",c:"var(--red)"})}</div><div id="bT"></div>`,
     el=>BP.table($("#bT",el),{rows:L,filters:false,h:false,cols:[{k:"no",t:"Sipariş",a:"l",cls:()=>"code"},{k:"mus",t:"Müşteri",a:"l"},{k:"mt",t:"Sipariş (m)"},{k:"fat",t:"Faturalanan"},{k:"iptal",t:"İptal"},{k:"rez",t:"Rezerve"},{k:"kalan",t:"Kalan"},{k:"durum",t:"Durum",a:"l",f:v=>BP.badge(v,v==="Faturalandı"?"g":v==="İptal"?"n":"o")}]}))}
}});

/* ====================================================== 6. SATIŞ YÖNLENDİRME */
const UFUK=15;
function aileVeri(s){const fams=[...new Set(D.URUNLER[s].map(aile))];const H=D.HATLAR[s];
  return fams.map((f,i)=>{const r=BP.rng("aile"+s+f);const gh=Math.round(({A:r.int(6,22),B:r.int(8,26),C:r.int(3,9),D:r.int(2,6)})[s]*1000);
    const dol=r.f(42,128),yuk=gh*UFUK*dol/100;const tez=yuk*r.f(.4,.6),gec=yuk*r.f(.1,.25),ieY=yuk-tez-gec;
    const alin=Math.max(0,gh*UFUK-yuk);const kg=kgm[s]*r.f(.5,1.6);
    const gun=Math.ceil(yuk/gh)+2;
    return {f,gh,dol,yuk,tez,gec,ieY,alin,ton:alin*kg/1000,kg,sevk:addIsG(BP.today,gun),gun,hat:H[(i*3+2)%H.length],hat2:H[(i*5+4)%H.length],
      dur:dol<80?["Sipariş alınabilir","g"]:dol<=100?["Sınırlı","o"]:["Dolu","r"]}})}
BP.route("/aile-yonlendirme",{title:TT("Satış Yönlendirme"),crumb:CR("Satış Yönlendirme"),render(m,q){
  const s=SITE(q),A=aileVeri(s);
  m.innerHTML=BP.ph(`${s} · Satış Yönlendirme`,"Ürün ailesi bazında hat doluluğunu satış diline çevirir: hangi aileden ne kadar yeni sipariş alınabileceğini ve tahmini sevk tarihini gösterir.",
    BP.seg([["satis","Satış Görünümü"],["detay","Detaylı Görünüm"]],"satis","av")+BP.siteSeg(s,"#/aile-yonlendirme"))+
   `<div class="g g4 mb">${BP.kpi({l:"Sipariş alınabilir",v:A.filter(x=>x.dur[1]==="g").length,u:"aile",c:"var(--green)",hero:1,s:A.filter(x=>x.dur[1]==="g").map(x=>x.f).join(" · ")||"–"})}${BP.kpi({l:"Sınırlı",v:A.filter(x=>x.dur[1]==="o").length,u:"aile",c:"var(--orange)",s:A.filter(x=>x.dur[1]==="o").map(x=>x.f).join(" · ")||"–"})}${BP.kpi({l:"Dolu",v:A.filter(x=>x.dur[1]==="r").length,u:"aile",c:"var(--red)",s:A.filter(x=>x.dur[1]==="r").map(x=>x.f).join(" · ")||"–"})}${BP.kpi({l:"Toplam alınabilir",v:A.reduce((a,x)=>a+x.ton,0),d:1,u:"ton",c:"var(--blue)",s:`Önümüzdeki <b>${UFUK}</b> iş günü içinde`})}</div>
   ${note(`${fx("Doluluk = (tezgah + termini geçmiş + iş emri açılmamış terminli siparişler) ÷ (günlük hedef × iş günü)")} Ufuk: ${UFUK} iş günü · %80 altı <b>Sipariş alınabilir</b>, %80–100 <b>Sınırlı</b>, %100 üstü <b>Dolu</b>.`,"target","var(--green)")}
   <div id="aileKartlar" class="g g4 mb"></div><div id="aDet" style="display:none"></div>`;
  $("#aileKartlar",m).innerHTML=A.map((x,i)=>`<div class="fam-wrap" data-fam="${i}">${BP.card(x.f,
    `<div class="fam-big"><b style="color:${x.dur[1]==="g"?"var(--green)":x.dur[1]==="o"?"var(--orange)":"var(--red)"}">%${n(x.dol)}</b><span class="muted">doluluk</span></div>
     <div class="fam-bar"><i style="width:${Math.min(100,x.dol/1.2)}%;background:${x.dur[1]==="g"?"var(--green)":x.dur[1]==="o"?"var(--orange)":"var(--red)"}" data-grow="x"></i><em title="%100"></em></div>
     <div class="fam-kv"><div><span>Alınabilir</span><b>${x.alin>0?n(x.ton,1)+" ton":"—"}</b><div class="muted" style="font-size:11.5px">${x.alin>0?"≈ "+n(x.alin/1000,1)+" bin m":"kapasite dolu"}</div></div><div><span>Tahmini sevk</span><b>${BP.d(x.sevk)}</b><div class="muted" style="font-size:11.5px">${x.gun} iş günü · ${GUN[x.sevk.getDay()]}</div></div></div>`,
    {ic:"layers",icc:x.dur[1]==="g"?"#0BA36B":x.dur[1]==="o"?"#E8890B":"#E23D36",sub:`Ana hat: ${x.hat}`,act:BP.badge(x.dur[0],x.dur[1])})}</div>`).join("");
  $$("[data-fam]",m).forEach(el=>el.onclick=()=>famDrawer(A[+el.dataset.fam]));
  function famDrawer(x){const rows=D.siparisler(s).filter(o=>aile(o.urun)===x.f);
    BP.drawer(`${x.f} ailesi · yük kırılımı`,`Günlük hedef ${n(x.gh)} m · ufuk ${UFUK} iş günü · kapasite ${n(x.gh*UFUK)} m`,
     BP.card("Yük bileşenleri",BP.hbars([{l:"Tezgahta (açık İE)",p:x.tez/(x.gh*UFUK)*100,v:n(x.tez/1000,1)+" bin m",c:"var(--blue)"},{l:"Termini geçmiş",p:x.gec/(x.gh*UFUK)*100,v:n(x.gec/1000,1)+" bin m",c:"var(--red)"},{l:"İE açılmamış terminli",p:x.ieY/(x.gh*UFUK)*100,v:n(x.ieY/1000,1)+" bin m",c:"var(--orange)"},{l:"Boş kapasite",p:x.alin/(x.gh*UFUK)*100,v:n(x.alin/1000,1)+" bin m",c:"var(--green)"}],{lw:170,rw:70}),{ic:"layers",cls:"mb",sub:"Kapasiteye oranla"})+
     BP.card("Ailedeki açık siparişler",`<div id="fs"></div>`,{ic:"box",np:1}),el=>BP.sipTablo($("#fs",el),rows,{maxh:420}))}
  BP.onSeg(m,"av",v=>{$("#aileKartlar",m).style.display=v==="satis"?"":"none";const d=$("#aDet",m);d.style.display=v==="detay"?"":"none";if(v==="detay"&&!d.innerHTML)detay(d)});
  function detay(d){const L=D.hatVeri(s,0).map((h,i)=>{const r=BP.rng("ad"+s+i);const gh=Math.round(h.hedef/25);const dol=h.doluluk*r.f(.75,1.3);const yuk=gh*UFUK*dol/100;const tez=yuk*r.f(.45,.6),gec=yuk*r.f(.08,.22);
      return {hat:h.hat,birim:birim(h.hat),aile:A.filter(a=>a.hat===h.hat||a.hat2===h.hat).map(a=>a.f).join(", ")||"Yarı mamul",tez,gec,ieY:yuk-tez-gec,yuk,gh,ig:UFUK,dol,bos:addIsG(BP.today,Math.ceil(yuk/gh)),dur:dol<80?["Sipariş alınabilir","g"]:dol<=100?["Sınırlı","o"]:["Dolu","r"]}});
    d.innerHTML=BP.card("Hat bazında doluluk",`<div id="adT"></div>`,{ic:"factory",np:1,sub:"Ürün ailesi → hat eşleşmesi · birim: hattın üretim birimi"})+`<div class="mb"></div>`+BP.card("Doluluk · hat bazında",BP.bars({w:1240,h:230,labels:L.map(x=>x.hat),series:[{n:"Doluluk %",c:"#2C74E0",data:L.map(x=>x.dol)}],vals:1,vf:v=>"%"+n(v),yf:v=>"%"+n(v)}),{ic:"chart"});
    BP.table($("#adT",d),{rows:L,filters:false,h:false,info:false,sort:"dol",cols:[{k:"hat",t:"Hat",a:"l",f:v=>`<b>${v}</b>`},{k:"aile",t:"Aileler",a:"l"},{k:"tez",t:"Tezgah"},{k:"gec",t:"Termini geçmiş"},{k:"ieY",t:"İE açılmamış"},{k:"yuk",t:"Toplam yük"},{k:"gh",t:"Günlük hedef"},{k:"ig",t:"İş günü"},
      {k:"dol",t:"Doluluk",f:v=>`<div class="cellbar">${BP.pct(v)} ${BP.mini(Math.min(v,100),v<80?"var(--green)":v<=100?"var(--orange)":"var(--red)")}</div>`},{k:"bos",t:"Boşalma",a:"c",f:BP.d,sv:x=>+x.bos},{k:"dur",t:"Durum",a:"l",f:v=>BP.badge(v[0],v[1]),sv:x=>x.dol}]});BP.animate(d)}
}});

/* ====================================================== 7. HAT DURUM (KLF-AKT-İLETKEN) */
const HD_HAT={A:[["Montaj",["Hat A8","Hat A9"]],["Aktarma",["Aktarma 1","Aktarma 2","Aktarma 3"]],["Ara ürün",["Hat A1","Hat A2","Hat A6","Hat A7"]]],
  C:[["Montaj",["Hat C7","Hat C3"]],["Aktarma",["Aktarma C1","Aktarma C2"]],["Ara ürün",["Hat C1","Hat C2","Hat C5"]]]};
const HDS={cal:["Çalışıyor","#0BA36B"],sira:["Sırada","#2C74E0"],malz:["Malzeme bekliyor","#E8890B"],dur:["Duruş","#E23D36"]};
BP.route("/hat-durum",{title:TT("Hat Durum"),crumb:CR("Hat Durum"),render(m,q){
  const s=SITE(q);
  if(!HD_HAT[s]){m.innerHTML=BP.ph(`${s} · Hat Durum`,"Montaj, aktarma ve ara ürün hatlarının önümüzdeki 7 günlük iş durumu.",BP.siteSeg(s,"#/hat-durum"))+
    BP.card("Bu rapor bu site için kullanılmıyor",`<div class="empty">${BP.ic("info",'style="width:34px;height:34px;color:var(--blue)"')}<p style="font-size:14px;color:var(--textDim)"><b>${s}</b> sitesinde montaj / aktarma / ara ürün ayrımıyla hat durum raporu tutulmaz. Rapor yalnızca <b>A</b> ve <b>C</b> siteleri için hazırlanır.</p><div style="display:flex;gap:10px;justify-content:center"><a class="btn pri" href="#/hat-durum?s=A">A hat durumu</a><a class="btn" href="#/hat-durum?s=C">C hat durumu</a></div></div>`,{ic:"info"});return}
  const T0=new Date(BP.today);T0.setMinutes(0,0,0);const SPAN=168;const rows=[];
  HD_HAT[s].forEach(([g,hs])=>hs.forEach(h=>{const r=BP.rng("hd"+s+h);const B=[];let t=0;const ilk=r();let first=ilk<.68?"cal":ilk<.84?"malz":"dur";
    while(t<SPAN){let st=B.length===0?first:B.length===1&&first!=="cal"?"cal":r.chance(.1)?"malz":r.chance(.05)?"dur":"sira";if(B.length===1&&first!=="cal")st="cal";
      if(B.length>0&&r.chance(.07)){t+=r.f(3,10);continue}
      const d=st==="dur"?r.f(2,6):st==="malz"?r.f(3,9):r.f(4,20);B.push({st,t0:t,t1:Math.min(SPAN,t+d),ie:"IE-"+(55000+r.int(100,999)),urun:r.pick(D.URUNLER[s]),mt:r.pick([2000,4000,6000,8000,12000,20000]),neden:st==="dur"?r.pick(["Planlı bakım","Arıza","Kalıp değişimi"]):st==="malz"?r.pick(["Karışım K-01","Hammadde R-01","Ambalaj","Yarı mamul"]):""});t+=d}
    const yuk=B.filter(b=>b.st!=="dur").reduce((a,b)=>a+b.t1-b.t0,0);let bos=null;for(let i=1;i<B.length;i++)if(B[i].t0-B[i-1].t1>.5){bos=B[i-1].t1;break}
    rows.push({g,hat:h,B,st:B[0].st,ie:B[0].ie,is:B.filter(b=>b.st!=="dur").length,yuk,dol:yuk/SPAN*100,malz:B.filter(b=>b.st==="malz").length,bos})}));
  const tt=h=>new Date(+T0+h*36e5);const days=Array.from({length:7},(_,i)=>tt(i*24));
  const now=new Date(BP.today);const yen=new Date(now);yen.setHours(now.getHours()-now.getHours()%2,0,0,0);
  m.innerHTML=BP.ph(`${s} · Hat Durum (Montaj-Aktarma-Ara ürün)`,"Montaj, aktarma ve ara ürün hatlarında şu an ne çalıştığını ve önümüzdeki 7 günün iş sırasını durum renkleriyle tek şeritte gösterir.",BP.siteSeg(s,"#/hat-durum"))+
   `<div class="g g4 mb">${BP.kpi({l:"Çalışan hat",v:rows.filter(x=>x.st==="cal").length,u:"/ "+rows.length,hero:1,s:"Şu an üretimde olan hatlar"})}${BP.kpi({l:"Malzeme bekleyen iş",v:rows.reduce((a,x)=>a+x.malz,0),u:"iş",c:"var(--orange)",s:`<b>${rows.filter(x=>x.st==="malz").length}</b> hat şu an malzeme bekliyor`})}${BP.kpi({l:"Duruşta",v:rows.filter(x=>x.st==="dur").length,u:"hat",c:"var(--red)",s:"Arıza / bakım / kalıp değişimi"})}${BP.kpi({l:"7 günlük doluluk",v:rows.reduce((a,x)=>a+x.dol,0)/rows.length,pre:"%",c:"var(--green)",ring:rows.reduce((a,x)=>a+x.dol,0)/rows.length,s:"Planlı iş saati / 168 saat"})}</div>
   ${note(`Rapor <b>2 saatte bir</b> yenilenir · son yenileme <b>${BP.dk(yen)} ${saat(yen)}</b>. Kırmızı dikey çizgi: şimdi. Bloğa tıkla → iş emri detayı.`,"clock")}
   ${BP.card("7 günlük hat durumu",`<div class="tw"><div class="gt"><div class="gt-hd"><div>Hat</div><div class="gt-days">${days.map(d=>`<div>${GUN[d.getDay()]} ${BP.dk(d)} <span style="opacity:.6;font-weight:500">${saat(d)}</span></div>`).join("")}</div></div>
     ${HD_HAT[s].map(([g])=>`<div class="gt-grp">${g} hatları</div>`+rows.filter(x=>x.g===g).map(x=>`<div class="gt-row"><div class="gt-lab">${x.hat}<small>${HDS[x.st][0]}</small></div><div class="gt-tr"><div class="gt-now"></div>${x.B.map((b,j)=>`<div class="gt-b" data-b="${rows.indexOf(x)}:${j}" style="left:${b.t0/SPAN*100}%;width:calc(${(b.t1-b.t0)/SPAN*100}% - 2px);background:${HDS[b.st][1]}" title="${b.ie} · ${b.urun} · ${HDS[b.st][0]}">${b.t1-b.t0>7?(b.st==="dur"?b.neden:b.ie):""}</div>`).join("")}</div></div>`).join("")).join("")}
     </div></div><div style="padding:10px 16px;border-top:1px solid var(--border)">${BP.legend(Object.values(HDS).concat([["Boş kapasite","#E3E9F2"]]).map(([a,b])=>[a,b]))}</div>`,{ic:"cal",np:1,sub:"Üretim planı + MES anlık durum"})}
   <div class="mb"></div>${BP.card("Hat özeti",`<div id="hdT"></div>`,{ic:"factory",np:1})}`;
  BP.table($("#hdT",m),{rows,filters:false,h:false,info:false,cols:[{k:"g",t:"Grup",a:"l"},{k:"hat",t:"Hat",a:"l",f:v=>`<b>${v}</b>`},{k:"st",t:"Şu an",a:"l",f:v=>`<span class="bdg" style="background:${HDS[v][1]}22;color:${HDS[v][1]}"><span class="dot" style="background:${HDS[v][1]}"></span>${HDS[v][0]}</span>`},{k:"ie",t:"Aktif iş emri",a:"l",cls:()=>"code"},{k:"is",t:"7 gün iş"},{k:"yuk",t:"Yük (sa)"},{k:"dol",t:"Doluluk",f:v=>`<div class="cellbar">${BP.pct(v)} ${BP.mini(v,v>92?"var(--red)":v>75?"var(--orange)":"var(--green)")}</div>`},{k:"malz",t:"Malzeme bekleyen",cls:v=>v>1?"neg":""},{k:"bos",t:"İlk boşluk",a:"c",f:v=>v==null?BP.badge("7 gün dolu","r"):BP.dk(tt(v))+" "+saat(tt(v)),sv:x=>x.bos==null?999:x.bos}]});
  m.addEventListener("click",e=>{const b=e.target.closest("[data-b]");if(!b)return;const [i,j]=b.dataset.b.split(":").map(Number);const x=rows[i],k=x.B[j];
    BP.drawer(`${x.hat} · ${k.st==="dur"?k.neden:k.ie}`,`${HDS[k.st][0]} · ${BP.dk(tt(k.t0))} ${saat(tt(k.t0))} → ${BP.dk(tt(k.t1))} ${saat(tt(k.t1))}`,
     BP.card("Blok detayı",`<dl class="kv">${k.st==="dur"?`<dt>Duruş nedeni</dt><dd>${k.neden}</dd>`:`<dt>İş emri</dt><dd>${k.ie}</dd><dt>Ürün</dt><dd>${k.urun}</dd><dt>Miktar</dt><dd>${n(k.mt)} m</dd>`}<dt>Süre</dt><dd>${n(k.t1-k.t0,1)} saat</dd><dt>Durum</dt><dd>${HDS[k.st][0]}</dd>${k.st==="malz"?`<dt>Beklenen malzeme</dt><dd>${k.neden}</dd>`:""}<dt>Grup</dt><dd>${x.g}</dd></dl>`,{ic:"note",cls:"mb"})+
     BP.card(`${x.hat} · sonraki işler`,`<div id="hdN"></div>`,{ic:"flow",np:1}),
     el=>BP.table($("#hdN",el),{rows:x.B.slice(j,j+10).map(b=>({...b,bas:tt(b.t0),sa:b.t1-b.t0})),filters:false,info:false,h:false,cols:[{k:"bas",t:"Başlangıç",a:"c",f:v=>BP.dk(v)+" "+saat(v),sv:b=>+b.bas},{k:"ie",t:"İş emri",a:"l",cls:()=>"code",f:(v,b)=>b.st==="dur"?"–":v},{k:"urun",t:"Ürün",a:"l",f:(v,b)=>b.st==="dur"?b.neden:v},{k:"sa",t:"Süre (sa)",d:1},{k:"st",t:"Durum",a:"l",f:v=>`<span class="dot" style="background:${HDS[v][1]};margin-right:7px"></span>${HDS[v][0]}`}]}))});
}});

/* ====================================================== 8. GÜNLÜK ÜRETİM & DURUŞ */
BP.route("/gunluk-uretim",{title:"Günlük Üretim & Duruş",crumb:"Planlama › Günlük Üretim & Duruş",render(m,q){
  let s=SITE(q);const gunler=[];for(let i=1;gunler.length<10;i++){const d=BP.addDays(BP.today,-i);if(isG(d))gunler.push(d)}let gi=0;
  m.innerHTML=BP.ph("Günlük Üretim & Duruş","Seçilen günde her hattın ürettiği miktarı hedefle, çalışma ve duruş saatlerini nedenleriyle birlikte gösterir.",
    BP.seg(D.SITES.map(x=>[x,x]),s,"gsite")+`<select class="sel" id="guDay">${gunler.map((d,i)=>`<option value="${i}">${BP.d(d)} ${GUN[d.getDay()]}${i===0?" (son gün)":""}</option>`).join("")}</select>`)+
   note("Üretim miktarları <b>ERP</b> üretim bildirimlerinden, duruş süre ve nedenleri <b>MES</b> kayıtlarından gelir. Gün 07:00 – 07:00 vardiya düzenine göre kapanır.","db")+`<div id="guB"></div>`;
  function veri(){const d=gunler[gi];return D.hatVeri(s,0).map((h,i)=>{const r=BP.rng("gu"+s+BP.d(d)+i);const hedef=Math.round(h.hedef/25/10)*10;const ur=Math.round(hedef*r.f(.48,1.18));const calis=r.f(13.5,23.2),durus=24-calis;
    const w=NEDEN.map(()=>r.f(0,1)**2);const ws=w.reduce((a,b)=>a+b,0);const dur=Object.fromEntries(NEDEN.map(([k],j)=>[k,durus*w[j]/ws]));const ana=Object.entries(dur).sort((a,b)=>b[1]-a[1])[0][0];
    const br=birim(h.hat);return {hat:h.hat,br,ur,hedef,p:ur/hedef*100,kg:br==="kg"?ur:ur*kgm[s]*r.f(.7,1.3),calis,durus,dur,ana,key:s+BP.d(d)+h.hat}})}
  function draw(){const V=veri(),mV=V.filter(x=>x.br==="m");const tD=V.reduce((a,x)=>a+x.durus,0);const nd=NEDEN.map(([k,c])=>({k,c,v:V.reduce((a,x)=>a+x.dur[k],0)})).sort((a,b)=>b.v-a.v);
    const B=$("#guB",m);const hp=V.reduce((a,x)=>a+x.p,0)/V.length;
    B.innerHTML=`<div class="g g4 mb">${BP.kpi({l:"Toplam üretim",v:mV.reduce((a,x)=>a+x.ur,0)/1000,d:1,u:"bin m",hero:1,s:`Ağırlık <b>${n(V.reduce((a,x)=>a+x.kg,0)/1000,1)}</b> ton · ${D.SITE_AD[s]}`})}${BP.kpi({l:"Hedef gerçekleşme",v:hp,pre:"%",ring:hp,c:hp>=95?"var(--green)":"var(--orange)",s:`Hedef <b>${n(mV.reduce((a,x)=>a+x.hedef,0)/1000,1)}</b> bin m · hedefi tutan <b>${V.filter(x=>x.p>=100).length}</b> hat`})}${BP.kpi({l:"Duruş",v:tD,d:1,u:"saat",c:"var(--red)",s:`Hat başı ort. <b>${n(tD/V.length,1)}</b> sa · çalışma <b>%${n((V.length*24-tD)/(V.length*24)*100)}</b>`})}${BP.kpi({l:"En çok duruş nedeni",raw:1,v:`<span style="font-size:20px">${nd[0].k}</span>`,c:nd[0].c,s:`<b>${n(nd[0].v,1)}</b> sa · toplamın %${n(nd[0].v/tD*100)}'i`})}</div>
     ${BP.card(`Hat bazında üretim · ${BP.d(gunler[gi])}`,`<div id="guT"></div>`,{ic:"factory",np:1,cls:"mb",sub:"Satıra tıkla → MES duruş kayıtları · açıklama yazılabilir"})}
     <div class="g g21 mb">${BP.card("Duruş saatleri · nedenlere göre",sbars({w:860,h:270,labels:V.map(x=>x.hat),stacked:1,series:NEDEN.map(([k,c])=>({n:k,c,data:V.map(x=>x.dur[k])})),vals:1,vf:v=>n(v,1),yf:v=>n(v)})+BP.legend(NEDEN),{ic:"alert",icc:"#E23D36",sub:"Saat · yığılmış"})}
      ${BP.card("Neden dağılımı",`<div style="display:flex;justify-content:center;margin-bottom:10px">${BP.donut(nd.map(x=>({v:x.v,c:x.c})),160,24,n(tD,0)+" sa")}</div>`+BP.hbars(nd.map(x=>({l:x.k,p:x.v/nd[0].v*100,v:n(x.v,1)+" sa",c:x.c})),{lw:150,rw:60}),{ic:"chart"})}</div>`;
    BP.table($("#guT",B),{rows:V,filters:false,h:false,info:false,onRow:x=>mes(x),cols:[{k:"hat",t:"Hat",a:"l",f:v=>`<b>${v}</b>`},{k:"br",t:"Birim",a:"c"},{k:"ur",t:"Üretim"},{k:"hedef",t:"Hedef"},{k:"p",t:"Gerçekleşme",f:v=>`<div class="cellbar">${BP.pct(v)} ${BP.mini(v,v>=100?"var(--green)":v>=80?"var(--orange)":"var(--red)")}</div>`},{k:"kg",t:"Ağırlık (kg)"},{k:"calis",t:"Çalışma (sa)",d:1},{k:"durus",t:"Duruş (sa)",d:1,cls:v=>v>8?"neg":""},
      {k:"ana",t:"Ana duruş nedeni",a:"l",f:v=>`<span class="dot" style="background:${NC[v]};margin-right:7px"></span>${v}`},{k:"key",t:"Açıklama",a:"l",nf:1,cls:()=>"note",f:v=>BP.noteCell("gu:"+v)}],
      foot:(c,rs,i)=>i===0?"Toplam":c.k==="kg"?n(rs.reduce((a,x)=>a+x.kg,0)):c.k==="calis"||c.k==="durus"?n(rs.reduce((a,x)=>a+x[c.k],0),1):""});BP.animate(B)}
  function mes(x){const r=BP.rng("mes"+x.key);let t=7*60;const ev=[];Object.entries(x.dur).forEach(([k,v])=>{let kal=v*60;while(kal>8){const d=Math.min(kal,r.int(15,150));t+=r.int(20,160);ev.push({bas:t,dk:Math.round(d),k,ac:r.pick({"Kalıp / ölçü değişimi":["Ürün değişimi","Kalıp temizliği","Renk değişimi"],"Malzeme bekleme":["Karışım bekleniyor","Yarı mamul gelmedi","Boş ambalaj yok"],"Planlı bakım":["Haftalık bakım","Yağlama"],"Arıza":["Isıtıcı arızası","Motor arızası","Sensör hatası"],"Kalite kontrol":["Ölçü kontrolü","Test tekrarı"]}[k])});t+=d;kal-=d}});
    ev.sort((a,b)=>a.bas-b.bas);const hm=x=>String(Math.floor(x/60)%24).padStart(2,"0")+":"+String(Math.floor(x%60)).padStart(2,"0");
    BP.drawer(`${x.hat} · MES duruş kayıtları`,`${BP.d(gunler[gi])} · toplam ${n(x.durus,1)} sa duruş · ${ev.length} kayıt`,`<div id="mT"></div>`,el=>BP.table($("#mT",el),{rows:ev.map(e=>({...e,b:hm(e.bas),s:hm(e.bas+e.dk)})),filters:false,h:false,cols:[{k:"b",t:"Başlangıç",a:"c"},{k:"s",t:"Bitiş",a:"c"},{k:"dk",t:"Süre (dk)"},{k:"k",t:"Neden",a:"l",f:v=>`<span class="dot" style="background:${NC[v]};margin-right:7px"></span>${v}`},{k:"ac",t:"MES açıklaması",a:"l"}]}))}
  BP.onSeg(m,"gsite",v=>{s=v;draw()});$("#guDay",m).onchange=e=>{gi=+e.target.value;draw()};draw();
}});
})();
