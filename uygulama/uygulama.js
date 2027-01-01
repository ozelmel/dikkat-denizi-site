"use strict";{
const SURUM="0.9.3";
// Anket içeriği. Maddeler özgündür; hiçbir lisanslı ölçekten alınmamıştır.
const SIK = [["0","Hiç ya da nadiren"],["1","Bazen"],["2","Sık sık"],["3","Neredeyse her gün"]];
const ETKI = [["0","Etkilemiyor"],["1","Biraz"],["2","Belirgin"],["3","Çok ağır"]];
const EHB = [["1","Evet"],["0","Hayır"],["x","Bilmiyorum"]];
const SURE = [["0","3 aydan kısa"],["1","3 ila 6 ay"],["2","6 ay ila 1 yıl"],["3","1 yıldan uzun"],["y","Böyle bir durum yok"]];
const AILE = [["2","Tanı almış"],["1","Tanısı yok ama benzer belirtiler var"],["0","Yok"],["x","Bilmiyorum ya da söylemek istemiyorum"]];
const SAATLER = [["0","Hiç"],["0.5","Yarım saat kadar"],["1","1 saat kadar"],["2","2 saat kadar"],["3","3 saat kadar"],["4","4 saat kadar"],["5","5 saat ve üzeri"]];
const okullu = c => c.okul === "ilk" || c.okul === "orta";
const kucuk = c => c.okul === "kres" || c.okul === "ev";

const BOLUMLER = [
{ id:"dijital", ad:"Ekran ve dijital bağımlılık", dk:5,
  giris:"Anketin en ayrıntılı bölümü. Telefon, tablet, televizyon, bilgisayar ve oyun konsolunu birlikte düşünün. Okulun verdiği ekranlı ödevleri süreye katmayın.",
  s:[
  { h:"Ne kadar, ne zaman, nasıl?" },
  { id:"hi", t:"Hafta içi bir günde toplam ekran süresi ne kadar?", o:SAATLER },
  { id:"hs", t:"Hafta sonu bir günde toplam ekran süresi ne kadar?", o:SAATLER },
  { id:"ne", t:"En çok neyle geçiyor?", y:"Birden fazla seçebilirsiniz.", cok:1, o:[["kisa","Kısa videolar"],["oyun","Dijital oyunlar"],["dizi","Çizgi film, dizi, uzun video"],["sosyal","Sosyal medya, mesajlaşma"],["egitim","Eğitim uygulamaları"],["gorusme","Görüntülü konuşma"],["yok","Ekran kullanmıyor"]] },
  { id:"cihaz", t:"Kendine ait telefonu ya da tableti var mı?", o:[["1","Var"],["0","Yok"]] },
  { id:"oda", t:"Uyuduğu odada ekran bulunuyor mu?", o:[["1","Evet"],["0","Hayır"]] },
  { id:"yatmadan", t:"Uykudan önceki son bir saatte ekrana bakıyor mu?", o:SIK },
  { id:"yemek", t:"Yemeğini ekran karşısında yiyor mu?", o:SIK },
  { id:"fon", t:"Kimse izlemese de evde televizyon ya da video açık kalıyor mu?", o:SIK },
  { id:"kural", t:"Evde ekranla ilgili belli bir kural var mı?", o:[["0","Var, çoğunlukla uyuluyor"],["1","Var ama uygulanamıyor"],["2","Yok"]] },
  { id:"birlikte", t:"Ne izlediğini, ne oynadığını biliyor ya da birlikte bakıyor musunuz?", o:[["0","Çoğunlukla"],["1","Bazen"],["2","Nadiren"]] },
  { id:"ebeveyn", t:"Çocuğunuzla birlikteyken siz telefonunuza ne sıklıkta dalıyorsunuz?", y:"Yargılamak için değil, evdeki düzeni birlikte görmek için soruyoruz.", o:SIK },
  { h:"Son 3 ayda ne sıklıkta gördünüz?" },
  { id:"d1", t:"Süre dolduğunda bırakamıyor, kapatma anı her seferinde uzuyor.", o:SIK, k:"Kullanımı durduramama" },
  { id:"d2", t:"Ekran, eskiden sevdiği oyunların ve etkinliklerin önüne geçiyor.", o:SIK, k:"Ekranın öncelik kazanması" },
  { id:"d3", t:"Uykusunu, dersini ya da ilişkilerini bozduğu hâlde aynı biçimde kullanmayı sürdürüyor.", o:SIK, k:"Zarara rağmen sürdürme" },
  { id:"d4", t:"Ekrana ulaşamadığında huzursuz, öfkeli ya da çok mutsuz oluyor.", o:SIK, k:"Ulaşamayınca yoğun huzursuzluk" },
  { id:"d5", t:"Eskiden yeten süre artık yetmiyor, giderek daha fazlasını istiyor.", o:SIK, k:"Sürenin giderek artması" },
  { id:"d6", t:"Ekran başında değilken de aklı oyunda ya da videoda kalıyor.", o:SIK, k:"Zihnin ekranda kalması" },
  { id:"d7", t:"Süreyi azaltmayı denedik ama kısa sürede eski düzene döndü.", o:SIK, k:"Azaltma çabasının sonuç vermemesi" },
  { id:"d8", t:"Ekranı gizlice kullanıyor ya da süresi hakkında doğruyu söylemiyor.", o:SIK, k:"Gizleme" },
  { id:"d9", t:"Üzüldüğünde ya da sıkıldığında yalnızca ekranla sakinleşebiliyor.", o:SIK, k:"Duyguları yalnızca ekranla yatıştırma" },
  { id:"d10", t:"Ekran yüzünden evde tartışma çıkıyor.", o:SIK, k:"Ekran kaynaklı çatışma" },
  { h:"Ekran kullanımı bunları ne kadar etkiliyor?" },
  { id:"e1", t:"Uykusu", o:ETKI }, { id:"e2", t:"Dersleri ya da günlük etkinlikleri", o:ETKI },
  { id:"e3", t:"Arkadaşlıkları ve yüz yüze oyunu", o:ETKI }, { id:"e4", t:"Aile içi ilişkiler", o:ETKI },
  { id:"sure", t:"Ekranla ilgili zorlanma ne zamandır sürüyor?", o:SURE } ]},

{ id:"gozlem", ad:"Dikkat ve hareketlilik", dk:4,
  giris:"Son 6 ayı düşünün ve çocuğunuzu yaşıtlarıyla karşılaştırın. Yeni taşınma ya da hastalık gibi geçici dönemleri değil, genel hâlini işaretleyin.",
  s:[
  { h:"Dikkat" },
  { id:"a1", t:"Başladığı oyunu, etkinliği ya da görevi yarım bırakıyor.", o:SIK, k:"İşi yarım bırakma" },
  { id:"a2", t:"Yanındayken konuştuğunuzda sizi duymamış gibi görünüyor.", o:SIK, k:"Dinlemiyor görünme" },
  { id:"a3", t:"Bildiği konuda bile özensizlikten hata yapıyor.", o:SIK, k:"Özensizlik hataları" },
  { id:"a4", t:"Kalem, mont, oyuncak gibi eşyalarını kaybediyor ya da unutuyor.", o:SIK, k:"Eşya kaybetme" },
  { id:"a5", t:"Küçük bir ses ya da görüntü onu yaptığı işten koparıyor.", o:SIK, k:"Kolay dağılma" },
  { id:"a6", t:"İki üç adımlı bir isteğin yarısını unutuyor.", o:SIK, k:"Yönerge unutma" },
  { id:"a7", t:"Zihnini yoracak işlerden kaçınıyor, başlamak için çok direniyor.", o:SIK, k:"Zihinsel çabadan kaçınma" },
  { id:"a8", t:"Çantasını, odasını ya da sırasını toparlamakta yaşıtlarından çok zorlanıyor.", o:SIK, k:"Düzenlemede zorlanma" },
  { h:"Hareketlilik ve dürtüsellik" },
  { id:"b1", t:"Otururken eli ayağı durmuyor, yerinde kıpırdanıyor.", o:SIK, k:"Yerinde duramama" },
  { id:"b2", t:"Oturması beklenen yerde (yemek, sınıf, ziyaret) kalkıp dolaşıyor.", o:SIK, k:"Yerinden kalkma" },
  { id:"b3", t:"Uygun olmayan yerlerde koşuyor, tırmanıyor.", o:SIK, k:"Uygunsuz yerde koşma" },
  { id:"b4", t:"Sakin bir oyunu sessizce sürdürmekte zorlanıyor.", o:SIK, k:"Sakin oynayamama" },
  { id:"b5", t:"Soru bitmeden yanıt veriyor, söz kesiyor.", o:SIK, k:"Söz kesme" },
  { id:"b6", t:"Sırasını beklemekte çok zorlanıyor.", o:SIK, k:"Bekleyememe" },
  { id:"b7", t:"Sonucunu düşünmeden tehlikeli olabilecek şeyler yapıyor.", o:SIK, k:"Düşünmeden davranma" },
  { h:"Nerede, ne zamandır, ne kadar etkiliyor?" },
  { id:"yer", t:"Bu davranışlar nerelerde görülüyor?", y:"Birden fazla seçebilirsiniz.", cok:1, o:[["ev","Evde"],["okul","Okulda ya da kreşte"],["arkadas","Arkadaş ortamında"],["disari","Kursta, ziyarette, dışarıda"],["yok","Belirgin değil"]] },
  { id:"sure", t:"Ne zamandır sürüyor?", o:SURE },
  { id:"ani", t:"Birdenbire, belli bir olaydan sonra mı başladı?", o:EHB },
  { id:"e1", t:"Öğrenmesini ya da etkinliklere katılımını ne kadar etkiliyor?", o:ETKI },
  { id:"e2", t:"Arkadaşlıklarını ne kadar etkiliyor?", o:ETKI },
  { id:"e3", t:"Ev yaşamını ne kadar etkiliyor?", o:ETKI },
  { id:"e4", t:"Kendine güvenini ne kadar etkiliyor?", o:ETKI } ]},

{ id:"okul", ad:"Kreş, okul, ödev ve kitap", dk:3,
  giris:"Yaşına ve okul durumuna uygun sorular gösterilir. Öğretmenin görüşünü bilmiyorsanız sormak için iyi bir zaman.",
  s:[
  { id:"kres", t:"Kreşe ya da anaokuluna gitti mi?", o:[["2","Evet, bir yıldan uzun"],["1","Evet, bir yıldan kısa"],["0","Hayır"]] },
  { id:"kresuyum", t:"Kreş ya da anaokuluna uyumu nasıldı?", o:[["0","Rahat uyum sağladı"],["1","Alışması zaman aldı"],["2","Çok zorlandı"]], g:(c,a)=>a.kres==="1"||a.kres==="2" },
  { id:"ogretmen", t:"Öğretmeni dikkat ya da hareketlilikle ilgili bir kaygı dile getirdi mi?", o:[["2","Evet, birden çok kez"],["1","Bir kez"],["0","Hayır"],["x","Görüşmedik"]], g:c=>c.okul!=="ev" },
  { id:"istek", t:"Okula ya da kreşe nasıl gidiyor?", o:[["0","Çoğunlukla isteyerek"],["1","Bazen isteksiz"],["2","Sık sık gitmek istemiyor"]], g:c=>c.okul!=="ev" },
  { id:"okuma", t:"Okuma ya da yazmada yaşıtlarına göre belirgin zorlanıyor mu?", o:[["2","Evet, belirgin"],["1","Biraz"],["0","Hayır"],["x","Bilmiyorum"]], g:okullu },
  { id:"mat", t:"Sayılarda ve işlemlerde belirgin zorlanıyor mu?", o:[["2","Evet, belirgin"],["1","Biraz"],["0","Hayır"],["x","Bilmiyorum"]], g:okullu },
  { id:"odevsure", t:"Bir günlük ödevi ne kadar sürüyor?", o:[["0","Ödevi yok ya da çok az"],["1","30 dakikaya kadar"],["2","30 ila 60 dakika"],["3","1 saatten uzun"]], g:okullu },
  { id:"odev", t:"Ödevini nasıl yapıyor?", o:[["0","Kendi başına"],["1","Ara sıra hatırlatmayla"],["2","Yalnızca yanında biri otururken"],["3","Çoğunlukla bitiremiyor"]], g:okullu },
  { id:"masa", t:"Resim, yapboz gibi bir masa başı etkinliğini yaşıtları kadar sürdürebiliyor mu?", o:[["0","Evet"],["1","Bazen"],["2","Hayır, hemen kalkıyor"]], g:kucuk },
  { id:"kitap", t:"Haftada kaç gün kitap okuyor ya da ona kitap okunuyor?", o:[["0","Hiç"],["1","1 ya da 2 gün"],["2","3 ila 5 gün"],["3","Hemen her gün"]] },
  { id:"kitapsure", t:"Bir kitapla genellikle ne kadar kalabiliyor?", o:[["0","5 dakikadan az"],["1","5 ila 10 dakika"],["2","10 ila 20 dakika"],["3","20 dakikadan uzun"]] },
  { id:"kitaptat", t:"Kitap okumaktan ya da dinlemekten hoşlanıyor mu?", o:[["0","Evet"],["1","Kitabına göre değişiyor"],["2","Hayır"]] } ]},

{ id:"uyku", ad:"Uyku", dk:2, giris:"Yetersiz ya da bölünen uyku, gündüz dikkat dağınıklığına çok benzeyen belirtiler verebilir.",
  s:[
  { id:"yat", t:"Okul günlerinde genellikle kaçta uykuya dalıyor?", saat:1, v:"21:30" },
  { id:"kalk", t:"Okul günlerinde kaçta uyanıyor?", saat:1, v:"07:00" },
  { id:"kayma", t:"Hafta sonu yatış ve kalkışı ne kadar kayıyor?", o:[["0","Hemen hemen aynı"],["1","1 saat kadar"],["2","2 saat ya da daha fazla"]] },
  { id:"dalma", t:"Yattıktan sonra uykuya dalması yarım saatten uzun sürüyor mu?", o:SIK },
  { id:"uyanma", t:"Gece uyanıp uzun süre yeniden uyuyamıyor mu?", o:SIK },
  { id:"horlama", t:"Hasta değilken de horluyor mu?", o:SIK },
  { id:"apne", t:"Uyurken nefesinin durduğunu ya da boğulur gibi olduğunu fark ettiniz mi?", o:EHB },
  { id:"gunduz", t:"Gündüz uykulu, yorgun ya da uykusuzluktan huysuz oluyor mu?", o:SIK } ]},

{ id:"beslenme", ad:"Beslenme ve hareket", dk:2, giris:"Tek bir öğünü değil, sıradan bir haftayı düşünün.",
  s:[
  { id:"kahvalti", t:"Haftada kaç gün kahvaltı ediyor?", o:[["0","Hiç ya da 1 gün"],["1","2 ila 4 gün"],["2","5 gün ya da daha fazla"]] },
  { id:"ogun", t:"Öğün saatleri düzenli mi?", o:[["0","Çoğunlukla düzenli"],["1","Bazen değişiyor"],["2","Düzensiz"]] },
  { id:"abur", t:"Cips, şekerleme, çikolata, paketli kek gibi abur cuburu ne sıklıkta yiyor?", o:[["0","Haftada 1 ya da daha az"],["1","Haftada 2 ila 4 gün"],["2","Hemen her gün"],["3","Günde birkaç kez"]] },
  { id:"icecek", t:"Şekerli ya da gazlı içecek ne sıklıkta içiyor?", o:[["0","Haftada 1 ya da daha az"],["1","Haftada 2 ila 4 gün"],["2","Hemen her gün"],["3","Günde birkaç kez"]] },
  { id:"kafein", t:"Kola, demli çay, soğuk kahve ya da enerji içeceği içiyor mu?", o:[["0","Hayır ya da çok nadir"],["1","Haftada birkaç kez"],["2","Hemen her gün"]] },
  { id:"secici", t:"Yemek seçmesi öğünlerini belirgin biçimde kısıtlıyor mu?", o:[["0","Hayır"],["1","Biraz"],["2","Evet, çok az çeşit yiyor"]] },
  { id:"hareket", t:"Günde ortalama ne kadar koşup oynuyor, spor yapıyor?", o:[["0","30 dakikadan az"],["1","30 ila 60 dakika"],["2","1 saat ya da daha fazla"]] },
  { id:"disari", t:"Haftada kaç gün açık havada oynuyor?", o:[["0","Hiç ya da 1 gün"],["1","2 ila 4 gün"],["2","5 gün ya da daha fazla"]] } ]},

{ id:"saglik", ad:"Genel sağlık", dk:3, giris:"Bazı sağlık durumları dikkati doğrudan etkileyebilir. Emin olmadığınız yerde Bilmiyorum seçeneğini kullanın.",
  s:[
  { id:"kronik", t:"Bilinen, süregelen bir sağlık durumu var mı?", y:"Birden fazla seçebilirsiniz.", cok:1, o:[["kansizlik","Demir eksikliği ya da kansızlık"],["tiroid","Tiroid hastalığı"],["epilepsi","Epilepsi ya da havale öyküsü"],["astim","Astım ya da alerji"],["seker","Diyabet"],["geniz","Geniz eti ya da bademcik sorunu"],["bas","Sık baş ya da karın ağrısı"],["diger","Başka bir durum"],["yok","Yok"],["x","Söylemek istemiyorum"]] },
  { id:"ilac", t:"Düzenli kullandığı bir ilaç var mı?", o:EHB },
  { id:"goz", t:"Son bir yılda göz kontrolü yapıldı mı?", o:EHB },
  { id:"kulak", t:"İşitme kontrolü yapıldı mı ya da işitmesinden emin misiniz?", o:EHB },
  { id:"erken", t:"37. haftadan önce mi doğdu?", o:EHB },
  { id:"kafa", t:"Bayılma ya da hastaneye yatış gerektiren bir kafa darbesi oldu mu?", o:EHB },
  { id:"dil", t:"Konuşması yaşıtlarından belirgin geç mi gelişti?", o:EHB },
  { id:"tik", t:"İstemsiz göz kırpma, ses çıkarma, omuz silkme gibi yinelenen hareketleri var mı?", o:EHB },
  { id:"nobet", t:"Birkaç saniye donup kaldığı, dokunduğunuzda bile yanıt vermediği anlar oluyor mu?", o:EHB },
  { id:"gerileme", t:"Daha önce yapabildiği bir beceriyi (konuşma, yürüme, tuvalet) kaybetti mi?", o:EHB },
  { id:"takip", t:"Dikkat, davranış ya da gelişim nedeniyle bir uzman takibinde mi?", o:[["1","Evet, sürüyor"],["2","Daha önce gitmiştik"],["0","Hayır"]] } ]},

{ id:"aile", ad:"Aile öyküsü ve ev düzeni", dk:2, giris:"Dikkat eksikliği ve hiperaktivite ailelerde kümelenebilir. İsim yazmayın; her soruda yanıt vermemeyi seçebilirsiniz.",
  s:[
  { h:"Dikkat eksikliği ya da hiperaktivite" },
  { id:"anne", t:"Annede", o:AILE }, { id:"baba", t:"Babada", o:AILE },
  { id:"kardes", t:"Abi ya da ablada", o:[...AILE.slice(0,3),["n","Abisi ya da ablası yok"],AILE[3]] },
  { h:"Diğer" },
  { id:"diger", t:"Anne, baba ya da kardeşlerde bunlardan biri var mı?", y:"Birden fazla seçebilirsiniz.", cok:1, o:[["ogrenme","Öğrenme güçlüğü"],["otizm","Otizm"],["epilepsi","Epilepsi"],["tiroid","Tiroid hastalığı"],["duygu","Depresyon ya da kaygı bozukluğu"],["yok","Yok"],["x","Bilmiyorum ya da söylemek istemiyorum"]] },
  { id:"olay", t:"Son bir yılda çocuğunuzu etkilemiş olabilecek bir değişiklik oldu mu?", y:"Birden fazla seçebilirsiniz.", cok:1, o:[["tasinma","Taşınma ya da okul değişikliği"],["ayrilik","Ayrılık ya da boşanma"],["kayip","Yakın kaybı ya da ciddi hastalık"],["kardes","Yeni kardeş"],["diger","Başka bir zorlayıcı olay"],["yok","Yok"],["x","Söylemek istemiyorum"]] },
  { id:"rutin", t:"Yemek, ödev, oyun ve uyku saatleri belli bir düzende mi?", o:[["0","Çoğunlukla"],["1","Bazen"],["2","Pek değil"]] } ]},

{ id:"sosyal", ad:"Arkadaşlık ve duygular", dk:3, giris:"Sosyal ilişkiler ve duygular hem dikkati etkiler hem dikkatten etkilenir.",
  s:[
  { h:"Arkadaşlık" },
  { id:"arkadas", t:"Severek görüştüğü en az bir arkadaşı var mı?", o:[["0","Evet, birkaç tane"],["1","Bir tane"],["2","Yok"]] },
  { id:"oyun", t:"Yaşıtlarıyla oyun kurup sürdürebiliyor mu?", o:[["0","Çoğunlukla"],["1","Bazen"],["2","Çok zorlanıyor"]] },
  { id:"kural", t:"Oyunda sıra ve kurala uymak onu zorluyor mu?", o:SIK },
  { id:"yalniz", t:"Arkadaş varken bile yalnız kalmayı mı seçiyor?", o:SIK },
  { id:"sohbet", t:"Karşılıklı sohbeti, sırayla konuşarak sürdürebiliyor mu?", o:[["0","Çoğunlukla"],["1","Bazen"],["2","Çok zorlanıyor"]] },
  { id:"dislanma", t:"Dışlandığını, alay edildiğini ya da zorbalığa uğradığını düşünüyor musunuz?", o:[["0","Hayır"],["1","Emin değilim"],["2","Evet"]] },
  { h:"Duygular, son bir ayda" },
  { id:"kaygi", t:"Gününü zorlaştıracak kadar kaygılı ya da korkulu.", o:SIK },
  { id:"uzgun", t:"Üzgün, isteksiz ya da eskiden sevdiği şeylerden keyif almıyor.", o:SIK },
  { id:"ofke", t:"Yatıştırması uzun süren öfke patlamaları oluyor.", o:SIK },
  { id:"zarar", t:"Kendine zarar vermekten ya da ölmek istediğinden söz etti mi?", o:[["0","Hayır"],["1","Evet"]] } ]},

{ id:"mizac", ad:"Mizaç", dk:2, giris:"Doğru ya da yanlış yanıt yok. Her çocuğun kendine özgü bir yapısı vardır. İki cümleden hangisi çocuğunuza daha yakın?",
  s:[
  { id:"m1", iki:["Dur durak bilmez, hareket ederek rahatlar","Sakin ve oturarak yapılan şeyleri sever"] },
  { id:"m2", iki:["Yeni bir ortama hemen karışır","Önce uzaktan izler, sonra katılır"] },
  { id:"m3", iki:["Plan değişince kolay uyum sağlar","Değişikliğe alışması zaman alır"] },
  { id:"m4", iki:["Sevincini de öfkesini de yüksek yaşar","Duygularını sakin ve az belli eder"] },
  { id:"m5", iki:["Zorlanınca yeniden dener","Zorlanınca bırakıp başka şeye geçer"] },
  { id:"m6", iki:["Gürültü, etiket, koku onu çabuk rahatsız eder","Bunları pek fark etmez"] },
  { id:"m7", iki:["Uykusu ve acıkması hep aynı saatlerdedir","Günden güne çok değişir"] },
  { id:"guc", t:"Çocuğunuzun en güçlü yanları neler?", y:"İsteğe bağlı. Rapora sizin sözlerinizle eklenir.", metin:1 } ]}
];
const MIZAC = { m1:["Hareket ederek rahatlıyor","Sakin etkinlikleri seviyor"], m2:["Yeni ortama hemen karışıyor","Yeni ortamda önce izliyor"], m3:["Değişikliğe kolay uyum sağlıyor","Değişiklik için zamana ihtiyaç duyuyor"], m4:["Duygularını yoğun yaşıyor","Duygularını sakin gösteriyor"], m5:["Zorlanınca yeniden deniyor","Zorlanınca başka işe geçiyor"], m6:["Ses, doku ve kokuya duyarlı","Ses, doku ve kokudan az etkileniyor"], m7:["Günlük ritmi düzenli","Günlük ritmi değişken"] };
const MIZAC_IPUCU = { m1:["Ölçümden önce 10 dakika hareket etmesine izin verin.",""], m2:["","Yeni oyunu önce izlemesine izin verin, hemen denemesini beklemeyin."], m3:["","Değişiklikleri önceden, kısa ve net haber verin."], m4:["Duygusu yükseldiğinde önce sakinleşmesini bekleyin, sonra konuşun.",""], m5:["","İşi küçük parçalara bölün, başladığı parçayı bitirdiğinde fark ettiğinizi söyleyin."], m6:["Çalışma yerini sessiz ve sade tutun.",""], m7:["","Yemek ve uyku saatlerini küçük adımlarla sabitleyin."] };

// Öğretmen gözlemi: isteğe bağlı, anketin tamamlanması için gerekmez. Maddeler özgündür.
const OGRETMEN = { id:"ogretmen", ad:"Öğretmenin gözlemi", dk:3, kisa:"Mesajı öğretmene iletin, yanıtını işleyin",
  giris:"İsteğe bağlıdır. Dikkat güçlüğü değerlendirmesinde belirtilerin birden çok ortamda görülmesi aranır; bu yüzden sınıftaki gözlem çok değerlidir. Aşağıdaki mesajı öğretmenine iletin, yanıtı geldiğinde buraya siz işleyin.",
  s:[
  { h:"Öğretmenin yanıtları" },
  { id:"t1", t:"Derste başladığı işi bitirmeden bırakıyor.", o:SIK, k:"İşi yarım bırakma" },
  { id:"t2", t:"Yönerge verilirken dinlemiyor gibi görünüyor ya da bir kısmını kaçırıyor.", o:SIK, k:"Yönergeyi kaçırma" },
  { id:"t3", t:"Sınıftaki küçük ses ve hareketler dikkatini kolayca dağıtıyor.", o:SIK, k:"Kolay dağılma" },
  { id:"t4", t:"Oturması beklenirken yerinden kalkıyor ya da yerinde duramıyor.", o:SIK, k:"Yerinde duramama" },
  { id:"t5", t:"Sırasını beklemekte zorlanıyor, söz kesiyor.", o:SIK, k:"Bekleyememe" },
  { id:"t6", t:"Defterini, eşyalarını düzenlemekte yaşıtlarından çok zorlanıyor.", o:SIK, k:"Düzenlemede zorlanma" },
  { id:"te", t:"Bu durum sınıftaki öğrenmesini ya da arkadaşlıklarını ne kadar etkiliyor?", o:ETKI },
  { id:"tn", t:"Öğretmenin eklediği not", y:"İsteğe bağlı. Rapora olduğu gibi eklenir.", metin:1 } ]};
const ogretmenMesaji = () => ["Merhaba öğretmenim,","","Çocuğum için evde bir dikkat ön değerlendirmesi dolduruyoruz. Sınıftaki gözleminiz bizim için çok değerli. Son iki ayı düşünerek aşağıdaki her cümleye 0 ile 3 arasında bir sayı yazabilir misiniz?","","0: hiç ya da nadiren, 1: bazen, 2: sık sık, 3: neredeyse her gün","",
  ...OGRETMEN.s.filter(q=>q.o===SIK).map((q,i)=>`${i+1}. ${q.t}`),"","7. Bu durum sınıftaki öğrenmesini ya da arkadaşlıklarını ne kadar etkiliyor?","0: etkilemiyor, 1: biraz, 2: belirgin, 3: çok ağır","","Eklemek istediğiniz bir not olursa memnun olurum. Emeğiniz için teşekkür ederim."].join("\n");
// Çocuğun kendi sözü: 8 yaş ve üzeri, isteğe bağlı, öneriye puan eklemez. Maddeler özgündür.
const UC = [["0","Hiç"],["1","Bazen"],["2","Çok"]];
const COCUK = { id:"cocuk", ad:"Çocuğun kendi sözü", dk:3, kisa:"Soruları siz okuyun, yanıtı o seçsin",
  giris:"İsteğe bağlı, 8 yaş ve üzeri için. Sakin bir anda cümleleri olduğu gibi okuyun, yanıtı çocuğunuz seçsin. Doğru ya da yanlış yanıt olmadığını söyleyin; yanıtını düzeltmeyin, yorum yapmayın. Yanıtlar öneriyi değiştirmez, rapora onun sözleri olarak eklenir.",
  s:[
  { id:"k1", t:"Öğretmenim anlatırken aklım başka yerlere gider.", o:UC },
  { id:"k2", t:"Ödevime ya da bir işe başlamak bana zor gelir.", o:UC },
  { id:"k3", t:"Uzun süre oturmak beni sıkar, kalkmak isterim.", o:UC },
  { id:"k4", t:"Eşyalarımı nereye koyduğumu unuturum.", o:UC },
  { id:"k5", t:"Tableti ya da telefonu bırakmak bana zor gelir.", o:UC },
  { id:"k6", t:"Okulda kendimi iyi hissederim.", o:UC },
  { id:"ks", t:"Dikkatini toplamana en çok ne yardım eder?", y:"İsteğe bağlı. Söylediğini olduğu gibi yazın.", metin:1 } ]};
// İkinci gözlemci: aynı gözlem maddeleri, başka bir yetişkinin gözünden. Öneriyi değiştirmez.
const GOZLEM2 = { id:"gozlem2", ad:"İkinci gözlemci", dk:3, kisa:"Diğer ebeveyn ya da bakım veren doldurur",
  giris:"İsteğe bağlı. Çocuğu yakından tanıyan ikinci bir yetişkin, aynı gözlem maddelerini sizin yanıtlarınıza bakmadan doldurur. Son 6 ayı düşünsün ve yaşıtlarıyla karşılaştırsın. İki bakış arasındaki fark bir uzman için değerli bir bilgidir.",
  s:[ { id:"kim", t:"Formu kim dolduruyor?", o:[["anne","Anne"],["baba","Baba"],["buyuk","Büyükanne ya da büyükbaba"],["bakici","Bakıcı"],["diger","Başka bir yakını"]] },
    ...BOLUMLER.find(x=>x.id==="gozlem").s.filter(q=>q.h==="Dikkat"||q.h==="Hareketlilik ve dürtüsellik"||/^[ab]\d$/.test(q.id||"")) ]};
// Ekran ayrıntısı: isteğe bağlı, öneriyi değiştirmez. Ekranın günün neresinde durduğunu, evde ne işe yaradığını ve güvenliği sorar. Maddeler özgündür.
const VARYOK = [["1","Evet"],["0","Hayır"],["x","Bilmiyorum"]];
const DIJITAL2 = { id:"dijital2", ad:"Ekran kullanımının ayrıntısı", dk:4, kisa:"Ekran günün neresinde, ne işe yarıyor, güvenli mi",
  giris:"İsteğe bağlı. Süre tek başına çok şey söylemez; ekranın günün hangi anında durduğu, evde ne işe yaradığı ve çocuğun orada neyle karşılaştığı daha çok şey anlatır. Yanıtlar öneriyi değiştirmez, sonuca ve rapora ayrıntı olarak eklenir. Son bir ayı düşünün.",
  s:[
  { h:"Ekran günün hangi anlarında?" },
  { id:"z1", t:"Sabah, okula ya da kreşe gitmeden önce ekrana bakıyor.", o:SIK, k:"Sabah, evden çıkmadan önce" },
  { id:"z2", t:"Eve gelir gelmez ilk iş ekranı açıyor.", o:SIK, k:"Eve gelir gelmez" },
  { id:"z3", t:"Ödev yaparken ya da oyun oynarken yanında bir ekran açık duruyor.", o:SIK, k:"Ödev ya da oyun sırasında yanında" },
  { id:"z4", t:"Arabada, sırada beklerken ya da misafirlikte eline ekran veriliyor.", o:SIK, k:"Yolda ve beklerken" },
  { id:"z5", t:"Gece, herkes yattıktan sonra ekrana baktığını fark ediyoruz.", o:SIK, k:"Gece, herkes yattıktan sonra" },
  { h:"Ekran evde ne işe yarıyor?" },
  { id:"n1", t:"Ağladığında ya da öfkelendiğinde sakinleşsin diye ekran veriyoruz.", y:"Hemen her evde olur. Yargılamak için değil, örüntüyü görmek için soruyoruz.", o:SIK, k:"Sakinleştirmek için" },
  { id:"n2", t:"Yemeğini yesin diye ekran açıyoruz.", o:SIK, k:"Yemek yedirmek için" },
  { id:"n3", t:"Ekranı ödül olarak veriyor ya da ceza olarak alıyoruz.", o:SIK, k:"Ödül ve ceza olarak" },
  { id:"n4", t:"Biz iş yaparken ya da dinlenirken oyalansın diye ekran veriyoruz.", o:SIK, k:"Oyalamak için" },
  { h:"İçerik ve güvenlik" },
  { id:"i5", t:"Kendiliğinden sıradakine geçen videoları ya da kaydırılan kısa videoları izliyor.", o:SIK, k:"Kendiliğinden akan içerik" },
  { id:"i1", t:"Yaşına uygun olmayan bir içerikle karşılaştığı oldu mu?", y:"Şiddet, korkutucu görüntü, cinsel içerik gibi.", o:VARYOK },
  { id:"i2", t:"Oyunlarda ya da uygulamalarda tanımadığı kişilerle yazışıyor ya da konuşuyor mu?", o:VARYOK },
  { id:"i3", t:"Sizden habersiz oyun içi satın alma yaptığı ya da yapmaya çalıştığı oldu mu?", o:VARYOK },
  { id:"i4", t:"Kullandığı cihazlarda yaş sınırı ya da ebeveyn denetimi ayarı açık mı?", o:[["0","Açık"],["1","Açık değil"],["x","Bilmiyorum"]] },
  { h:"Ekran kapanınca" },
  { id:"gecis", t:"Kapatmadan birkaç dakika önce haber veriyor musunuz?", o:[["0","Çoğunlukla"],["1","Bazen"],["2","Nadiren"]] },
  { id:"kendi", t:"Ekran yokken kendi kendine bir oyun kurup oyalanabiliyor mu?", o:[["0","Çoğunlukla"],["1","Bazen"],["2","Nadiren"]] },
  { id:"v1", t:"Ekrandan kalktıktan sonra bir süre huzursuz, sinirli ya da dalgın oluyor.", o:SIK, k:"Ekrandan sonra huzursuzluk" },
  { id:"v2", t:"Ekran başındayken acıktığını, susadığını ya da tuvaletini erteliyor.", o:SIK, k:"Bedensel ihtiyacı erteleme" },
  { id:"v3", t:"Ekrandan sonra göz yorgunluğu ya da baş ağrısından yakınıyor.", o:SIK, k:"Göz yorgunluğu ya da baş ağrısı" },
  { id:"dn", t:"Ekranla ilgili eklemek istediğiniz bir şey var mı?", y:"İsteğe bağlı. Rapora sizin sözlerinizle eklenir.", metin:1 } ]};
const COGU = [["0","Çoğunlukla"],["1","Bazen"],["2","Nadiren"]];
const UYKU2 = { id:"uyku2", ad:"Uykunun ayrıntısı", dk:4, kisa:"Yatış düzeni, gece ve ertesi gün",
  giris:"İsteğe bağlı. Yetersiz ya da bölünen uyku, gündüz dikkat dağınıklığına ve hareketliliğe çok benzeyen belirtiler verebilir. Bu form uykunun hangi yanının zorlandığını ayırmaya yarar. Yanıtlar öneriyi değiştirmez, sonuca ve rapora ayrıntı olarak eklenir. Son bir ayı düşünün.",
  s:[
  { h:"Yatış ve kalkış" },
  { id:"y1", t:"Yatma vakti gelince direniyor, yatmayı erteliyor.", o:SIK, k:"Yatmaya direnme" },
  { id:"y2", t:"Yanında biri olmadan uykuya dalamıyor.", o:SIK, k:"Yalnız uykuya dalamama" },
  { id:"y3", t:"Sabah uyandırmak zor oluyor, yataktan çıkması uzun sürüyor.", o:SIK, k:"Sabah zor uyanma" },
  { id:"rutin", t:"Yatmadan önce her akşam aynı sırayla giden kısa bir düzeni var mı?", y:"Diş fırçalama, pijama, kitap gibi.", o:COGU },
  { id:"oda", t:"Uyuduğu oda uyku boyunca karanlık ve sessiz mi?", o:COGU },
  { h:"Gece boyunca" },
  { id:"g1", t:"Uyurken ağzı açık ya da zorlanarak soluyor.", o:SIK, k:"Ağzı açık ya da zorlanarak soluma" },
  { id:"g2", t:"Uykusu çok hareketli; sürekli dönüyor, örtüyü atıyor ya da çok terliyor.", o:SIK, k:"Hareketli, huzursuz uyku" },
  { id:"g3", t:"Akşamları ya da yatakta bacaklarında rahatsızlıktan, karıncalanmadan ya da oynatma isteğinden yakınıyor.", o:SIK, k:"Bacaklarda huzursuzluk" },
  { id:"g4", t:"Kâbus görüyor, gece korkuyla uyanıyor ya da uykusunda yürüyor.", o:SIK, k:"Kâbus, gece korkusu ya da uyurgezerlik" },
  { id:"g5", t:"Gece altını ıslatıyor.", o:SIK, k:"Gece altını ıslatma", g:c=>c.yas>=6 },
  { h:"Ertesi gün" },
  { id:"u1", t:"Sabah baş ağrısıyla ya da ağzı kurumuş uyanıyor.", o:SIK, k:"Sabah baş ağrısı ya da ağız kuruluğu" },
  { id:"u2", t:"Arabada, derste ya da ekran karşısında gündüz uyuyakalıyor.", o:SIK, k:"Gündüz uyuyakalma" },
  { id:"sekerleme", t:"Gündüz uykusuna yatıyor mu?", o:[["0","Hayır"],["1","Bazen"],["2","Hemen her gün"]], g:c=>c.yas>=6 },
  { id:"ertesi", t:"Az uyuduğu gecenin ertesinde daha hareketli, daha dağınık ya da daha huysuz oluyor mu?", o:[["2","Evet, belirgin biçimde"],["1","Biraz"],["0","Fark etmiyoruz"]] },
  { id:"un", t:"Uykusuyla ilgili eklemek istediğiniz bir şey var mı?", y:"İsteğe bağlı. Rapora sizin sözlerinizle eklenir.", metin:1 } ]};
const OKUL2 = { id:"okul2", ad:"Okul ve ödevin ayrıntısı", dk:4, kisa:"Ödeve başlama, sürdürme, düzen ve okuma",
  giris:"İsteğe bağlı. Ödevin neresinde zorlandığı, bir uzmanın ve öğretmenin en çok sorduğu şeylerdendir: başlamak mı, sürdürmek mi, takip etmek mi, yoksa okuma ve yazmanın kendisi mi? Yanıtlar öneriyi değiştirmez, sonuca ve rapora ayrıntı olarak eklenir. Son iki ayı düşünün.",
  s:[
  { h:"Ödeve başlamak ve sürdürmek" },
  { id:"b1", t:"Hatırlatmalara rağmen ödeve başlaması uzuyor.", o:SIK, k:"Ödeve başlamayı erteleme" },
  { id:"b2", t:"Ödev sırasında sık sık kalkıyor ya da başka bir şeyle oyalanıyor.", o:SIK, k:"Ödev sırasında sık kalkma" },
  { id:"b3", t:"Başta iyi gidiyor, sona doğru hataları ve özensizliği artıyor.", o:SIK, k:"Sona doğru özenin düşmesi" },
  { id:"b4", t:"Ödev zamanı evde gerginlik, ağlama ya da tartışma çıkıyor.", o:SIK, k:"Ödev zamanı gerginlik" },
  { h:"Düzen ve takip" },
  { id:"t1", t:"Ödevinin ne olduğunu bilmeden ya da not almadan eve geliyor.", o:SIK, k:"Ödevi not almama" },
  { id:"t2", t:"Gereken kitabı ya da defteri okulda unutuyor.", o:SIK, k:"Gereken eşyayı okulda unutma" },
  { id:"t3", t:"Yaptığı ödevi öğretmenine vermeyi unutuyor.", o:SIK, k:"Yapılan ödevi teslim etmeyi unutma" },
  { id:"t4", t:"Çantası ve çalışma yeri dağınık, aradığını bulamıyor.", o:SIK, k:"Çanta ve çalışma yeri dağınıklığı" },
  { h:"Okuma ve yazma" },
  { id:"r1", t:"Okurken satır atlıyor ya da kaldığı yeri kaybediyor.", o:SIK, k:"Okurken satır atlama" },
  { id:"r2", t:"Az önce okuduğunu anlatması istenince çok azını hatırlıyor.", o:SIK, k:"Okuduğunu hatırlamama" },
  { id:"r3", t:"Yazarken çabuk yoruluyor ya da yazısı okunmuyor.", o:SIK, k:"Yazarken yorulma" },
  { id:"zor", t:"En çok hangi tür işte zorlanıyor?", y:"Birden fazla seçebilirsiniz.", cok:1, o:[["okuma","Okuma gerektiren"],["yazma","Yazı yazma gerektiren"],["mat","Matematik"],["ezber","Ezber ve tekrar"],["uzun","Günlere yayılan proje ya da sınav hazırlığı"],["hepsi","Hepsinde benzer"],["yok","Belirgin bir zorlanma yok"]] },
  { h:"Ortam" },
  { id:"yer", t:"Ödevini nerede yapıyor?", o:[["0","Hep aynı, sakin bir yerde"],["1","Yeri değişiyor"],["2","Televizyon ya da başka ekran açıkken, ortak alanda"]] },
  { id:"saat", t:"Ödev günün hangi saatine kalıyor?", o:[["0","Okuldan sonra, biraz dinlenince"],["1","Akşam geç saate"],["2","Her gün değişiyor"]] },
  { id:"fark", t:"Sevdiği bir konuda ya da biri birebir ilgilenince belirgin biçimde daha iyi çalışıyor mu?", o:[["2","Evet, belirgin biçimde"],["1","Biraz"],["0","Fark etmiyor"]] },
  { id:"on", t:"Öğretmeninin karnede ya da görüşmede en sık söylediği şey nedir?", y:"İsteğe bağlı. Rapora sizin sözlerinizle eklenir.", metin:1 } ]};
const GELISIM = { id:"gelisim", ad:"Gelişim öyküsü", dk:3, kisa:"Ne zaman başladı, daha önce ne yapıldı",
  giris:"İsteğe bağlı. Bir uzman görüşmede önce bunları sorar: belirtiler ne zaman başladı, erken yıllar nasıldı, daha önce kime gidildi? Önceden düşünmek görüşmeyi kolaylaştırır. Yanıtlar öneriyi değiştirmez; rapora eklenir. Hatırlamadığınız yerde Bilmiyorum seçeneğini kullanın.",
  s:[
  { h:"Başlangıç" },
  { id:"bas", t:"Dikkat ya da hareketlilikle ilgili bir şeyi ilk ne zaman fark ettiniz?", o:[["okuloncesi","Okul öncesinde"],["ilkyil","Okula başladığı ilk yıllarda"],["sonyil","Son bir iki yılda"],["son6","Son altı ay içinde"],["yok","Fark ettiğimiz bir şey yok"]] },
  { id:"kim", t:"Bunu ilk kim dile getirdi?", o:[["biz","Biz"],["ogretmen","Öğretmeni"],["buyuk","Aile büyükleri ya da yakınlar"],["hekim","Bir hekim"],["yok","Kimse"]], g:(c,a)=>a.bas&&a.bas!=="yok" },
  { h:"Erken yıllar" },
  { id:"bebek", t:"Bebekken uykusu ve beslenmesi nasıldı?", o:[["0","Düzenli ve kolaydı"],["1","Zaman zaman zorlandık"],["2","Çok zordu"],["x","Bilmiyorum"]] },
  { id:"yuru", t:"Yürümeye 18 aydan sonra mı başladı?", o:EHB },
  { id:"kilo", t:"Doğduğunda 2500 gramdan hafif miydi?", o:EHB },
  { id:"ybu", t:"Doğumdan sonra yenidoğan yoğun bakımında kaldı mı?", o:EHB },
  { id:"hareketli", t:"3 ila 5 yaş arasında yaşıtlarına göre belirgin biçimde hareketli miydi?", o:[["2","Evet, belirgin biçimde"],["1","Biraz"],["0","Hayır"],["x","Hatırlamıyorum"]] },
  { id:"kaza", t:"Dikkatsizlik ya da atılganlık yüzünden düşme, çarpma, yaralanma yaşadı mı?", o:[["0","Hayır ya da nadiren"],["1","Birkaç kez"],["2","Sık sık"]] },
  { h:"Bugüne kadar" },
  { id:"once", t:"Bu konuda daha önce kiminle görüşüldü?", y:"Birden fazla seçebilirsiniz.", cok:1, o:[["rehber","Okulun rehberlik servisi"],["doktor","Aile hekimi ya da çocuk doktoru"],["psikolog","Psikolog"],["psikiyatri","Çocuk ve ergen psikiyatristi"],["ram","Rehberlik ve araştırma merkezi"],["yok","Kimseyle görüşülmedi"]] },
  { id:"dene", t:"Bugüne kadar neleri denediniz, ne işe yaradı?", y:"İsteğe bağlı. Rapora sizin sözlerinizle eklenir.", metin:1 } ]};
const EKFORM = [DIJITAL2,UYKU2,OKUL2,GELISIM,OGRETMEN,COCUK,GOZLEM2], TUMFORM = [...BOLUMLER,...EKFORM];
const EKLER = c => [DIJITAL2, UYKU2, okullu(c)&&OKUL2, GELISIM, c.okul!=="ev"&&OGRETMEN, c.yas>=8&&COCUK, GOZLEM2].filter(Boolean);
const bolumBul = id => TUMFORM.find(x=>x.id===id);

// Çizimler
const balik = (o={}) => { // yon: 1 sağ, -1 sol; serit: 0-3
  const { renk="#F2674A", koyu="#B93E25", yon=1, serit=0, w=64 } = o;
  let s=""; for (let i=0;i<serit;i++) s+=`<path d="M${46-i*10+(serit===1?-8:serit===2?-2:3)} ${13} q5 15 0 30" stroke="#FFF6E9" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
  return `<svg viewBox="0 0 80 56" width="${w}" aria-hidden="true"><g ${yon<0?'transform="translate(80 0) scale(-1 1)"':''}><path d="M20 28 L4 12 Q1 28 4 44 Z" fill="${koyu}"/><path d="M36 11 Q44 0 54 8 L50 14 Z" fill="${koyu}"/><ellipse cx="44" cy="28" rx="30" ry="20" fill="${renk}"/>${s}<circle cx="61" cy="23" r="5.5" fill="#fff"/><circle cx="62.5" cy="23" r="3" fill="#0B2F35"/><path d="M65 34 q-4 4 -8 2" stroke="#0B2F35" stroke-width="2.2" fill="none" stroke-linecap="round"/></g></svg>`; };
const deniz_anasi = (w,renk="#FFD35C",koyu="#E9B93F") => `<svg viewBox="0 0 80 80" width="${w}" aria-hidden="true"><g stroke="${koyu}" stroke-width="5" fill="none" stroke-linecap="round"><path d="M22 40 q-6 12 0 20 t0 14"/><path d="M34 42 q-5 12 0 20 t0 14"/><path d="M46 42 q5 12 0 20 t0 14"/><path d="M58 40 q6 12 0 20 t0 14"/></g><path d="M10 40 Q10 8 40 8 Q70 8 70 40 Q62 47 55 40 Q47 47 40 40 Q33 47 25 40 Q18 47 10 40Z" fill="${renk}"/><circle cx="31" cy="28" r="3.6" fill="#0B2F35"/><circle cx="49" cy="28" r="3.6" fill="#0B2F35"/><path d="M35 34 q5 3 10 0" stroke="#0B2F35" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>`;
const midi = (yuz="mutlu", ek="") => `<g ${ek}><g stroke="#D9502F" stroke-width="15" fill="none" stroke-linecap="round"><path d="M62 128 C40 140 28 160 12 152"/><path d="M74 136 C62 156 56 176 38 178"/><path d="M92 140 C90 160 92 178 80 190"/><path d="M110 140 C112 160 110 178 122 190"/><path d="M128 136 C140 156 146 176 164 178"/><path class="el" d="M138 128 C162 136 172 118 186 108"/></g><path d="M100 14 C54 14 40 52 46 88 C50 112 48 132 66 142 Q100 156 134 142 C152 132 150 112 154 88 C160 52 146 14 100 14Z" fill="#F2674A"/><circle cx="66" cy="60" r="5" fill="#D9502F"/><circle cx="58" cy="76" r="3.5" fill="#D9502F"/><circle cx="138" cy="66" r="5" fill="#D9502F"/><path d="M50 50 Q100 30 150 50" stroke="#FFD35C" stroke-width="9" fill="none"/><rect x="62" y="24" width="34" height="24" rx="11" fill="#BFEBE4" stroke="#FFD35C" stroke-width="6"/><rect x="104" y="24" width="34" height="24" rx="11" fill="#BFEBE4" stroke="#FFD35C" stroke-width="6"/><g class="goz"><circle cx="80" cy="88" r="15" fill="#fff"/><circle cx="120" cy="88" r="15" fill="#fff"/><circle cx="83" cy="90" r="8" fill="#0B2F35"/><circle cx="117" cy="90" r="8" fill="#0B2F35"/><circle cx="86" cy="87" r="2.6" fill="#fff"/><circle cx="120" cy="87" r="2.6" fill="#fff"/></g>${yuz==="mutlu"?'<path d="M86 114 Q100 128 114 114" stroke="#0B2F35" stroke-width="4.5" fill="none" stroke-linecap="round"/>':'<ellipse cx="100" cy="118" rx="6" ry="7" fill="#0B2F35"/>'}</g>`;
const midiSvg = (w=140,yuz) => `<svg class="midi" viewBox="0 0 200 204" width="${w}" aria-hidden="true">${midi(yuz)}</svg>`;
const yosun = (x,y,b=1) => `<g transform="translate(${x} ${y}) scale(${b})" fill="none" stroke="#5FAE6B" stroke-width="9" stroke-linecap="round"><path d="M0 0 C-12 -24 10 -42 -2 -72"/><path d="M14 0 C26 -20 8 -34 20 -54"/></g>`;
const mercan = (x,y,b=1,r="#FF9C7A") => `<g transform="translate(${x} ${y}) scale(${b})" fill="none" stroke="${r}" stroke-width="10" stroke-linecap="round"><path d="M0 0 V-46 M0 -18 C-18 -20 -20 -34 -20 -44 M0 -26 C16 -28 20 -40 20 -54"/></g>`;
// Karşılama sahnesi
const sahne = () => `<svg class="sahne" viewBox="0 0 400 300" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><rect x="-1400" y="-300" width="3200" height="600" fill="#12848A"/><path d="M100 -300 L180 -300 L60 300 L-60 300Z M190 -300 L250 -300 L250 300 L150 300Z M260 -300 L300 -300 L440 300 L350 300Z" fill="#1B959A"/><path d="M-1400 226 H0 Q70 176 150 214 T300 204 T400 190 H1800 V300 H-1400Z" fill="#0C666D"/><path d="M-1400 262 H0 Q90 236 190 260 T400 248 H1800 V300 H-1400Z" fill="#FFD98A"/>${yosun(34,266,1.1)}${yosun(362,258,1.2)}${mercan(82,268,.9)}${mercan(322,262,.8,"#F2674A")}<g transform="translate(28 62)">${balik({renk:"#FFD35C",koyu:"#E0A92F",w:58,serit:2})}</g><g transform="translate(316 40)">${balik({renk:"#FF9C7A",koyu:"#E06A48",yon:-1,w:50,serit:1})}</g><g transform="translate(112 74) scale(.9)">${midi()}</g><g fill="none" stroke="#BFEBE4" stroke-width="3"><circle cx="300" cy="120" r="7"/><circle cx="314" cy="98" r="4"/><circle cx="96" cy="140" r="5"/></g></svg>`;
// Keşif yolu: 1 alıştırma + 6 ölçüm
const DURAK=[[48,152],[104,104],[164,146],[212,92],[256,140],[298,88],[352,150]];
const yol = (biten, sirada) => { const p=DURAK.map((d,i)=>(i?"L":"M")+d.join(" ")).join(" ");
  const c=Math.min(biten,6), m=DURAK[c];
  return `<svg class="yol" viewBox="0 0 400 212" role="img" aria-label="Keşif yolu: 7 duraktan ${Math.min(biten,7)} tanesi tamamlandı"><rect x="-1400" y="-300" width="3200" height="512" fill="#12848A"/><path d="M-1400 120 H0 Q90 80 200 116 T400 96 H1800 V212 H-1400Z" fill="#0C666D"/><path d="M-1400 186 H0 Q100 168 210 186 T400 178 H1800 V212 H-1400Z" fill="#FFD98A"/>${yosun(20,192,.7)}${mercan(380,190,.6)}<path d="${p}" fill="none" stroke="#BFEBE4" stroke-width="4" stroke-dasharray="1 11" stroke-linecap="round"/>${DURAK.map(([x,y],i)=>i<biten?`<circle cx="${x}" cy="${y}" r="17" fill="#FFD35C"/><path d="M${x-7} ${y} l5 6 l9 -11" fill="none" stroke="#0B2F35" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`:`<circle cx="${x}" cy="${y}" r="17" fill="${i===biten&&sirada?"#fff":"#0B2F35"}" stroke="#BFEBE4" stroke-width="3"/><text x="${x}" y="${y+6}" text-anchor="middle" font-size="17" font-weight="700" fill="${i===biten&&sirada?"#0B2F35":"#fff"}">${i+1}</text>`).join("")}<svg x="${Math.min(334,m[0]-33)}" y="${m[1]-84}" width="66" height="67" viewBox="0 0 200 204">${midi()}</svg></svg>`; };

// Karar mantığı. Eşikler bize aittir, klinik olarak doğrulanmamıştır; psikiyatrist ve psikolog gözden geçirecektir.
const n = v => v === undefined || v === "x" || v === "y" || v === "n" || v === "" ? null : Number(v);
const en = (...v) => Math.max(0, ...v.map(x => n(x) ?? 0));
const say = (a, on, kac) => { let s = []; for (let i = 1; i <= kac; i++) if ((n(a[on+i]) ?? 0) >= 2) s.push(on+i); return s; };
const ort = l => l.length ? l.reduce((x,y)=>x+y,0)/l.length : null;
const medyan = l => { if (!l.length) return null; const s=[...l].sort((x,y)=>x-y), m=s.length>>1; return s.length%2?s[m]:(s[m-1]+s[m])/2; };
const saatFark = (yat, kalk) => { const d=t=>{const [h,m]=t.split(":").map(Number);return h*60+m}; let f=d(kalk)-d(yat); if(f<=0)f+=1440; return f/60; };
const sorular = (b, c, a) => b.s.filter(q => q.id && (!q.g || q.g(c, a||{})));
const cevapli = (q, a) => q.metin ? true : q.cok ? (a[q.id]||[]).length>0 : a[q.id]!==undefined && a[q.id]!=="";
const bolumBitti = (b, c, a) => !!a && sorular(b,c,a).every(q=>cevapli(q,a));

// C: çocuk, A: {bölüm: yanıtlar}, G: günlük kayıtları
function degerlendir(C, A, G) {
  const g=A.gozlem||{}, d=A.dijital||{}, u=A.uyku||{}, b=A.beslenme||{}, s=A.saglik||{}, f=A.aile||{}, o=A.okul||{}, so=A.sosyal||{};
  const r = { kirmizi:[], nedenler:[], etkenler:[], kontroller:[], notlar:[] };
  // Beklemeden başvurulacak durumlar
  if (so.zarar==="1") r.kirmizi.push({ acil:1, t:"Kendine zarar vermekten ya da ölmek istediğinden söz etmesi", y:"Bugün harekete geçin. Yalnız bırakmayın, sakince dinleyin. Hemen tehlike varsa 112'yi arayın ya da en yakın acile gidin; değilse de bugün bir çocuk ve ergen psikiyatristine ulaşın." });
  if (s.nobet==="1") r.kirmizi.push({ t:"Donup kaldığı ve dokunulduğunda yanıt vermediği anlar", y:"Dikkat dağınıklığından farklı bir nedeni olabilir. Bu anlardan birini videoya çekip birkaç gün içinde çocuk doktoruna gösterin." });
  if (s.gerileme==="1") r.kirmizi.push({ t:"Daha önce kazandığı bir beceriyi kaybetmesi", y:"Birkaç gün içinde çocuk doktoruna başvurun." });
  if (u.apne==="1") r.kirmizi.push({ t:"Uykuda nefesinin durması ya da boğulur gibi olması", y:"Bölünen uyku gündüz dikkati bozabilir. Yakın zamanda çocuk doktoruna ya da kulak burun boğaz uzmanına başvurun." });
  if (g.ani==="1" && s.kafa==="1") r.kirmizi.push({ t:"Kafa darbesi öyküsüyle birlikte birdenbire başlayan değişiklik", y:"Yakın zamanda çocuk doktoruna başvurun ve darbenin tarihini söyleyin." });

  // Dikkat ve hareketlilik
  r.dik = say(g,"a",8); r.har = say(g,"b",7);
  const belirgin = r.dik.length>=4 || r.har.length>=4;
  const yer = (g.yer||[]).filter(x=>x!=="yok"), uzun = (n(g.sure)??0)>=2, etki = en(g.e1,g.e2,g.e3,g.e4);
  if (o.ogretmen==="2" && !yer.includes("okul")) yer.push("okul");
  // Öğretmen formu doldurulduysa okul ortamı için onun gözlemi de sayılır
  const og=A.ogretmen; r.ogr = og ? { sik:say(og,"t",6), etki:n(og.te)??0 } : null;
  if (r.ogr && r.ogr.sik.length>=3 && !yer.includes("okul")) yer.push("okul");
  r.belirgin=belirgin; r.yer=yer; r.uzun=uzun; r.etki=etki;

  // Dijital bağımlılık belirtileri
  r.dij = say(d,"d",10);
  const cekirdek = ["d1","d2","d3"].every(k=>r.dij.includes(k)), dEtki = en(d.e1,d.e2,d.e3,d.e4);
  r.dEtki = dEtki;
  r.dijSeviye = cekirdek && dEtki>=2 ? 3 : r.dij.length>=3 || (r.dij.length>=1 && dEtki>=2) ? 2 : r.dij.length>=1 || dEtki>=1 ? 1 : 0;

  // Günlük kayıtları yeterliyse anketteki tahminin yerini alır
  const gun = G.length>=5;
  r.anketEkran = d.hi!==undefined && d.hs!==undefined ? (Number(d.hi)*5+Number(d.hs)*2)/7 : null;
  const hs = G.filter(x=>x.hs), hi = G.filter(x=>!x.hs);
  r.gunlukEkran = gun ? (hs.length&&hi.length ? (ort(hi.map(x=>x.ekran))*5+ort(hs.map(x=>x.ekran))*2)/7 : ort(G.map(x=>x.ekran))) : null;
  r.ekran = r.gunlukEkran ?? r.anketEkran;
  r.anketUyku = u.yat&&u.kalk ? saatFark(u.yat,u.kalk) : null;
  r.gunlukUyku = gun ? ort(G.map(x=>x.uyku)) : null;
  r.uyku = r.gunlukUyku ?? r.anketUyku;
  r.uykuAlt = C.yas<=5 ? 10 : 9;

  const e = (k,t,y)=>r.etkenler.push({k,t,y});
  if (r.uyku!==null && r.uyku<r.uykuAlt) e("uyku",`Uyku süresi ortalama ${sayi(r.uyku)} saat; yaşı için önerilen en az ${r.uykuAlt} saat`,"Yatış saatini 3 günde bir 15 dakika öne alın.");
  if (n(u.kayma)===2) e("uyku","Hafta sonu uyku saatleri 2 saat ya da daha fazla kayıyor","Hafta sonu kalkış saatini okul gününe yaklaştırın.");
  if (en(u.dalma,u.uyanma,u.gunduz)>=2) e("uyku","Uykuya dalma, gece uyanma ya da gündüz uykululuk sık","Son bir saati ekransız ve loş geçirin; iki haftada değişmezse çocuk doktoruna danışın.");
  if (n(d.yatmadan)>=2) e("ekran","Uykudan önceki son bir saatte sık sık ekran var","Son bir saati ekransız yapın; yerine kitap ya da sohbet koyun.");
  if (d.oda==="1") e("ekran","Uyuduğu odada ekran bulunuyor","Cihazları gece başka odada şarj edin.");
  if (r.ekran!==null && r.ekran>2) e("ekran",`Günde ortalama ${sayi(r.ekran)} saat ekran`,"Önce yemek ve uyku öncesindeki ekranı kaldırın; bu, süreyi kendiliğinden azaltır.");
  if (n(d.yemek)>=2) e("ekran","Yemekler sık sık ekran karşısında yeniyor","Günde bir öğünle başlayıp sofrayı ekransız yapın. Bu kurala siz de uyun.");
  if (n(d.fon)>=2) e("ekran","Kimse izlemezken de ekran açık kalıyor","Kullanılmayan ekranı kapatın.");
  if (n(d.kural)>=1) e("ekran","Ekran kuralı yok ya da uygulanamıyor","Tek bir kuralı birlikte seçin, yazın ve iki hafta yalnızca ona odaklanın.");
  if (n(b.kahvalti)!==null && n(b.kahvalti)<2) e("beslenme","Kahvaltı çoğu gün atlanıyor","Akşamdan hazırlanabilen küçük bir kahvaltı deneyin.");
  if (en(b.abur,b.icecek)>=2) e("beslenme","Abur cubur ya da şekerli içecek hemen her gün var","Eve daha az alın; ara öğüne meyve, yoğurt, kuruyemiş koyun.");
  if (n(b.kafein)>=2) e("beslenme","Hemen her gün kafeinli içecek içiyor","Özellikle öğleden sonra kafeinli içecek vermeyin.");
  if (n(b.hareket)!==null && n(b.hareket)<2) e("hareket","Günde 1 saatten az hareket ediyor","Okul çıkışına kısa bir park ya da yürüyüş ekleyin.");
  if (n(f.rutin)===2) e("duzen","Günün belli bir düzeni yok","Yemek ve uyku saatinden başlayarak iki sabit nokta belirleyin.");
  if (n(o.kitap)!==null && n(o.kitap)<2) e("kitap","Kitapla geçirilen gün sayısı az","Uykudan önce 10 dakika birlikte okuyun; kitabı çocuğunuz seçsin.");

  const k = t=>r.kontroller.push(t);
  if (s.goz==="0"||s.goz==="x") k("Göz kontrolü yaptırın. Tahtayı ya da kitabı net görememek dikkatsizlik gibi görünebilir.");
  if (s.kulak==="0"||s.kulak==="x") k("İşitme kontrolü yaptırın.");
  if (n(u.horlama)>=2 && u.apne!=="1") k("Sık horlamayı çocuk doktoruna söyleyin.");
  const kr=s.kronik||[];
  if (["kansizlik","tiroid","epilepsi","seker","geniz"].some(x=>kr.includes(x))) k("Bilinen sağlık durumunun dikkatine etkisini takip eden hekime sorun.");
  if (s.ilac==="1") k("Kullandığı ilacın uyku ya da dikkate etkisi olup olmadığını hekimine sorun. İlacı kendiliğinizden kesmeyin.");
  if (s.tik==="1") k("Yinelenen istemsiz hareketleri görüşmede mutlaka anlatın.");
  if (en(o.okuma,o.mat)>=2) k("Öğretmeniyle ve okulun rehberlik servisiyle okuma, yazma ya da matematikteki zorlanmayı görüşün. Öğrenme güçlüğü ayrıca değerlendirilir.");
  if (so.dislanma==="2") k("Dışlanma ya da zorbalık konusunu öğretmeni ve rehberlik servisiyle bu hafta konuşun.");
  if (n(so.arkadas)===2||en(so.oyun,so.sohbet)>=2) k("Arkadaşlık kurma ve karşılıklı iletişimdeki zorlanmayı uzman görüşmesinde ya da rehberlik servisinde anlatın.");
  if (o.ogretmen==="x" && !r.ogr) k("Öğretmeniyle kısa bir görüşme yapın. Okuldaki gözlem, değerlendirmenin yarısıdır.");
  if (!r.ogr && C.okul!=="ev" && belirgin) k("Öğretmen gözlem formunu öğretmenine iletin. Belirtilerin okulda da görülüp görülmediği uzmanın ilk soracağı şeydir.");

  r.ailede = ["anne","baba","kardes"].filter(x=>(n(f[x])??0)>=1);
  const N = t=>r.nedenler.push(t);
  // Uzman önerisi koşulları
  const u1 = belirgin && uzun && yer.length>=2 && etki>=2, u2 = etki===3, u3 = r.dijSeviye===3 || dEtki===3, u4 = n(so.kaygi)===3 || n(so.uzgun)===3;
  if (u1) N("Dikkat ya da hareketlilik belirtileri 6 aydan uzun süredir, birden çok ortamda ve günlük yaşamı belirgin etkileyerek sürüyor.");
  if (u2) N("Etkinin en az bir alanda çok ağır olduğunu belirttiniz.");
  if (u3) N(r.dijSeviye===3 ? "Ekranı durduramama, ekranın diğer her şeyin önüne geçmesi ve zarara rağmen sürmesi bir arada görülüyor ve günlük yaşamı etkiliyor." : "Ekran kullanımının en az bir alanı çok ağır etkilediğini belirttiniz.");
  if (u4) N("Kaygı ya da üzüntü neredeyse her gün görülüyor.");
  if (r.kirmizi.length) r.duzey="hemen";
  else if (u1||u2||u3||u4) r.duzey="uzman";
  else {
    if (belirgin) N("Dikkat ya da hareketlilik gözlemleri sık, ancak süre, ortam ya da etki koşullarının tümü bir arada değil.");
    if (etki===2) N("Günlük yaşamda belirgin bir etki belirttiniz.");
    if (r.dijSeviye===2) N("Dijital bağımlılık açısından izlenmesi gereken belirtiler var.");
    if (n(so.kaygi)===2||n(so.uzgun)===2) N("Kaygı ya da üzüntü sık görülüyor.");
    if (r.etkenler.length>=3) N(`Dikkati zorlayabilecek ${r.etkenler.length} yaşam düzeni etkeni öne çıkıyor.`);
    r.duzey = r.nedenler.length ? "izle" : "yok";
  }
  if (r.ailede.length && (belirgin||r.duzey==="izle")) r.notlar.push("Ailede benzer bir durum bulunması tek başına tanı anlamına gelmez, ancak beklemeyi kısa tutmak için bir nedendir.");
  if (r.ogr && belirgin && !r.ogr.sik.length) r.notlar.push("Öğretmeni sınıfta sık görülen bir durum bildirmedi. Belirtilerin yalnızca evde görülmesi uyku, ekran ve ev düzeni gibi etkenleri daha olası kılar.");
  if (r.ogr && !belirgin && r.ogr.sik.length>=3) r.notlar.push("Öğretmeni sınıfta, sizin evde gördüğünüzden daha sık zorlanma bildiriyor. Okuldaki ortamı ve beklentileri öğretmeniyle konuşun; bu farkı uzman görüşmesinde de anlatın.");
  const g2=A.gozlem2; r.iki = g2 ? { dik:say(g2,"a",8), har:say(g2,"b",7), kim:g2.kim } : null;
  if (r.iki && (Math.abs(r.iki.dik.length-r.dik.length)>=3 || Math.abs(r.iki.har.length-r.har.length)>=3)) r.notlar.push("İki gözlemcinin değerlendirmesi belirgin biçimde ayrışıyor. Çocuğunuz farklı kişilerle ya da günün farklı saatlerinde farklı davranıyor olabilir; görüşmede iki bakışı da anlatın.");
  // Ekran ayrıntısı: sonuca bilgi ve kontrol maddesi ekler, düzeyi değiştirmez
  const sikler=(a,on)=>Object.keys(a).filter(q=>q.startsWith(on)&&/^\d+$/.test(q.slice(on.length))&&(n(a[q])??0)>=2).sort();
  const x2=A.dijital2; r.dij2=null;
  if (x2) { const sik=on=>sikler(x2,on);
    const z=sik("z"), i=sik("n"), v=sik("v"), gv=[], o=[];
    if (x2.i1==="1") { gv.push("Yaşına uygun olmayan içerikle karşılaşma"); k("Yaşına uygun olmayan bir içerikle karşılaşmış. Ne gördüğünü sakin biçimde, suçlamadan konuşun; cihazda yaş sınırı ve güvenli arama ayarlarını açın."); }
    if (x2.i2==="1") { gv.push("Tanımadığı kişilerle çevrimiçi iletişim"); k("Çevrimiçi ortamda tanımadığı kişilerle iletişimi var. Kiminle, hangi oyunda ya da uygulamada konuştuğunu suçlamadan sorun; sohbet ve arkadaşlık ayarlarını birlikte sınırlayın. Fotoğraf, adres ya da buluşma isteyen biri olduysa yazışmayı silmeden saklayın ve polise (155) bildirin."); }
    if (x2.i3==="1") { gv.push("Habersiz oyun içi satın alma"); k("Mağaza hesabında satın almayı parolaya ya da sizin onayınıza bağlayın."); }
    if (x2.i4==="1"||x2.i4==="x") { gv.push("Yaş sınırı ya da ebeveyn denetimi ayarı açık değil"); k("Kullandığı cihazlarda yaş sınırı ve ebeveyn denetimi ayarlarını açın."); }
    if (i.includes("n1")) o.push("Öfke ya da ağlama anında ekran kısa sürede işe yarar, ama çocuğun kendi kendini yatıştırmayı öğrenmesini geciktirebilir. Haftada birkaç kez ekransız bir yol deneyin: yanında kalmak, su içmek, kısa bir yürüyüş.");
    if (i.includes("n2")) o.push("Yemekte ekran, çocuğun doyduğunu fark etmesini zorlaştırır. Günde bir öğünle başlayıp sofrayı ekransız yapın.");
    if (i.includes("n3")) o.push("Ödül ve ceza olarak kullanılan ekran çocuğun gözünde daha da değerlenir. Ekran saatini davranıştan bağımsız, günün belli bir yerine koyun.");
    if (z.includes("z1")) o.push("Sabah ekranı günün geri kalanında dikkati toplamayı zorlaştırabilir. Ekranı okul sonrasına taşıyın.");
    if (z.includes("z3")) o.push("Ödev sırasında açık duran ekran dikkati böler. Ödev süresince ekranları başka odaya alın ya da kapatın.");
    if (z.includes("z5")) o.push("Gece kullanımı uykuyu doğrudan kısaltır. Cihazları gece ortak alanda şarj edin.");
    if ((n(x2.i5)??0)>=2) o.push("Kendiliğinden akan videolarda durma noktası yoktur. Otomatik oynatmayı kapatın ve kaç bölüm ya da kaç dakika izleneceğini başlamadan birlikte belirleyin.");
    if (n(x2.gecis)===2) o.push("Kapatmadan beş dakika önce haber vermek ve bölümün bitmesini beklemek kapatma anını kolaylaştırır.");
    r.dij2={ z, i, v, gv, o, kendi:n(x2.kendi), akis:(n(x2.i5)??0)>=2 }; }
  // Uyku ayrıntısı: sonuca bilgi ve kontrol maddesi ekler, düzeyi değiştirmez
  const uy2=A.uyku2; r.uyku2=null;
  if (uy2) { const y=sikler(uy2,"y"), g=sikler(uy2,"g"), gu=sikler(uy2,"u"), o=[];
    const sol = g.includes("g1") || (gu.includes("u1") && (n(u.horlama)??0)>=1);
    if (sol && u.apne!=="1") k("Uykuda ağzı açık ya da zorlanarak soluma, sabah baş ağrısı ve horlama birlikte geniz eti ya da bademcik büyümesine işaret edebilir. Çocuk doktoruna ya da kulak burun boğaz uzmanına anlatın; mümkünse uyurken kısa bir video çekin.");
    if (g.includes("g3")) k("Akşamları bacaklardaki huzursuzluğu çocuk doktoruna söyleyin. Hekim gerek görürse kan tahlili ister.");
    if (g.includes("g5")) k("Gece altını ıslatmayı çocuk doktoruna söyleyin; suçlamayın ve ceza vermeyin.");
    if (gu.includes("u2")) k("Gündüz uyuyakalmayı çocuk doktoruna söyleyin. Yaşına göre yeterli süre yatmasına karşın uyuyakalıyorsa uykunun niteliğine bakılmalıdır.");
    if (y.includes("y1")||n(uy2.rutin)===2) o.push("Her akşam aynı sırayla giden 20 dakikalık bir yatış düzeni kurun: banyo ya da yüz yıkama, pijama, diş, kitap, ışık. Sıra değişmedikçe direnç çoğunlukla azalır.");
    if (y.includes("y2")) o.push("Yanından bir anda çekilmek yerine her birkaç gecede bir biraz uzaklaşın: yatağın kenarı, odanın kapısı, kapının dışı.");
    if (y.includes("y3")) o.push("Sabah zor uyanma çoğunlukla geç ya da yetersiz uykunun işaretidir. Yatış saatini 3 günde bir 15 dakika öne alın, sabah perdeyi açıp gün ışığı alın.");
    if (n(uy2.oda)===2) o.push("Odayı karartın ve sessizleştirin; gece lambası gerekiyorsa loş ve sarı ışıklı olsun.");
    if (g.includes("g4")) o.push("Kâbus ve gece korkuları bu yaşlarda sık görülür. Haftada birkaç kez oluyorsa ya da gündüzü etkiliyorsa çocuk doktoruna danışın.");
    if (n(uy2.sekerleme)===2) o.push("Okul çağında hemen her gün gündüz uykusu, gece uykusunun yetmediğini gösterebilir. Gece uykusunu uzatmayı deneyin.");
    r.uyku2={ y, g, u:gu, sol, o, ertesi:n(uy2.ertesi) };
    if (n(uy2.ertesi)===2) r.notlar.push("Az uyuduğu gecenin ertesinde belirgin biçimde daha hareketli ya da dağınık olduğunu belirttiniz. Uyku düzeldiğinde gündüz belirtilerinin ne kadarının kaldığını izlemek, uzman için de değerli bir bilgidir."); }
  // Okul ve ödev ayrıntısı: sonuca bilgi ve kontrol maddesi ekler, düzeyi değiştirmez
  const ok2=A.okul2; r.okul2=null;
  if (ok2) { const b=sikler(ok2,"b"), t=sikler(ok2,"t"), ok=sikler(ok2,"r"), oe=[];
    if (ok.length>=2 && en(o.okuma,o.mat)<2) k("Okurken satır atlama, okuduğunu hatırlamama ya da yazarken yorulma sık görülüyor. Öğretmeniyle ve okulun rehberlik servisiyle görüşün; okuma ve yazmadaki zorlanma dikkatten ayrı olarak değerlendirilir.");
    if (ok.includes("r1") && s.goz==="1") k("Okurken satır atladığını bir sonraki göz muayenesinde söyleyin.");
    if (b.includes("b1")) oe.push("Ödevi her gün aynı saate ve aynı yere bağlayın; ilk beş dakikada yanında olun, başladıktan sonra çekilin.");
    if (b.includes("b2")) oe.push("Ödevi 10 ila 15 dakikalık parçalara bölün; parçaların arasına iki dakikalık hareket molası koyun.");
    if (b.includes("b3")) oe.push("En çok dikkat isteyen işi başa alın; sona kısa ve kolay olanı bırakın.");
    if (b.includes("b4")) oe.push("Gerginlik her gün yineleniyorsa ödevin süresini ve miktarını öğretmeniyle konuşun. Evde ödev kavgası, ödevin kendisinden daha çok zarar verebilir.");
    if (t.includes("t1")) oe.push("Öğretmeninden ödevin yazılı olarak ya da sınıf grubundan bildirilmesini isteyin; okul çıkışında ödev defterine birlikte bakın.");
    if (t.includes("t2")||t.includes("t3")) oe.push("Çantayı akşamdan birlikte hazırlayın; biten ödevi hemen çantadaki aynı dosyaya koymasını alışkanlık yapın.");
    if (t.includes("t4")) oe.push("Haftada bir gün çantayı ve çalışma yerini birlikte boşaltıp düzenleyin.");
    if (n(ok2.yer)===2) oe.push("Ödev yerini ekranların kapalı olduğu sabit bir köşeye taşıyın.");
    if (n(ok2.saat)===1) oe.push("Ödevi akşamın geç saatine bırakmayın; yorgunluk dikkati en çok o saatte düşürür.");
    r.okul2={ b, t, r:ok, zor:(ok2.zor||[]).filter(x=>x!=="yok"), o:oe, fark:n(ok2.fark) };
    if (n(ok2.fark)===2 && belirgin) r.notlar.push("Sevdiği konuda ya da birebir ilgiyle belirgin biçimde daha iyi çalışması, dikkat güçlüğü olmadığı anlamına gelmez; dikkat güçlüğünde de ilgi çeken işte odak sürebilir. Bu farkı görüşmede anlatın."); }
  // Gelişim öyküsü: yalnızca not düşer, düzeyi değiştirmez
  const ge=A.gelisim; r.gelisim=null;
  if (ge) { r.gelisim={ bas:ge.bas||null, erken:ge.bas==="okuloncesi"||n(ge.hareketli)===2, yakin:ge.bas==="son6" };
    if (r.gelisim.yakin && r.uzun) r.notlar.push("Gözlem bölümünde belirtilerin 6 aydan uzun sürdüğünü, gelişim öyküsünde ise son altı ay içinde başladığını belirttiniz. Görüşmeden önce başlangıç zamanını birlikte netleştirin.");
    else if (r.gelisim.yakin && (belirgin||r.duzey!=="yok")) r.notlar.push("Belirtilerin son altı ay içinde başladığını belirttiniz. Yakın zamanda başlayan dikkat sorunlarında uyku, kaygı, bir yaşam olayı ya da bir sağlık durumu gibi başka nedenler daha olasıdır; görüşmede başlangıç zamanını mutlaka söyleyin.");
    if (r.gelisim.erken && belirgin) r.notlar.push("Benzer gözlemlerin okul öncesinden beri sürdüğünü belirttiniz. Başlangıcın erken olması uzmanın değerlendirmesinde önemli bir bilgidir; varsa anaokulu öğretmeninin notlarını da götürün.");
    if (n(ge.kaza)===2) k("Sık yaşanan düşme ve yaralanmaları görüşmede anlatın; evde ve yolda güvenlik önlemlerini gözden geçirin."); }
  if (s.takip==="1") r.notlar.push("Çocuğunuz zaten bir uzman takibinde. Bu sonucu yeni bir karar gibi değil, uzmanınıza götüreceğiniz bir not olarak kullanın.");
  if ((f.olay||[]).some(x=>!["yok","x"].includes(x))) r.notlar.push("Son bir yıldaki değişiklik de dikkati ve davranışı etkilemiş olabilir. Görüşmede bundan söz edin.");
  return r;
}
// İsteğe bağlı formlardan hangisinin bu çocuk için işe yarayacağı: {form: gerekçe}. Yalnızca ana ekrandaki sıralamayı belirler.
function ekOner(C, A, r) { const o=A.okul||{}, u=A.uyku||{}, z={}, isaret=r.belirgin||r.duzey!=="yok";
  if (r.dijSeviye>=1 || (r.ekran??0)>2) z.dijital2="Ekranla ilgili yanıtlarınız nedeniyle";
  if (r.etkenler.some(e=>e.k==="uyku") || (n(u.horlama)??0)>=2) z.uyku2="Uykuyla ilgili yanıtlarınız nedeniyle";
  if (en(o.odev)>=2 || en(o.odevsure)>=3 || en(o.okuma,o.mat)>=1) z.okul2="Ödev ve okulla ilgili yanıtlarınız nedeniyle";
  if (r.belirgin) z.ogretmen="Belirtilerin okulda da görülüp görülmediğini anlamak için";
  if (isaret) z.gelisim="Uzman görüşmesine hazırlık için";
  if (r.belirgin) { z.gozlem2="İkinci bir bakış, gözlemi güçlendirir"; z.cocuk="Çocuğunuzun kendi anlatımı için"; }
  return z; }
const sayi = x => x===null||x===undefined ? "yok" : String(Math.round(x*10)/10).replace(".",",");
const yuzde = x => x===null||x===undefined ? "yok" : "%"+Math.round(x*100);

// Oyun özetleri: her oyunun geçerli ölçümleri, günler arası ortanca ve aralık
const OLCU = {
  besle:[["omit","Kaçırılan balık",yuzde],["comm","Dokunulmaması gerekene dokunma",yuzde],["rt","Tepki süresi",x=>Math.round(x)+" ms"],["cv","Tepki süresindeki dalgalanma",yuzde],["omit2","İkinci yarıda kaçırma",yuzde]],
  ara:[["hit","Bulunan hedef",yuzde],["yanlis","Yanlış işaret (toplam)",x=>String(Math.round(x))],["hiz","Dakikada bulunan hedef",x=>String(Math.round(x))]],
  isik:[["span","En uzun doğru dizi",x=>sayi(x)+" taş"],["dogru","Doğru tekrarlanan dizi",x=>String(Math.round(x))]],
  akinti:[["dogruK","Kolay sırada doğru",yuzde],["dogruZ","Şaşırtmalı sırada doğru",yuzde],["bedel","Şaşırtmanın tepkiye eklediği süre",x=>Math.round(x)+" ms"]],
  ses:[["dogru","Doğru sayılan şarkı",yuzde],["sapma","Sayıdaki ortalama sapma",x=>sayi(x)+" ses"]],
  kural:[["dogruD","Kural değişince doğru",yuzde],["dogruT","Kural aynı kalınca doğru",yuzde],["bedel","Kural değişiminin tepkiye eklediği süre",x=>Math.round(x)+" ms"],["saf","Tek kuralla doğru",yuzde]]
};
function oyunOzet(S) {
  const z={};
  for (const g in OLCU) { const l=S.filter(x=>x.gecerli&&!x.alistirma&&x.sonuc[g]).map(x=>x.sonuc[g]);
    z[g]={ kez:l.length, m:OLCU[g].map(([k,ad,bic])=>{ const v=l.map(x=>x[k]).filter(x=>x!==null&&x!==undefined&&!Number.isNaN(x)); return { ad, orta:v.length?bic(medyan(v)):"yok", alt:v.length?bic(Math.min(...v)):"", ust:v.length?bic(Math.max(...v)):"" }; }) }; }
  return z;
}

// Günlük kayıtlarda gün türüne göre uyku ve ekran. Betimleyicidir, neden-sonuç göstermez.
function gunlukOzet(G) {
  if (G.length<5) return null;
  const l=[0,1,2].map(k=>{ const g=G.filter(x=>x.nasil===k); return { k, kac:g.length, uyku:ort(g.map(x=>x.uyku)), ekran:ort(g.map(x=>x.ekran)), hareket:g.length?g.filter(x=>x.hareket===2).length/g.length:null }; });
  const R=l[0], Z=l[2]; let not="";
  if (R.kac>=2 && Z.kac>=2) { const p=[]; if (R.uyku-Z.uyku>=1) p.push(`zor günlerin öncesindeki gece ortalama ${sayi(R.uyku-Z.uyku)} saat daha az uyumuş`); if (Z.ekran-R.ekran>=1) p.push(`zor günlerde ekran ortalama ${sayi(Z.ekran-R.ekran)} saat daha fazla`);
    not = p.length ? `Kayıtlarınızda ${p.join(", ")}.` : "Rahat ve zor günler arasında uyku ya da ekran açısından belirgin bir fark görünmüyor."; }
  return { l, not };
}
// Ölçümlerin ne kadar güvenilir koşullarda yapıldığı
function olcumKalitesi(S) {
  const o=S.filter(x=>!x.alistirma), g=o.filter(x=>x.gecerli), N=[];
  if (!o.length) return N;
  const sa=g.filter(x=>x.at>1e11).map(x=>{ const d=new Date(x.at); return d.getHours()+d.getMinutes()/60; });
  if (o.length>g.length) N.push(`${o.length-g.length} oturum hastalık, bölünme ya da anlaşılmayan kural nedeniyle sonuca katılmadı.`);
  const yorgun=g.filter(x=>x.hal==="yorgun").length; if (yorgun) N.push(`${g.length} geçerli oturumun ${yorgun} tanesinde çocuğunuz biraz yorgun ya da isteksizdi.`);
  const bol=g.filter(x=>x.ortam===1||x.bolundu>0).length; if (bol) N.push(`${bol} oturum kısa süreli bölündü.`);
  if (sa.length>=3 && Math.max(...sa)-Math.min(...sa)>=4) N.push("Oturumlar günün çok farklı saatlerinde yapıldı; sabah ve akşam dikkat aynı olmayabilir.");
  const en=[...new Set(g.map(x=>x.en).filter(Boolean))]; if (en.length>1 && Math.max(...en)-Math.min(...en)>120) N.push("Oturumlar farklı ekran genişliklerinde yapıldı; cihaz değiştiyse tepki süreleri karşılaştırılamaz.");
  if (!N.length) N.push(`${g.length} oturumun tamamı benzer koşullarda, bölünmeden yapıldı.`);
  return N;
}

// Uzman inceleme paketi için: degerlendir() kurallarının düz yazımı. Yukarıdaki kod değişirse burası da değişmelidir.
const KURALLAR = [
["Tanımlar",[
 "Sık: ebeveynin 'Sık sık' ya da 'Neredeyse her gün' işaretlediği madde.",
 "Belirgin gözlem: 8 dikkat maddesinden en az 4'ü ya da 7 hareketlilik maddesinden en az 4'ü sık.",
 "Uzun süre: belirtilerin 6 aydan uzun sürdüğünün işaretlenmesi.",
 "Ortam: ebeveynin işaretlediği ortamlar. Öğretmen benzer gözlemi sık dile getiriyorsa ya da öğretmen formundaki 6 maddeden en az 3'ü sıksa okul da ortam sayılır.",
 "Etki: öğrenme ya da etkinliklere katılım, arkadaşlık, ev yaşamı ve kendine güven alanlarından en yüksek işaretlenen düzey (etkilemiyor, biraz, belirgin, çok ağır).",
 "Günlük kayıt 5 günü bulduğunda uyku ve ekran ortalaması anketteki tahminin yerini alır. Ekranda hafta içi 5, hafta sonu 2 gün ağırlığı kullanılır."]],
["Beklemeden bir hekime başvurun (herhangi biri yeterli)",[
 "Kendine zarar vermekten ya da ölmek istediğinden söz etmesi. Ekranda 112 ve aynı gün çocuk ve ergen psikiyatristi önerilir.",
 "Donup kaldığı ve dokunulduğunda yanıt vermediği anlar.",
 "Daha önce kazandığı bir beceriyi kaybetmesi.",
 "Uykuda nefesinin durması ya da boğulur gibi olması.",
 "Birdenbire başlayan değişikliğin kafa darbesi öyküsüyle birlikte bulunması."]],
["Bir uzmanla görüşmeniz önerilir (herhangi biri yeterli)",[
 "Belirgin gözlem, uzun süre, en az iki ortam ve en az belirgin etki bir arada.",
 "Herhangi bir alanda etkinin çok ağır işaretlenmesi.",
 "Dijital bağımlılıkta üç çekirdek belirtinin (durduramama, ekranın öncelik kazanması, zarara rağmen sürdürme) hepsinin sık olması ve ekranın etkisinin en az belirgin olması; ya da ekranın etkisinin çok ağır işaretlenmesi.",
 "Kaygının ya da üzüntünün neredeyse her gün görülmesi."]],
["Önce düzeni kurun, sonra yeniden bakın (üsttekiler yoksa, herhangi biri yeterli)",[
 "Belirgin gözlem var ama süre, ortam ve etki koşullarının tümü bir arada değil.",
 "Günlük yaşamda belirgin etki.",
 "10 dijital belirtiden en az 3'ü sık; ya da en az 1 belirti sık ve ekranın etkisi belirgin.",
 "Kaygı ya da üzüntü sık.",
 "Yaşam düzeni etkenlerinden en az 3'ü."]],
["Yaşam düzeni etkenleri (öneri metni üretir; 3 ve üzeri 'izle' nedenidir)",[
 "Uyku ortalaması 9 saatin altında (5 yaşta 10 saatin altında); hafta sonu 2 saat ve üzeri kayma; uykuya dalma güçlüğü, gece uyanma ya da gündüz uykululuğun sık olması.",
 "Günde ortalama 2 saatten fazla ekran; uykudan önceki son saatte sık ekran; uyunan odada ekran; yemeğin sık sık ekran karşısında yenmesi; kimse izlemezken ekranın sık açık kalması; ekran kuralının olmaması ya da uygulanamaması.",
 "Kahvaltının çoğu gün atlanması; abur cubur ya da şekerli içeceğin hemen her gün olması; hemen her gün kafeinli içecek.",
 "Günde 1 saatten az hareket; günün belli bir düzeninin olmaması; kitapla geçen gün sayısının az olması."]],
["Öneriye katılmayanlar",[
 "Oyun ölçümleri. Norm verisi yoktur; yalnızca günler arası ortanca ve aralık gösterilir.",
 "Ekran kullanımının ayrıntısı formu. Güvenlik yanıtları (uygunsuz içerik, tanımadık kişilerle iletişim, habersiz satın alma, denetim ayarı) yalnızca kontrol listesine madde ekler; sık işaretlenen kullanım anları ve işlevler için kısa öneri metni çıkar.",
 "Uykunun ayrıntısı formu. Ağzı açık ya da zorlanarak soluma (ya da horlamayla birlikte sabah baş ağrısı), bacaklarda huzursuzluk, 6 yaş ve üzerinde gece altını ıslatma ve gündüz uyuyakalma sık ise kontrol listesine hekime danışma maddesi eklenir; yatış düzeniyle ilgili kısa öneriler çıkar.",
 "Okul ve ödevin ayrıntısı formu (yalnızca ilkokul ve ortaokul). Okuma ve yazma maddelerinden en az 2'si sık ise ve ana ankette okuma ya da matematik zorlanması belirgin işaretlenmemişse rehberlik servisine yönlendiren madde eklenir; ödev düzeniyle ilgili kısa öneriler çıkar.",
 "Gelişim öyküsü formu. Başlangıç son altı ay içindeyse ya da okul öncesine uzanıyorsa yalnızca not düşülür; sık yaralanma kontrol listesine madde ekler. Gebelikte sigara ve alkol gibi sorular bilerek sorulmadı.",
 "Mizaç seçimleri, çocuğun kendi sözü ve ikinci gözlemcinin yanıtları. İkinci gözlemci 3 ve üzeri madde ayrışırsa yalnızca not düşülür.",
 "Öğretmen formu tek başına öneri üretmez; yalnızca okulu ortam olarak sayar.",
 "İsteğe bağlı formlar ana ekranda yanıtlara göre sıralanır (ekran, uyku, ödev yanıtları ya da belirgin gözlem varsa ilgili form öne alınır). Bu yalnızca sıralamadır; hiçbir form gizlenmez.",
 "Kontrol listesi öneri düzeyinden bağımsızdır: anket bitince ana ekranda, sonuçta da nedenlerin hemen altında gösterilir. Düzey 'işaret yok' iken kontrol maddesi varsa başlık bunu belirtir.",
 "Ailede benzer durum bulunması yalnızca 'beklemeyi kısa tutun' notu üretir."]]
];
const INCELEME_SORU = [
 "Belirgin gözlem eşiği (8 maddeden 4, 7 maddeden 4) uygun mu? 5-6 yaş için ayrı bir eşik gerekir mi?",
 "Uzman önerisi için 6 ay, iki ortam ve belirgin etkinin birlikte aranması fazla katı ya da fazla gevşek mi?",
 "Beklemeden hekime yönlendiren durumlar listesinde eksik ya da fazla olan var mı? Yönlendirme metinleri doğru mu?",
 "Dijital bağımlılık bölümündeki üç çekirdek belirti ve etki koşulu 12 yaş altı için uygun mu? 115 YEDAM yönlendirmesi yerinde mi?",
 "Kaygı ya da üzüntünün neredeyse her gün görülmesi tek başına uzman önerisi üretmeli mi?",
 "Anket maddelerinde suçlayıcı, yönlendirici ya da bir ebeveynin anlamakta zorlanacağı ifade var mı?",
 "Oyunların süresi ve zorluğu yaş bantlarına uygun mu? Yanlış yoruma açık olduğu için rapordan çıkarılması gereken ölçüm var mı?",
 "Dört sonuç metni aileyi gereksiz kaygılandırma ya da yanlış güven verme riski taşıyor mu?",
 "8 yaş ve üzeri için çocuğun kendi sözü soruları uygun mu?",
 "Ekran ayrıntısı formundaki güvenlik soruları ve bunlara bağlı yönlendirmeler (155 dahil) yerinde mi?",
 "Uyku ayrıntısı formunda hekime yönlendiren dört durum (solunum, bacaklarda huzursuzluk, gece altını ıslatma, gündüz uyuyakalma) ve metinleri yerinde mi?",
 "Okul ve ödev ayrıntısı formundaki ev düzeni önerileri bir ön değerlendirme uygulaması için uygun mu, yoksa öğretmene ve uzmana mı bırakılmalı?",
 "Gelişim öyküsü formu bir uzmanın ilk görüşmede sorduklarını karşılıyor mu? Ebeveynin doldurması sakıncalı olan ya da eksik kalan soru var mı?",
 "Eklenmesi ya da çıkarılması gereken bir alan var mı?"
];

// Altı oyun. Yöntem alanları: devam/durdur, işaretleme, uzamsal dizi, çelişen bilgi, ses sayma, ipuçlu görev değiştirme. Çizimler ve maddeler özgündür.
const bant = y => y<=5?0:y<=7?1:y<=10?2:3;
const AYAR = {
  besle:{ deneme:[60,80,100,110], aralik:[2200,2000,1700,1500], goster:[900,800,650,550] },
  ara:{ sayfa:4, sure:[35,35,30,30], adet:[20,25,30,30] },
  akinti:{ deneme:[24,32,40,44], limit:[4500,3500,2800,2500] },
  isik:{ enUzun:8, adim:[1000,900,850,800] },
  ses:{ tur:[5,6,7,7], az:[3,4,5,6], cok:[6,8,10,12] },
  kural:{ saf:6, karisik:[20,24,32,36], limit:[5000,4000,3200,2800] }
};
const rast = k => Math.floor(Math.random()*k);
const karistir = l => { for(let i=l.length-1;i>0;i--){const j=rast(i+1);[l[i],l[j]]=[l[j],l[i]]} return l; };
const RENK=[["#F2674A","#B93E25"],["#FF9C7A","#E06A48"],["#8FD3C8","#4FA698"],["#F7F1E3","#CDBF9E"]];
const OYUN = {
  besle:{ ad:"Balıkları besle", dk:3, alan:"Sürdürülebilir dikkat ve kendini durdurma", oku:"Balık görünce ekrana dokun, ona yem ver. Denizanası gelirse sakın dokunma, geçmesini bekle." },
  ara:{ ad:"Çizgili balığı bul", dk:2, alan:"Seçici dikkat ve görsel tarama", oku:y=>bant(y)<2?"İki çizgili balıkların hepsine dokun. Tek ya da üç çizgili olanlara dokunma.":"İki çizgisi olan ve sağa bakan balıkların hepsine dokun. Diğerlerine dokunma." },
  isik:{ ad:"Parlayan taşlar", dk:3, alan:"Görsel çalışma belleği", oku:"Taşlar sırayla parlayacak. İyi izle, sonra aynı sırayla sen dokun." },
  akinti:{ ad:"Ortadaki balık", dk:2, alan:"Dikkati çelen bilgiyi yok sayma", oku:"Yalnızca ortadaki balığa bak. O nereye yüzüyorsa o yöndeki düğmeye dokun. Yanındakiler seni şaşırtmasın." },
  ses:{ ad:"Balinanın şarkısı", dk:2, alan:"İşitsel dikkati sürdürme", oku:"Balina uzaktan sesleniyor. Sesleri içinden say, parmaklarını kullanma. Şarkı bitince kaç ses duyduğunu seç." },
  kural:{ ad:"Kimin yuvası?", dk:2, alan:"Kural değişince uyum sağlama", oku:"Yukarıdaki kutu kuralı söyler. Rengine bak derse, gelen canlıyı kendi rengindeki yuvaya gönder. Türüne bak derse, balığı balığın, denizanasını denizanasının yuvasına gönder. Kural değişebilir, her seferinde kutuya bak." }
};
const okuMetni=(g,y)=>typeof OYUN[g].oku==="function"?OYUN[g].oku(y):OYUN[g].oku;
// Alıştırma + 6 ölçüm; her oyun 3 ayrı günde ölçülür
const OTURUM=[["besle","ara","isik","akinti","ses","kural"],["besle","ara","kural"],["isik","akinti","ses"],["besle","ses","kural"],["ara","isik","akinti"],["besle","akinti","ses"],["ara","isik","kural"]];

function oyunOyna(g, sahneEl, yas, alistirma) { // {bitti:Promise, iptal()}
  let dur=false; const zaman=new Set(); let bitir;
  const bekle = ms => new Promise(r=>{ const t=setTimeout(()=>{zaman.delete(t);r()},ms); zaman.add(t); });
  const bitti = new Promise(r=>bitir=r);
  const iptal = ()=>{ dur=true; zaman.forEach(clearTimeout); bitir(null); };
  const b=bant(yas); const ilerle = p => { const c=sahneEl.parentElement.querySelector(".cubuk i"); if(c) c.style.width=Math.round(p*100)+"%"; };
  const soyle = t => { const s=sahneEl.querySelector(".soz"); if(s) s.textContent=t; };

  async function besle(){
    const N=alistirma?10:AYAR.besle.deneme[b], aralik=alistirma?2200:AYAR.besle.aralik[b], goster=alistirma?1100:AYAR.besle.goster[b];
    // Her 10 denemede 3 denizanası; ilk ikisi hep balık
    let plan=[]; for(let i=0;i<N;i+=10){ let p; do p=karistir([1,1,1,1,1,1,1,0,0,0]); while((i===0&&(!p[0]||!p[1]))||/000/.test((plan.slice(-2).concat(p)).join(""))); plan.push(...p); } plan=plan.slice(0,N);
    sahneEl.innerHTML=`<button class="alan" type="button" aria-label="Yem ver"><span class="lomboz"></span><span class="soz" aria-live="polite">Hazır ol</span></button>`;
    const alan=sahneEl.querySelector(".alan"), lom=sahneEl.querySelector(".lomboz"); let bas=0, tepki=null; const erken={k:0};
    alan.addEventListener("pointerdown",e=>{ e.preventDefault(); const t=performance.now(); if(!bas) return; if(tepki===null){ tepki=t-bas; if(simdi){lom.classList.add("yem");} } else erken.k++; });
    alan.addEventListener("keydown",e=>{ if((e.key===" "||e.key==="Enter")&&!e.repeat){ e.preventDefault(); if(bas&&tepki===null) tepki=performance.now()-bas; } });
    let simdi=0; const kayit=[]; await bekle(1200); soyle("");
    for(let i=0;i<N&&!dur;i++){ simdi=plan[i]; tepki=null; lom.classList.remove("yem"); const [r,k]=RENK[rast(4)];
      lom.innerHTML=simdi?balik({renk:r,koyu:k,yon:rast(2)?1:-1,w:170}):deniz_anasi(150);
      await new Promise(r=>requestAnimationFrame(()=>r())); bas=performance.now();
      await bekle(goster); lom.innerHTML=""; await bekle(aralik-goster+rast(400)-200);
      kayit.push([simdi,tepki===null?null:Math.round(tepki)]); bas=0; ilerle((i+1)/N);
      if(alistirma){ soyle(simdi?(tepki!==null?"Balık doydu":"Balık gelince dokun"):(tepki===null?"Beklemeyi bildin":"Denizanasında bekle")); await bekle(600); soyle(""); } }
    if(dur) return null;
    const go=kayit.filter(x=>x[0]), no=kayit.filter(x=>!x[0]), rt=go.map(x=>x[1]).filter(x=>x!==null&&x>=150), o=ort(rt), y=go.slice(go.length>>1);
    const sd=rt.length>1?Math.sqrt(rt.reduce((s,x)=>s+(x-o)**2,0)/(rt.length-1)):null;
    return { omit:go.filter(x=>x[1]===null).length/go.length, omit2:y.filter(x=>x[1]===null).length/y.length, comm:no.filter(x=>x[1]!==null).length/no.length, rt:medyan(rt), cv:sd&&o?sd/o:null, erken:go.filter(x=>x[1]!==null&&x[1]<150).length, n:kayit.length };
  }

  async function ara(){
    const S=alistirma?1:AYAR.ara.sayfa, sure=alistirma?60:AYAR.ara.sure[b], A=alistirma?12:AYAR.ara.adet[b]; let hedefT=0,hit=0,yanlis=0,gecen=0;
    for(let s=0;s<S&&!dur;s++){
      const H=Math.round(A*.35); const l=[]; for(let i=0;i<A;i++) l.push(i<H?{h:1,serit:2,yon:b<2?(rast(2)?1:-1):1}:b<2?{serit:rast(2)?1:3,yon:rast(2)?1:-1}:[{serit:2,yon:-1},{serit:1,yon:1},{serit:3,yon:1},{serit:1,yon:-1}][i%4]);
      karistir(l); hedefT+=H; const bas=performance.now();
      sahneEl.innerHTML=`<div class="hedef"><span>Bunu bul</span>${balik({serit:2,w:58})}${b<2?balik({serit:2,yon:-1,w:58}):""}</div><div class="izgara">${l.map((x,i)=>`<button type="button" data-i="${i}" aria-pressed="false" aria-label="${x.serit} çizgili, ${x.yon>0?"sağa":"sola"} bakan balık">${balik({serit:x.serit,yon:x.yon,w:"100%"})}</button>`).join("")}</div><p class="soz" aria-live="polite"></p><button type="button" class="b bitir">Hepsini buldum</button>`;
      await new Promise(r=>{ const t=setTimeout(son,sure*1000); zaman.add(t); function son(){ clearTimeout(t); zaman.delete(t); r(); }
        sahneEl.querySelector(".izgara").addEventListener("click",e=>{ const d=e.target.closest("button"); if(!d) return; const v=d.getAttribute("aria-pressed")!=="true"; d.setAttribute("aria-pressed",v); if(alistirma&&v) soyle(l[d.dataset.i].h?"Evet, aradığımız bu":"Çizgilerine yeniden bak"); });
        sahneEl.querySelector(".bitir").addEventListener("click",son); });
      if(dur) return null; gecen+=performance.now()-bas;
      sahneEl.querySelectorAll('.izgara [aria-pressed="true"]').forEach(d=>l[d.dataset.i].h?hit++:yanlis++); ilerle((s+1)/S);
      if(s<S-1){ sahneEl.innerHTML=`<p class="ara-not">Yeni bir sürü geliyor</p>`; await bekle(1300); } }
    if(dur) return null; return { hit:hit/hedefT, yanlis, hiz:hit/(gecen/60000), n:hedefT };
  }

  async function isik(){
    const Y=[[18,16],[52,10],[84,22],[32,38],[66,42],[12,62],[46,66],[82,68],[30,88]], adim=AYAR.isik.adim[b];
    sahneEl.innerHTML=`<p class="soz" aria-live="polite">İzle</p><div class="taslar">${Y.map(([x,y],i)=>`<button type="button" data-i="${i}" style="left:${x}%;top:${y}%" aria-label="Taş ${i+1}"></button>`).join("")}</div>`;
    const T=[...sahneEl.querySelectorAll(".taslar button")]; let span=0,dogru=0,top=0; const kilit=v=>T.forEach(t=>t.disabled=v); kilit(true);
    const parla=async(i,ms)=>{ T[i].classList.add("parla"); await bekle(ms); T[i].classList.remove("parla"); };
    const enU=alistirma?2:AYAR.isik.enUzun;
    for(let u=2;u<=enU&&!dur;u++){ let ok=0; for(let d=0;d<2&&!dur;d++){
      const dizi=karistir([0,1,2,3,4,5,6,7,8]).slice(0,u); soyle("İzle"); await bekle(900);
      for(const i of dizi){ if(dur) return null; await parla(i,adim*.6); await bekle(adim*.4); }
      soyle("Şimdi sen"); kilit(false);
      const yanit=await new Promise(r=>{ const y=[]; const f=e=>{ const t=e.target.closest("button"); if(!t) return; const i=+t.dataset.i; y.push(i); t.classList.add("parla"); setTimeout(()=>t.classList.remove("parla"),200); if(y.length===u){ kutu.removeEventListener("click",f); r(y); } }; const kutu=sahneEl.querySelector(".taslar"); kutu.addEventListener("click",f); bitti.then(()=>r([])); });
      if(dur) return null; kilit(true); top++; const iyi=yanit.every((x,i)=>x===dizi[i]); if(iyi){ok++;dogru++;span=u;} ilerle(top/((enU-1)*2)); soyle(alistirma?(iyi?"Sırayı bildin":"Bir daha izleyelim"):"Tamam"); await bekle(700); }
      if(!ok) break; }
    if(dur) return null; ilerle(1); return { span, dogru, n:top };
  }

  async function akinti(){
    const N=alistirma?8:AYAR.akinti.deneme[b], lim=alistirma?6000:AYAR.akinti.limit[b]; const plan=karistir(Array.from({length:N},(_,i)=>({yon:i%2?1:-1,zor:i%4>1})));
    sahneEl.innerHTML=`<div class="suru" aria-live="off"></div><p class="soz" aria-live="polite">Hazır ol</p><div class="oklar"><button type="button" data-y="-1" aria-label="Sola"><svg viewBox="0 0 48 48" width="56"><path d="M40 24H10M22 10L8 24l14 14" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button type="button" data-y="1" aria-label="Sağa"><svg viewBox="0 0 48 48" width="56"><path d="M8 24h30M26 10l14 14-14 14" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>`;
    const suru=sahneEl.querySelector(".suru"); let al=null; const ver=y=>{ if(al){const f=al;al=null;f({y,t:performance.now()});} };
    sahneEl.querySelector(".oklar").addEventListener("pointerdown",e=>{ const d=e.target.closest("button"); if(d) ver(+d.dataset.y); });
    sahneEl.querySelector(".oklar").addEventListener("keydown",e=>{ const d=e.target.closest("button"); if(d&&(e.key==="Enter"||e.key===" ")&&!e.repeat){e.preventDefault();ver(+d.dataset.y);} });
    await bekle(1200); soyle(""); const k=[];
    for(let i=0;i<N&&!dur;i++){ const p=plan[i]; suru.innerHTML=`<i class="nokta"></i>`; await bekle(500);
      suru.innerHTML=[0,1,2,3,4].map(j=>balik({yon:j===2?p.yon:p.zor?-p.yon:p.yon,w:"100%"})).join(""); await new Promise(r=>requestAnimationFrame(()=>r())); const bas=performance.now();
      const v=await new Promise(r=>{ al=r; const t=setTimeout(()=>{zaman.delete(t); if(al===r){al=null;r(null)}},lim); zaman.add(t); bitti.then(()=>r(null)); });
      if(dur) return null; suru.innerHTML=""; k.push({zor:p.zor,ok:!!v&&v.y===p.yon,rt:v?v.t-bas:null}); ilerle((i+1)/N);
      if(alistirma){ soyle(k[i].ok?"Ortadaki balığı bildin":"Yalnızca ortadakine bak"); await bekle(900); soyle(""); } else await bekle(500); }
    if(dur) return null; const f=z=>k.filter(x=>x.zor===z), rt=z=>medyan(f(z).filter(x=>x.ok&&x.rt>=150).map(x=>x.rt)), O=z=>f(z).filter(x=>x.ok).length/f(z).length; const a=rt(false),c=rt(true);
    return { dogruK:O(false), dogruZ:O(true), bedel:a!==null&&c!==null?c-a:null, rt:a, n:N };
  }
  async function ses(){
    const b0=AYAR.ses, T=alistirma?2:b0.tur[b], az=alistirma?2:b0.az[b], cok=alistirma?4:b0.cok[b]; const AC=window.AudioContext||window.webkitAudioContext;
    if(!AC) return { dogru:null, sapma:null, n:0, sessiz:1 };
    const ctx=new AC(); bitti.then(()=>{ try{ctx.close()}catch{} });
    const cal=()=>{ const t=ctx.currentTime+.03, o=ctx.createOscillator(), g=ctx.createGain(); o.type="sine"; o.frequency.setValueAtTime(430,t); o.frequency.exponentialRampToValueAtTime(290,t+.32);
      g.gain.setValueAtTime(.0001,t); g.gain.exponentialRampToValueAtTime(.55,t+.04); g.gain.exponentialRampToValueAtTime(.0001,t+.36); o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t+.4); };
    const kulak=`<svg viewBox="0 0 120 120" width="150" aria-hidden="true"><g fill="none" stroke="#ffd98a" stroke-width="8" stroke-linecap="round"><path d="M34 60a26 26 0 0 1 52 0"/><path d="M18 60a42 42 0 0 1 84 0" opacity=".6"/></g><circle cx="60" cy="72" r="13" fill="#fff"/></svg>`;
    // Ses denemesi: dokunuş tarayıcının sesi açmasını da sağlar
    sahneEl.innerHTML=`<div class="dinle">${kulak}<p class="soz" aria-live="polite">Önce sesi deneyelim</p><div class="oklar duz"><button type="button" class="b" data-s="cal">Sesi çal</button><button type="button" class="b iki" data-s="tamam" disabled>Duydum</button></div></div>`;
    await new Promise(r=>{ sahneEl.querySelector(".oklar").addEventListener("click",e=>{ const d=e.target.closest("button"); if(!d) return; if(d.dataset.s==="cal"){ try{ctx.resume()}catch{} cal(); soyle("Duyamadıysan sesi aç, yeniden çal"); sahneEl.querySelector("[data-s=tamam]").disabled=false; } else r(); }); bitti.then(r); });
    if(dur) return null; let dogru=0, sapma=0; const k=[];
    for(let i=0;i<T&&!dur;i++){ const N=alistirma?az+i*2:az+rast(cok-az+1);
      sahneEl.innerHTML=`<div class="dinle">${kulak}<p class="soz" aria-live="off">Dinle ve say</p></div>`; await bekle(1300);
      for(let j=0;j<N&&!dur;j++){ cal(); await bekle(alistirma?1100:650+rast(1500)); }
      if(dur) return null; await bekle(500);
      sahneEl.innerHTML=`<p class="soz" aria-live="polite">Kaç ses duydun?</p><div class="sayilar">${Array.from({length:cok+2},(_,x)=>`<button type="button" data-n="${x+1}">${x+1}</button>`).join("")}</div>`;
      const v=await new Promise(r=>{ sahneEl.querySelector(".sayilar").addEventListener("click",e=>{ const d=e.target.closest("button"); if(d) r(+d.dataset.n); }); bitti.then(()=>r(null)); });
      if(dur||v===null) return null; sahneEl.querySelector(".sayilar").remove(); k.push([N,v]); if(v===N) dogru++; sapma+=Math.abs(v-N); ilerle((i+1)/T);
      if(alistirma){ soyle(v===N?`Evet, ${N} ses`:`${N} ses vardı`); await bekle(1100); } else await bekle(400); }
    if(dur) return null; return { dogru:dogru/T, sapma:sapma/T, n:T };
  }
  // Sol yuva mercan rengi balık, sağ yuva turkuaz denizanası. Gelen canlı bir özelliğiyle sola, diğeriyle sağa uyar; hangisine bakılacağını kutu söyler.
  async function kural(){
    const A=AYAR.kural, S=alistirma?4:A.saf, N=alistirma?6:A.karisik[b], lim=alistirma?7000:A.limit[b];
    const M=["#F2674A","#B93E25"], Q=["#8FD3C8","#4FA698"], G=["#C3CDCF","#8A999C"], canli=(tur,r,w)=>tur?deniz_anasi(w,r[0],r[1]):balik({renk:r[0],koyu:r[1],w});
    const KUTU={ renk:`<i class="nk" style="background:${M[0]}"></i><i class="nk" style="background:${Q[0]}"></i><b>Rengine bak</b>`, tur:`${canli(0,G,44)}${canli(1,G,36)}<b>Türüne bak</b>` };
    sahneEl.innerHTML=`<div class="kural"><div class="kuralkutu" role="status"></div><div class="gelen" aria-live="off"></div><p class="soz" aria-live="polite">Hazır ol</p><div class="oklar yuva"><button type="button" data-y="-1" aria-label="Soldaki yuva: mercan rengi balık">${canli(0,M,84)}</button><button type="button" data-y="1" aria-label="Sağdaki yuva: turkuaz denizanası">${canli(1,Q,68)}</button></div></div>`;
    const kutu=sahneEl.querySelector(".kuralkutu"), gelen=sahneEl.querySelector(".gelen"); let al=null; const ver=y=>{ if(al){const f=al;al=null;f({y,t:performance.now()});} };
    sahneEl.querySelector(".oklar").addEventListener("pointerdown",e=>{ const d=e.target.closest("button"); if(d) ver(+d.dataset.y); });
    sahneEl.querySelector(".oklar").addEventListener("keydown",e=>{ const d=e.target.closest("button"); if(d&&(e.key==="Enter"||e.key===" ")&&!e.repeat){e.preventDefault();ver(+d.dataset.y);} });
    const yarim=k=>karistir(Array.from({length:k},(_,i)=>i%2));
    // İki tek kurallı blok, ardından kuralın 2-4 denemede bir değiştiği karışık blok
    const plan=[...yarim(S).map(s=>({k:"renk",s,blok:0})),...yarim(S).map(s=>({k:"tur",s,blok:1}))]; { let k="renk"; const st=yarim(N); while(plan.length<2*S+N){ for(let j=rast(3)+2;j>0&&plan.length<2*S+N;j--) plan.push({k,s:st[plan.length-2*S],blok:2}); k=k==="renk"?"tur":"renk"; } }
    const DUYURU=["Önce rengine bak","Kural değişti. Şimdi türüne bak","Şimdi kural sık sık değişecek. Kutuya bak"]; const kayit=[]; let onceki=null, blok=-1;
    for(let i=0;i<plan.length&&!dur;i++){ const p=plan[i], deg=onceki!==null&&p.k!==onceki;
      if(p.blok!==blok){ blok=p.blok; kutu.dataset.k=p.k; kutu.innerHTML=KUTU[p.k]; soyle(DUYURU[blok]); await bekle(alistirma?2600:2200); soyle(""); }
      else if(deg){ kutu.dataset.k=p.k; kutu.innerHTML=KUTU[p.k]; kutu.classList.remove("yeni"); void kutu.offsetWidth; kutu.classList.add("yeni"); }
      if(dur) return null; await bekle(700);
      gelen.dataset.s=p.s; gelen.innerHTML=canli(p.s,p.s?M:Q,p.s?104:128); await new Promise(r=>requestAnimationFrame(()=>r())); const bas=performance.now();
      const v=await new Promise(r=>{ al=r; const t=setTimeout(()=>{zaman.delete(t); if(al===r){al=null;r(null)}},lim); zaman.add(t); bitti.then(()=>r(null)); });
      if(dur) return null; gelen.innerHTML=""; delete gelen.dataset.s; const dogru=p.k==="renk"?(p.s?-1:1):(p.s?1:-1), ok=!!v&&v.y===dogru;
      kayit.push({blok:p.blok,deg,ok,rt:v?v.t-bas:null}); onceki=p.k; ilerle((i+1)/plan.length);
      if(alistirma){ soyle(ok?"Doğru yuva":"Kutuya yeniden bak"); await bekle(900); soyle(""); } else await bekle(400); }
    if(dur) return null; const kr=kayit.filter(x=>x.blok===2), O=l=>l.length?l.filter(x=>x.ok).length/l.length:null, rt=l=>medyan(l.filter(x=>x.ok&&x.rt>=150).map(x=>x.rt));
    const T=kr.filter(x=>!x.deg), D=kr.filter(x=>x.deg), a=rt(T), c=rt(D);
    return { saf:O(kayit.filter(x=>x.blok<2)), dogruT:O(T), dogruD:O(D), bedel:a!==null&&c!==null?c-a:null, n:kayit.length };
  }
  ({besle,ara,isik,akinti,ses,kural})[g]().then(r=>bitir(r));
  return { bitti, iptal };
}

const $ = s => document.querySelector(s), kok = $("#kok");
const esc = t => String(t??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const gunKey = (d=new Date()) => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const tarih = k => { const [y,m,g]=k.split("-").map(Number); return new Date(y,m-1,g).toLocaleDateString("tr-TR",{day:"numeric",month:"long"}); };
const kimlik = () => Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const OLCUM = 6, GUNLUK = 5;

// ---- Kayıt: her öğe ayrı belge, tamamı yalnızca bu cihazda durur.
const K = { belge:new Map(), bekleyen:new Set(), hal:"aciliyor", dolu:false };
let ornek = null; // inceleme modu: hiçbir şey kaydedilmez
const yerelAd = () => "dikkatdenizi:misafir";
const yerelOku = ad => { try { return JSON.parse(localStorage.getItem(ad)||"null"); } catch { return null; } };
function yerelYaz(){ try { const o={}; for(const id of K.bekleyen) o[id]=K.belge.get(id)||null; Object.keys(o).length?localStorage.setItem(yerelAd(),JSON.stringify(o)):localStorage.removeItem(yerelAd()); K.dolu=false; } catch { K.dolu=true; } }
function kaydet(id, v){ if(ornek){ ornek.set(id,v); return; } K.belge.set(id,v); K.bekleyen.add(id); yerelYaz(); }
function sil(id){ if(ornek){ ornek.delete(id); return; } K.belge.delete(id); K.bekleyen.delete(id); yerelYaz(); }
const belgeler = () => ornek||K.belge;
const hepsi = tur => [...belgeler().entries()].filter(([,v])=>v&&v.tur===tur).map(([id,v])=>({id,...v}));
function ekle(o){ for(const [id,v] of Object.entries(o||{})){ v?K.belge.set(id,v):K.belge.delete(id); K.bekleyen.add(id); } }
const baglan = () => { cevrimdisi(); try { if(hepsi("cocuk").length) navigator.storage?.persist?.(); } catch {} };
const KOPRU = window.Cihaz||null; // Android uygulamasının sunduğu yardımcılar
// Yedek: dosya yalnızca kullanıcının seçtiği yere yazılır
const yedekMetni = () => JSON.stringify({uygulama:"dikkat-denizi",surum:1,tarih:gunKey(),belgeler:Object.fromEntries(K.belge)});
function yedekAc(metin){ const o=JSON.parse(metin); if(o?.uygulama!=="dikkat-denizi"||typeof o.belgeler!=="object") throw Error("biçim");
  const TUR={cocuk:/^c-[\w-]+$/,anket:/^a-[\w-]+$/,oturum:/^s-[\w-]+$/,gunluk:/^g-[\w-]+$/,donem:/^d-[\w-]+$/,bekleyen:/^b-[\w-]+$/}, al={};
  for(const [id,v] of Object.entries(o.belgeler)){ if(!v||!Object.hasOwn(TUR,v.tur)||!TUR[v.tur].test(id)) throw Error("belge");
    if(v.tur==="cocuk"){ v.yas=Number(v.yas); if(!(v.yas>=5&&v.yas<=12)) throw Error("yaş"); v.rumuz=String(v.rumuz).slice(0,24); } al[id]=v; }
  if(!Object.values(al).some(v=>v.tur==="cocuk")) throw Error("boş"); const once=new Map(K.belge), b0=new Set(K.bekleyen); ekle(al); yerelYaz(); if(K.dolu){ K.belge=once; K.bekleyen=b0; yerelYaz(); throw Error("yer"); } sec(Object.keys(al).find(id=>al[id].tur==="cocuk")); }
function cevrimdisi(){ K.hal="yerel"; ekle(yerelOku("dikkatdenizi:misafir")); ciz(); }

// ---- Durum
const cocuk = () => { const l=hepsi("cocuk").sort((a,b)=>a.acildi-b.acildi); return l.find(c=>c.id===secili)||l[l.length-1]||null; };
let secili=null; try{ secili=localStorage.getItem("dikkatdenizi:secili"); }catch{}
// Seçili çocuk yeniden açılışta korunur; örnek modunda ve silmede kayıt tutulmaz
const sec = id => { secili=id||null; if(ornek) return; try{ secili?localStorage.setItem("dikkatdenizi:secili",secili):localStorage.removeItem("dikkatdenizi:secili"); }catch{} };
// Dönem: yeniden değerlendirme başlatıldığında artar. Eski kayıtlar silinmez, yalnızca o dönemin kayıtları sayılır.
const dn = c => c.donem||0, buDonem = c => o => o.cocuk===c.id&&(o.d||0)===dn(c);
const yanitlar = c => Object.fromEntries(hepsi("anket").filter(buDonem(c)).map(a=>[a.bolum,a.y]));
const eskiYanit = c => Object.fromEntries(hepsi("anket").filter(a=>a.cocuk===c.id).map(a=>[a.bolum,a.y]));
const oturumlar = c => hepsi("oturum").filter(buDonem(c)).sort((a,b)=>a.at-b.at);
const gunluk = c => hepsi("gunluk").filter(buDonem(c)).sort((a,b)=>a.gun<b.gun?-1:1);
const donemler = c => hepsi("donem").filter(o=>o.cocuk===c.id).sort((a,b)=>a.no-b.no);
function durum(c){ const A=yanitlar(c),S=oturumlar(c),G=gunluk(c),bitenB=BOLUMLER.filter(b=>bolumBitti(b,c,A[b.id]));
  const alistirma=S.some(s=>s.alistirma)||dn(c)>0, gec=S.filter(s=>!s.alistirma&&s.gecerli).length, son=S.length?S[S.length-1].gun:null;
  return { A,S,G,bitenB, alistirma, gec, biten:(alistirma?1:0)+Math.min(gec,OLCUM), bugunOldu:!ornek&&son===gunKey(), bugunG:G.some(g=>g.gun===gunKey()), anket:bitenB.length===BOLUMLER.length, tamam:bitenB.length===BOLUMLER.length&&gec>=OLCUM&&G.length>=GUNLUK }; }
const sureTop = () => BOLUMLER.reduce((t,b)=>t+b.dk,0);
const kalanDk = (o) => OTURUM[o].reduce((t,g)=>t+(o===0?1:OYUN[g].dk),0);
const oturumDk = o => 2+kalanDk(o)+1;

// ---- Ekranlar
const tik = `<svg viewBox="0 0 20 20" width="16" aria-hidden="true"><path d="M4 10l4 5 8-10" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const hal = d => `<span class="hal ${d===2?"tam":d===1?"yarim":""}">${d===2?tik:""}</span>`;
const ust = (geri="#ana",ad="Ana sayfa") => `<header class="ust"><a href="${geri}"><svg viewBox="0 0 20 20" width="20" aria-hidden="true"><path d="M13 3 6 10l7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>&nbsp;${ad}</a></header>`;
const secenek = (ad,o,deger,cok) => `<div class="sec">${o.map(([v,t])=>`<label><input type="${cok?"checkbox":"radio"}" name="${ad}" value="${v}" ${(cok?(deger||[]).includes(v):deger===v)?"checked":""}><span>${esc(t)}</span></label>`).join("")}</div>`;
const alanlar = (id,t,ic,ip="") => `<fieldset id="f-${id}"><legend>${t}</legend>${ip?`<p class="ipucu">${ip}</p>`:""}${ic}</fieldset>`;
const E = {};

E.hosgeldin = () => `${sahne()}<main><h1 tabindex="-1">Dikkat Denizi</h1>
<p>5 ila 12 yaş çocuklar için, anne babanın yönettiği bir ön değerlendirme. Ahtapot Midi'nin oyunları, evdeki düzen ve sizin gözlemleriniz iki haftaya yayılarak toplanır. Sonunda bir uzmana başvurmanın gerekip gerekmediğine dair bir öneri okursunuz.</p>
<div class="dizi"><a class="b" href="#yeni">Başlayalım</a><a class="b duz" href="#ornekler">Önce örnek sonuçlara bak</a></div>
<h2>İki hafta nasıl geçer?</h2><ol class="adimlar"><li><b>Anket, toplam ${sureTop()} dakika.</b> Bölüm bölüm, istediğiniz günlerde doldurursunuz.</li><li><b>Alıştırma günü, ${oturumDk(0)} dakika.</b> Çocuğunuz oyunları tanır, bu gün ölçülmez.</li><li><b>6 ayrı günde kısa oyunlar, günde ${Math.min(...[1,2,3,4,5,6].map(oturumDk))} ila ${Math.max(...[1,2,3,4,5,6].map(oturumDk))} dakika.</b> Tek bir iyi ya da kötü gün sonucu belirlemesin diye.</li><li><b>Günlük kayıt, günde 1 dakika.</b> Uyku, ekran, yemek ve hareket için en az ${GUNLUK} gün.</li></ol>
<div class="kutu"><h2>Bu bir tanı aracı değildir</h2><p>Sonuç, bir uzman değerlendirmesinin yerine geçmez. Oyunlar standart testlerden esinlenmiştir ama onların yerini tutmaz, yaş ortalamalarıyla karşılaştırma yapmaz. İçerik henüz bir psikiyatrist ya da psikolog tarafından gözden geçirilmedi. Uzmansanız <a href="#inceleme">inceleme paketine</a> bakabilirsiniz.</p></div>
${bitisNotu()}</main>`;
const bitisNotu = () => `<p><small>Çocuğunuz kendine zarar vermekten söz ediyorsa ya da hemen tehlikedeyse bu uygulamayı beklemeyin, 112'yi arayın.</small></p>`;

E.yeni = () => `${ust(cocuk()?"#ana":"#hosgeldin",cocuk()?"Ana sayfa":"Geri")}<main><h1 tabindex="-1">Çocuğunuzu tanıyalım</h1><p>Gerçek adını yazmanız gerekmez. Bir rumuz yeterli.</p><form data-form="yeni" novalidate>
<fieldset><legend><label for="rumuz">Rumuz</label></legend><input type="text" id="rumuz" name="rumuz" maxlength="24" autocomplete="off"></fieldset>
${alanlar("yas","Yaşı",secenek("yas",[5,6,7,8,9,10,11,12].map(y=>[String(y),String(y)])))}
${alanlar("okul","Şu an nereye gidiyor?",secenek("okul",[["ev","Henüz okula gitmiyor"],["kres","Kreş ya da anaokulu"],["ilk","İlkokul"],["orta","Ortaokul"]]))}
<h2>Verileriniz</h2><p>Sağlık, aile öyküsü ve ruhsal durumla ilgili hassas sorular var. Yanıtlar yalnızca bu cihazda tutulur. Kimseye kendiliğinden gönderilmez. İstediğiniz an hepsini silebilirsiniz.</p>
<label class="onay"><input type="checkbox" name="onay"><span>Çocuğumun velisiyim. Ona ve ailemize ait bu bilgilerin ön değerlendirme için işlenmesini kabul ediyorum.</span></label>
<label class="onay"><input type="checkbox" name="onay2"><span>Bunun bir tanı aracı olmadığını anladım.</span></label>
<p id="uyari" role="alert"></p><button class="b">Devam et</button></form></main>`;

const ekSatir = (c,d,b,neden) => `<li><a class="satir" href="#anket-${b.id}">${hal(d.A[b.id]?(bolumBitti(b,c,d.A[b.id])?2:1):0)}<span><b>${b.ad}</b><small>${neden||b.kisa}</small></span><span class="sure">${b.dk} dk</span></a></li>`;
// Anket bitmeden hangi ekin işe yarayacağı bilinmez; bitince yanıtlara göre öne alınır. Hiçbiri gizlenmez.
const eklerHtml = (c,d,R) => { const L=EKLER(c), bas=`<h2>İsteğe bağlı ekler</h2>`;
  if(!d.anket) { const acik=L.filter(b=>d.A[b.id]);
    return `${bas}<p>Sonucun açılması için gerekmez. Önce anketi bitirin; hangilerinin size yarayacağını yanıtlarınıza göre öne alacağız.</p>${acik.length?`<ul class="liste">${acik.map(b=>ekSatir(c,d,b)).join("")}</ul>`:""}<details class="ekler"><summary>${acik.length?"Diğer ekler":"Ekleri şimdi göster"} (${L.length-acik.length})</summary><ul class="liste">${L.filter(b=>!d.A[b.id]).map(b=>ekSatir(c,d,b)).join("")}</ul></details>`; }
  const z=ekOner(c,d.A,R), on=L.filter(b=>z[b.id]||d.A[b.id]), diger=L.filter(b=>!on.includes(b));
  return `${bas}<p>${on.length?"Sonucun açılması için gerekmez. Yanıtlarınıza göre işinize en çok yarayacak olanlar üstte.":"Sonucun açılması için gerekmez. Yanıtlarınıza göre özellikle önerdiğimiz bir ek yok."}</p>${on.length?`<ul class="liste">${on.map(b=>ekSatir(c,d,b,d.A[b.id]?"":z[b.id])).join("")}</ul>`:""}${diger.length?`<details class="ekler"><summary>Diğer ekler (${diger.length})</summary><ul class="liste">${diger.map(b=>ekSatir(c,d,b)).join("")}</ul></details>`:""}`; };
E.ana = () => { const c=cocuk(); if(!c) return E.hosgeldin(); const d=durum(c), o=d.biten, R=degerlendir(c,d.A,d.G), eski=dn(c)?eskiYanit(c):{};
  const erken = R.kirmizi.length||(d.anket&&R.duzey==="uzman"&&!d.tamam);
  const bek = bekleyenOturum(c);
  const oturumKart = o>=7?"" : bek ? `<li><a class="satir" href="#sonra">${hal(1)}<span><b>Bugünkü oyunların değerlendirmesi bekliyor</b><small>Oyunlar bitti; bir dakikalık değerlendirmeyi kaydedince ölçüm sayılır</small></span><span class="sure">1 dk</span></a></li>` : d.bugunOldu ? `<li><div class="satir">${hal(2)}<span><b>Bugünkü oyunlar tamam</b><small>Sıradaki oturum yarın ya da sonraki uygun gününüzde</small></span></div></li>` : `<li><a class="satir" href="#hazirlik">${hal(0)}<span><b>${o===0?"Alıştırma günü":`${o}. ölçüm: ${OTURUM[o].map(g=>OYUN[g].ad).join(" ve ")}`}</b><small>Ön okuma 2, uygulama ${kalanDk(o)}, değerlendirme 1 dakika</small></span><span class="sure">${oturumDk(o)} dk</span></a></li>`;
  return `<header class="ust"><span class="ad yazi">${esc(c.rumuz)}, ${c.yas} yaş</span><a href="#veriler">Verilerim</a></header>${yol(o,!d.bugunOldu)}<main>
  <h1 tabindex="-1">${d.tamam?"Keşif tamamlandı":o===0&&!d.bitenB.length?"Midi yola hazır":"Bugün"}</h1>
  ${R.kirmizi.length?`<div class="kutu kirmizi"><h2>${R.kirmizi[0].acil?"Bugün harekete geçin":"Beklemeden hekime danışın"}</h2>${R.kirmizi.map(k=>`<p><b>${esc(k.t)}.</b> ${esc(k.y)}</p>`).join("")}</div>`:erken?`<div class="kutu sari"><h2>Oyunların bitmesini beklemeyin</h2><p>Anketteki yanıtlarınız bir uzman görüşmesi için şimdiden yeterli neden gösteriyor. Oyunlara devam edip sonuçları görüşmeye götürebilirsiniz.</p><p><a href="#sonuc">Nedenleri oku</a></p></div>`:""}
  ${dn(c)&&!d.tamam?`<div class="kutu"><h2>${dn(c)+1}. dönem</h2><p>Anket bölümlerinde önceki yanıtlarınız işaretli gelir; değişenleri güncelleyip her bölümü yeniden bitirin. 6 ölçüm günü ve ${GUNLUK} günlük kayıt yeniden toplanır, alıştırma günü tekrarlanmaz.</p></div>`:""}
  ${d.tamam?`<p>Oyunlar, günlük kayıtlar ve anket bir araya geldi.</p><div class="dizi"><a class="b" href="#sonuc">Sonucu oku</a><a class="b iki" href="#rapor">Uzman raporu</a></div><h2>Kayıtlar</h2>`:""}
  <ul class="liste">${oturumKart}<li><a class="satir" href="#gunluk">${hal(d.bugunG?2:0)}<span><b>Bugünün kaydı</b><small>${d.G.length} gün kaydedildi, en az ${GUNLUK} gün gerekli</small></span><span class="sure">1 dk</span></a></li></ul>
  <h2>Anket</h2><p>${d.anket?"Bütün bölümler tamam. Yanıtları değiştirebilirsiniz.":`${BOLUMLER.length} bölümden ${d.bitenB.length} tanesi tamam. Kalan süre yaklaşık ${BOLUMLER.filter(b=>!d.bitenB.includes(b)).reduce((t,b)=>t+b.dk,0)} dakika.`}</p>
  <ul class="liste">${BOLUMLER.map(b=>`<li><a class="satir" href="#anket-${b.id}">${hal(d.bitenB.includes(b)?2:(d.A[b.id]||eski[b.id])?1:0)}<span><b>${b.ad}</b></span><span class="sure">${b.dk} dk</span></a></li>`).join("")}</ul>
  ${eklerHtml(c,d,R)}
  ${d.tamam?`<h2>Yeniden değerlendirme</h2><p>Evde bir şeyleri değiştirdiyseniz 6 ila 10 hafta sonra yeni bir dönem başlatıp farkı görebilirsiniz. Bu dönemin sonucu saklanır ve yenisiyle yan yana gösterilir.</p><div id="donk"><button class="b iki" data-is="donemsor">Yeni dönem başlat</button></div>`:""}
  ${d.anket&&!d.tamam&&R.kontroller.length&&!erken?`<div class="kutu"><h2>Beklemeden yapılabilecekler</h2><p>Anketteki yanıtlarınıza göre; oyunların bitmesini beklemeniz gerekmez.</p><ul>${R.kontroller.map(x=>`<li>${x}</li>`).join("")}</ul></div>`:""}
  ${d.tamam?"":`<h2>Sonuç ne zaman açılır?</h2><p>${[!d.anket&&"anketin bütün bölümleri",d.gec<OLCUM&&`${OLCUM-d.gec} ölçüm günü`,d.G.length<GUNLUK&&`${GUNLUK-d.G.length} günlük kayıt`].filter(Boolean).join(", ")} kaldı. Bir gün atlarsanız sorun değil, kaldığınız yerden devam edin.</p>`}
  </main>`; };

E.anket = id => { const c=cocuk(), b=bolumBul(id); if(!c||!b||(!BOLUMLER.includes(b)&&!EKLER(c).includes(b))) return E.ana(); const simdi=yanitlar(c)[id], a=simdi||(BOLUMLER.includes(b)?eskiYanit(c)[id]:null)||{};
  return `${ust()}<main><h1 tabindex="-1">${b.ad}</h1><p class="sure">Tahmini ${b.dk} dakika</p><p>${b.giris}</p>${!simdi&&Object.keys(a).length?`<div class="kutu sari"><p>Önceki dönemdeki yanıtlarınız işaretli geldi. Değişenleri güncelleyip bölümü bitirin.</p></div>`:""}${b===COCUK?`<div class="midikutu">${midiSvg(120)}</div>`:""}${b===OGRETMEN?`<h2>Öğretmene gönderilecek mesaj</h2><p>Kopyalayıp mesaj ya da e-posta ile gönderin, dilerseniz kendi sözlerinizle değiştirin. Uygulama kimseye bir şey göndermez.</p><pre id="omesaj" tabindex="0">${esc(ogretmenMesaji())}</pre><div class="dizi"><button type="button" class="b iki" data-is="kopyala" data-hedef="#omesaj">Mesajı kopyala</button><span id="kop" role="status"></span></div>`:""}<div class="cetvel" aria-hidden="true"><i id="cet"></i></div><form data-form="anket" data-bolum="${id}" novalidate><div id="sorular">${soruHtml(b,c,a)}</div><p id="uyari" role="alert"></p><button class="b">Bölümü bitir</button></form></main>`; };
const soruHtml = (b,c,a) => { let no=0; return b.s.filter(q=>q.h||!q.g||q.g(c,a)).map(q=>{ if(q.h) return `<h2>${q.h}</h2>`;
  if(q.iki) return alanlar(q.id,`${++no}. Hangisi daha yakın?`,`<div class="sec iki">${[["a",q.iki[0]],["b",q.iki[1]],["o","İkisi arası"]].map(([v,t])=>`<label><input type="radio" name="${q.id}" value="${v}" ${a[q.id]===v?"checked":""}><span>${t}</span></label>`).join("")}</div>`);
  if(q.saat) return alanlar(q.id,q.t,`<input type="time" name="${q.id}" value="${esc(a[q.id]||"")}" aria-label="${q.t}">`);
  if(q.metin) return alanlar(q.id,q.t,`<textarea name="${q.id}" maxlength="500" aria-label="${q.t}">${esc(a[q.id]||"")}</textarea>`,q.y);
  return alanlar(q.id,q.t,secenek(q.id,q.o,a[q.id],q.cok),q.y); }).join(""); };

E.gunluk = () => { const c=cocuk(); if(!c) return E.ana(); const G=gunluk(c), dun=new Date(); dun.setDate(dun.getDate()-1); const g=gunSec||gunKey(), v=G.find(x=>x.gun===g)||{};
  const f=(id,t,o)=>alanlar(id,t,secenek(id,o,v[id]!==undefined?String(v[id]):undefined));
  return `${ust()}<main><h1 tabindex="-1">Günlük kayıt</h1><p>Akşam, çocuğunuz yattıktan sonra doldurmak en kolayı. En az ${GUNLUK} gün gerekli; bunların en az biri hafta sonu olsun.</p><form data-form="gunluk" novalidate>
  ${alanlar("gun","Hangi gün?",secenek("gun",[[gunKey(),"Bugün"],[gunKey(dun),"Dün"]],g))}
  ${f("uyku","Önceki gece kaç saat uyudu?",[6,7,8,9,10,11,12].map(x=>[String(x),x===6?"6 ya da az":x===12?"12 ya da çok":String(x)]))}
  ${f("ekran","Toplam ekran süresi",SAATLER)}${f("yemek","Ekran karşısında yenen öğün",[["0","Yok"],["1","1"],["2","2"],["3","3 ya da çok"]])}
  ${f("abur","Abur cubur ya da şekerli içecek",[["0","Yok"],["1","1 kez"],["2","2 ya da çok"]])}${f("hareket","Koşup oynama, spor",[["0","30 dakikadan az"],["1","30 ila 60 dakika"],["2","1 saat ya da çok"]])}
  ${f("nasil","Dikkat ve hareketlilik açısından nasıl bir gündü?",[["0","Rahat"],["1","Orta"],["2","Zor"]])}
  <p id="uyari" role="alert"></p><button class="b">Kaydet</button></form>${G.length?`<h2>Kaydedilen günler</h2><p>${G.map(x=>tarih(x.gun)).join(", ")}</p>`:""}<section id="hat">${hatirlatHtml()}</section></main>`; };
// Akşam hatırlatması yalnızca Android uygulamasında vardır; bildirim metni çocuğa ait bilgi içermez
const hatirlatHtml = () => { if(!KOPRU?.hatirlat||ornek) return ""; const s=KOPRU.hatirlatDurum();
  return `<h2>Akşam hatırlatması</h2><p>İsterseniz telefon her akşam kaydı girmenizi hatırlatır. Bildirimde yalnızca "Bugünün kaydını girmeyi unutmayın" yazar. Bildirim seçtiğiniz saatten sonraki on dakika içinde gelir; telefon pil tasarrufundaysa biraz daha gecikebilir.</p><div class="dizi"><input type="time" id="hsaat" value="${s||KOPRU.hatirlatSon?.()||"20:30"}" aria-label="Hatırlatma saati"><button class="b iki" data-is="hatirlat">${s?"Saati değiştir":"Hatırlatmayı aç"}</button>${s?`<button class="b duz" data-is="hatirlatma">Kapat</button>`:""}</div><p id="hdurum" role="status">${s?`Açık, her akşam ${s}.`:"Kapalı."}</p>`; };
// Yalnızca hatırlatma bölümü yenilenir; sayfanın tamamı çizilirse kaydedilmemiş yanıtlar silinirdi
const hatirlatCiz = () => { const b=$("#hat"); if(b) b.innerHTML=hatirlatHtml(); };
window.hatirlatmaDegisti = hatirlatCiz;
// Android'de PDF kenar boşluğu yazdırma ayarından gelmiyor. İçerik, başlık ve alt satırı her sayfada yinelenen bir tabloya alınır;
// üst ve alt boşluğu bu satırlar, yan boşluğu yazdırma stilindeki dolgu verir. Ekranda görünüm değişmez.
function yazdirHazirla(){ const m=kok.querySelector("main"); if(!KOPRU||!m||m.querySelector(":scope>table.yaz")) return;
  const t=document.createElement("table"); t.className="yaz"; t.setAttribute("role","presentation"); t.innerHTML="<thead><tr><td></td></tr></thead><tfoot><tr><td></td></tr></tfoot><tbody><tr><td></td></tr></tbody>";
  const h=t.querySelector("tbody td"); while(m.firstChild) h.appendChild(m.firstChild); m.appendChild(t); }
let gunSec=null;

E.hazirlik = () => { const c=cocuk(); if(!c) return E.ana(); const d=durum(c), o=d.biten; if(o>=7||d.bugunOldu) return E.ana();
  return `${ust()}<main><h1 tabindex="-1">${o===0?"Alıştırma günü":`${o}. ölçüm`}</h1><p>Toplam ${oturumDk(o)} dakika. Süreci siz yönetiyorsunuz.</p>
  <table><tr><th>Ön okuma, siz</th><td>2 dk</td></tr>${OTURUM[o].map(g=>`<tr><th>${OYUN[g].ad}, çocuğunuz</th><td>${o===0?1:OYUN[g].dk} dk</td></tr>`).join("")}<tr><th>Değerlendirme, siz</th><td>1 dk</td></tr></table>
  <h2>Başlamadan önce</h2><ol class="adimlar"><li>Aç, uykusuz ya da hasta değilken, her seferinde aynı saatlerde yapın.</li><li>Televizyonu kapatın, bildirimleri susturun, telefonu masaya koyun.</li><li>Her gün aynı cihazı kullanın. Tepki süresi cihazdan cihaza değişir.</li><li>Yanında oturun ama ipucu vermeyin, "dikkat et" demeyin. Yalnızca kuralı okuyun.</li><li>İstemezse zorlamayın. Başka bir gün daha doğru sonuç verir.</li></ol>
  <h2>${o===0?"Bugün tanışacağı oyunlar":"Bugünün oyunları"}</h2>${OTURUM[o].map(g=>`<h3>${OYUN[g].ad}</h3><p>${OYUN[g].alan} ile ilgilidir. Çocuğunuza şunu okuyacaksınız: "${okuMetni(g,c.yas)}"</p>`).join("")}
  ${OTURUM[o].includes("ses")?`<div class="kutu sari"><h3>Bugün sesli bir oyun var</h3><p>Cihazın sesini açın, sessize alınmış olmasın. Oda sessiz olsun. Çocuğunuz sayarken siz saymayın, parmaklarını kullanmamasını hatırlatın.</p></div>`:""}
  ${o===0?`<p>Bu gün ölçülmez. Kuralı anlamadıysa birlikte tekrar edin.</p>`:`<p>Doğru ya da yanlış diye yorum yapmayın. Oyun bitince "Emek verdin" demeniz yeterli.</p>`}
  <div class="dizi"><button class="b" data-is="basla">Ekranı çocuğuma veriyorum</button></div></main>`; };

E.sonra = () => { if(!bekleyenOturum(cocuk())) return E.ana(); return `<main><h1 tabindex="-1">Şimdi sizin sıranız</h1><p>Bir dakikalık değerlendirme. Bu yanıtlar, oturumun sonuca katılıp katılmayacağını belirler.</p><form data-form="sonra" novalidate>
  ${alanlar("hal","Çocuğunuz nasıldı?",secenek("hal",[["iyi","Dinç ve istekli"],["yorgun","Biraz yorgun ya da isteksiz"],["hasta","Hasta ya da çok yorgun"]]))}
  ${alanlar("ortam","Oyunlar bölündü mü?",secenek("ortam",[["0","Hayır"],["1","Kısa bir an"],["2","Evet, birkaç kez"]]))}
  ${alanlar("kural","Kuralı anladı mı?",secenek("kural",[["0","Evet"],["1","Hatırlatmam gerekti"],["2","Anlamadı"]]))}
  ${alanlar("not","Eklemek istediğiniz bir not",`<textarea name="not" maxlength="300" aria-label="Not"></textarea>`,"İsteğe bağlı.")}
  <p id="uyari" role="alert"></p><button class="b">Kaydet ve bitir</button></form></main>`; };

const DUZEY = {
  hemen:["Beklemeden bir hekime başvurun","Yanıtlarınızda ertelenmemesi gereken bir durum var."],
  uzman:["Bir uzmanla görüşmeniz önerilir","Yanıtlarınız, bir uzman değerlendirmesinin yararlı olacağını gösteriyor. Bu bir tanı değildir."],
  izle:["Önce düzeni kurun, sonra yeniden bakın","Şu an acil bir işaret yok ama izlenmesi gereken noktalar var."],
  yok:["Şu an belirgin bir işaret görünmüyor","Yanıtlarınızda uzmana başvurmayı gerektiren bir örüntü öne çıkmadı. Yine de içinize sinmeyen bir şey varsa danışmak her zaman doğrudur."] };
const DIJ = ["Belirgin bir belirti yok","Az sayıda belirti var","İzlenmesi gereken belirtiler var","Güçlü belirtiler var"];
const etiket = (b,l) => l.map(k=>bolumBul(b).s.find(q=>q.id===k).k);
E.sonuc = () => { const c=cocuk(); if(!c) return E.ana(); const d=durum(c), r=degerlendir(c,d.A,d.G); if(!d.tamam&&!(d.anket&&r.duzey==="uzman")&&!r.kirmizi.length) return E.ana();
  let [bas,alt]=DUZEY[r.duzey]; const z=oyunOzet(d.S), kn=r.kontroller.length;
  if(r.duzey==="yok"&&kn){ bas="Dikkat açısından belirgin bir işaret görünmüyor"; alt=`Yine de yanıtlarınıza göre ${kn} konuda adım öneriyoruz; aşağıdaki kontrol listesine bakın.`; }
  if(r.duzey==="izle"&&!r.etkenler.length) bas="Yakından izleyin, sonra yeniden bakın";
  return `${ust()}<main><div class="karar">${midiSvg("100%",r.duzey==="hemen"?"o":"mutlu")}<div><h1 tabindex="-1">${bas}</h1><p>${alt}</p></div></div>
  ${d.tamam?"":`<p>Bu, anketinize dayanan erken bir sonuçtur. Oyunlar ve günlük kayıtlar henüz tamamlanmadı.</p>`}
  ${r.kirmizi.map(k=>`<div class="kutu kirmizi"><h3>${k.t}</h3><p>${k.y}</p></div>`).join("")}
  ${r.nedenler.length?`<h2>Neden bu öneri?</h2><ul>${r.nedenler.map(x=>`<li>${x}</li>`).join("")}</ul>`:""}${r.notlar.map(x=>`<p>${x}</p>`).join("")}
  ${r.kontroller.length?`<h2>Kontrol listesi</h2><p>Öneri düzeyinden bağımsız, yanıtlarınıza göre atılabilecek adımlar.</p><ul>${r.kontroller.map(x=>`<li>${x}</li>`).join("")}</ul>`:""}
  ${donemHtml(c,d,r)}
  ${r.duzey==="uzman"||r.duzey==="hemen"?`<h2>Kime, nasıl?</h2><p>Aile hekiminiz ya da çocuk doktorunuz iyi bir ilk adımdır. Dikkat, hareketlilik, duygu ve ekran bağımlılığı değerlendirmesini çocuk ve ergen psikiyatristi yapar. </p><h3>Görüşmeye götürün</h3><ul>${gorusmeListe(c,d,r).map(x=>`<li>${x}</li>`).join("")}</ul>`:r.duzey==="izle"?`<h2>Ne zaman yeniden?</h2><p>${r.etkenler.length?"Aşağıdaki alışkanlıklardan en çok iki değişiklik seçip uygulayın.":"Kontrol listesindeki adımları atın ve gözleminizi sürdürün."} 6 ila 10 hafta içinde belirgin bir rahatlama olmazsa ya da durum ağırlaşırsa beklemeyi bırakıp çocuk doktorunuzla veya bir çocuk ve ergen psikiyatristiyle görüşün.</p>`:""}
  <h2>Ekran ve dijital bağımlılık</h2><h3>${DIJ[r.dijSeviye]}</h3><p>Günde ortalama ${sayi(r.ekran)} saat, haftada yaklaşık ${r.ekran===null?"yok":Math.round(r.ekran*7)} saat${r.gunlukEkran!==null?" (günlük kayıtlarınıza göre)":" (anketteki tahmininize göre)"}. 10 belirtiden ${r.dij.length} tanesi sık görülüyor.</p>${r.dij.length?`<ul>${etiket("dijital",r.dij).map(x=>`<li>${x}</li>`).join("")}</ul>`:""}
  ${r.gunlukEkran!==null&&r.anketEkran!==null&&Math.abs(r.gunlukEkran-r.anketEkran)>=1?`<p>Ankette günde ${sayi(r.anketEkran)} saat tahmin etmiştiniz. Günlük kayıtlar farklı bir tablo gösteriyor.</p>`:""}
  ${r.dijSeviye>=2?`<p>Sürenin kendisinden çok; durduramama, başka her şeyin önüne geçme ve zarara rağmen sürme önemlidir. Ekranı bir anda yasaklamak yerine yemek ve uyku öncesinden başlayın. Yeşilay'ın <a href="tel:115">115 YEDAM Danışma Hattı</a> yakınlara da bilgi verir; merkezler 12 yaş ve üzerini kabul eder. Daha küçükler için çocuk ve ergen psikiyatristine başvurun.</p>`:""}
  ${dijital2Html(c,r)}
  <h2>Dikkat ve hareketlilik gözlemleriniz</h2><table><tr><th>Dikkat</th><td>8 maddeden ${r.dik.length} sık</td></tr><tr><th>Hareketlilik ve dürtüsellik</th><td>7 maddeden ${r.har.length} sık</td></tr><tr><th>Görüldüğü ortam</th><td>${r.yer.length||"Yok"}</td></tr><tr><th>6 aydan uzun süredir</th><td>${r.uzun?"Evet":"Hayır"}</td></tr><tr><th>Günlük yaşama en yüksek etki</th><td>${ETKI[r.etki][1]}</td></tr></table>
  ${r.iki?`<h3>İkinci gözlemci${r.iki.kim?", "+GOZLEM2.s[0].o.find(o=>o[0]===r.iki.kim)[1].toLocaleLowerCase("tr"):""}</h3><table><tr><th>Dikkat</th><td>8 maddeden ${r.iki.dik.length} sık</td></tr><tr><th>Hareketlilik ve dürtüsellik</th><td>7 maddeden ${r.iki.har.length} sık</td></tr></table>`:""}
  ${ogretmenHtml(c,r)}${cocukHtml(d.A.cocuk)}${gunlukHtml(d.G)}
  ${r.etkenler.length?`<h2>Dikkati zorlayabilecek alışkanlıklar</h2><p>Bunlar dikkat güçlüğüyle ilişkili bulunan ya da onu taklit edebilen etkenlerdir. Tek başına neden oldukları söylenemez.</p><ul class="liste">${r.etkenler.map(x=>`<li><div class="satir"><span><b>${x.t}</b>${x.y}</span></div></li>`).join("")}</ul>`:""}
  ${uyku2Html(c,r)}${okul2Html(c,d,r)}
  <h2>Oyunlar ne gösterdi?</h2><p>Farklı günlerin ortancası ve en düşükle en yüksek arası. Yaş ortalaması yoktur, bu yüzden "iyi" ya da "kötü" denemez ve yukarıdaki öneriyi oyunlar belirlemez. Bir uzman bu sayıları görüşmeyle birlikte yorumlayabilir.</p>${oyunTablo(z)}${kaliteHtml(d.S)}
  ${mizacHtml(d.A.mizac)}
  <div class="dizi"><a class="b" href="#rapor">Uzman raporunu hazırla</a></div>
  <h2>Bu sonucun sınırı</h2><p>Eşikleri bu uygulama belirledi; klinik olarak doğrulanmadı ve henüz bir psikiyatrist ya da psikolog tarafından gözden geçirilmedi. Dikkat eksikliği ve hiperaktivite tanısını yalnızca uzman; görüşme, gelişim öyküsü ve okul bilgisiyle koyar.</p>${bitisNotu()}</main>`; };
const KENDI = ["Çoğunlukla kendi oyununu kurabiliyor","Bazen kendi oyununu kurabiliyor","Ekran yokken oyalanmakta zorlanıyor"];
const dijital2Html = (c,r) => { const x=r.dij2, e=l=>l.length?etiket("dijital2",l).join(", "):"Sık görülen yok";
  if(!x) return r.dijSeviye>=1||(r.ekran??0)>2?`<p>Ekranın günün neresinde durduğunu ve evde ne işe yaradığını görmek için <a href="#anket-dijital2">ekran kullanımının ayrıntısı</a> formunu doldurabilirsiniz. İsteğe bağlıdır, 4 dakika sürer.</p>`:"";
  return `<h3>Ekranın günlük hayattaki yeri</h3><ul><li><b>Sık ekran anları:</b> ${e(x.z)}</li><li><b>Evde üstlendiği iş:</b> ${e(x.i)}</li><li><b>Kendiliğinden akan içerik:</b> ${x.akis?"Sık":"Sık değil"}</li><li><b>Ekran yokken:</b> ${x.kendi===null?"Yanıtlanmadı":KENDI[x.kendi]}</li><li><b>Ekrandan sonra:</b> ${e(x.v)}</li><li><b>Güvenlik:</b> ${x.gv.length?x.gv.join(", "):"İşaretlenen bir durum yok"}</li></ul>${x.o.length?`<p>Bu yanıtlara göre denenebilecekler:</p><ul>${x.o.map(t=>`<li>${t}</li>`).join("")}</ul>`:""}${x.gv.length?`<p>Güvenlikle ilgili adımlar aşağıdaki kontrol listesindedir.</p>`:""}<p><small>Bu ayrıntı öneriyi değiştirmez.</small></p>`; };
const ERTESI = ["Fark edilmiyor","Biraz","Belirgin"];
const ekListe = (id,l) => l.length?etiket(id,l).join(", "):"Sık görülen yok";
const ekOneri = (x,kontrol) => `${x.o.length?`<p>Bu yanıtlara göre denenebilecekler:</p><ul>${x.o.map(t=>`<li>${t}</li>`).join("")}</ul>`:""}${kontrol?`<p>Hekime ya da okula danışılacak adımlar aşağıdaki kontrol listesindedir.</p>`:""}<p><small>Bu ayrıntı öneriyi değiştirmez.</small></p>`;
const uyku2Html = (c,r) => { const x=r.uyku2;
  if(!x) return r.etkenler.some(e=>e.k==="uyku")?`<p>Uykunun hangi yanının zorlandığını görmek için <a href="#anket-uyku2">uykunun ayrıntısı</a> formunu doldurabilirsiniz. İsteğe bağlıdır, 4 dakika sürer.</p>`:"";
  return `<h2>Uykunun ayrıntısı</h2><ul><li><b>Yatış ve kalkış:</b> ${ekListe("uyku2",x.y)}</li><li><b>Gece boyunca:</b> ${ekListe("uyku2",x.g)}</li><li><b>Ertesi gün:</b> ${ekListe("uyku2",x.u)}</li><li><b>Az uykunun ertesi güne etkisi:</b> ${x.ertesi===null?"Yanıtlanmadı":ERTESI[x.ertesi]}</li></ul>${ekOneri(x,x.sol||["g3","g5"].some(q=>x.g.includes(q))||x.u.includes("u2"))}`; };
const okul2Html = (c,d,r) => { const x=r.okul2, o=d.A.okul||{};
  if(c.okul!=="ilk"&&c.okul!=="orta") return "";
  if(!x) return Number(o.odev)>=2||Number(o.odevsure)>=3||Number(o.okuma)>=1||Number(o.mat)>=1?`<p>Ödevin neresinde zorlandığını görmek için <a href="#anket-okul2">okul ve ödevin ayrıntısı</a> formunu doldurabilirsiniz. İsteğe bağlıdır, 4 dakika sürer.</p>`:"";
  const z=bolumBul("okul2").s.find(q=>q.id==="zor").o;
  return `<h2>Okul ve ödevin ayrıntısı</h2><ul><li><b>Başlamak ve sürdürmek:</b> ${ekListe("okul2",x.b)}</li><li><b>Düzen ve takip:</b> ${ekListe("okul2",x.t)}</li><li><b>Okuma ve yazma:</b> ${ekListe("okul2",x.r)}</li><li><b>En çok zorlandığı iş:</b> ${x.zor.length?x.zor.map(k=>z.find(o=>o[0]===k)[1]).join(", "):"Belirtilmedi"}</li></ul>${ekOneri(x,x.r.length>=2)}`; };
const ogretmenHtml = (c,r) => c.okul==="ev"?"":`<h2>Öğretmenin gözlemi</h2>${r.ogr?`<table><tr><th>Sınıfta sık görülen</th><td>6 maddeden ${r.ogr.sik.length}</td></tr><tr><th>Sınıftaki etkisi</th><td>${ETKI[r.ogr.etki][1]}</td></tr></table>${r.ogr.sik.length?`<ul>${etiket("ogretmen",r.ogr.sik).map(x=>`<li>${x}</li>`).join("")}</ul>`:""}`:`<p>Öğretmen formu henüz doldurulmadı. Belirtilerin okulda da görülüp görülmediği, bir uzmanın ilk soracağı şeylerden biridir. <a href="#anket-ogretmen">Öğretmen formunu aç</a></p>`}`;
const cocukHtml = a => a?`<h2>Çocuğunuzun kendi sözleri</h2><p>Öneriye puan eklemez. Sizin gözleminizle örtüşmeyen yerler konuşmaya değerdir.</p><table>${COCUK.s.filter(q=>q.o&&a[q.id]!==undefined).map(q=>`<tr><td>${q.t}</td><td>${UC[a[q.id]][1]}</td></tr>`).join("")}</table>${a.ks?`<p class="yazi">Dikkatini toplamasına yardım eden: ${esc(a.ks)}</p>`:""}`:"";
const KISA = { hemen:"Hekime", uzman:"Uzman", izle:"İzle", yok:"İşaret yok" };
const donemOzet = (d,r) => ({ duzey:r.duzey, dik:r.dik.length, har:r.har.length, dij:r.dij.length, ekran:r.ekran, uyku:r.uyku, etken:r.etkenler.length, oyun:Object.fromEntries(Object.entries(oyunOzet(d.S)).map(([g,v])=>[g,v.m.map(m=>m.orta)])) });
const donemSatir = () => [["Öneri",o=>KISA[o.duzey]],["Dikkat, sık madde",o=>o.dik],["Hareketlilik, sık madde",o=>o.har],["Dijital belirti",o=>o.dij],["Ekran, saat/gün",o=>sayi(o.ekran)],["Uyku, saat",o=>sayi(o.uyku)],["Yaşam düzeni etkeni",o=>o.etken],
  ...Object.keys(OLCU).flatMap(g=>OLCU[g].slice(0,2).map((m,i)=>[`${OYUN[g].ad}: ${m[1].toLocaleLowerCase("tr")}`,o=>o.oyun?.[g]?.[i]??"yok"]))];
const donemKolon = (c,d,r) => [...donemler(c).slice(-2).map(x=>[`${x.no+1}. dönem, ${tarih(x.tarih)}`,x.ozet]),[d.tamam?"Şimdi":"Şimdi (sürüyor)",donemOzet(d,r)]];
function donemHtml(c,d,r){ if(!donemler(c).length) return ""; const K=donemKolon(c,d,r);
  return `<h2>Önceki dönemle karşılaştırma</h2><div class="kaydir"><table><tr><th></th>${K.map(k=>`<th>${k[0]}</th>`).join("")}</tr>${donemSatir().map(([ad,f])=>`<tr><td>${ad}</td>${K.map(k=>`<td>${esc(f(k[1]))}</td>`).join("")}</tr>`).join("")}</table></div><p><small>Oyunları artık tanıdığı için ikinci dönemde oyun sayılarının biraz iyileşmesi beklenir; bu tek başına bir gelişme sayılmaz. Asıl bakılacak yer gözlemler ve günlük yaşamdaki etkidir.</small></p>`; }
const GUNAD = ["Rahat","Orta","Zor"];
function gunlukHtml(G){ const z=gunlukOzet(G); if(!z) return ""; const W=Math.max(300,G.length*44), ustE=Math.max(5,...G.map(x=>x.ekran));
  const cub=G.map((g,i)=>{ const x=22+i*44, h=g.ekran/ustE*70; return `<rect x="${x-13}" y="${96-h}" width="26" height="${Math.max(h,2)}" rx="5" fill="${["#4fa698","#e9b93f","#d9502f"][g.nasil]}"/><text x="${x}" y="${90-h}" text-anchor="middle">${sayi(g.ekran)}</text><text x="${x}" y="114" text-anchor="middle">${GUNAD[g.nasil][0]}</text><text x="${x}" y="132" text-anchor="middle">${g.uyku}</text>`; }).join("");
  return `<h2>Günlük kayıtlarınızdaki örüntü</h2><p>${G.length} günün kaydı. Sütunlar ekran saatini, altındaki harf günün nasıl geçtiğini (R rahat, O orta, Z zor), en alttaki sayı önceki gecenin uyku saatini gösterir.</p>
  <div class="kaydir"><svg class="gunler" viewBox="0 0 ${W} 138" width="${W}" role="img" aria-label="Günlere göre ekran süresi, günün nasıl geçtiği ve uyku süresi">${cub}</svg></div>
  <table><tr><th>Gün</th><th>Sayı</th><th>Uyku</th><th>Ekran</th></tr>${z.l.filter(x=>x.kac).map(x=>`<tr><td>${GUNAD[x.k]} günler</td><td>${x.kac}</td><td>${sayi(x.uyku)} sa</td><td>${sayi(x.ekran)} sa</td></tr>`).join("")}</table>
  ${z.not?`<p>${z.not}</p>`:""}<p><small>Birkaç güne dayanır ve neden-sonuç göstermez; zor bir gün de ekranı artırmış olabilir. Uzmanla konuşurken ipucu olarak kullanın.</small></p>`; }
const kaliteHtml = S => { const l=olcumKalitesi(S); return l.length?`<h3>Ölçüm koşulları</h3><ul>${l.map(x=>`<li>${x}</li>`).join("")}</ul>`:""; };
const oyunTablo = z => Object.entries(z).map(([g,v])=>`<h3>${OYUN[g].ad}</h3><p><small>${OYUN[g].alan}, ${v.kez} ayrı gün</small></p>${v.kez?`<table><tr><th>Ölçüm</th><th>Ortanca</th><th>Aralık</th></tr>${v.m.map(m=>`<tr><td>${m.ad}</td><td>${m.orta}</td><td>${m.alt===m.ust?m.alt:`${m.alt}–${m.ust}`}</td></tr>`).join("")}</table><br>`:"<p>Henüz ölçüm yok.</p>"}`).join("");
const mizacOku = m => Object.keys(MIZAC).filter(k=>m&&(m[k]==="a"||m[k]==="b")).map(k=>[MIZAC[k][m[k]==="a"?0:1],MIZAC_IPUCU[k][m[k]==="a"?0:1]]);
const mizacHtml = m => { const l=mizacOku(m); return l.length?`<h2>Mizacına dair ipuçları</h2><p>Mizaç bir sorun ya da etiket değildir ve öneriye puan eklemez. Çocuğunuza nasıl yaklaşacağınızı kolaylaştırır.</p><ul>${l.map(([a,b])=>`<li>${a}.${b?" "+b:""}</li>`).join("")}</ul>`:""; };

const RAPOR = [["gozlem","Dikkat ve hareketlilik"],["gozlem2","İkinci gözlemci"],["ogretmen","Öğretmenin gözlemi"],["cocuk","Çocuğun kendi sözü"],["donem","Dönem karşılaştırması"],["dijital","Dijital kullanım"],["yasam","Uyku, beslenme, hareket"],["okul","Okul, ödev, kitap"],["saglik","Sağlık"],["gelisim","Gelişim öyküsü"],["aile","Aile öyküsü"],["sosyal","Arkadaşlık ve duygular"],["mizac","Mizaç ve güçlü yönler"],["oyun","Oyun ölçümleri"]];
let raporSec=new Set(RAPOR.map(x=>x[0]));
// Raporun başındaki kısa özet: uzman ham dökümü okumadan tabloyu görsün
const YERAD = {ev:"ev",okul:"okul ya da kreş",arkadas:"arkadaş ortamı",disari:"dışarısı"}, BASAD = {okuloncesi:"okul öncesinde",ilkyil:"okulun ilk yıllarında",sonyil:"son bir iki yılda",son6:"son altı ay içinde",yok:"aile bir başlangıç fark etmedi"};
function raporOzet(c,d,r){ const L=[], t=[...d.G.map(x=>x.gun),...d.S.map(x=>x.gun)].sort(), ad=(id,l)=>l.length?etiket(id,l).join("; "):"sık görülen yok";
  L.push(t.length?`Veri dönemi: ${tarih(t[0])} ile ${tarih(t[t.length-1])} arası; ${d.S.filter(x=>!x.alistirma&&x.gecerli).length} geçerli ölçüm günü, ${d.G.length} günlük kayıt.`:"Veri: yalnızca anket; oyun ve günlük kayıt yok.");
  L.push(`Dikkat (8 maddeden ${r.dik.length} sık): ${ad("gozlem",r.dik)}.`,`Hareketlilik ve dürtüsellik (7 maddeden ${r.har.length} sık): ${ad("gozlem",r.har)}.`);
  L.push(`Ortam: ${r.yer.length?r.yer.map(x=>YERAD[x]||x).join(", "):"belirtilmedi"}. 6 aydan uzun: ${r.uzun?"evet":"hayır"}. En yüksek etki: ${ETKI[r.etki][1].toLocaleLowerCase("tr")}.`);
  if(r.gelisim?.bas) L.push(`Başlangıç (ailenin anlatımı): ${BASAD[r.gelisim.bas]}.`);
  if(c.okul!=="ev") L.push(r.ogr?`Öğretmen: 6 maddeden ${r.ogr.sik.length} sık, sınıftaki etki ${ETKI[r.ogr.etki][1].toLocaleLowerCase("tr")}.`:"Öğretmen formu doldurulmadı.");
  if(r.iki) L.push(`İkinci gözlemci: dikkat ${r.iki.dik.length}/8, hareketlilik ${r.iki.har.length}/7 sık.`);
  L.push(`Uyku: ortalama ${sayi(r.uyku)} saat (yaşı için önerilen en az ${r.uykuAlt}). Ekran: günde ${sayi(r.ekran)} saat; dijital düzey: ${DIJ[r.dijSeviye].toLocaleLowerCase("tr")}.`);
  if(r.ailede.length) L.push(`Ailede benzer durum: ${r.ailede.map(x=>({anne:"anne",baba:"baba",kardes:"abi ya da abla"})[x]).join(", ")}.`);
  if(r.etkenler.length) L.push(`Dikkati zorlayabilecek alışkanlıklar: ${r.etkenler.map(x=>x.t).join("; ")}.`);
  return L; }
// Verilere göre kişiselleşen görüşme hazırlığı
function gorusmeListe(c,d,r){ const L=["Bu uygulamanın uzman raporu (yazdırılmış ya da telefonda)."], s=d.A.saglik||{}, g=d.A.gelisim||{};
  if(c.okul!=="ev") L.push(r.ogr?"Öğretmenin yazılı yanıtı ve varsa karne ya da gelişim raporu.":"Öğretmenin kısa bir yazılı gözlemi (öğretmen formundaki mesajı iletebilirsiniz) ve varsa karne.");
  if(s.ilac==="1"||(s.kronik||[]).some(x=>x!=="yok")) L.push("Kullandığı ilaçların adı ve dozu; varsa önceki tahlil ve epikriz.");
  if((g.once||[]).some(x=>x!=="yok")||s.takip==="1") L.push("Daha önceki değerlendirme ve raporlar.");
  if(s.nobet==="1"||s.tik==="1") L.push("Donup kalma ya da istemsiz hareket anlarının kısa bir videosu.");
  if(r.uyku2?.sol||(Number((d.A.uyku||{}).horlama)||0)>=2) L.push("Uyurken solunumunu gösteren kısa bir video.");
  if(s.goz!=="1") L.push("Göz kontrolü yapılmadıysa bunu söyleyin; görüşmeden önce yaptırmak işi kolaylaştırır.");
  L.push("Sizi en çok zorlayan iki üç anın kısa notu: ne oldu, nerede, ne kadar sürdü.","Sormak istediğiniz sorular; görüşmede akla gelmeyebilir.");
  return L; }
function raporMetni(){ const c=cocuk(), d=durum(c), r=degerlendir(c,d.A,d.G), L=[]; const y=(...x)=>L.push(...x);
  const dok=(id,sec)=>{ const b=bolumBul(id), a=d.A[id]; if(!a) return y("Yanıtlanmadı."); sorular(b,c,a).filter(q=>!q.iki&&!q.metin&&(!sec||sec(q))).forEach(q=>{ const v=a[q.id]; if(v===undefined) return; y(`- ${q.t} ${q.saat?v:(q.cok?v:[v]).map(k=>(q.o.find(o=>o[0]===k)||[,k])[1]).join(", ")}`); }); };
  y("DİKKAT DENİZİ, UZMAN GÖRÜŞMESİ İÇİN ÖN BİLGİ",`Rumuz: ${c.rumuz}, yaş: ${c.yas}, okul: ${({ev:"gitmiyor",kres:"kreş/anaokulu",ilk:"ilkokul",orta:"ortaokul"})[c.okul]}`,`Hazırlanma: ${new Date().toLocaleDateString("tr-TR")}`,"Bilgiyi veren: ebeveyn. Norm verisi yoktur, doğrulanmış bir test değildir, tanı değeri taşımaz.","",`UYGULAMANIN ÖNERİSİ: ${DUZEY[r.duzey][0]}`,...r.kirmizi.map(k=>`! ${k.t}`),...r.nedenler.map(x=>`- ${x}`));
  y("","ÖZET",...raporOzet(c,d,r).map(x=>"- "+x)); if(r.kontroller.length) y("","ÖNERİLEN ADIMLAR (uygulamanın kontrol listesi)",...r.kontroller.map(x=>"- "+x)); if(r.notlar.length) y("","NOTLAR",...r.notlar.map(x=>"- "+x));
  y("","GÖRÜŞMEYE GETİRİLEBİLECEKLER",...gorusmeListe(c,d,r).map(x=>"- "+x),"","AYRINTI: aşağıda yanıtların tam dökümü yer alır.");
  const B=(id,ad,f)=>{ if(raporSec.has(id)){ y("",ad.toLocaleUpperCase("tr")); const n=L.length; f(); if(L.length===n) y(id==="mizac"?"- Aile iki uçtan birini belirgin bulmadı; güçlü yön yazılmadı.":"- Bu bölümde kayıt yok."); } }; // başlık hiçbir zaman boş kalmaz
  B("gozlem","Dikkat ve hareketlilik gözlemleri",()=>dok("gozlem"));
  if(d.A.gozlem2) B("gozlem2","İkinci gözlemcinin gözlemleri",()=>dok("gozlem2"));
  if(d.A.cocuk) B("cocuk","Çocuğun kendi sözü (ebeveyn okudu, çocuk yanıtladı; öneriye katılmaz)",()=>{ dok("cocuk"); if(d.A.cocuk.ks) y("Dikkatini toplamasına yardım eden: "+d.A.cocuk.ks); });
  if(donemler(c).length) B("donem","Dönem karşılaştırması",()=>{ const K=donemKolon(c,d,r); y("Sütunlar: "+K.map(k=>k[0]).join(" | ")); donemSatir().forEach(([ad,f])=>y(`- ${ad}: ${K.map(k=>f(k[1])).join(" | ")}`)); y("Oyun sayılarındaki iyileşmenin bir kısmı oyunu tanımaktan kaynaklanır."); });
  if(c.okul!=="ev") B("ogretmen","Öğretmenin gözlemi (yanıtları ebeveyn işledi)",()=>{ if(!d.A.ogretmen) return y("Öğretmen formu doldurulmadı."); dok("ogretmen"); if(d.A.ogretmen.tn) y("Öğretmenin notu: "+d.A.ogretmen.tn); }); B("dijital","Dijital kullanım",()=>{ y(`Ortalama: günde ${sayi(r.ekran)} saat (${r.gunlukEkran!==null?"günlük kayıt":"anket tahmini"}). Düzey: ${DIJ[r.dijSeviye]}.`); dok("dijital"); if(d.A.dijital2){ y("Ekran kullanımının ayrıntısı (isteğe bağlı form, öneriye katılmaz):"); dok("dijital2"); if(d.A.dijital2.dn) y("Ailenin notu: "+d.A.dijital2.dn); } });
  B("yasam","Uyku, beslenme, hareket",()=>{ y(`Ortalama uyku: ${sayi(r.uyku)} saat. Günlük kayıt: ${d.G.length} gün.`); const go=gunlukOzet(d.G); if(go){ go.l.filter(x=>x.kac).forEach(x=>y(`- ${GUNAD[x.k]} geçen ${x.kac} gün: önceki gece ortalama ${sayi(x.uyku)} saat uyku, ${sayi(x.ekran)} saat ekran`)); if(go.not) y(go.not+" (az sayıda gün, neden-sonuç göstermez)"); } dok("uyku"); if(d.A.uyku2){ y("Uykunun ayrıntısı (isteğe bağlı form, öneriye katılmaz):"); dok("uyku2"); if(d.A.uyku2.un) y("Ailenin notu: "+d.A.uyku2.un); } dok("beslenme"); }); B("okul","Okul, ödev, kitap",()=>{ dok("okul"); if(d.A.okul2){ y("Okul ve ödevin ayrıntısı (isteğe bağlı form, öneriye katılmaz):"); dok("okul2"); if(d.A.okul2.on) y("Öğretmenin en sık söylediği (ailenin aktarımıyla): "+d.A.okul2.on); } }); B("saglik","Sağlık",()=>dok("saglik")); if(d.A.gelisim) B("gelisim","Gelişim öyküsü (isteğe bağlı form, öneriye katılmaz)",()=>{ dok("gelisim"); if(d.A.gelisim.dene) y("Bugüne kadar denenenler (ailenin sözleriyle): "+d.A.gelisim.dene); }); B("aile","Aile öyküsü ve ev düzeni",()=>dok("aile")); B("sosyal","Arkadaşlık ve duygular",()=>dok("sosyal"));
  B("mizac","Mizaç ve güçlü yönler",()=>{ mizacOku(d.A.mizac).forEach(x=>y("- "+x[0])); if(d.A.mizac?.guc) y("Ailenin sözleriyle güçlü yönleri: "+d.A.mizac.guc); });
  B("oyun","Oyun ölçümleri (ortanca, en düşük / en yüksek)",()=>{ const z=oyunOzet(d.S); for(const g in z){ y(`${OYUN[g].ad} (${OYUN[g].alan}), ${z[g].kez} gün`); z[g].m.forEach(m=>y(`- ${m.ad}: ${m.orta} (${m.alt} / ${m.ust})`)); } y("Oturumlar:"); d.S.forEach(s=>y(`- ${tarih(s.gun)}${s.alistirma?", alıştırma":""}${s.gecerli?"":", geçersiz sayıldı"}: ${({iyi:"dinç",yorgun:"biraz yorgun",hasta:"hasta ya da çok yorgun"})[s.hal]}, ${["bölünmedi","kısa bölündü","birkaç kez bölündü"][s.ortam]}${s.not?", not: "+s.not:""}`)); y("Ölçüm koşulları:"); olcumKalitesi(d.S).forEach(x=>y("- "+x)); y("Yöntem alanları: devam/durdur, işaretleme, uzamsal dizi, çelişen bilgi, ses sayma ve ipuçlu görev değiştirme görevleri. Maddeler ve süreler özgündür."); });
  return L.join("\n"); }
E.rapor = () => { const c=cocuk(); if(!c) return E.ana(); return `${ust()}<main><h1 tabindex="-1">Uzman raporu</h1><p>İsteğe bağlıdır. Paylaşmak istemediğiniz bölümleri çıkarın, metni kopyalayıp uzmanınıza kendiniz iletin. Uygulama raporu kimseye göndermez.</p><form data-form="rapor">${alanlar("rs","Rapora girecek bölümler",secenek("rs",RAPOR,[...raporSec],1))}</form><div class="dizi"><button class="b" data-is="kopya">Raporu kopyala</button>${KOPRU&&!KOPRU.yazdir?"":`<button class="b iki" data-is="yazdir">Yazdır ya da PDF kaydet</button>`}<span id="kop" role="status"></span></div><pre id="rap" tabindex="0">${esc(raporMetni())}</pre></main>`; };

// ---- Uzman inceleme paketi: çocuk verisi içermez, uygulamanın kendi içeriğinden üretilir
const BANT = ["5 yaş","6-7 yaş","8-10 yaş","11-12 yaş"];
const OLCEK = [[SIK,"Sıklık"],[ETKI,"Etki"],[EHB,"Evet/Hayır/Bilmiyorum"],[SURE,"Süre"],[AILE,"Aile"],[SAATLER,"Saat"]];
const AYARAD = { deneme:"deneme sayısı", aralik:"deneme aralığı (ms)", goster:"gösterim süresi (ms)", sayfa:"sayfa sayısı", sure:"sayfa süresi (sn)", adet:"sayfadaki balık", limit:"yanıt süresi sınırı (ms)", enUzun:"en uzun dizi", adim:"taş başına süre (ms)", tur:"şarkı sayısı", az:"en az ses", cok:"en çok ses", saf:"tek kurallı blok başına deneme", karisik:"karışık blokta deneme" };
const YONTEM = { besle:"Devam/durdur (go/no-go) türü sürekli performans görevi; hedef oranı %70.", ara:"Kâğıt-kalem işaretleme (cancellation) görevlerinin dokunmatik benzeri.", isik:"Uzamsal dizi tekrarı (blok dokunma) görevi; her uzunlukta iki deneme, ikisi de yanlışsa biter.", akinti:"Yan uyaranlı (flanker) görev; denemelerin yarısı çelişkili.", ses:"Ses sayma türü işitsel sürdürülebilir dikkat görevi; düzensiz aralıklı tonlar.", kural:"İpuçlu görev değiştirme; iki tek kurallı blok, ardından kuralın 2-4 denemede bir değiştiği karışık blok. Bütün uyaranlar iki kurala göre farklı yanıt ister." };
function incelemeMetni(){ const L=[], y=(...x)=>L.push(...x), bas=t=>y("",t.toLocaleUpperCase("tr"));
  const olcek=o=>{ const e=OLCEK.find(x=>x[0]===o); return e?`${e[1]} ölçeği`:o.map(x=>x[1]).join(" / "); };
  y("DİKKAT DENİZİ, UZMAN İNCELEME PAKETİ",`Sürüm ${SURUM}, ${new Date().toLocaleDateString("tr-TR")}`,"Uygulamanın maddelerini, karar kurallarını ve oyun ölçümlerini gözden geçirecek çocuk ve ergen psikiyatristi, psikolog ya da çocuk gelişimci için hazırlanmıştır. Hiçbir çocuğa ait veri içermez.");
  bas("1. Amaç ve sınırlar"); y("- 5-12 yaş için, uzman görüşü almamış ailelere 'bir uzmana başvurmak gerekir mi' sorusunda yardımcı olan ebeveyn yönetimli bir ön değerlendirmedir. Tanı koymaz, eğitim ya da tedavi içeriği sunmaz.","- Anket maddeleri ve oyunlar özgündür; lisanslı hiçbir ölçekten madde alınmamıştır. Standart testler yalnızca yöntem alanı olarak örnek alınmıştır.","- Eşikler geliştiricilere aittir, klinik olarak doğrulanmamıştır. Norm verisi, geçerlik ve güvenirlik çalışması yoktur.","- Yanıtlar yalnızca ailenin cihazında durur; uygulama hiçbir yere veri göndermez.","- Bu paket bir uzman onayı değildir; inceleme tamamlanana dek uygulamada 'uzman onaylı' ifadesi kullanılmaz.");
  bas("2. Akış"); y(`- Anket: ${BOLUMLER.length} bölüm, yaklaşık ${sureTop()} dakika. İsteğe bağlı ekler: ${EKFORM.map(b=>b.ad.toLocaleLowerCase("tr")).join(", ")}. Ana ekranda yanıtlara göre sıralanır; hiçbiri öneri düzeyini değiştirmez.`,`- Oyunlar: 1 alıştırma günü (puanlanmaz) ve farklı günlerde ${OLCUM} ölçüm oturumu; her oyun 3 ayrı günde ölçülür. Günde bir oturum yapılabilir.`,`- Günlük kayıt: en az ${GUNLUK} gün (uyku, ekran, ekranla yemek, abur cubur, hareket, günün nasıl geçtiği).`,"- Her oturumdan sonra ebeveyn çocuğun hâlini, bölünmeyi ve kuralın anlaşılıp anlaşılmadığını işaretler; hastalık, sık bölünme ya da anlaşılmayan kural oturumu geçersiz kılar.","- Sonuç dört düzeyden biridir: "+Object.values(DUZEY).map(x=>`'${x[0]}'`).join(", ")+". İstenirse 6 ila 10 hafta sonra yeni bir dönem başlatılıp önceki dönemle karşılaştırılır.");
  bas("3. Yanıt ölçekleri"); OLCEK.forEach(([o,ad])=>y(`- ${ad}: ${o.map(x=>x[1]).join(" / ")}`));
  bas("4. Anket maddeleri"); y("(koşullu): yalnızca yaşa, okul durumuna ya da önceki yanıta göre sorulur.");
  for(const b of TUMFORM){ y("",`${b.ad}${BOLUMLER.includes(b)?"":" (isteğe bağlı)"}`); if(b.giris) y(`Giriş metni: ${b.giris}`); let no=0;
    b.s.forEach(q=>{ if(q.h) return y(`  ${q.h}`); no++; y(`${no}. ${q.iki?q.iki.join("  YA DA  "):q.t}${q.y?` (Açıklama: ${q.y})`:""} [${q.iki?"ikisinden biri ya da 'ikisi arası'":q.saat?"saat":q.metin||!q.o?"serbest metin":(q.cok?"çoklu seçim: ":"")+olcek(q.o)}]${q.g?" (koşullu)":""}`); }); }
  bas("5. Karar kuralları"); KURALLAR.forEach(([t,l])=>{ y("",t); l.forEach(x=>y("- "+x)); });
  bas("6. Oyunlar"); y("Yaş bantları: "+BANT.join(", ")+". Sayılar bu sırayla verilmiştir. Hiçbir oyun öneriye katılmaz.");
  for(const g in OYUN){ y("",`${OYUN[g].ad} (${OYUN[g].alan}), yaklaşık ${OYUN[g].dk} dakika`,`Yöntem: ${YONTEM[g]}`,`Çocuğa okunan yönerge: ${[...new Set([5,7,9,12].map(a=>okuMetni(g,a)))].join("  |  Büyük yaşlarda: ")}`); Object.entries(AYAR[g]).forEach(([k,v])=>y(`- ${AYARAD[k]||k}: ${Array.isArray(v)?v.join(", "):v+" (bütün yaşlarda)"}`)); y("Raporlanan ölçümler: "+OLCU[g].map(m=>m[1]).join("; ")+"."); }
  bas("7. İnceleyene sorular"); INCELEME_SORU.forEach((x,i)=>y(`${i+1}. ${x}`)); y("","Notlarınızı madde numarasıyla birlikte yazmanız düzeltmeyi kolaylaştırır.");
  bas("8. Kaynaklar"); y("- NICE NG87: tanıma, yönlendirme ve birden çok ortamda değerlendirme","- CDC: çocuklarda DEHB klinik değerlendirmesi","- Dünya Sağlık Örgütü: oyun oynama bozukluğu ölçütleri","- AASM: çocuklarda önerilen uyku süresi","- Davidson ve ark. 2006, Neuropsychologia: 4-13 yaşta bellek, durdurma ve görev değiştirme","- Irwin ve ark. 2019, Neuropsychology: DEHB'de görev değiştirmeye özgü bir güçlük bulunmadığı, hataların kuralı akılda tutma ve durdurmayla ilişkili olduğu bulgusu. Bu nedenle 'Kimin yuvası?' oyununun sonucu tek başına yorumlanmamalıdır.");
  return L.join("\n"); }
E.inceleme = () => `${ust(cocuk()&&!ornek?"#veriler":"#hosgeldin","Geri")}<main><h1 tabindex="-1">Uzman inceleme paketi</h1><p>Uygulamayı gözden geçirecek uzman için: bütün anket maddeleri, karar kuralları, oyun ayarları ve inceleyene sorular. Çocuğunuza ait hiçbir bilgi içermez. Uygulama bu metni kimseye göndermez; kopyalayıp kendiniz iletirsiniz.</p><div class="dizi"><button class="b" data-is="kopyala" data-hedef="#ink">Metni kopyala</button>${KOPRU&&!KOPRU.yazdir?"":`<button class="b iki" data-is="yazdir">Yazdır ya da PDF kaydet</button>`}<span id="kop" role="status"></span></div><pre id="ink" tabindex="0">${esc(incelemeMetni())}</pre></main>`;

E.veriler = () => { const l=hepsi("cocuk"), c=cocuk(); return `${ust()}<main><h1 tabindex="-1">Verilerim</h1><p>${ornek?"Örnek veriler kaydedilmez.":KOPRU?"Yanıtlar yalnızca bu telefonda duruyor. Uygulamayı kaldırırsanız silinir.":"Yanıtlar yalnızca bu tarayıcıda duruyor. Tarayıcı geçmişini ve site verilerini temizlerseniz silinir."}</p>
  ${l.length>1?alanlar("cs","Hangi çocuk?",secenek("cs",l.map(x=>[x.id,x.rumuz]),c?.id)):""}<div class="dizi"><a class="b iki" href="#yeni">Başka çocuk ekle</a><a class="b duz" href="#ornekler">Örnek sonuçlar</a></div>
  ${c?`<h2>Silme</h2><p class="yazi">${esc(c.rumuz)} için girilen bütün yanıtlar, kayıtlar ve oyun sonuçları kalıcı olarak silinir.</p><div id="silk"><button class="b iki" data-is="silsor">Tüm verileri sil</button></div>`:""}
  ${ornek?"":`<h2>Yedek</h2><p>İki haftalık kaydınızı kaybetmemek ya da başka bir cihaza taşımak için dosya olarak kaydedin. Dosya şifreli değildir ve sağlık bilgisi içerir; yalnızca kendinizin eriştiği bir yerde saklayın.</p><div class="dizi">${c?`<button class="b iki" data-is="yedek">Yedeği kaydet</button>`:""}<label class="b iki yedek"><input type="file" id="yedekdosya" accept=".json,application/json">Yedeği aç</label></div><p id="ysonuc" role="status"></p>`}
  <h2>Uzman incelemesi</h2><p>Uygulama henüz bir uzman tarafından onaylanmadı. Tanıdığınız bir çocuk ve ergen psikiyatristi ya da psikolog incelemek isterse bütün maddeleri ve karar kurallarını tek metinde bulabilir.</p><div class="dizi"><a class="b iki" href="#inceleme">Uzman inceleme paketi</a></div>
  <p><small>Sürüm ${SURUM}, ön sürüm.</small></p><h2>Kaynaklar</h2><p>Karar adımlarında şu kaynaklardan yararlanıldı; kurumların bu uygulamayla bağı yoktur.</p><ul><li><a href="https://www.nice.org.uk/guidance/ng87/chapter/Recommendations" target="_blank" rel="noopener">NICE NG87, tanıma ve yönlendirme</a></li><li><a href="https://www.cdc.gov/adhd/hcp/clinical-care/index.html" target="_blank" rel="noopener">CDC, klinik değerlendirme</a></li><li><a href="https://www.who.int/standards/classifications/frequently-asked-questions/gaming-disorder" target="_blank" rel="noopener">Dünya Sağlık Örgütü, oyun oynama bozukluğu</a></li><li><a href="https://aasm.org/advocacy/position-statements/child-sleep-duration-health-advisory/" target="_blank" rel="noopener">AASM, çocuklarda uyku süresi</a></li><li><a href="https://osmanabali.com/" target="_blank" rel="noopener">osmanabali.com, dikkat alanları ve yaşa göre süreler</a></li></ul></main>`; };

E.ornekler = () => `${ust(cocuk()&&!ornek?"#ana":"#hosgeldin","Geri")}<main><h1 tabindex="-1">Örnek sonuçlar</h1><p>Hayali çocuklarla doldurulmuş örnekler. İki hafta beklemeden sonuç, rapor ve oyunları gezebilirsiniz. Burada yaptığınız hiçbir şey kaydedilmez.</p><ul class="liste">${[["yok","Deniz, 8 yaş","Belirgin bir işaretin olmadığı örnek"],["ekran","Toprak, 9 yaş","Dijital bağımlılık belirtilerinin öne çıktığı örnek"],["uzman","Güneş, 7 yaş","Dikkat ve hareketlilikte uzman önerilen örnek"],["oyun","Yağmur, 6 yaş","Yolun başında; oyunları gün beklemeden deneyin"]].map(([k,a,t])=>`<li><button class="satir" data-is="ornek" data-k="${k}" style="background:none;border:0;font:inherit;text-align:left;cursor:pointer"><span><b>${a}</b><small>${t}</small></span></button></li>`).join("")}</ul></main>`;

// ---- Örnek veriler (hayali)
function ornekKur(k){ ornek=new Map(); const P={yok:["Deniz",8,"ilk",0],ekran:["Toprak",9,"ilk",1],uzman:["Güneş",7,"ilk",2],oyun:["Yağmur",6,"ilk",0]}[k], t=P[3], D1=t===1?1:0, c={tur:"cocuk",rumuz:P[0],yas:P[1],okul:P[2],acildi:1,donem:D1}; ornek.set("c-o",c); if(k==="oyun") return;
  const deger={ dijital:t===1?{hi:"3",hs:"5",ne:["kisa","oyun"],cihaz:"1",oda:"1",yatmadan:"3",yemek:"2",fon:"1",kural:"1",birlikte:"2",ebeveyn:"2",d1:"3",d2:"2",d3:"2",d4:"3",d5:"2",d6:"2",d7:"2",d8:"1",d9:"2",d10:"3",e1:"2",e2:"2",e3:"1",e4:"2",sure:"3"}:{hi:"1",hs:"2",ne:["dizi"],yatmadan:t?"2":"0",sure:"y"}, gozlem:t===2?{a1:"3",a2:"2",a3:"2",a4:"3",a5:"3",a6:"2",a7:"2",a8:"2",b1:"3",b2:"2",b3:"1",b4:"2",b5:"3",b6:"2",b7:"1",yer:["ev","okul"],sure:"3",e1:"2",e2:"1",e3:"2",e4:"1"}:t===1?{a1:"2",a5:"2",a7:"2",yer:["ev"],sure:"1",e1:"1"}:{yer:["yok"],sure:"y"}, okul:{kres:"2",ogretmen:t===2?"2":"0",odev:t===2?"2":"0",odevsure:"1",kitap:t?"1":"3",kitapsure:"2"}, uyku:{yat:t===1?"23:15":"21:30",kalk:"07:15",horlama:"0"}, beslenme:{kahvalti:"2",abur:t===1?"2":"1",hareket:t===1?"0":"2",disari:"1"}, saglik:{kronik:["yok"],goz:t?"0":"1",kulak:"1",takip:"0"}, aile:{kardes:"n",baba:t===2?"1":"0",diger:["yok"],olay:["yok"]}, sosyal:{}, ogretmen:t===2?{t1:"2",t2:"3",t3:"2",t4:"2",t5:"1",t6:"2",te:"2",tn:"Birebir çalışırken çok daha rahat."}:t===1?{t1:"1",t3:"1",te:"0"}:undefined, mizac:{m1:t===2?"a":"b",m2:"b",m3:"o",m4:"a",m5:t?"b":"a",m6:"o",m7:"a",guc:"Meraklı, hayvanları çok seviyor."} };
  deger.dijital2=t===1?{z1:"2",z2:"3",z3:"1",z4:"2",z5:"2",n1:"2",n2:"2",n3:"1",n4:"3",i5:"3",i1:"0",i2:"1",i3:"0",i4:"1",gecis:"2",kendi:"2",v1:"2",v2:"1",v3:"0",dn:"Hafta sonu sabahları tablet elinde uyanıyor."}:undefined;
  deger.uyku2=t===1?{y1:"3",y2:"0",y3:"3",rutin:"2",oda:"1",g1:"0",g2:"2",g3:"0",g4:"1",g5:"0",u1:"0",u2:"1",sekerleme:"0",ertesi:"2",un:"Tableti elinden alınca yatmak istemiyor."}:undefined;
  deger.okul2=t===2?{b1:"3",b2:"3",b3:"2",b4:"2",t1:"2",t2:"2",t3:"1",t4:"3",r1:"1",r2:"2",r3:"1",zor:["yazma","uzun"],yer:"1",saat:"1",fark:"2",on:"Yerinde duramıyor ama anlatınca hemen kavrıyor."}:undefined;
  deger.gelisim=t===2?{bas:"okuloncesi",kim:"ogretmen",bebek:"1",yuru:"0",kilo:"0",ybu:"0",hareketli:"2",kaza:"1",once:["rehber"],dene:"Ödül çizelgesi denedik, iki hafta işe yaradı."}:undefined;
  deger.cocuk=t===1?{k1:"1",k2:"2",k3:"1",k4:"0",k5:"2",k6:"1",ks:"Sessiz olunca ve oyun bitince."}:undefined; deger.gozlem2=t===2?{kim:"baba",a1:"2",a2:"1",a3:"2",a4:"2",a5:"3",b1:"2",b2:"1",b5:"2"}:undefined;
  for(const b of TUMFORM){ if(!deger[b.id]) continue; const a={...deger[b.id]}; sorular(b,c,a).forEach(q=>{ if(a[q.id]===undefined&&!q.metin) a[q.id]=q.cok?["yok"]:q.o?(q.o.find(o=>o[0]==="0")||q.o[0])[0]:"o"; }); ornek.set("a-o-"+b.id,{tur:"anket",cocuk:"c-o",d:D1,bolum:b.id,y:a}); }
  const gn=i=>{const d=new Date();d.setDate(d.getDate()-14+i);return d}; const v=i=>Math.sin(i*2.3+t);
  for(let i=0;i<7;i++){ const g=gn(i*2+1), hs=[0,6].includes(g.getDay()); const nz=t?[2,1,2,0,2,1,0][i]:(i===4?1:0); ornek.set("g-"+i,{tur:"gunluk",cocuk:"c-o",d:D1,gun:gunKey(g),hs,uyku:t===1?[9,8,7][nz]:t===2?[10,9,9][nz]:10,ekran:t===1?(hs?5:nz===2?5:3):nz?2:1,yemek:t===1?2:0,abur:t===1?2:0,hareket:t===1?0:2,nasil:nz}); }
  for(let i=0;i<7;i++){ const s={}, h=t*.09; OTURUM[i].forEach(g=>{ s[g]={besle:{omit:.04+h+.02*v(i),omit2:.05+h*1.4,comm:.2+h+.05*v(i),rt:470+30*v(i),cv:.22+h},ara:{hit:.93-h,yanlis:1+t,hiz:22-3*t},isik:{span:t===2?4:5,dogru:t===2?5:7},akinti:{dogruK:.97-h/2,dogruZ:.9-h,bedel:80+30*t},ses:{dogru:.86-h*1.6+.1*v(i),sapma:.2+t*.35},kural:{saf:.97-h/2,dogruT:.94-h,dogruD:.86-h*1.5+.03*v(i),bedel:150+60*t+20*v(i)}}[g]; }); ornek.set("s-"+i,{tur:"oturum",cocuk:"c-o",d:D1,gun:gunKey(gn(i*2+1)),at:i,en:390,alistirma:i===0,gecerli:true,sonuc:s,hal:i===3?"yorgun":"iyi",ortam:0,kural:0,not:""}); }
  if(D1){ const cc=cocuk(), dd=durum(cc), o=donemOzet(dd,degerlendir(cc,dd.A,dd.G)), g=new Date(); g.setDate(g.getDate()-70); ornek.set("d-o",{tur:"donem",cocuk:"c-o",no:0,tarih:gunKey(g),ozet:{...o,duzey:"uzman",dik:4,dij:10,ekran:5.6,uyku:7.1,etken:o.etken+2}}); } }

// ---- Oyun oturumu (çocuk ekranı)
let aktif=null, sonOturum=null;
const dip = `<svg class="dip" viewBox="0 0 400 120" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><path d="M-1400 46 H0 Q90 10 190 44 T400 34 H1800 V120 H-1400Z" fill="#0A565C"/><path d="M-1400 92 H0 Q100 70 210 92 T400 82 H1800 V120 H-1400Z" fill="#E9C478"/>${yosun(26,98,.8)}${yosun(362,96,.9)}${mercan(66,100,.6,"#C96A50")}${mercan(330,98,.5,"#C96A50")}</svg>`;
const ekran = h => { kok.innerHTML=`<div class="deniz">${dip}${h}</div>`; const b=kok.querySelector("h1"); if(b){b.tabIndex=-1;b.focus({preventScroll:true});} };
// Yönergeyi sesli okuma: isteğe bağlı. Android'de telefonun konuşma motoru, web'de tarayıcınınki kullanılır.
const sesliVar = () => !!(KOPRU?.oku || window.speechSynthesis);
const sus = () => { try { KOPRU?.sus ? KOPRU.sus() : window.speechSynthesis?.cancel(); } catch {} };
function sesliOku(m){ if(KOPRU?.oku){ KOPRU.oku(m); return true; } const S=window.speechSynthesis; if(!S) return false; const l=S.getVoices(), v=l.find(x=>/^tr/i.test(x.lang)); if(l.length&&!v) return false;
  const u=new SpeechSynthesisUtterance(m); u.lang="tr-TR"; if(v) u.voice=v; u.rate=.9; S.cancel(); S.speak(u); return true; }
const tikla = s => new Promise(r=>{ kok.querySelector(s).addEventListener("click",r,{once:true}); });
async function oturum(){ const c=cocuk(), o=durum(c).biten; if(o>=7) return; const A={iptal:null,bitti:false,bolundu:0}; aktif=A; try{history.replaceState(null,"","#oyun");history.pushState(null,"","#oyun")}catch{} ekranTut(true); seritCiz();
  const sonuc={}, liste=OTURUM[o]; const cik=`<button class="cik" data-is="cik">Çık</button>`;
  for(let i=0;i<liste.length;i++){ const g=liste[i]; let tekrar=true;
    while(tekrar){ tekrar=false;
      ekran(`<div class="tepe"><div class="cubuk"><i style="width:${i/liste.length*100}%"></i></div>${cik}</div><div class="orta">${midiSvg(150)}<h1>${OYUN[g].ad}</h1><p id="yonerge">${okuMetni(g,c.yas)}</p><button class="b" id="git">${o===0?"Deneyelim":"Hazırım"}</button>${sesliVar()?`<button class="b iki" type="button" id="sesli">Sesli oku</button><p id="seslino" role="status"></p>`:""}</div>`);
      kok.querySelector("#sesli")?.addEventListener("click",()=>{ if(!sesliOku(okuMetni(g,c.yas))) kok.querySelector("#seslino").textContent="Bu cihazda Türkçe ses bulunamadı. Yönergeyi siz okuyun."; });
      await tikla("#git"); sus(); if(aktif!==A) return;
      ekran(`<div class="tepe"><div class="cubuk"><i></i></div>${cik}</div><div class="oyun"></div>`); const oy=oyunOyna(g,kok.querySelector(".oyun"),c.yas,o===0); A.iptal=oy.iptal; const s=await oy.bitti; A.iptal=null; if(aktif!==A) return;
      if(s) sonuc[g]=s;
      if(o===0||!s){ ekran(`<div class="orta">${midiSvg(140)}<h1>${s?"Bir oyunu tanıdın":"Kısa bir ara"}</h1><p>${s?"İstersen bir kez daha deneyebilirsin.":"Ekran kapandığı için oyun durdu. Baştan oynayalım."}</p>${s?`<button class="b" id="git">Devam</button><button class="b iki" id="bir">Bir daha</button>`:`<button class="b" id="bir">Baştan oyna</button>`}</div>`);
        tekrar=await new Promise(r=>{ kok.querySelector("#git")?.addEventListener("click",()=>r(false)); kok.querySelector("#bir").addEventListener("click",()=>r(true)); }); if(aktif!==A) return; }
    }
    if(o>0&&i<liste.length-1){ ekran(`<div class="orta">${midiSvg(150)}<h1>Biraz dinlenelim</h1><p>Omuzlarını kaldır, indir. Üç derin nefes al.</p><button class="b" id="git">Sıradaki oyun</button></div>`); await tikla("#git"); if(aktif!==A) return; } }
  ekran(`<div class="orta">${midiSvg(190)}<h1>Bugünlük bu kadar</h1><p>Midi'yle bir durak daha ilerledin. Emek verdin, teşekkürler.</p><button class="b" id="git">Ekranı büyüğüme veriyorum</button></div>`); await tikla("#git"); if(aktif!==A) return;
  aktif=null; ekranTut(false); sonOturum={o,sonuc,bolundu:A.bolundu}; if(!ornek) kaydet("b-"+c.id,{tur:"bekleyen",cocuk:c.id,d:dn(c),gun:gunKey(),...sonOturum}); location.hash="sonra"; }
// Oyunlar bitti ama ebeveyn değerlendirmesi kaydedilmediyse ölçüm kaybolmasın: aynı gün içinde geri yüklenir
const bekleyenOturum = c => { if(sonOturum) return sonOturum; if(ornek||!c) return null; const b=belgeler().get("b-"+c.id); if(!b) return null;
  if(b.gun!==gunKey()||(b.d||0)!==dn(c)||b.o!==durum(c).biten){ sil("b-"+c.id); return null; } return sonOturum={o:b.o,sonuc:b.sonuc,bolundu:b.bolundu}; };
// Oyun sürerken ekran kararmasın. Android'de köprü, web'de tarayıcı desteklerse ekran kilidi kullanılır.
let ekranKilidi=null;
async function ekranTut(ac){ try { KOPRU?.ekranAcik?.(ac); if(ac){ ekranKilidi=await navigator.wakeLock?.request("screen")||null; } else { await ekranKilidi?.release(); ekranKilidi=null; } } catch {} }
document.addEventListener("visibilitychange",()=>{ if(document.hidden&&aktif?.iptal){ aktif.bolundu++; aktif.iptal(); } });

// ---- Çizim ve olaylar
let sonYol="";
function seritCiz(){ const s=$("#serit"); if(aktif){ s.innerHTML=""; return; } s.innerHTML = ornek?`<div class="serit">Örnek inceleme, hiçbir şey kaydedilmez. <button data-is="ornekcik">Örnekten çık</button></div>`:K.dolu?`<div class="serit">Son değişiklik kaydedilemedi. Tarayıcı gizli modda olabilir ya da depolama alanı dolu olabilir.</div>`:""; }
function ciz(){ if(aktif) return; if(K.hal==="aciliyor"&&!ornek){ kok.innerHTML=`${sahne()}<main><h1>Dikkat Denizi</h1><p role="status">Kayıtlarınız açılıyor.</p></main>`; return; }
  const y=location.hash.slice(1)||"ana", [ad,...ek]=y.split("-"); kok.innerHTML=(E[ad]||E.ana)(ek.join("-")); seritCiz(); if(ad==="anket") cetvel();
  if(y!==sonYol){ scrollTo(0,0); if(sonYol) kok.querySelector("h1")?.focus({preventScroll:true}); } sonYol=y; }
function cetvel(){ const f=$('form[data-form="anket"]'); if(!f) return; const b=bolumBul(f.dataset.bolum), c=cocuk(), a=yanitlar(c)[b.id]||{}, l=sorular(b,c,a).filter(q=>!q.metin); $("#cet").style.width=l.filter(q=>cevapli(q,a)).length/l.length*100+"%"; }
const uyar = (t,id) => { const u=$("#uyari"); if(u) u.textContent=t; document.querySelectorAll(".eksik").forEach(x=>x.classList.remove("eksik")); const f=id&&$("#f-"+id); if(f){ f.classList.add("eksik"); f.scrollIntoView({block:"center"}); f.querySelector("input,textarea")?.focus({preventScroll:true}); } };
function anketAl(f){ const c=cocuk(), b=bolumBul(f.dataset.bolum), D=new FormData(f), y={}; b.s.filter(q=>q.id).forEach(q=>{ if(q.cok){ const v=D.getAll(q.id); if(v.length) y[q.id]=v; } else { const v=D.get(q.id); if(v!==null&&v!=="") y[q.id]=v; } }); kaydet(`a-${c.id}-${b.id}`,{tur:"anket",cocuk:c.id,bolum:b.id,y,at:Date.now(),d:dn(c)}); return {c,b,y}; }
document.addEventListener("change",e=>{ const f=e.target.closest("form"), n=e.target.name;
  if(n==="cs"){ sec(e.target.value); return ciz(); }
  if(e.target.type==="checkbox"&&["yok","x"].includes(e.target.value)&&e.target.checked) f.querySelectorAll(`input[name="${n}"]`).forEach(i=>{ if(i!==e.target) i.checked=false; });
  else if(e.target.type==="checkbox"&&e.target.checked) f?.querySelectorAll(`input[name="${n}"][value="yok"],input[name="${n}"][value="x"]`).forEach(i=>i.checked=false);
  if(!f) return; if(f.dataset.form==="anket"){ const {c,b,y}=anketAl(f); e.target.closest("fieldset")?.classList.remove("eksik"); const K=$("#sorular"), gor=sorular(b,c,y).map(q=>q.id).join(); if(K.dataset.gor===undefined) K.dataset.gor=sorular(b,c,{...y,[n]:undefined}).map(q=>q.id).join(); if(gor!==K.dataset.gor){ K.dataset.gor=gor; K.innerHTML=soruHtml(b,c,y); $(`input[name="${n}"][value="${e.target.value}"]`)?.focus(); } cetvel(); }
  if(f.dataset.form==="gunluk"&&n==="gun"){ gunSec=e.target.value; ciz(); }
  if(f.dataset.form==="rapor"){ raporSec=new Set(new FormData(f).getAll("rs")); $("#rap").textContent=raporMetni(); } });
document.addEventListener("submit",e=>{ e.preventDefault(); const f=e.target, D=new FormData(f), v=k=>D.get(k); switch(f.dataset.form){
  case "yeni": { const r=(v("rumuz")||"").trim(); if(!r){ uyar("Bir rumuz yazın."); return $("#rumuz").focus(); } if(!v("yas")) return uyar("Yaşını seçin.","yas"); if(!v("okul")) return uyar("Okul durumunu seçin.","okul"); if(!v("onay")||!v("onay2")) return uyar("Devam etmek için iki kutuyu da işaretleyin."); const id="c-"+kimlik(); kaydet(id,{tur:"cocuk",rumuz:r,yas:+v("yas"),okul:v("okul"),acildi:Date.now(),onay:gunKey()}); sec(id); location.hash="ana"; break; }
  case "anket": { const {c,b,y}=anketAl(f), x=sorular(b,c,y).filter(q=>!cevapli(q,y)); if(x.length) return uyar(`${x.length} soru boş kaldı.`,x[0].id); const R=degerlendir(c,yanitlar(c),gunluk(c)); location.hash="ana"; if(R.kirmizi.length) scrollTo(0,0); break; }
  case "gunluk": { const A=["uyku","ekran","yemek","abur","hareket","nasil"], x=A.find(k=>v(k)===null); if(x) return uyar("Boş kalan soru var.",x); const c=cocuk(), g=v("gun"); if(!g){ gunSec=null; ciz(); return uyar("Günü yeniden seçin."); } const [yy,mm,dd]=g.split("-").map(Number), o={tur:"gunluk",cocuk:c.id,d:dn(c),gun:g,hs:[0,6].includes(new Date(yy,mm-1,dd).getDay())}; A.forEach(k=>o[k]=Number(v(k))); kaydet(`g-${c.id}-${g}`,o); gunSec=null; location.hash="ana"; break; }
  case "sonra": { for(const k of ["hal","ortam","kural"]) if(v(k)===null) return uyar("Boş kalan soru var.",k); const c=cocuk(), s=sonOturum, gec=s.o===0||(v("hal")!=="hasta"&&v("ortam")!=="2"&&v("kural")!=="2"); kaydet("s-"+kimlik(),{tur:"oturum",cocuk:c.id,d:dn(c),gun:gunKey(),at:Date.now(),alistirma:s.o===0,gecerli:gec,sonuc:s.sonuc,hal:v("hal"),ortam:+v("ortam"),kural:+v("kural"),bolundu:s.bolundu,en:innerWidth,not:(v("not")||"").trim()}); sonOturum=null; if(!ornek) sil("b-"+c.id); if(gec) location.hash="ana"; else { location.hash="tekrar"; } break; } } });
E.tekrar = () => `${ust()}<main><h1 tabindex="-1">Bu gün sayılmadı, sorun değil</h1><p>Hastalık, sık bölünme ya da anlaşılmayan kural sonucu yanıltır. Aynı ölçümü başka bir gün yeniden yapacaksınız.</p><div class="dizi"><a class="b" href="#ana">Ana sayfa</a></div></main>`;
document.addEventListener("click",async e=>{ const d=e.target.closest("[data-is]"); if(!d) return; switch(d.dataset.is){
  case "basla": oturum(); break;
  case "cik": { if(d.dataset.emin){ sus(); aktif?.iptal?.(); aktif=null; ekranTut(false); location.hash="ana"; ciz(); } else { d.dataset.emin=1; d.textContent="Kaydetmeden çık"; setTimeout(()=>{ if(d.isConnected){ delete d.dataset.emin; d.textContent="Çık"; } },4000); } break; }
  case "ornek": ornekKur(d.dataset.k); secili=null; location.hash=d.dataset.k==="oyun"?"ana":"sonuc"; ciz(); break;
  case "ornekcik": ornek=null; try{ secili=localStorage.getItem("dikkatdenizi:secili"); }catch{ secili=null; } sonOturum=null; location.hash="ana"; ciz(); break;
  case "silsor": $("#silk").innerHTML=`<p>Geri alınamaz. Emin misiniz?</p><div class="dizi"><button class="b" data-is="sil">Evet, sil</button><button class="b iki" data-is="vaz">Vazgeç</button></div>`; $("#silk button").focus(); break;
  case "vaz": ciz(); break;
  case "sil": { const c=cocuk(); [...belgeler().entries()].filter(([id,v])=>id===c.id||v?.cocuk===c.id).forEach(([id])=>sil(id)); sec(null); location.hash="ana"; ciz(); break; }
  case "kopya": try { if(KOPRU) KOPRU.kopyala(raporMetni()); else await navigator.clipboard.writeText(raporMetni()); $("#kop").textContent="Kopyalandı"; } catch { const s=getSelection(), a=document.createRange(); a.selectNodeContents($("#rap")); s.removeAllRanges(); s.addRange(a); $("#kop").textContent="Metin seçildi, kopyalayabilirsiniz"; } break;
  case "hatirlat": { const [sa,dk]=($("#hsaat").value||"20:30").split(":").map(Number); KOPRU.hatirlat(sa,dk); hatirlatCiz(); break; }
  case "hatirlatma": KOPRU.hatirlatKapat(); hatirlatCiz(); break;
  case "yazdir": yazdirHazirla(); KOPRU?.yazdir ? KOPRU.yazdir(document.querySelector("h1").textContent) : print(); break;
  case "donemsor": $("#donk").innerHTML=`<p>Bu dönemin sonucu saklanır. Anket, oyunlar ve günlük kayıt yeni dönem için baştan toplanır. Emin misiniz?</p><div class="dizi"><button class="b" data-is="donem">Evet, yeni dönem başlat</button><button class="b iki" data-is="vaz">Vazgeç</button></div>`; $("#donk button").focus(); break;
  case "donem": { const c=cocuk(), dd=durum(c); if(!dd.tamam) break; kaydet("d-"+kimlik(),{tur:"donem",cocuk:c.id,no:dn(c),tarih:gunKey(),ozet:donemOzet(dd,degerlendir(c,dd.A,dd.G))}); const {id,...v}=c; kaydet(id,{...v,donem:dn(c)+1}); location.hash="ana"; ciz(); scrollTo(0,0); break; }
  case "kopyala": { const h=$(d.dataset.hedef), m=h.textContent; try { if(KOPRU) KOPRU.kopyala(m); else await navigator.clipboard.writeText(m); $("#kop").textContent="Kopyalandı"; } catch { const s=getSelection(), a=document.createRange(); a.selectNodeContents(h); s.removeAllRanges(); s.addRange(a); $("#kop").textContent="Metin seçildi, kopyalayabilirsiniz"; } break; }
  case "yedek": { const ad=`dikkat-denizi-yedek-${gunKey()}.json`; if(KOPRU){ KOPRU.dosyaKaydet(ad,yedekMetni()); break; } const u=URL.createObjectURL(new Blob([yedekMetni()],{type:"application/json"})), l=document.createElement("a"); l.href=u; l.download=ad; l.click(); setTimeout(()=>URL.revokeObjectURL(u),5000); $("#ysonuc").textContent="Yedek dosyası indirildi."; break; }
} });
addEventListener("hashchange",()=>{ if(aktif){ if(location.hash==="#oyun") return; aktif.iptal?.(); aktif=null; ekranTut(false); } ciz(); });
// Oyun sırasında geri hareketi oturumu silmesin: aynı sayfada kalınır ve "Çık" düğmesi onay ister
addEventListener("popstate",()=>{ if(!aktif||location.hash!=="#oyun") return; try{history.pushState(null,"","#oyun")}catch{} const d=kok.querySelector("[data-is=cik]"); if(d&&!d.dataset.emin) d.click(); });
addEventListener("change",async e=>{ if(e.target.id!=="yedekdosya") return; const f=e.target.files[0]; if(!f) return; let m; try { yedekAc(await f.text()); m="Yedek açıldı. Kaldığınız yerden sürdürebilirsiniz."; } catch(h) { m=h.message==="yer"?"Yedek açılamadı, cihazda yeterli yer yok.":"Bu dosya açılamadı. Dikkat Denizi'nden kaydedilmiş bir yedek dosyası seçin."; } ciz(); const y=$("#ysonuc"); if(y) y.textContent=m; });
baglan();
if("serviceWorker" in navigator && !KOPRU && location.protocol==="https:") navigator.serviceWorker.register("sw.js").catch(()=>{});

}
