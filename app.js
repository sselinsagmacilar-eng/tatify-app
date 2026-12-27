// Tarif satırı: "Ad|Kategori|Emoji|Malzemeler|Yapılış (yaklaşık 2 kişilik)"
const DATA = `
Menemen|Kahvaltı|🍳|Yumurta,Domates,Biber|Biberi yağda kavur. 3 domatesi ekle. Suyunu çekince 3 yumurtayı kır ve karıştır.
Muzlu Pankek|Kahvaltı|🥞|Muz,Yumurta,Un|1 muzu ez, 2 yumurta ve 4 yk unla çırp. Kısık ateşte iki yüzünü pişir.
Yoğurtlu Yulaf|Kahvaltı|🥣|Yoğurt,Yulaf,Muz|1 kase yoğurda 4 yk yulaf kat, muz dilimle. 10 dakika beklet.
Peynirli Omlet|Kahvaltı|🍳|Yumurta,Peynir,Süt|3 yumurtayı 2 yk sütle çırp. Tavaya dök, peynir serp, katlayıp pişir.
Yumurtalı Ekmek|Kahvaltı|🍞|Ekmek,Yumurta,Süt|Yumurta ve sütü çırp. Dilimleri batır, iki yüzünü kızart.
Hellimli Tost|Kahvaltı|🥪|Ekmek,Hellim,Domates|Hellimi hafif kızart, domatesle ekmeğe koy, tostla.
Krep|Kahvaltı|🥞|Un,Süt,Yumurta|1 su b. un, 1,5 su b. süt, 2 yumurtayı çırp. İnce dök, iki yüzünü pişir.
Çılbır|Kahvaltı|🥚|Yumurta,Yoğurt,Sarımsak|Sarımsaklı yoğurdu yay, sirkeli suda pişen yumurtaları üstüne koy.
Patatesli Yumurta|Ana yemek|🍳|Patates,Yumurta|Küp patatesleri yumuşayana kadar kızart, yumurtaları kır, kapağını kapat.
Domatesli Makarna|Ana yemek|🍝|Makarna,Domates,Sarımsak|Sarımsağı kavur, domatesle sos yap, haşlanmış makarnayla karıştır.
Yoğurtlu Makarna|Ana yemek|🍝|Makarna,Yoğurt,Sarımsak|Makarnayı haşla, ılıt, sarımsaklı yoğurtla karıştır.
Peynirli Fırın Makarna|Ana yemek|🧀|Makarna,Süt,Peynir|Haşlanmış makarnaya süt ve peynir ekle. 200°C fırında üstü kızarana kadar pişir.
Mantarlı Makarna|Ana yemek|🍄|Makarna,Mantar,Krema|Mantarı sotele, kremayı ekle, makarnayla karıştır.
Domatesli Pilav|Ana yemek|🍚|Pirinç,Domates,Soğan|Soğanı kavur, domates ve 1 su b. pirinci ekle. 1,5 su b. suyla kısık ateşte pişir.
Sebzeli Pilav|Ana yemek|🍚|Pirinç,Havuç,Bezelye|Havuç ve bezelyeyi kavur, pirinci ve 1,5 katı suyu ekleyip pişir.
Fırında Tavuk Patates|Ana yemek|🍗|Tavuk,Patates,Salça|Yağ ve salçayla harmanla. 200°C'de 45-50 dakika, tavuk tamamen pişene kadar tut.
Tavuk Sote|Ana yemek|🍗|Tavuk,Biber,Domates|Tavuğu yüksek ateşte mühürle, sebzeleri ekle, tamamen pişene kadar sotele.
Kremalı Tavuk|Ana yemek|🍗|Tavuk,Mantar,Krema|Tavuğu pişir, mantar ve kremayı ekle, 10 dakika kaynat.
Tavada Köfte|Ana yemek|🧆|Kıyma,Soğan,Ekmek|Rendelenmiş soğan ve ekmek içiyle yoğur. Ortası tamamen pişene kadar kızart.
Kıymalı Patates|Ana yemek|🥔|Kıyma,Patates,Salça|Kıymayı kavur, salça, patates ve su ekle. Patates yumuşayana kadar pişir.
Ton Balıklı Makarna|Ana yemek|🐟|Makarna,Ton balığı,Mısır|Haşlanmış makarnayı süzülmüş ton balığı ve mısırla karıştır.
Tava Pizzası|Ana yemek|🍕|Lavaş,Domates,Peynir|Lavaşa domates ve peynir koy, kapağı kapalı kısık ateşte pişir.
Yeşil Mercimek Yemeği|Ana yemek|🥘|Yeşil mercimek,Soğan,Salça|Soğan ve salçayı kavur, mercimek ve sıcak suyla yumuşayana kadar pişir.
Nohut Yemeği|Ana yemek|🥘|Nohut,Soğan,Salça|Soğan ve salçayı kavur, haşlanmış nohut ve su ekleyip 20 dakika pişir.
Kabak Mücveri|Ana yemek|🥒|Kabak,Yumurta,Un|Rendelenmiş kabağın suyunu sık, yumurta ve unla karıştır, kaşıkla kızart.
Mercimek Çorbası|Çorba|🍲|Kırmızı mercimek,Soğan,Havuç|1 su b. mercimeği sebzelerle 5 su b. suda haşla, blenderdan geçir.
Domates Çorbası|Çorba|🍅|Domates,Un,Süt|Unu yağda kavur, rendelenmiş domates ve su ekle, kaynayınca süt kat.
Yayla Çorbası|Çorba|🍲|Yoğurt,Pirinç,Yumurta|Pirinci haşla. Yoğurt ve yumurta sarısını sıcak suyla ılıtıp ekle, karıştırarak kaynat.
Sebze Çorbası|Çorba|🥕|Patates,Havuç,Kabak|Sebzeleri doğra, suda yumuşat, istersen blenderdan geçir.
Mantar Çorbası|Çorba|🍄|Mantar,Un,Süt|Mantarı kavur, un ekle, süt ve suyla karıştırarak pişir.
Çoban Salata|Salata|🥗|Domates,Salatalık,Soğan|Küçük doğra, zeytinyağı ve limonla karıştır.
Ton Balıklı Salata|Salata|🥗|Ton balığı,Marul,Mısır|Marulu doğra, ton balığı ve mısırı ekle, limon sık.
Patates Salatası|Salata|🥔|Patates,Maydanoz,Soğan|Haşlanmış patatesi doğra, soğan, maydanoz, yağ ve limonla karıştır.
Yoğurtlu Havuç|Salata|🥕|Havuç,Yoğurt,Sarımsak|Rendelenmiş havucu yağda yumuşat, soğutup sarımsaklı yoğurtla karıştır.
Nohut Salatası|Salata|🥗|Nohut,Salatalık,Domates|Haşlanmış nohudu doğranmış sebzeler, yağ ve limonla karıştır.
Sütlaç|Tatlı|🍮|Süt,Pirinç,Şeker|Yarım su b. pirinci haşla, 1 L süt ve 1 su b. şekerle koyulaşana kadar pişir.
İrmik Helvası|Tatlı|🍯|İrmik,Süt,Şeker|İrmiği tereyağında kavur, sıcak şekerli sütü dikkatle ekle, demlendir.
Mozaik Pasta|Tatlı|🍫|Bisküvi,Süt,Kakao|Süt, kakao, şeker ve tereyağını ısıt, kırık bisküviyle karıştır, 4 saat soğut.
Muzlu Puding|Tatlı|🍌|Muz,Süt,Bisküvi|Süt, un ve şekerle muhallebi pişir, bisküvi ve muzla kat kat diz, soğut.
Fırında Elma|Tatlı|🍎|Elma,Tarçın,Ceviz|Elmanın içini oy, ceviz ve tarçın doldur, 180°C'de 30 dakika pişir.
Yumurtalı Kaşarlı Tost|Kahvaltı|🥪|Ekmek,Yumurta,Kaşar|Yumurtayı pişir, kaşarla ekmeğe koyup tostla.
Kaşarlı Yumurta Dürüm|Kahvaltı|🌯|Lavaş,Yumurta,Kaşar|2 yumurtayı tavaya dök, lavaşı üstüne kapat, çevir, kaşar serpip sar.
Sucuklu Kaşarlı Dürüm|Kahvaltı|🌯|Lavaş,Sucuk,Kaşar|Sucuğu pişir, kaşarla lavaşa sar, tavada kızart.
Mini Kahvaltı Pizzası|Kahvaltı|🍕|Ekmek,Domates,Kaşar|Dilimlere domates ve kaşar koy, tavada kapağı kapalı pişir.
Avokadolu Yumurtalı Tost|Kahvaltı|🥑|Ekmek,Avokado,Yumurta|Ekmeği kızart, ezilmiş avokado ve çırpılmış yumurta koy.
Yumurtalı Patates Kapları|Kahvaltı|🧁|Patates,Yumurta,Kaşar|Muffin kabına rende patates bastır, 200°C'de 15 dakika pişir, yumurta ve kaşar ekleyip yumurta katılaşana kadar pişir.
Patatesli Omlet|Kahvaltı|🍳|Patates,Yumurta,Kaşar|Küp patatesi kızart, 4 yumurtayı dök, kaşar serpip kapalı pişir.
Peynirli Sigara Böreği|Kahvaltı|🥟|Yufka,Peynir,Maydanoz|Üçgen yufkaya harcı koy, sar, ucunu suyla yapıştır ve kızart.
Sucuklu Kaşarlı Lavaş Gözleme|Kahvaltı|🫓|Lavaş,Sucuk,Kaşar|Lavaşın yarısına harcı koy, katla, iki yüzünü tavada kızart.
Sarımsaklı Otlu Çıtır Ekmek|Kahvaltı|🥖|Ekmek,Sarımsak,Maydanoz|Dilimlere sarımsaklı, maydanozlu tereyağı sür, fırında kızart.
Kaşarlı Patates Topları|Ana yemek|🧆|Patates,Kaşar,Un|Patates püresini unla yoğur, ortasına kaşar koy, yuvarlayıp kızart.
Çıtır Tavuk Dürüm|Ana yemek|🌯|Lavaş,Tavuk,Marul|İnce tavuğu tamamen pişir, marulla lavaşa sar, tavada kızart.
Patates Mücveri|Ana yemek|🥔|Patates,Yumurta,Un|Rende patatesin suyunu sık, yumurta ve unla karıştır, tavada pişir.
Tavuklu Mantarlı Makarna|Ana yemek|🍝|Makarna,Tavuk,Mantar,Krema|Tavuğu tamamen pişir, mantar, krema, makarna ve sıcak su ekleyip tek tavada pişir.
Ballı Hardallı Tavuk|Ana yemek|🍗|Tavuk,Patates,Bal,Hardal|Bal, hardal ve yağla harmanla. 200°C'de 45-50 dakika, tavuk tamamen pişene kadar tut.
Kıymalı Patates Çanağı|Ana yemek|🥔|Patates,Kıyma,Kaşar|Pişmiş patatesin içini oy, kavrulmuş kıymayla doldur, kaşarla fırınla.
Kıymalı Bazlama Tost|Ana yemek|🥪|Bazlama,Kıyma,Kaşar|Kıymayı tamamen pişir, kaşarla bazlamaya koy, tavada bastır.
Yalancı Tiramisu|Tatlı|🍰|Bisküvi,Labne,Kahve|Bisküviyi kahveye batır, pudra şekerli labneyle kat kat diz, soğut.
Çikolatalı Milföy Lokmaları|Tatlı|🥐|Milföy,Çikolata|Kare milföye çikolata koyup kapat, 200°C'de kızarana kadar pişir.
Bardakta Çilekli Cheesecake|Tatlı|🍓|Bisküvi,Labne,Krema,Çilek|Kırık bisküvi, şekerli labne-krema ve çileği bardağa kat kat diz.
Kâsede Sufle|Tatlı|🍫|Çikolata,Yumurta,Un|Eritilmiş çikolata ve tereyağını yumurta, şeker, unla çırp. Mikrodalgada yumurta pişene kadar 1-2 dakika tut.
Çikolata Mus|Tatlı|🍮|Çikolata,Krema|Sıcak kremanın yarısında çikolatayı erit, kalanını çırpıp ekle, soğut. Üstüne bisküvi serpebilirsin.
Buzlu Vanilyalı Kahve|İçecek|🧋|Kahve,Süt,Vanilya|Şeker, su ve vanilyayla şurup yap, soğut. Buz, kahve ve sütle karıştır.
Sucuklu Yumurta|Kahvaltı|🍳|Sucuk,Yumurta|Sucuğu çevir, yumurtaları kır.
Ispanaklı Yumurta|Kahvaltı|🥣|Ispanak,Yumurta,Soğan|Soğan ve ıspanağı kavur, yumurtayı kırıp pişir.
Lor Peynirli Tost|Kahvaltı|🥪|Ekmek,Lor peyniri,Maydanoz|Karışımı ekmeğe koyup tostla.
Fıstık Ezmeli Muzlu Ekmek|Kahvaltı|🍌|Ekmek,Fıstık ezmesi,Muz|Ekmeğe sür, muz dizip servis et.
Elmalı Yulaf Lapası|Kahvaltı|🥣|Yulaf,Süt,Elma|Yulafı sütte pişir, rende elma ekle.
Bulgur Pilavı|Ana yemek|🍚|Bulgur,Domates,Soğan|Soğanı kavur, domates, bulgur ve 2 katı suyu ekleyip pişir.
Peynirli Erişte|Ana yemek|🍜|Erişte,Peynir,Tereyağı|Erişteyi haşla, tereyağı ve peynirle karıştır.
Kuru Fasulye|Ana yemek|🫘|Kuru fasulye,Soğan,Salça|Fasulyeyi bir gece ıslat, haşlama suyunu dök, iyice yumuşayana kadar soğan ve salçayla pişir.
Kıymalı Ispanak|Ana yemek|🥬|Ispanak,Kıyma,Soğan|Kıymayı tamamen pişir, soğan ve ıspanağı ekle.
Patlıcan Oturtma|Ana yemek|🍆|Patlıcan,Kıyma,Domates|Patlıcanı kızart, pişmiş kıyma ve domatesle fırınla.
Zeytinyağlı Biber Dolması|Ana yemek|🫑|Biber,Pirinç,Soğan|Pirinçli içi doldur, az suyla kısık ateşte pişir.
Zeytinyağlı Pırasa|Ana yemek|🥬|Pırasa,Havuç,Pirinç|Sebzeleri yağda çevir, pirinç ve su ekleyip pişir.
Zeytinyağlı Taze Fasulye|Ana yemek|🫛|Taze fasulye,Domates,Soğan|Malzemeleri az suyla yumuşayana kadar pişir.
Fırında Somon|Ana yemek|🐟|Somon,Patates,Limon|Patatesi 20 dakika fırınla, somonu ekleyip içi 63°C olana kadar pişir.
Karidesli Makarna|Ana yemek|🦐|Makarna,Karides,Sarımsak|Karidesi pembeleşip pişene kadar sotele, makarnaya kat.
Kumpir|Ana yemek|🥔|Patates,Kaşar,Mısır|Patatesi fırınla, içini kaşarla ez, mısır ekle.
Tarhana Çorbası|Çorba|🍲|Tarhana,Salça,Tereyağı|Tarhanayı suda çöz, salçalı yağla karıştırarak kaynat.
Şehriye Çorbası|Çorba|🍜|Şehriye,Domates,Tereyağı|Domatesi kavur, su ve şehriye ekle.
Brokoli Çorbası|Çorba|🥦|Brokoli,Patates,Süt|Sebzeleri haşla, sütle blenderdan geçir.
Balkabağı Çorbası|Çorba|🎃|Balkabağı,Soğan,Krema|Haşla, ezip krema ekle.
Mercimek Salatası|Salata|🥗|Yeşil mercimek,Domates,Maydanoz|Haşlanmış mercimeği sebze, yağ ve limonla karıştır.
Bulgur Salatası|Salata|🥗|Bulgur,Salatalık,Maydanoz|Sıcak suyla şişen bulguru sebzelerle karıştır.
Lahana Havuç Salatası|Salata|🥬|Lahana,Havuç,Limon|İnce doğra, limon ve yağla ov.
Cacık|Salata|🥒|Yoğurt,Salatalık,Sarımsak|Rendele, karıştır, soğuk servis et.
Fırınsız Muhallebi|Tatlı|🍚|Süt,Un,Şeker|Karıştırarak koyulaşana kadar pişir.
Yulaflı Muzlu Kurabiye|Tatlı|🍪|Yulaf,Muz,Çikolata|Ezip şekil ver, 180°C'de 15 dakika pişir.
Tahinli Muz|Tatlı|🍯|Muz,Tahin,Bal|Muzu dilimle, tahin ve bal gezdir.
Kabak Tatlısı|Tatlı|🎃|Balkabağı,Şeker,Ceviz|Şekerle beklet, yumuşayana kadar pişir, ceviz serp.
Muzlu Dondurma|Tatlı|🍨|Muz,Süt,Kakao|Donmuş muzu süt ve kakaoyla blenderdan geçir.
Ayran|İçecek|🥛|Yoğurt,Su,Tuz|Çırpıp soğuk servis et.
Ev Limonatası|İçecek|🍋|Limon,Şeker,Su|Limon kabuğunu şekerle ov, su ve limon suyu ekle.
Muzlu Süt|İçecek|🥤|Muz,Süt,Tarçın|Blenderdan geçir.
Çilekli Smoothie|İçecek|🍓|Çilek,Yoğurt,Bal|Blenderdan geçir.
Sıcak Çikolata|İçecek|🍫|Süt,Kakao,Şeker|Karıştırarak ısıt.`;

const recipes = DATA.trim().split("\n").map(line => {
  const [name, cat, emoji, ing, steps] = line.split("|");
  return { name, cat, emoji, ingredients: ing.split(","), steps };
});

const $ = id => document.getElementById(id);
const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const dayNo = Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);

document.head.insertAdjacentHTML("beforeend", `<style>
details.food-card summary{cursor:pointer;font-weight:bold}
details.food-card p{line-height:1.5}
.chips{display:flex;flex-wrap:wrap;gap:8px}
.chips button{background:#f3e2d3;color:#4b2417;border:0;border-radius:12px;padding:10px 14px}
.chips button.on{background:#4b2417;color:#fff}
</style>`);

// Alerjenler: malzeme ve yapılış metninden bulunur
const ALLERGENS = {
  "Süt": /süt|dondurma|kefir|yoğurt|yoğurd|peynir|hellim|ayran|tarhana|kaşar|krema|labne|tereyağ|çikolata/,
  "Yumurta": /yumurta/,
  "Gluten": /(^|[^a-zçğıöşü])(un|unu|unla|unlu)([^a-zçğıöşü]|$)|makarna|bulgur|erişte|şehriye|tarhana|ekme[kğ]|lavaş|yufka|milföy|bazlama|bisküvi|irmik|yulaf|güllaç|kadayıf|(^|[^a-zçğıöşü])buğday|soya sosu|kuskus|simit|noodle|tortilla|kefirli ekmek/,
  "Balık": /ton balığı|somon|levrek|hamsi|palamut|çupra/,
  "Kereviz": /kereviz/,
  "Kabuklu deniz ürünü": /karides|kalamar|midye|ahtapot/,
  "Susam": /tahin|humus|susam/,
  "Yer fıstığı": /fıstık ezmesi/,
  "Kuruyemiş": /ceviz|badem|fındık|antep fıstığı/,
  "Soya": /soya|tofu/,
  "Hardal": /hardal/
};
const CHECK = /köri|humus|soya|tofu|sütü|tarhana|erişte|tahin|fıstık|sucuk|bisküvi|çikolata|salça|hardal|lavaş|bazlama|yufka|milföy|ekme[kğ]|ton balığı|vanilya/;
function allergens(r) {
  const text = (r.name + " " + r.ingredients.join(" ") + " " + r.steps).toLocaleLowerCase("tr").replace(/(soya|badem|yulaf) (süt|yoğur)[a-zçğıöşü]*/g, "$1 içeceği");
  const found = Object.keys(ALLERGENS).filter(a => ALLERGENS[a].test(text));
  return `<p><b>⚠️ Alerjenler:</b> ${found.join(", ") || "Listelenen malzemelerde yaygın alerjen görünmüyor"}</p>` +
    (CHECK.test(text) ? "<p><small>Hazır ürünlerin etiketini kontrol et; gizli veya eser miktarda alerjen olabilir.</small></p>" : "");
}

function card(r, extra = "") {
  return `<details class="food-card"><summary>${r.emoji} ${r.name}</summary>
    <p><b>Malzemeler:</b> ${r.ingredients.join(", ")}</p><p>${r.steps}</p>${allergens(r)}${extra}</details>`;
}

function showPage(id) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  $(id).classList.add("active");
  window.scrollTo(0, 0);
}

// Ne Pişirsem?
const allIngredients = [...new Set(recipes.flatMap(r => r.ingredients))].sort((a, b) => a.localeCompare(b, "tr"));
$("ingredient-list").innerHTML = allIngredients.map(i => `<label><input type="checkbox" value="${i}"> ${i}</label>`).join("");

function findRecipes() {
  const have = [...document.querySelectorAll("#ingredient-list input:checked")].map(i => i.value);
  const found = recipes
    .map(r => ({ r, missing: r.ingredients.filter(i => !have.includes(i)) }))
    .filter(x => x.missing.length < x.r.ingredients.length)
    .sort((a, b) => a.missing.length - b.missing.length);
  $("ingredient-results").innerHTML = found.length
    ? `<h3>${found.length} tarif bulundu</h3>` + found.map(x => card(x.r,
        `<p>${x.missing.length ? "Eksik: " + x.missing.join(", ") : "✅ Tüm ana malzemeler sende"}</p>`)).join("")
    : "<p>En az bir malzeme seç.</p>";
}

// Tarifler: arama ve kategori
let category = "Tümü";
$("recipe-list").insertAdjacentHTML("beforebegin",
  `<input id="search" placeholder="Tarif veya malzeme ara"><div class="chips" id="chips"></div>`);

function renderRecipes() {
  const q = $("search").value.toLocaleLowerCase("tr");
  const list = recipes.filter(r => (category === "Tümü" || r.cat === category) &&
    (r.name + " " + r.ingredients.join(" ")).toLocaleLowerCase("tr").includes(q));
  $("chips").innerHTML = ["Tümü", "Kahvaltı", "Ana yemek", "Çorba", "Salata", "Tatlı", "İçecek", "Diyet", "Vegan"]
    .map(c => `<button class="${c === category ? "on" : ""}" onclick="category='${c}';renderRecipes()">${c}</button>`).join("");
  $("recipe-list").innerHTML = list.length ? list.map(r => card(r)).join("") : "<p>Tarif bulunamadı. Başka bir kelime dene.</p>";
}
$("search").addEventListener("input", renderRecipes);
renderRecipes();

// Günlük menü: her gün değişir
const pick = (cat, shift = 0) => { const l = recipes.filter(r => r.cat === cat); return l[(dayNo + shift) % l.length]; };
$("menu").querySelectorAll(".food-card").forEach(e => e.remove());
$("menu").querySelector(".note").outerHTML =
  [["Kahvaltı", pick("Kahvaltı")], ["Öğle", pick("Çorba")], ["Akşam", pick("Ana yemek")], ["Tatlı", pick("Tatlı")]]
    .map(([meal, r]) => `<h3>${meal}</h3>${card(r)}`).join("");

// Mutfağım, alışveriş listesi ve favoriler telefonda saklanır
const load = key => { try { return JSON.parse(localStorage.getItem(key)) || []; } catch (e) { return []; } };
const save = (key, v) => { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) {} };
let pantry = load("tatify-pantry").map(p => typeof p === "string" ? { n: p, d: "" } : p);
let shop = load("tatify-shop"), favs = load("tatify-favs");
$("pantry-input").insertAdjacentHTML("afterend", `<label>Son tüketim tarihi (isteğe bağlı)<input id="pantry-date" type="date"></label>`);

function status(d) {
  if (!d) return "";
  const left = Math.floor(Date.parse(d) / 86400000) - dayNo;
  if (left < 0) return "⛔ Tarihi geçti, tüketme";
  if (left === 0) return "⚠️ Bugün tüket";
  return left <= 2 ? `⚠️ ${left} gün kaldı` : `${left} gün kaldı`;
}
function renderPantry() {
  pantry.sort((a, b) => (a.d || "9999").localeCompare(b.d || "9999"));
  $("pantry-list").innerHTML = pantry.map((p, i) =>
    `<div class="food-card">🧊 ${esc(p.n)} <small>${status(p.d)}</small> <button class="back" onclick="removePantry(${i})">Sil</button></div>`).join("");
  save("tatify-pantry", pantry);
}
function addPantry() {
  const n = $("pantry-input").value.trim();
  if (!n) return;
  pantry.push({ n, d: $("pantry-date").value });
  $("pantry-input").value = $("pantry-date").value = "";
  renderPantry();
}
function removePantry(i) { pantry.splice(i, 1); renderPantry(); }
renderPantry();

// Gıda güvenliği
const safety = [
  "Yemekten önce ve çiğ ete dokunduktan sonra ellerini en az 20 saniye sabunla yıka.",
  "Çiğ et ve tavuk için ayrı kesme tahtası ve bıçak kullan. Çiğ tavuğu yıkama, bakteri sıçratır.",
  "Tavuk içte en az 74°C, kıyma en az 71°C olmalı. Buzdolabı 4°C veya altı, dondurucu -18°C olmalı.",
  "Eti buzdolabında, soğuk suda veya mikrodalgada çözdür, tezgâhta değil. Son iki yöntemden sonra hemen pişir.",
  "HACCP: tehlike analizi, kritik kontrol noktaları, kritik limitler, izleme, düzeltici işlem, doğrulama ve kayıt.",
  "Artan yemeği 2 saat içinde buzdolabına koy, 3-4 gün içinde tüket. Pilavı 1 gün içinde tüket."
];
document.querySelectorAll("#safety .food-card").forEach((e, i) => {
  e.outerHTML = `<details class="food-card"><summary>${e.textContent}</summary><p>${safety[i]}</p></details>`;
});

// Bilgi kartları: her gün biri, düğmeyle sonraki
const facts = [
  [$("question").textContent, $("answer").textContent],
  ["Çiğ tavuk yıkanmalı mı?", "Hayır. Yıkamak bakterileri lavaboya ve tezgâha sıçratır. Pişirme onları yok eder."],
  ["Yemeğin piştiğini renginden anlayabilir misin?", "Her zaman değil. En güvenilir yol gıda termometresidir."],
  ["Buzdolabı kaç derece olmalı?", "4°C veya daha düşük."],
  ["Yeşillenmiş patates yenir mi?", "Yeşillenme solanin artışına işaret edebilir. Çok yeşil veya filizli patatesi at."],
  ["Küflenen yumuşak peynirin küflü yeri kesilip yenir mi?", "Hayır. Taze ve yumuşak peynirlerde küf içeri yayılabilir, tamamını at."]
];
let fact = dayNo % facts.length;
function renderFact() {
  $("question").textContent = facts[fact][0];
  $("answer").textContent = facts[fact][1];
  $("answer").classList.add("hidden");
}
function toggleAnswer() { $("answer").classList.toggle("hidden"); }
document.querySelector(".flashcard").insertAdjacentHTML("afterend",
  `<button class="main-button" onclick="fact=(fact+1)%facts.length;renderFact()">Sonraki kart</button>`);
renderFact();

$("safety").querySelector(".note").insertAdjacentHTML("beforebegin",
  `<details class="food-card"><summary>⚠️ Alerjenler</summary><p>Yaygın alerjenler: gluten, süt, yumurta, balık, kabuklu deniz ürünleri, yer fıstığı, sert kabuklu yemişler, soya, susam, hardal, kereviz. Alerjin varsa her ürünün etiketini oku ve çapraz bulaşmaya dikkat et. Tariflerdeki uyarılar tıbbi güvence değildir.</p></details>`);

// Ayrıntılı güvenlik rehberi (kaynak: FoodSafety.gov, USDA; pilav: Food Standards Scotland)
const GUIDE = {
"❄️ Dondurma ve çözdürme": [
["Buzluktan çıkan ürün tekrar dondurulur mu?","Et ve tavuk buzdolabında çözdürüldüyse evet, kalite biraz düşebilir. Soğuk suda veya mikrodalgada çözüldüyse önce pişir. Tezgâhta uzun süre kaldıysa at."],
["Nasıl çözdürülür?","Buzdolabında (altına kap koy), sızdırmaz poşette soğuk suda (30 dakikada bir suyu değiştir) veya mikrodalgada."],
["Dondurucudaki yemek bozulur mu?","-18°C'de kesintisiz kalan gıda güvenli kalır; süre sınırı lezzet ve kalite içindir."]],
"🔥 Pişirme ve ısıtma": [
["Isıtılan pilav tekrar ısıtılır mı?","Hayır, yalnızca bir kez ısıt. Piştikten sonra 1 saat içinde buzdolabına koy, 24 saat içinde tüket."],
["İç sıcaklıklar kaç olmalı?","Tavuk 74°C, kıyma 71°C, bütün kırmızı et 63°C ve 3 dakika dinlenme, balık 63°C."],
["Artan yemek nasıl ısıtılır?","Her yeri 74°C olmalı. Çorba ve sulu yemeği kaynat, karıştır."]],
"🧊 Buzdolabında saklama": [
["Çiğ tavuk, kıyma ve balık","1-2 gün. En alt rafta, sızdırmayan kapta."],
["Çiğ kırmızı et (parça)","3-5 gün."],
["Pişmiş yemek ve çorba","3-4 gün (pilav hariç: 1 gün)."],
["Yumurta","Kabuklu çiğ 3-5 hafta, katı haşlanmış 1 hafta."],
["Süt, yoğurt, peynir","Ambalajdaki tarih ve açıldıktan sonraki süreye uy."],
["Koku ve görünüş yeterli mi?","Hayır. Zararlı bakteriler koku veya tat değiştirmeyebilir."]],
"🔪 Çapraz bulaşma": [
["Alışverişte","Çiğ et ve tavuğu ayrı poşete koy, en son al."],
["Mutfakta","Çiğ etin değdiği tahta, bıçak ve tezgâhı sıcak sabunlu suyla yıka; pişmiş yemeği çiğ etin tabağına koyma."],
["Buzdolabı düzeni","Üstte hazır yiyecekler, en altta çiğ et, tavuk ve balık."]],
"📋 Evde HACCP": [
["Tehlike nerede?","Örnek tavuk: çiğ üründeki bakteri ve bulaşma."],
["Kritik nokta ve limit","Pişirme: içte en az 74°C. Saklama: 4°C veya altı."],
["İzle ve düzelt","Termometreyle ölç. Sıcaklık düşükse pişirmeye devam et. 2 saatten uzun dışarıda kalan bozulabilir yemeği at (32°C üstünde 1 saat)."]]
};
$("safety").querySelectorAll("details").forEach(e => { if (!e.textContent.includes("Alerjen")) e.remove(); });
$("safety").querySelector(".note").insertAdjacentHTML("beforebegin",
  Object.entries(GUIDE).map(([title, list]) => `<h3>${title}</h3>` +
    list.map(([q, a]) => `<details class="food-card"><summary>${q}</summary><p>${a}</p></details>`).join("")).join(""));
$("safety").querySelector(".note").textContent = "Kaynaklar: FoodSafety.gov, USDA, Food Standards Scotland. Yayın öncesi yerel rehberlerle ve bir uzmanla kontrol et.";
facts.push(...GUIDE["❄️ Dondurma ve çözdürme"], ...GUIDE["🔥 Pişirme ve ısıtma"]);

// Listede olmayan malzeme veya yemek
$("ingredient-list").insertAdjacentHTML("beforebegin", `<input id="own" placeholder="Listede olmayan malzeme (örn. enginar)">`);
function webLink(q) {
  return `<a href="https://www.google.com/search?q=${encodeURIComponent(q + " tarifi")}" target="_blank" rel="noopener">"${esc(q)}" tarifini internette ara</a>`;
}
const findListed = findRecipes;
findRecipes = function () {
  const own = $("own").value.trim(), low = own.toLocaleLowerCase("tr");
  findListed();
  if (!own) return;
  const hits = recipes.filter(r => r.ingredients.join(" ").toLocaleLowerCase("tr").includes(low));
  const checked = document.querySelector("#ingredient-list input:checked");
  if (!checked) $("ingredient-results").innerHTML = "";
  $("ingredient-results").insertAdjacentHTML("afterbegin",
    hits.map(r => card(r)).join("") + `<p>${webLink(own)}</p>`);
};
$("search").addEventListener("input", () => {
  const q = $("search").value.trim();
  if (q) $("recipe-list").insertAdjacentHTML("beforeend", `<p>${webLink(q)}</p>`);
});


// Alışveriş listesi
document.querySelector("main").insertAdjacentHTML("beforeend", `<section id="shop" class="page">
  <button class="back" onclick="showPage('home')">← Ana sayfa</button>
  <h2>Alışveriş listem 🛒</h2>
  <input id="shop-input" placeholder="Ürün yaz"><button class="main-button" onclick="addShopItem()">Listeye ekle</button>
  <div id="shop-list"></div></section>`);
document.querySelector(".menu-grid").insertAdjacentHTML("beforeend",
  `<button class="menu-card" onclick="showPage('shop')"><span>🛒</span><b>Alışveriş</b><small>Listeni gör</small></button>`);
document.querySelector(".bottom-nav").insertAdjacentHTML("beforeend",
  `<button onclick="showPage('shop')">🛒<small>Alışveriş</small></button>`);
function addShopItem() {
  const x = $("shop-input").value.trim();
  if (!x) return;
  shop.push(x);
  $("shop-input").value = "";
  renderShop();
}
function renderShop() {
  $("shop-list").innerHTML = shop.length ? shop.map((x, i) =>
    `<div class="food-card">${esc(x)} <button class="back" onclick="shop.splice(${i},1);renderShop()">Aldım</button></div>`).join("")
    : "<p>Bir tarifi açıp “Alışverişe ekle” düğmesine bas.</p>";
  save("tatify-shop", shop);
}
renderShop();

// Favoriler (kalp düğmesindeki profil sayfasında)
$("profile").insertAdjacentHTML("beforeend", `<h3>Favori tariflerim</h3><div id="fav-list"></div>`);
const plainCard = card;
card = (r, extra = "") => plainCard(r, extra +
  `<div class="chips"><button onclick="toggleFav(${recipes.indexOf(r)}, this)">${favs.includes(r.name) ? "♥ Favoride" : "♡ Favorile"}</button>
  <button onclick="addShop(${recipes.indexOf(r)}, this)">Alışverişe ekle</button></div>`);
function renderFavs() {
  const list = recipes.filter(r => favs.includes(r.name));
  $("fav-list").innerHTML = list.length ? list.map(r => card(r)).join("") : "<p>Henüz favorin yok.</p>";
}
function toggleFav(i, button) {
  const name = recipes[i].name;
  favs = favs.includes(name) ? favs.filter(x => x !== name) : [...favs, name];
  save("tatify-favs", favs);
  button.textContent = favs.includes(name) ? "♥ Favoride" : "♡ Favorile";
  renderFavs();
}
function addShop(i, button) {
  const have = pantry.filter(p => !status(p.d).startsWith("⛔")).map(p => p.n.toLocaleLowerCase("tr"));
  recipes[i].ingredients.forEach(x => {
    if (!have.includes(x.toLocaleLowerCase("tr")) && !shop.includes(x)) shop.push(x);
  });
  button.textContent = "Alışveriş listesi güncellendi ✓";
  renderShop();
}
renderFavs();
renderRecipes();
const oldMenu = $("menu").querySelectorAll("details");
oldMenu.forEach(e => {
  const r = recipes.find(x => e.querySelector("summary").textContent.includes(x.name));
  if (r) e.outerHTML = card(r);
});

// Yapay zekâ: cevap aynı sayfada görünür (Cloudflare Workers AI, ücretsiz kota)
const AI_URL = "https://tatify-ai.s-selinsagmacilar.workers.dev"; // Cloudflare Worker adresi
$("ingredients").querySelector(".back").insertAdjacentHTML("afterend", `
  <div class="flashcard">
    <h3>Tatify'ye sor</h3>
    <input id="ai-question" maxlength="300" placeholder="Örn. enginar ve yoğurtla ne yaparım?">
    <button class="main-button" id="ai-button" onclick="askAI()">Sor</button>
    <p id="ai-answer" style="white-space:pre-wrap"></p>
    <small>Yapay zekâ hata yapabilir. Alerjen ve pişirme bilgilerini kontrol et.</small>
  </div>`);
async function askAI() {
  const question = $("ai-question").value.trim(), out = $("ai-answer"), button = $("ai-button");
  if (!question) { out.textContent = "Önce sorunu yaz."; return; }
  if (!AI_URL) { out.textContent = "Yapay zekâ henüz bağlanmadı."; return; }
  button.disabled = true;
  out.textContent = "Hazırlanıyor...";
  try {
    const res = await fetch(AI_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question }) });
    const data = await res.json();
    out.textContent = data.text || data.error;
  } catch (e) {
    out.textContent = "Bağlantı kurulamadı. İnternetini ve Worker adresini kontrol et.";
  }
  button.disabled = false;
}

// Logo: üst başlık, sekme simgesi ve telefon ana ekran simgesi
document.querySelector(".brand-logo").innerHTML = `<img src="logo.png" alt="Tatify logosu" style="width:100%;height:100%;border-radius:50%">`;
document.querySelector(".brand-logo").style.cssText = "width:72px;height:72px;background:none";
document.head.insertAdjacentHTML("beforeend", `<link rel="icon" href="logo.png"><link rel="apple-touch-icon" href="logo.png">`);

// === Diyet ve Vegan menüler ===
const extraStart = recipes.length;
[["Meyveli Yoğurt Kasesi","Diyet","🥣","Yoğurt,Yulaf,Çilek","1 kase yoğurt + 3 yk yulaf + 1 avuç meyve. 10 dk beklet."],["Sebzeli Omlet","Diyet","🍳","Yumurta,Ispanak,Mantar","Mantar ve ıspanağı 1 tk yağda sotele, 2 yumurtayı dök, kapalı pişir."],["Lorlu Tam Buğday Tost","Diyet","🥪","Ekmek,Lor peyniri,Domates","2 dilim tam buğday ekmeğine 3 yk lor ve domates koy, tostla."],["Haşlanmış Yumurta Tabağı","Diyet","🥚","Yumurta,Salatalık,Domates","2 yumurtayı 10 dk haşla, bol söğüşle servis et."],["Izgara Tavuklu Salata","Diyet","🥗","Tavuk,Marul,Salatalık","150 g tavuğu tamamen pişene kadar ızgara yap, yeşillik, 1 tk zeytinyağı ve limonla karıştır."],["Yoğurtlu Nohut Kasesi","Diyet","🥙","Nohut,Yoğurt,Maydanoz","1 su b. haşlanmış nohudu yoğurt, maydanoz ve pul biberle karıştır."],["Ton Balıklı Yeşil Salata","Diyet","🐟","Ton balığı,Marul,Limon","Süzülmüş ton balığını yeşillik ve limonla karıştır."],["Sebzeli Mercimek Kasesi","Diyet","🥘","Yeşil mercimek,Havuç,Kabak","Yarım su b. mercimeği haşla, sotelenmiş sebzeyle karıştır."],["Fırında Levrek ve Sebze","Diyet","🐟","Levrek,Kabak,Limon","Sebzeyle tepsiye diz, 200°C'de balık içte 63°C olana kadar (yaklaşık 20-25 dk) pişir."],["Fırında Sebzeli Tavuk","Diyet","🍗","Tavuk,Brokoli,Havuç","1 yk zeytinyağıyla harmanla, 200°C'de tavuk 74°C olana kadar pişir."],["Fırında Hindi Köfte","Diyet","🧆","Hindi kıyma,Soğan,Yulaf","Yoğur, şekil ver, 200°C'de içte 74°C olana kadar pişir."],["Yoğurtlu Kabak Yemeği","Diyet","🍲","Kabak,Yoğurt,Dereotu","Kabağı az yağda pişir, soğutup yoğurt ve dereotuyla karıştır."],["Tarçınlı Elma ve Badem","Diyet","🍎","Elma,Badem,Tarçın","1 elmayı dilimle, 8-10 badem ve tarçınla ye."],["Yoğurtlu Salatalık Kasesi","Diyet","🥒","Yoğurt,Salatalık,Nane","Doğra, karıştır, soğuk ye."],["Muzlu Yulaf Kavanozu","Vegan","🥣","Yulaf,Soya sütü,Muz","4 yk yulaf + 1 su b. kalsiyum ilaveli soya sütü. Buzdolabında gece beklet, muz ekle."],["Avokadolu Nohutlu Ekmek","Vegan","🥑","Ekmek,Avokado,Nohut","Nohudu avokadoyla ez, limonla tatlandırıp ekmeğe sür."],["Tofu Çırpması","Vegan","🍳","Tofu,Domates,Ispanak","Sert tofuyu ufala, zerdeçalla sotele, sebzeleri ekle."],["Vegan Muzlu Pankek","Vegan","🥞","Muz,Yulaf,Badem sütü","Blenderdan geçir, yağlanmış tavada kısık ateşte iki yüzünü pişir."],["Humuslu Sebze Dürüm","Vegan","🥙","Lavaş,Humus,Havuç","Humusu sür, havuç ve yeşillik koyup sar."],["Kinoalı Nohut Salatası","Vegan","🥗","Kinoa,Nohut,Salatalık","Kinoayı yıka, 15 dk haşla, soğut; limon ve zeytinyağıyla karıştır."],["Fasulyeli Meksika Kasesi","Vegan","🌯","Kuru fasulye,Pirinç,Mısır","Haşlanmış fasulye, pilav ve mısırı domates ve kimyonla birleştir."],["Sebzeli Mercimek Güveç","Vegan","🍲","Yeşil mercimek,Patates,Domates","Soğanla kavur, sıcak su ekle, yumuşayana kadar pişir."],["Mercimek Soslu Makarna","Vegan","🍝","Makarna,Kırmızı mercimek,Domates","Mercimeği domatesle yumuşayana kadar pişir, makarnaya sos yap."],["Nohutlu Sebze Köri","Vegan","🍛","Nohut,Patates,Köri","Sebzeyi kavur, köri, nohut ve su ekleyip 25 dk pişir."],["Soya Soslu Tofu Sote","Vegan","🥦","Tofu,Brokoli,Soya sosu","Tofuyu kızart, brokoli ve soya sosunu ekle."],["Fırın Patates ve Humus","Vegan","🥔","Patates,Humus,Maydanoz","Patatesi 200°C'de yumuşayana kadar pişir, humusla doldur."],["Kakaolu Muz Dondurması","Vegan","🍫","Muz,Kakao,Badem sütü","Donmuş muzu kakao ve az badem sütüyle blenderdan geçir."],["Cevizli Hurma Topları","Vegan","🌰","Hurma,Ceviz,Kakao","Çekirdeksiz hurma ve cevizi robottan geçir, yuvarla, soğut."]].forEach(([name, cat, emoji, ing, steps]) => recipes.push({ name, cat, emoji, ingredients: ing.split(","), steps }));
const PLANS = {
  diet: { title: "Diyet Menü 🥗", cat: "Diyet", days: [[0,4,9,12],[1,5,8,13],[2,6,10,12],[3,7,11,13],[0,5,9,12],[1,4,8,13],[2,7,10,12]],
    note: "Dengeli ve hafif öğün örneğidir, kişiye özel diyet değildir. Porsiyon ihtiyacı kişiden kişiye değişir. Hamilelik, emzirme, diyabet, böbrek hastalığı gibi durumlarda veya 18 yaş altında diyetisyene ya da doktora danış.",
    tips: ["Tabağın yarısı sebze, dörtte biri protein, dörtte biri tahıl olsun.","Öğün atlama; gün içinde su iç.","Yağı kaşıkla ölç, kızartma yerine fırın ve ızgarayı seç.","Pişmiş yemeği 2 saat içinde buzdolabına koy."] },
  vegan: { title: "Vegan Menü 🌱", cat: "Vegan", days: [[0,4,9,12],[1,5,8,13],[2,6,10,12],[3,7,11,13],[0,5,9,13],[2,4,8,12],[1,6,10,13]],
    note: "Vegan beslenmede B12 vitamini takviyesi veya zenginleştirilmiş ürün gerekir. D vitamini, iyot, demir, kalsiyum ve omega-3 için diyetisyene danış.",
    tips: ["Her gün baklagil, tofu veya soya ürünü ekle.","Demirli besinleri limon veya biber gibi C vitaminiyle ye.","Kalsiyum ilaveli bitkisel süt seç.","Kuru baklagili ıslat, suyunu dök ve iyice pişir.","Hazır ürünlerin etiketinde süt, yumurta ve jelatin kontrolü yap."] }
};
const DAYS = ["Pazartesi","Salı","Çarşamba","Perşembe","Cuma","Cumartesi","Pazar"];
Object.entries(PLANS).forEach(([id, p]) => {
  document.querySelector("main").insertAdjacentHTML("beforeend", `<section id="${id}" class="page">
    <button class="back" onclick="showPage('home')">← Ana sayfa</button>
    <h2>${p.title}</h2><p class="note">${p.note}</p>
    <details class="food-card"><summary>💡 İpuçları</summary><p>• ${p.tips.join("<br>• ")}</p></details>
    <div class="chips" id="${id}-days"></div><div id="${id}-meals"></div></section>`);
  document.querySelector(".menu-grid").insertAdjacentHTML("beforeend",
    `<button class="menu-card" onclick="showPage('${id}')"><span>${p.title.split(" ").pop()}</span><b>${p.cat} Menü</b><small>7 günlük plan</small></button>`);
  showDay(id, (dayNo + 3) % 7);
});
function showDay(id, d) {
  const p = PLANS[id], list = recipes.slice(extraStart).filter(r => r.cat === p.cat);
  $(id + "-days").innerHTML = DAYS.map((name, i) => `<button class="${i === d ? "on" : ""}" onclick="showDay('${id}',${i})">${name}</button>`).join("");
  $(id + "-meals").innerHTML = ["Kahvaltı","Öğle","Akşam","Ara öğün"].map((m, i) => `<h3>${m}</h3>${card(list[p.days[d][i]])}`).join("");
}
renderRecipes();

// === Büyük tarif paketi: "Ad|Malzemeler|Yapılış" ===
const MORE = {
"Kahvaltı|🍳": `Kuymak|Mısır unu,Tereyağı,Kaşar|Unu yağda kavur, sıcak su ekle, peyniri eritip uzat.
Kaşarlı Yumurta Yuvası|Ekmek,Yumurta,Kaşar|Ekmeğin ortasını oy, yumurta kır, kaşarla tavada pişir.
Patatesli Gözleme|Lavaş,Patates,Soğan|Haşlanmış patates harcını lavaşa sar, kızart.
Pişi|Un,Yoğurt,Kabartma tozu|Yumuşak hamur yap, küçük parçaları kızgın yağda pişir.
Yumurtalı Simit|Simit,Yumurta,Kaşar|Simidin ortasına yumurta kır, kaşar serpip kapalı pişir.
Waffle|Un,Süt,Yumurta|Hamuru çırp, waffle makinesinde pişir.`,
"Ana yemek|🍽️": `Karnıyarık|Patlıcan,Kıyma,Domates|Patlıcanı kızart, pişmiş kıymayla doldur, fırınla.
İmam Bayıldı|Patlıcan,Soğan,Domates|Soğanlı harcı közlenmiş patlıcana doldur, pişir.
Mantı Usulü Makarna|Makarna,Kıyma,Yoğurt|Kıymayı tamamen kavur, makarnaya koy, sarımsaklı yoğurt ekle.
Hünkar Usulü Tavuk|Tavuk,Patlıcan,Süt|Tavuğu sotele, közlenmiş patlıcanlı, unlu ve sütlü beşamel üstünde sun.
Tavuklu Bulgur Pilavı|Tavuk,Bulgur,Biber|Tavuğu pişir, bulgur ve sıcak su ekleyip demlendir.
Etli Nohut|Kuşbaşı et,Nohut,Salça|Eti yumuşayana kadar pişir, haşlanmış nohut ekle.
Orman Kebabı|Kuşbaşı et,Patates,Bezelye|Eti pişir, sebzeleri ekleyip kısık ateşte tut.
İzmir Köfte|Kıyma,Patates,Domates|Köfte ve patatesi domates soslu tepside tamamen pişir.
Kadınbudu Köfte|Kıyma,Pirinç,Yumurta|Pişmiş kıyma ve pirinçle yoğur, yumurtaya bulayıp kızart.
Fırında Hamsi|Hamsi,Mısır unu,Limon|Una bula, 200°C'de tamamen pişir.
Kızarmış Palamut|Palamut,Un,Limon|Dilimleri unla, içi 63°C olana kadar pişir.
Fırında Çupra|Çupra,Domates,Limon|Sebzeyle 200°C'de fırınla.
Kalamar Tava|Kalamar,Un,Limon|Halkaları unla, kısa sürede kızart.
Alfredo Makarna|Makarna,Krema,Kaşar|Kremada peyniri erit, makarnayla karıştır.
Arabiata Makarna|Makarna,Domates,Pul biber|Acılı domates sosunu makarnaya kat.
Kuskus Pilavı|Kuskus,Tereyağı,Domates|Kuskusu kavur, sıcak suyla demlendir.
Sebzeli Noodle|Noodle,Biber,Soya sosu|Sebzeyi yüksek ateşte sotele, noodle ve sos ekle.
Tavuk Fajita|Tortilla,Tavuk,Biber|Tavuk ve biberi pişir, tortillaya sar.
Fırın Sebze Graten|Kabak,Patates,Kaşar|Dilimleri diz, kaşar serpip fırınla.`,
"Çorba|🍲": `Ezogelin Çorbası|Kırmızı mercimek,Bulgur,Salça|Hepsini haşla, naneli yağ gezdir.
Tavuk Suyu Çorbası|Tavuk,Şehriye,Limon|Tavuğu haşla, didikle, şehriye ekle.
Kremalı Kereviz Çorbası|Kereviz,Patates,Süt|Haşla, sütle blenderdan geçir.
Düğün Çorbası|Kuşbaşı et,Yoğurt,Un|Et suyunu yoğurtlu terbiyeyle kaynat.
Soğan Çorbası|Soğan,Un,Ekmek|Soğanı karamelize et, un ve su ekle, kıtır ekmekle sun.`,
"Salata|🥗": `Kısır|Bulgur,Salça,Maydanoz|Bulguru şişir, salça ve yeşillikle yoğur.
Gavurdağı Salatası|Domates,Soğan,Ceviz|Minik doğra, nar ekşisi ekle.
Piyaz|Kuru fasulye,Soğan,Maydanoz|Haşlanmış fasulyeyi limonla karıştır.
Sezar Usulü Salata|Marul,Tavuk,Ekmek|Pişmiş tavuk ve kıtır ekmeği yoğurt sosuyla karıştır.
Karpuz Peynir Salatası|Karpuz,Peynir,Nane|Küp doğra, nane serp.`,
"Tatlı|🍰": `Revani|İrmik,Yumurta,Yoğurt|Keki pişir, ılık şerbet dök.
Kazandibi Kolay|Süt,Pirinç unu,Şeker|Muhallebinin altını tavada karamelize et.
Brownie|Çikolata,Yumurta,Un|Eriyen çikolatayla çırp, 180°C'de 25 dk pişir.
Islak Kurabiye|Un,Tereyağı,Kakao|Şekil verip pişir, kakaolu sosa batır.
Trileçe Kolay|Bisküvi,Süt,Krema|Bisküvileri sütlü karışımla ıslat, krema sür, soğut.
Elmalı Tart|Milföy,Elma,Tarçın|Milföye elma diz, tarçın serp, fırınla.
Antep Fıstıklı Yoğurt Tatlısı|Yoğurt,Bal,Antep fıstığı|Süzme yoğurda bal ve fıstık ekle.`,
"İçecek|🥤": `Salep Usulü Süt|Süt,Nişasta,Tarçın|Karıştırarak koyulaşana kadar ısıt.
Elma Tarçın Çayı|Elma,Tarçın,Su|10 dk kaynatıp süz.
Naneli Ayran|Yoğurt,Nane,Su|Blenderdan geçir.
Kefirli Meyve Smoothie|Kefir,Muz,Çilek|Blenderdan geçir.`
};
// Diyet ve Vegan ek tarifleri: her satır grubu kahvaltı, öğle, akşam, ara öğün (3'er tarif)
const EXTRA = {
diet: `Yulaflı Peynirli Krep|Yulaf,Yumurta,Lor peyniri|Yulaf ve yumurtayı çırp, pişir, lorla doldur.
Menemen Hafif|Yumurta,Domates,Biber|1 tk yağla pişir.
Kefirli Yulaf|Kefir,Yulaf,Elma|Karıştırıp 10 dk beklet.
Tavuklu Bulgur Kasesi|Tavuk,Bulgur,Marul|Izgara tavuğu 3 yk bulgur ve yeşillikle birleştir.
Zeytinyağlı Enginar|Enginar,Havuç,Bezelye|Limonlu suyla yumuşayana kadar pişir.
Kinoalı Yumurta Salatası|Kinoa,Yumurta,Maydanoz|Haşlayıp karıştır.
Buğulama Çupra|Çupra,Domates,Limon|Kapalı tavada tamamen pişir.
Kıymalı Kabak Dolması|Kabak,Kıyma,Yoğurt|Yağsız kıymayla doldur, tamamen pişir.
Mantarlı Tavuk Sote|Tavuk,Mantar,Biber|Tavuk tamamen pişene kadar sotele.
Havuç ve Humus|Havuç,Humus|Havuç çubuklarını humusa batır.
Lorlu Meyve|Lor peyniri,Çilek,Ceviz|Kaseye diz.
Ev Yapımı Yoğurtlu Dondurma|Yoğurt,Muz|Ezip dondur.`,
vegan: `Nohut Unlu Omlet|Nohut unu,Domates,Ispanak|Unu suyla çırp, sebzeyle tavada iyice pişir.
Fıstık Ezmeli Elma Tost|Ekmek,Fıstık ezmesi,Elma|Sürüp dilim elma diz.
Soya Yoğurtlu Granola|Soya yoğurdu,Yulaf,Çilek|Kaseye kat kat koy.
Falafel Dürüm|Nohut,Maydanoz,Lavaş|Islatılmış nohudu baharatla çek, iyice pişir, lavaşa sar.
Zeytinyağlı Barbunya|Barbunya,Havuç,Domates|Yumuşayana kadar pişir.
Etsiz Çiğ Köfte|Bulgur,Salça,Marul|Bulguru salça ve baharatla yoğur, marulla sun.
Mantarlı Vegan Risotto|Pirinç,Mantar,Soğan|Sıcak sebze suyunu azar azar ekle.
Sebzeli Bulgur Güveci|Bulgur,Patlıcan,Biber|Tencerede demlendir.
Mercimek Köftesi|Kırmızı mercimek,Bulgur,Salça|Pişen mercimekte bulguru şişir, yoğur.
Kavrulmuş Nohut|Nohut,Pul biber|Fırında çıtırlaştır.
Badem Sütlü Chia Puding|Chia,Badem sütü,Muz|Gece buzdolabında beklet.
Hurmalı Yulaf Barı|Hurma,Yulaf,Fındık|Robottan geçir, bastır, soğut.`
};
const addRecipe = (line, cat, emoji) => {
  const [name, ing, steps] = line.split("|");
  const r = { name, cat, emoji, ingredients: ing.split(","), steps };
  recipes.push(r);
  return r;
};
Object.entries(MORE).forEach(([key, text]) => text.split("\n").forEach(l => addRecipe(l, ...key.split("|"))));

// Menüler: her öğünün havuzu büyür, günler havuzdan sırayla seçer
const POOLS = {};
Object.entries(EXTRA).forEach(([id, text]) => {
  const cat = PLANS[id].cat, base = recipes.slice(extraStart).filter(r => r.cat === cat).slice(0, 14);
  const pools = [base.slice(0, 4), base.slice(4, 8), base.slice(8, 12), base.slice(12)];
  text.split("\n").forEach((l, i) => pools[Math.floor(i / 3)].push(addRecipe(l, cat, cat === "Vegan" ? "🌱" : "🥗")));
  POOLS[id] = pools;
});
showDay = (id, d) => {
  $(id + "-days").innerHTML = DAYS.map((name, i) => `<button class="${i === d ? "on" : ""}" onclick="showDay('${id}',${i})">${name}</button>`).join("");
  $(id + "-meals").innerHTML = ["Kahvaltı","Öğle","Akşam","Ara öğün"].map((m, i) => `<h3>${m}</h3>${card(POOLS[id][i][d % POOLS[id][i].length])}`).join("");
};
Object.keys(POOLS).forEach(id => showDay(id, (dayNo + 3) % 7));

// Ne Pişirsem: tüm malzemeler, malzeme süzme ve Mutfağım'dan seçme
const every = [...new Set(recipes.flatMap(r => r.ingredients))].sort((a, b) => a.localeCompare(b, "tr"));
$("ingredient-list").innerHTML = every.map(i => `<label><input type="checkbox" value="${i}"> ${i}</label>`).join("");
$("ingredient-list").insertAdjacentHTML("beforebegin", `<button class="main-button" onclick="usePantry()">🧊 Mutfağımdakileri seç</button>`);
$("own").placeholder = "Malzeme ara veya yaz (örn. enginar)";
$("own").addEventListener("input", () => {
  const q = $("own").value.trim().toLocaleLowerCase("tr");
  document.querySelectorAll("#ingredient-list label").forEach(l => l.style.display = l.textContent.toLocaleLowerCase("tr").includes(q) ? "" : "none");
});
function usePantry() {
  const have = pantry.filter(p => !status(p.d).startsWith("⛔")).map(p => p.n.toLocaleLowerCase("tr"));
  document.querySelectorAll("#ingredient-list input").forEach(i => i.checked = have.includes(i.value.toLocaleLowerCase("tr")));
  findRecipes();
}
renderRecipes();

// === Kategorili geniş malzeme listesi ===
const PANTRY_GROUPS = {
"🥦 Sebzeler": "Domates,Salatalık,Biber,Kapya biber,Patlıcan,Kabak,Balkabağı,Patates,Tatlı patates,Yer elması,Soğan,Taze soğan,Arpacık soğan,Sarımsak,Pırasa,Havuç,Turp,Kırmızı pancar,Şalgam,Kereviz,Lahana,Kırmızı lahana,Brüksel lahanası,Karnabahar,Brokoli,Alabaş,Ispanak,Pazı,Kara lahana,Marul,Roka,Tere,Semizotu,Maydanoz,Dereotu,Nane,Fesleğen,Kişniş,Enginar,Kuşkonmaz,Bamya,Taze fasulye,Bezelye,Bakla,Mısır,Mantar,Rezene,Hindiba,Molehiya,Kolokas,Gabbar,Ebegümeci,Isırgan,Asma yaprağı,Zeytin,Zencefil,Bambu filizi,Okra",
"🍎 Meyveler": "Elma,Armut,Ayva,Muz,Portakal,Mandalina,Greyfurt,Limon,Misket limonu,Çilek,Ahududu,Böğürtlen,Yaban mersini,Kızılcık,Dut,Kiraz,Vişne,Kayısı,Şeftali,Nektarin,Erik,İncir,Üzüm,Nar,Kivi,Ananas,Mango,Papaya,Avokado,Karpuz,Kavun,Trabzon hurması,Hurma,Yenidünya,Keçiboynuzu,Hindistan cevizi,Çarkıfelek,Ejder meyvesi,Liçi,Guava,Yıldız meyvesi,Frenk inciri,Kuru üzüm,Kuru kayısı",
"🌾 Tahıl ve unlular": "Pirinç,Esmer pirinç,Bulgur,Firik,Yulaf,Arpa,Çavdar,Buğday,Karabuğday,Kinoa,Darı,Amarant,Kuskus,İrmik,Un,Tam buğday unu,Mısır unu,Pirinç unu,Nohut unu,Nişasta,Makarna,Erişte,Şehriye,Noodle,Tarhana,Ekmek,Lavaş,Bazlama,Pide,Simit,Tortilla,Yufka,Milföy,Galeta unu",
"🫘 Baklagil ve yemiş": "Kırmızı mercimek,Yeşil mercimek,Nohut,Kuru fasulye,Barbunya,Börülce,Maş fasulyesi,Kuru bakla,Soya fasulyesi,Siyah fasulye,Tofu,Ceviz,Badem,Fındık,Antep fıstığı,Kaju,Yer fıstığı,Susam,Chia,Keten tohumu,Kabak çekirdeği,Ayçekirdeği,Tahin,Humus,Fıstık ezmesi",
"🥩 Et ve şarküteri": "Kıyma,Dana kıyma,Kuzu kıyma,Kuşbaşı et,Dana biftek,Kuzu pirzola,Kuzu but,Antrikot,Bonfile,Kaburga,İncik,Ciğer,Yürek,İşkembe,Keçi eti,Tavşan eti,Sucuk,Pastırma,Sosis,Salam",
"🍗 Tavuk ve kümes": "Tavuk,Tavuk göğsü,Tavuk but,Tavuk kanat,Tavuk ciğeri,Hindi,Hindi kıyma,Ördek,Bıldırcın,Kaz,Yumurta,Bıldırcın yumurtası",
"🐟 Balık ve deniz ürünü": "Hamsi,Sardalya,İstavrit,Palamut,Lüfer,Levrek,Çupra,Somon,Ton balığı,Uskumru,Mezgit,Barbun,Alabalık,Morina,Kalkan,Orfoz,Karides,Kalamar,Midye,Ahtapot,Yengeç,Istakoz",
"🥛 Süt ve süt ürünleri": "Süt,Keçi sütü,Koyun sütü,Yoğurt,Süzme yoğurt,Ayran,Kefir,Krema,Kaymak,Tereyağı,Peynir,Beyaz peynir,Lor peyniri,Kaşar,Hellim,Tulum peyniri,Labne,Krem peynir,Mozzarella,Parmesan,Cheddar,Ricotta,Keçi peyniri,Soya sütü,Badem sütü,Soya yoğurdu"
};
// Özel çeşit seçilince genel tarifler de eşleşsin
const ALIAS = {
  "Peynir": ["Beyaz peynir","Tulum peyniri","Keçi peyniri","Lor peyniri","Mozzarella","Parmesan","Cheddar"],
  "Kaşar": ["Mozzarella","Cheddar"],
  "Kıyma": ["Dana kıyma","Kuzu kıyma"],
  "Tavuk": ["Tavuk göğsü","Tavuk but"],
  "Yoğurt": ["Süzme yoğurt"],
  "Biber": ["Kapya biber"],
  "Soğan": ["Arpacık soğan","Taze soğan"],
  "Pirinç": ["Esmer pirinç"]
};
const listed = Object.values(PANTRY_GROUPS).flatMap(t => t.split(","));
const others = [...new Set(recipes.flatMap(r => r.ingredients))].filter(i => !listed.includes(i));
const groups = { ...PANTRY_GROUPS, "🧂 Diğer": others.join(",") };
document.head.insertAdjacentHTML("beforeend", "<style>#ingredient-list details{width:100%}#ingredient-list summary{font-weight:bold;cursor:pointer;padding:8px 0}#ingredient-list label{display:inline-block;margin:0 6px 8px 0}</style>");
$("ingredient-list").innerHTML = Object.entries(groups).map(([title, text]) =>
  `<details><summary>${title}</summary>${[...new Set(text.split(","))].map(i => `<label><input type="checkbox" value="${i}"> ${i}</label>`).join("")}</details>`).join("");
$("own").addEventListener("input", () => {
  const searching = $("own").value.trim() !== "";
  document.querySelectorAll("#ingredient-list details").forEach(d => d.open = searching && [...d.querySelectorAll("label")].some(l => l.style.display !== "none"));
});

findRecipes = function () {
  const picked = [...document.querySelectorAll("#ingredient-list input:checked")].map(i => i.value);
  const own = $("own").value.trim(), results = $("ingredient-results");
  if (!picked.length && !own) { results.innerHTML = "<p>En az bir malzeme seç veya yaz.</p>"; return; }
  if (own && !picked.length) picked.push(own);
  const have = i => picked.some(p => p.toLocaleLowerCase("tr") === i.toLocaleLowerCase("tr")) || (ALIAS[i] || []).some(a => picked.includes(a));
  const found = recipes.map(r => ({ r, missing: r.ingredients.filter(i => !have(i)) }))
    .filter(x => x.missing.length < x.r.ingredients.length)
    .sort((a, b) => a.missing.length - b.missing.length);
  results.innerHTML = `<button class="main-button" onclick="askSelected()">✨ Seçtiklerimle yapay zekâya sor</button>
    <h3>${found.length} tarif bulundu</h3>` +
    (found.length ? found.slice(0, 40).map(x => card(x.r, `<p>${x.missing.length ? "Eksik: " + x.missing.join(", ") : "✅ Ana malzemeler sende"}</p>`)).join("")
      : `<p>Bu malzemeyle hazır tarif yok. ${webLink(picked.join(" "))}</p>`);
};
function askSelected() {
  const picked = [...document.querySelectorAll("#ingredient-list input:checked")].map(i => i.value);
  if (!picked.length) picked.push($("own").value.trim());
  $("ai-question").value = `Elimde ${picked.join(", ")} var. Ne yapabilirim?`.slice(0, 300);
  $("ai-question").scrollIntoView({ behavior: "smooth", block: "center" });
  askAI();
}

// === Yeni tarifler ===
const MORE2 = {
"Tatlı|🍰": `Aşure|Buğday,Nohut,Kuru fasulye,Şeker|Ayrı ayrı haşla, şeker ve kuru meyveyle kaynat.
Ayva Tatlısı|Ayva,Şeker,Kaymak|Şekerli suda kısık ateşte yumuşat.
Güllaç|Güllaç yaprağı,Süt,Ceviz|Yaprakları ılık şekerli sütle ıslat, ceviz serp.
Kadayıf Muhallebi|Tel kadayıf,Süt,Nişasta|Kadayıfı kavur, muhallebiyle katla.
Hindistan Cevizli Toplar|Bisküvi,Süt,Hindistan cevizi|Yoğur, yuvarla, soğut.
İncir Uyutması|Süt,Kuru incir|Ilık süte incir ekle, mayalanınca soğut.
Limonlu Kup|Bisküvi,Labne,Limon|Kat kat diz, soğut.
Portakallı Kek|Un,Yumurta,Portakal|Çırp, 180°C'de 35 dk pişir.
Havuçlu Tarçınlı Kek|Un,Yumurta,Havuç|Çırp, 180°C'de 40 dk pişir.
Sup Tangle|Bisküvi,Süt,Kakao|Kakaolu muhallebiyi bisküvinin üstüne dök.
Armut Tatlısı|Armut,Şeker,Tarçın|Az suda yumuşayana kadar pişir.
Kayısı Tatlısı|Kuru kayısı,Kaymak,Badem|Kayısıyı şerbette pişir, doldur.
Lokma|Un,Maya,Şeker|Mayalı hamuru kızart, şerbete at.
Meyveli Dondurma|Muz,Çilek,Yoğurt|Dondurulmuş meyveyi yoğurtla çek.`,
"İçecek|🥤": `Ahududulu Limonata|Ahududu,Limon,Şeker|Ezip limonatayla karıştır.
Ananas Smoothie|Ananas,Yoğurt,Bal|Blenderdan geçir.
Ayva Yaprağı Çayı|Ayva yaprağı,Su|Temiz yaprakları 10 dk demle.
Buzlu Şeftali Çayı|Şeftali,Siyah çay,Limon|Demle, meyve ekle, soğut.
Karpuz Suyu|Karpuz,Nane,Limon|Blenderdan geçir, soğuk iç.
Kavunlu Süt|Kavun,Süt|Blenderdan geçir, bekletmeden iç.
Mandalina Suyu|Mandalina|Sık ve hemen iç.
Mangolu Lassi|Mango,Yoğurt,Süt|Blenderdan geçir.
Nar Suyu|Nar|Taneleri sık, süz.
Reyhan Şerbeti|Reyhan,Limon,Şeker|Demle, süz, soğut.
Salatalıklı Nane Suyu|Salatalık,Nane,Limon|Dilimle, suda dolapta beklet.
Vişne Kompostosu|Vişne,Şeker,Su|Kaynat, soğut.
Yeşil Smoothie|Ispanak,Elma,Muz|Suyla blenderdan geçir.
Zencefilli Bal Çayı|Zencefil,Limon,Bal|Sıcak suda demle. Bal 1 yaş altına verilmez.`,
"Ana yemek|🍽️": `Ahtapot Salatalı Tabak|Ahtapot,Limon,Maydanoz|Yumuşayana kadar haşla, doğra.
Bamya Yemeği|Bamya,Domates,Limon|Soğanla kavur, limonlu suda pişir.
Ciğer Tava|Ciğer,Un,Soğan|Unla, tamamen pişene kadar kızart.
Etli Lahana Sarması|Lahana,Kıyma,Pirinç|Sar, kıyma tamamen pişene kadar kaynat.
Kolokas Yahnisi|Kolokas,Kuşbaşı et,Domates|Kolokası kırarak doğra, etle iyice pişir.
Molehiya|Molehiya,Tavuk,Limon|Tavuğu pişir, yaprağı ekleyip kısık ateşte kaynat.
Midye Buğulama|Midye,Domates,Sarımsak|Kapağı kapalı pişir; açılmayanları at.
Karnabahar Graten|Karnabahar,Süt,Kaşar|Haşla, sosla fırınla.
Pazı Kavurma|Pazı,Soğan,Yumurta|Kavur, yumurtayı kırıp pişir.
Semizotu Yemeği|Semizotu,Domates,Pirinç|Az suda pişir.
Hindi Sote|Hindi,Biber,Mantar|Tamamen pişene kadar sotele.
Tatlı Patates Fırın|Tatlı patates,Beyaz peynir|Fırınla, peynir doldur.`,
"Çorba|🍲": `Havuç Zencefil Çorbası|Havuç,Zencefil,Soğan|Haşla, blenderdan geçir.
Karnabahar Çorbası|Karnabahar,Süt,Soğan|Haşla, sütle çek.
Pırasa Patates Çorbası|Pırasa,Patates|Haşla, ez.`,
"Salata|🥗": `Börülce Salatası|Börülce,Sarımsak,Limon|Haşla, limonlu sosla karıştır.
Narlı Roka Salatası|Roka,Nar,Ceviz|Karıştır, zeytinyağı ekle.
Pancar Salatası|Kırmızı pancar,Yoğurt,Sarımsak|Haşla, rendele, karıştır.`
};
Object.entries(MORE2).forEach(([key, text]) => text.split("\n").forEach(l => addRecipe(l, ...key.split("|"))));

// === Alfabetik sıralama (Türkçe) ===
const tr = (a, b) => a.localeCompare(b, "tr");
const byName = (a, b) => tr(a.name, b.name);

renderRecipes = function () {
  const q = $("search").value.toLocaleLowerCase("tr");
  const list = recipes.filter(r => (category === "Tümü" || r.cat === category) &&
    (r.name + " " + r.ingredients.join(" ")).toLocaleLowerCase("tr").includes(q)).sort(byName);
  $("chips").innerHTML = ["Tümü", ...[...new Set(recipes.map(r => r.cat))].sort(tr)]
    .map(c => `<button class="${c === category ? "on" : ""}" onclick="category='${c}';renderRecipes()">${c}</button>`).join("");
  $("recipe-list").innerHTML = list.length ? list.map(r => card(r)).join("") : "<p>Tarif bulunamadı.</p>";
};
renderFavs = function () {
  const list = recipes.filter(r => favs.includes(r.name)).sort(byName);
  $("fav-list").innerHTML = list.length ? list.map(r => card(r)).join("") : "<p>Henüz favorin yok.</p>";
};
const baseShop = renderShop;
renderShop = function () { shop.sort(tr); baseShop(); };

const known = Object.values(PANTRY_GROUPS).flatMap(t => t.split(","));
const allGroups = { ...PANTRY_GROUPS, "🧂 Diğer": [...new Set(recipes.flatMap(r => r.ingredients))].filter(i => !known.includes(i)).join(",") };
const label = t => t.slice(t.indexOf(" ") + 1);
$("ingredient-list").innerHTML = Object.entries(allGroups).sort((a, b) => tr(label(a[0]), label(b[0]))).map(([title, text]) =>
  `<details><summary>${title}</summary>${[...new Set(text.split(","))].sort(tr).map(i => `<label><input type="checkbox" value="${i}"> ${i}</label>`).join("")}</details>`).join("");

// Güvenlik sayfasındaki başlıklar ve sorular
const blocks = [...$("safety").querySelectorAll("h3")].map(h => {
  const items = [];
  for (let e = h.nextElementSibling; e && e.tagName === "DETAILS" && !e.textContent.includes("Alerjenler"); e = e.nextElementSibling) items.push(e);
  return { h, items: items.sort((a, b) => tr(a.querySelector("summary").textContent, b.querySelector("summary").textContent)) };
}).sort((a, b) => tr(label(a.h.textContent), label(b.h.textContent)));
blocks.forEach(b => [b.h, ...b.items].forEach(e => $("safety").insertBefore(e, $("safety").querySelector(".note"))));

renderRecipes(); renderFavs(); renderShop();
