/* PLANEX demo — rehberli tur senaryosu (video ile aynı).
   stay:true olan adımlar aynı sayfada kalır (sekme / görünüm değişimi); numara artmaz. */
(function(){
const sg=(n,v)=>`[data-seg="${n}"] button[data-v="${v}"]`;
const close={js:"BP.closeDrawer()"};
BP.TOUR_STEPS = [
 {splash:"intro",dur:5},

 /* ---------------- GENEL BAKIŞ */
 {h:"#/",grp:"Genel bakış",t:"Ana Dashboard",d:"Tüm üretim sitelerinin ciro, sipariş, üretim ve kritik durumları tek ekranda. Veriler kaynak sistemlerden anlık gelir; üstteki şerit her kaynağın canlı durumunu gösterir.",dur:8.5,
  acts:[{at:1.2,ring:".kpi",len:2.4},{at:4,ring:"#cKarne",len:2.2},{at:6.4,scroll:"#cGunluk",len:1.4}]},
 {h:"#/",stay:1,grp:"Genel bakış",t:"Ana Dashboard · Özel stoklar",d:"Karantina, uygunsuz, rework, hurda ve şartlı kabul lokasyonlarındaki stok tutarı ve günlük seyri.",dur:5.5,
  acts:[{at:.2,js:"scrollTo(0,0)"},{at:1,click:sg("tab","ozel")}]},

 /* ---------------- PLANLAMA */
 {h:"#/site-ozet?s=A",grp:"Planlama",t:"Site Genel Bakış",d:"Her sitenin içerideki siparişleri, termine uyumu, hazır oranı ve kalitede bekleyen ürünleri. Kutuya tıklayınca ilgili sipariş satırları açılır.",dur:8,
  acts:[{at:1.4,ring:"#kIcer",len:1.6},{at:3.4,click:"[data-act=gec]"},{at:6.4,...close}]},
 {h:"#/site-ozet",stay:1,grp:"Planlama",t:"Site Genel Bakış · çok tesisli yapı",d:"Tek bir tesisle de birden fazla tesisle de çalışır; üstten site değiştirilir.",dur:6.5,
  acts:[{at:1,click:"[data-seg=site] button:nth-child(2)"},{at:2.8,click:"[data-seg=site] button:nth-child(3)"},{at:4.6,click:"[data-seg=site] button:nth-child(4)"}]},
 {h:"#/plan?s=A",grp:"Planlama",t:"Sipariş Bazlı Rezerv",d:"İçerideki her sipariş için o ürüne verilebilecek stok miktarlarını bulur: uygun lotlar üstte, koli / ambalaj kuralları otomatik.",dur:8,
  acts:[{at:1.6,click:"#planTablo tbody tr:nth-child(2)"},{at:6.4,...close}]},
 {h:"#/plan",stay:1,grp:"Planlama",t:"Sipariş Bazlı Rezerv · Geçmiş ay siparişleri",d:"Geçen ay sevk edilmesi gerekip hâlâ içeride olan siparişler; gecikme günü ve durumuyla.",dur:5,acts:[{at:.8,click:sg("ptab","gecmis")}]},
 {h:"#/stok-rezerv?s=A",grp:"Planlama",t:"Stok Bazlı Rezerv",d:"Tersinden bakar: “Bu stok hangi açık siparişe verilebilir?” Ürüne, sonra stok satırına tıklanır.",dur:6,acts:[{at:1.4,ring:".card",len:3.4}]},
 {h:"#/stok-rezerv",stay:1,grp:"Planlama",t:"Stok Bazlı Rezerv · Boş stok",d:"Hiçbir siparişe bağlı olmayan stok; son 12 ayda o ürünü alan müşteriler satışa önerilir.",dur:5,acts:[{at:.8,click:sg("stab","bos")}]},

 /* ---- hat ekranları */
 {h:"#/hat-performans?s=A",grp:"Planlama · Hatlar",t:"Hat Performansı · Hat Özeti",d:"Hat bazında üretim, hedef ve doluluk. Hedef, önceki üç tam ayın pazar dışı günlük ortalamasıdır; satıra tıklayınca gün gün kırılım açılır.",dur:8,
  acts:[{at:1.4,ring:"#hpTablo",len:2.2},{at:4,click:"#hpTablo tbody tr:nth-child(2)"},{at:7.4,...close}]},
 {h:"#/hat-performans",stay:1,grp:"Planlama · Hatlar",t:"Hat Performansı · Detay Analiz",d:"Hız, çalışma saati, birim/saat ve ürün değişimi gibi verimlilik göstergeleri.",dur:5.5,acts:[{at:.8,click:sg("hpVw","detay")}]},
 {h:"#/hat-performans",stay:1,grp:"Planlama · Hatlar",t:"Hat Performansı · Duruş Analizi",d:"Duruşların nedene göre dağılımı ve pareto: kalıp değişimi, malzeme bekleme, bakım, arıza.",dur:5.5,acts:[{at:.8,click:sg("hpVw","durus")}]},
 {h:"#/sira-uyumu?s=A",grp:"Planlama · Hatlar",t:"Üretim & Sıra Uyumu · Canlı",d:"Hatlar iş listesindeki sıraya uyuyor mu? Yeşil sırasında, turuncu sıra dışı, kırmızı atlanmış işler — her hat için canlı.",dur:7,acts:[{at:1.6,ring:"#siraKartlar",len:3.6}]},
 {h:"#/sira-uyumu",stay:1,grp:"Planlama · Hatlar",t:"Üretim & Sıra Uyumu · Ay özeti",d:"Ay boyunca hat bazında sıra uyumu ve hedef gerçekleşmesi.",dur:5,acts:[{at:.8,click:sg("sqm","ay")}]},
 {h:"#/hat-durum?s=A",grp:"Planlama · Hatlar",t:"Hat Durum (Montaj · Aktarma · Ara ürün)",d:"Montaj, aktarma ve ara ürün hatlarının önümüzdeki 7 güne ait iş çizelgesi; iki saatte bir kendini yeniler.",dur:6.5,acts:[]},
 {h:"#/gunluk-uretim",grp:"Planlama · Hatlar",t:"Günlük Üretim & Duruş",d:"Hat bazında günlük üretim ve duruşlar, her an güncel: üretim ERP'den, duruş nedenleri MES'ten.",dur:6},
 {h:"#/gunluk-uretim",stay:1,grp:"Planlama · Hatlar",t:"Günlük Üretim & Duruş · Site C",d:"Aynı rapor her site için ayrı sekmede.",dur:4.5,acts:[{at:.8,click:sg("gsite","C")}]},
 {h:"#/kapatilacak-ie?s=A",grp:"Planlama",t:"Kapatılacak İş Emirleri",d:"Tezgahta açık duran ama bağlı siparişi bitmiş iş emirlerini yakalar; ERP'yi temiz tutar.",dur:5.5},
 {h:"#/kapatilacak-ie",stay:1,grp:"Planlama",t:"Kapatılacak İş Emirleri · Kontrol et",d:"Bağlı satırların bir kısmı hâlâ açık olan iş emirleri — kapatmadan önce bakılması gerekenler.",dur:4.5,acts:[{at:.8,click:sg("kt","c")}]},
 {h:"#/aile-yonlendirme?s=A",grp:"Planlama",t:"Satış Yönlendirme",d:"Hat doluluğuna göre hangi ürün ailesinden ne kadar sipariş alınabileceğini ve tahmini sevk tarihini satış ekibine söyler.",dur:6.5,acts:[{at:1.6,ring:"#aileKartlar",len:3.4}]},
 {h:"#/aile-yonlendirme",stay:1,grp:"Planlama",t:"Satış Yönlendirme · Detaylı görünüm",d:"Hat bazında doluluk hesabı: tezgah + termini geçmiş + iş emri açılmamış siparişler ÷ kapasite.",dur:5,acts:[{at:.8,click:sg("av","detay")}]},

 /* ---------------- MRP */
 {h:"#/mrp-durum",grp:"MRP",t:"MRP Genel Bakış",d:"Stok maliyeti, ambalaj durumu, kritik stok uyarıları, karışım “kaç gün yeter” hesabı ve ortak not takvimi.",dur:8,acts:[{at:2.2,scroll:"#cUyari",len:1.4},{at:5,scroll:"#cTakvim",len:1.4}]},
 {h:"#/ihtiyac-plani",grp:"MRP · Malzeme & Ambalaj",t:"Malzeme & Ambalaj İhtiyaç · Malzeme",d:"Açık iş emirleri + açılacak iş emirleri = toplam ihtiyaç. Stok ve açık satınalma düşülür; açık veren kalem kırmızıyla öne çıkar.",dur:10,
  acts:[{at:1.4,type:"#ihtAra",text:"HM-10",len:1.2},{at:3.6,click:"#ihtTablo tbody tr:nth-child(1)"},{at:6.2,click:sg("dt","sas")},{at:8.6,...close}]},
 {h:"#/ihtiyac-plani",stay:1,grp:"MRP · Malzeme & Ambalaj",t:"Malzeme & Ambalaj İhtiyaç · Yarı mamul",d:"Aynı hesap yarı mamuller için: ara ürünler ve alt montaj grupları.",dur:5,
  acts:[{at:.3,js:"var i=BP.$('#ihtAra');if(i){i.value='';i.dispatchEvent(new Event('input',{bubbles:true}))}"},{at:1,click:sg("ihGrp","Yarı mamul")}]},
 {h:"#/ihtiyac-plani",stay:1,grp:"MRP · Malzeme & Ambalaj",t:"Malzeme & Ambalaj İhtiyaç · Ambalaj",d:"Ambalaj, kontraplak ve koli streç ihtiyacı: sıfır / 2. el ayrımıyla, açık veren ambalaj tipi kırmızı.",dur:8,
  acts:[{at:1,click:sg("ihTab","ambalaj")},{at:3.6,click:"#ihtTablo tbody tr:nth-child(1)"},{at:7,...close}]},
 {h:"#/ie-hat",grp:"MRP · Hat ihtiyacı",t:"İş Emri / Hat · Gün bazlı ihtiyaç",d:"Açık iş emirlerinin malzeme ihtiyacı hat sırasıyla: stok plan sırasında tükenir, hangi işin malzemesiz kalacağı önceden görünür.",dur:7.5,
  acts:[{at:1.6,click:"#hatKartlar > *:nth-child(2)"},{at:3.4,scroll:"#hatT",len:1.2,off:150}]},
 {h:"#/ie-hat",stay:1,grp:"MRP · Hat ihtiyacı",t:"İş Emri / Hat · Ambalaj",d:"Aynı hat sırasında ambalaj ihtiyacı: hangi iş için ambalaj yetmeyecek?",dur:5,acts:[{at:.8,click:sg("ieV","m")}]},
 {h:"#/ie-hat",stay:1,grp:"MRP · Hat ihtiyacı",t:"İş Emri / Hat · Ara ürün",d:"Ara ürün girdisi hazır mı, bekliyor mu, hiç yok mu — sıralama buna göre önerilir.",dur:5,acts:[{at:.8,click:sg("ieV","l")}]},
 {h:"#/montaj",grp:"MRP · Malzeme & Ambalaj",t:"Montaj Hesabı · Kısa kod özeti",d:"Yeni ambalaj için kısa kod bazında ihtiyaç − stok; eksi çıkan, gelmesi gereken ambalajdır.",dur:5},
 {h:"#/montaj",stay:1,grp:"MRP · Malzeme & Ambalaj",t:"Montaj Hesabı · Ambalaj bazlı detay",d:"Her ambalaj kodunun açık iş emri, açılmamış ihtiyaç ve stok kırılımı.",dur:4.5,acts:[{at:.8,click:sg("dmV","det")}]},
 {h:"#/ambalaj-karsilastirma",grp:"MRP · Malzeme & Ambalaj",t:"Ambalaj Karşılaştırma",d:"İş emrindeki ambalaj / kutu / streç ile siparişteki ambalajı yan yana koyar; ölçü ya da marka farkını sevkiyattan önce yakalar.",dur:6.5,acts:[{at:2.4,click:sg("mkF","farkli")}]},
 {h:"#/kanban",grp:"MRP",t:"Kanban",d:"Kanban kalemleri için yeniden sipariş düzeyi: tüketim, termin ve dalgalanmaya göre hesaplanır, açılması gereken talep çıkar.",dur:6.5,acts:[{at:2,ring:"#cKbPar",len:2.6}]},
 {h:"#/satinalma",grp:"MRP · Satınalma",t:"Satınalma Raporu",d:"Planlamanın açtığı taleplerden doğan açık satınalma siparişleri: termini geçen, bu hafta gelecek, kayan termin işaretli.",dur:6,acts:[{at:2.6,click:sg("saF","gec")}]},
 {h:"#/satinalma-analiz",grp:"MRP · Satınalma",t:"Satınalma Analizi",d:"Satınalma performansı ve talep kalitesi: termini geçen talepler, talep ↔ sipariş miktar farkı.",dur:5.5},
 {h:"#/satinalma-analiz",stay:1,grp:"MRP · Satınalma",t:"Satınalma Analizi · Tedarikçi bazlı",d:"Tedarikçi bazında zamanında teslim oranı ve ortalama gecikme.",dur:5,acts:[{at:.8,click:sg("aTab","ted")}]},
 {h:"#/siparis-durum",grp:"Karar Motoru",t:"Sipariş Durum",d:"“Bu sipariş ne zaman çıkar?” Sipariş numarasını yazınca bağlı iş emri, tezgah sırası, hammadde, ambalaj ve tahmini çıkış tarihi tek sorguda gelir.",dur:10,
  acts:[{at:1.2,type:"#kmAra",text:"@KM",len:1.4},{at:3,click:"#kmBtn"},{at:3.15,js:"BP.kmSorgula&&BP.kmSorgula(BP.$('#kmAra').value)"},{at:4.6,ring:"#kmSonuc",len:4.6}]},

 /* ---------------- TAKİP & STOK */
 {h:"#/lot-takip",grp:"Takip",t:"Lot Takip",d:"Sipariş satırından bağlı iş emirlerine, stoğa alınan lotlara ve lotun kaç gündür beklediğine kadar zinciri izler.",dur:7,
  acts:[{at:1.6,click:"#lotListe .lot-hd"},{at:4,ring:"#lotListe",len:2.6}]},
 {h:"#/stok-analizi",grp:"Stok",t:"Stok Analizi",d:"Kategori ve site bazında stok maliyeti ve 12 aylık eğilim.",dur:5.5},
 {h:"#/stok-masasi",grp:"Stok",t:"Stok Masası",d:"Stok azaltma çalışması: yaş bantları, öneri kategorileri (atıl, fazla, yavaş dönen) ve ürün bazında aksiyon takibi.",dur:7,
  acts:[{at:2.2,click:"#smTablo tbody tr:nth-child(1)"},{at:6.2,...close}]},

 /* ---------------- AYARLAR */
 {h:"#/ayarlar",grp:"Ayarlar",t:"Ayarlar",d:"Görünüm, güvenlik, kullanıcılar, kullanım istatistikleri, öneriler, veri durumu ve planlama parametreleri tek yerde.",dur:5},
 {h:"#/ayarlar/gorunum",grp:"Ayarlar",t:"Görünüm",d:"Tema (açık / koyu), menü konumu, tablo sıklığı ve açılış sayfası kişiye özel kaydedilir.",dur:6,
  acts:[{at:1.4,click:"#btnTheme"},{at:4.4,click:"#btnTheme"}]},
 {h:"#/ayarlar/gizlilik",grp:"Ayarlar",t:"Gizlilik ve Güvenlik",d:"Şifre değiştirme, tüm oturumları kapatma ve giriş geçmişi.",dur:4.5},
 {h:"#/ayarlar/kullanicilar",grp:"Ayarlar",t:"Kullanıcılar ve Roller",d:"Yönetici / standart roller, pasife alma, şifre sıfırlama ve hesap geçmişi.",dur:5},
 {h:"#/ayarlar/kullanim",grp:"Ayarlar",t:"Kullanım İstatistikleri",d:"Kaç kişi, hangi ekranı, ne sıklıkla kullanıyor — günlük aktif kullanıcı ve saat dağılımı.",dur:5},
 {h:"#/ayarlar/oneriler",grp:"Ayarlar",t:"Öneriler",d:"Kullanıcıların her ekrandan gönderdiği öneri ve hata bildirimleri; durum ve cevapla takip edilir.",dur:4.5},
 {h:"#/ayarlar/veri",grp:"Ayarlar",t:"Veri Durumu",d:"Her veri kaynağının canlı durumu: güncel yeşil, gecikmeli turuncu, hata kırmızı. Tek tıkla yeniden çekilir.",dur:5.5},
 {h:"#/ayarlar/parametreler",grp:"Ayarlar",t:"Planlama Parametreleri",d:"Hangi lokasyon, sınıf ve ambalaj tipinin hesaba gireceği kod yazmadan yönetilir; her değişiklik günlüğe kaydedilir.",dur:6},
 {h:"#/ayarlar/hakkinda",grp:"Ayarlar",t:"Hakkında",d:"Sürüm bilgisi ve son değişiklikler.",dur:4},
 {h:"#/ayarlar/kilavuz",grp:"Ayarlar",t:"Kullanım Kılavuzu",d:"Her ekranın ne işe yaradığı ve nasıl kullanıldığı; sağ üstteki ? düğmesi buraya getirir.",dur:5},

 {splash:"outro",dur:8}
];

/* Kısa özet (LinkedIn, ~70 sn): adres çubuğunda ?kisa=1 ile açılır */
if(/[?&]kisa=1/.test(location.search)) BP.TOUR_STEPS = [
 {splash:"intro",dur:4},
 {h:"#/",grp:"Genel bakış",t:"Ana Dashboard",q:"Bugün üretimde durum ne?",d:"Tüm sitelerin ciro, sipariş, üretim ve kritik durumları tek ekranda; veriler her an güncel.",dur:6,
  acts:[{at:1,ring:".kpi",len:2},{at:3.4,ring:"#cKarne",len:2.2}]},
 {h:"#/site-ozet?s=A",grp:"Planlama",t:"Site Genel Bakış",q:"Hangi siparişler termine yetişiyor?",d:"Termine uyum, hazır oranı ve bekleyen ürünler; tek veya çok tesisli yapıya uyumlu.",dur:5,
  acts:[{at:2.6,click:"[data-seg=site] button:nth-child(3)"}]},
 {h:"#/hat-performans?s=A",grp:"Hatlar",t:"Hat Performansı",q:"Hangi hat hedefin gerisinde?",d:"Hat bazında üretim, hedef ve doluluk.",dur:5,acts:[{at:1.4,ring:"#hpTablo",len:3}]},
 {h:"#/hat-performans",stay:1,grp:"Hatlar",t:"Hat Performansı · Duruş Analizi",d:"Duruşların nedene göre dağılımı ve pareto.",dur:4,acts:[{at:.6,click:sg("hpVw","durus")}]},
 {h:"#/sira-uyumu?s=A",grp:"Hatlar",t:"Üretim & Sıra Uyumu",q:"Hatlar plana sadık mı?",d:"Hatlar iş listesindeki sıraya uyuyor mu? Her hat için canlı.",dur:5,acts:[{at:1.4,ring:"#siraKartlar",len:3}]},
 {h:"#/ihtiyac-plani",grp:"MRP",t:"Malzeme & Ambalaj İhtiyaç",q:"Hangi malzeme yetmeyecek?",d:"Açık + açılacak iş emri ihtiyacı; stok ve açık satınalma düşülür, açık veren kalem kırmızı.",dur:6,
  acts:[{at:1.6,click:"#ihtTablo tbody tr:nth-child(1)"},{at:5.4,...close}]},
 {h:"#/ihtiyac-plani",stay:1,grp:"MRP",t:"Malzeme & Ambalaj İhtiyaç · Ambalaj",d:"Aynı hesap ambalaj tipleri için.",dur:4,acts:[{at:.6,click:sg("ihTab","ambalaj")}]},
 {h:"#/ie-hat",grp:"MRP",t:"İş Emri / Hat",q:"Hangi iş emri malzemesiz kalacak?",d:"Stok hat sırasına göre tükenir; hangi işin malzemesiz kalacağı önceden görünür.",dur:5,acts:[{at:1.4,click:"#hatKartlar > *:nth-child(2)"}]},
 {h:"#/siparis-durum",grp:"Karar Motoru",t:"Sipariş Durum",q:"Bu sipariş ne zaman çıkar?",d:"“Bu sipariş ne zaman çıkar?” İş emri, sıra, malzeme ve tahmini çıkış tarihi tek sorguda.",dur:8,
  acts:[{at:1,type:"#kmAra",text:"@KM",len:1.2},{at:2.6,click:"#kmBtn"},{at:2.75,js:"BP.kmSorgula&&BP.kmSorgula(BP.$('#kmAra').value)"},{at:4,ring:"#kmSonuc",len:3.6}]},
 {h:"#/lot-takip",grp:"Takip",t:"Lot Takip",q:"Bu siparişin lotu nerede?",d:"Sipariş satırından iş emrine, stoğa alınan lota kadar zincir.",dur:5,acts:[{at:1.4,click:"#lotListe .lot-hd"}]},
 {h:"#/stok-masasi",grp:"Stok",t:"Stok Masası",q:"Hangi stok yaşlanıyor?",d:"Yaşlanan ve atıl stok için öneri ve aksiyon takibi.",dur:5},
 {splash:"outro",dur:7}
];
})();
