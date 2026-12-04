# Kaynaklar

Bir resource tek bir modeli anlatır. Sandbox bunu notlar için kullanır.

`form` alanları listeler. `table_columns` sıralanabilir ve aranabilir kolonları listeler.
Bilinmeyen kolon adları, SQL kurulmadan önce reddedilir.

## Notları listeleme

`GET /admin/notes` satırları MySQL'den okur. `search` başlıkta arar.
`sort` `title` veya `votes` olur. `direction=desc` sırayı tersine çevirir.
Liste uygulanan `sort` kolonunu ve yönünü döndürür. Varsayılan `title` ve `asc` olur.
`direction` `asc` veya `desc` olur. Boş bir yön `asc` sayılır. Başka bir yön 422 döner.
`group=owner` satırları sahibe göre gruplar. Sahibi olmayan notlar önce gelir, sonra sahipler
oluşturulma sırasıyla gelir. Grup içinde istenen sıralama geçerli kalır. Liste `grouping` ve her
satırın `group` değerini döndürür. `group` sorgusu yoksa `grouping` boştur ve her `group` boştur.
Boş bir grup düz listedir. Başka bir grup 422 döner. Dışa aktarma bu sırayı kullanır ve kolonlar
yine `title,votes` olur.
`votes_min` oyları en az bu sayı olan satırları bırakır. `has_comments=true` en az bir yorumu olan
notları bırakır. `has_comments=false` hiç yorumu olmayanları bırakır. `mine=true` yalnız oturum açmış kullanıcının
notlarını bırakır. Misafir `mine=true` isterse 401 alır.
`tab` `all`, `mine`, `commented` veya `silent` olur. Liste bu dört sekmeyi döndürür ve açık olanı işaretler.
`commented` ve `silent`, `has_comments` değerinin yerine geçer. `mine` oturum açmış kullanıcıyı kullanır ve
misafir bunu isterse 401 alır. Başka bir sekme 422 döner. `per_page` 10, 15, 25 veya 50 olabilir.
Varsayılan 15'tir. Başka bir sayı 422 döner. `columns` görünen kolonları seçer.
Varsayılan `title`, `votes`, `comments`, `owner` ve `created` olur. `columns=owner,title` bu ikisini o sırayla döndürür.
Boş bir değer varsayılanı kullanır. Bilinmeyen bir ad, tekrar eden bir ad veya boş bir parça 422 döner.
Kayıtlar yine her alanı içerir, `createdAt` ve `url` dahil. `url` o notun adresidir.
`sort=created` o zamana göre sıralar. `direction=desc` en yeni notu başa alır.
`total` 0 ise liste `empty` döndürür ve başlığı `No notes` olur. Satırı olan bir listenin `empty` değeri boştur.
Liste ayrıca `heading` olarak `Notes` ve `breadcrumbs` döndürür. Sırası Dashboard, sonra Notes olur.
Dashboard `/admin/dashboard` adresine bağlanır. Açık sayfanın `url` değeri boştur.
Dışa aktarma `columns` değerini yok sayar ve `title,votes` olarak kalır.
Liste ayrıca `lastPage` ile bu sayfadaki satırlar için
`from` ve `to` döndürür. Boş bir sayfada `from` ve `to` boştur. Son sayfadan sonraki bir sayfa boştur
ve `lastPage` gerçek son sayfa olarak kalır. Liste ayrıca `links` döndürür. İlk sayfada `previous` boştur.
Son sayfada ve son sayfadan sonra `next` boştur. İki adres de güncel aramayı, sıralamayı, filtreleri, sekmeyi, kolonları ve `per_page` değerini korur.
`links.pages` gösterilecek sayfa numaralarını listeler. Her öğede `page`, `url` ve `active` vardır. Açık sayfa `active` olur.
Yedi sayfadan uzun bir liste ilk sayfayı, son sayfayı ve açık sayfanın iki yanındaki sayfaları tutar.
Üst eylemler oluşturma, dışa aktarma ve içe aktarmadır.
Toplu eylem silmedir ve onay ister. `all` true olursa liste filtrelerine uyan her not silinir ve gönderilen numaralar yok sayılır.
Çağıran her eşleşmeyi silebilmelidir. Aksi halde yanıt 403 olur ve hiçbir not silinmez. Misafir de 403 alır.
`confirmed` false onay penceresini döndürür ve hiçbir notu silmez.
Her satırın da görüntüleme, düzenleme ve silme eylemi vardır.
Görüntüleme notu okur, düzenleme onu değiştirir ve silme onay ister.
Misafir her satırda yalnız görüntülemeyi, üstte yalnız dışa aktarmayı görür ve toplu eylem görmez.
Oluşturma, içe aktarma ve toplu silme oturum açmış her kullanıcıda görünür. Düzenleme ve silme,
kullanıcı notun sahibiyse veya notun sahibi yoksa görünür. Başkasının notu yalnız görüntülenir.
Liste ayrıca `summaries` döndürür. Oy özeti, diğer sayfalardaki notlar dahil, eşleşen her notun `sum` değeridir.
Eşleşme yoksa toplam `0` olur. `votes_min` bu toplamı değiştirir.
Aynı liste eşleşen notların `count` değerini, en küçük ve en büyük oyu da ekler.
Bunlar diğer sayfalardaki notları da kapsar. Eşleşme yoksa sayı `0` olur, `min` ve `max` boştur.
Liste ayrıca `filters` döndürür. `votesMin` bir sayı filtresidir ve `votes_min` verildiğinde açıktır.
`hasComments` üç durumlu bir filtredir: `yes`, `no` veya boş. Yorumlu ve sessiz sekmeler onu ayarlar.
`owner` bir seçim filtresidir. Değeri bir kullanıcı numarasıdır veya sahibi olmayan notlar için `none` olur. Boş bir değer onu kapalı bırakır.
Başka bir değer 422 döner. Seçenekler var olan notların sahipleridir; sahibi olmayan bir not varsa `No owner` da eklenir.
Dışa aktarma ve oy özeti bu filtreyi kullanır. Benim sekmesi de uygulanır, bu yüzden ikisi listeyi boş bırakabilir.
`created` bir seçim filtresidir. `today`, `before` ve `after`, notun oluşturulma tarihini UTC uygulama saatiyle karşılaştırır.
Boş bir değer onu kapalı bırakır. Başka bir değer 422 döner. Dışa aktarma, oy özeti ve `all` ile toplu silme bu filtreyi kullanır.
`updated` aynı `today`, `before` ve `after` değerlerini notun son değişme zamanı için kullanır.
Boş bir değer onu kapalı bırakır. Başka bir değer 422 döner. Dışa aktarma, oy özeti ve `all` ile toplu silme bunu da kullanır.
Her not `updatedAt` içerir. `sort=updated` o zamana göre sıralar. Dışa aktarma başlığı `title,votes` olarak kalır.
Bir notu düzenlemek `updatedAt` değerini değiştirir ve `createdAt` değerini olduğu gibi bırakır.
`rules` bir sorgu filtresidir. Kurallar `|` ile ayrılır. Her kural `column:operator:value` biçimindedir.
Bir not kuralı `title` için `contains`, `starts`, `ends`, `eq` veya `ne` kullanır. `votes` için `eq`, `ne`, `gt`, `lt`, `ge` veya `le` kullanır.
Boş bir değer onu kapalı bırakır. Bilinmeyen bir kolon, bilinmeyen bir işleç veya tam sayı olmayan bir oy değeri 422 döner.
Her kural eşleşmelidir. Dışa aktarma, oy özeti ve `all` ile toplu silme bunu kullanır.
`pinned=yes` sabitlenmiş notları tutar, `pinned=no` diğerlerini tutar. Boş bir değer filtreyi kapatır. Başka bir değer 422 döner.
Dışa aktarma, oy özeti ve `all` ile toplu silme bunu kullanır. Dışa aktarma başlığı `title,votes` kalır.
Dışa aktarma aynı filtreleri kullanır ve sayfalanmaz.
`ids` dışa aktarmayı o satırlarla sınırlar. Boş bir değer her eşleşmeyi dışa aktarır. Diğer filtreler de uygulanır, bu yüzden onları geçemeyen seçili bir satır dışarıda kalır.
Bilinmeyen bir numara dışarıda kalır. Tekrar eden bir numara, boş bir parça veya tam sayı olmayan bir değer 422 döner. Başlık `title,votes` olarak kalır.
`GET /admin/notes/export` aynı satırları CSV olarak indirir. Virgül ve tırnak işaretleri kaçırılır.
`=` ile başlayan bir hücrenin başına önek konur; böylece hesap tablosu onu formül olarak çalıştırmaz.
`POST /admin/notes/import` bu CSV'yi okur. Çağıran oturum açmış olmalıdır; değilse yanıt 401 olur.
Başlık satırı `title,votes` olmalıdır. Bir satır geçersizse dosyanın tamamı reddedilir; yarım bir içe aktarma kaydedilmez.
JSON isteyen bir istemci, sorunu adlandıran bir 422 gövdesi alır. Hatalı bir başlık `The header must be title,votes.` der.
Veri satırları 1'den sayılır. Boş bir başlık `Row 2: title is empty.` der.
Tam sayı olmayan bir oy `Row 1: votes must be a whole number.` der.

## Not formu

Liste bu formu da içerir. `title` zorunludur ve en fazla 255 karakter olabilir. `votes` zorunlu bir sayıdır.
`pinned` bir açma kapama alanıdır. Gönderilmezse false saklanır. Bir notu oluşturmak ve güncellemek bunu başlık ve oyla birlikte yazar.
`POST /admin/notes`, `title` ve `votes` ile bir satır oluşturur. Çağıran oturum açmış olmalıdır; değilse
yanıt 401 olur ve hiçbir şey kaydedilmez. Doğrulamayı geçemeyen bir form yine 422 döner. Formun dışındaki alanlar yok sayılır.
Bir notu oluşturmak, güncellemek ve silmek bir başarı bildirimi döndürür. Reddedilen bir form döndürmez.
Dosya içe aktarma ve onaylı toplu silme de bir bildirim döndürür.

## Tek notu okuma

`GET /admin/notes/{note}` tek satırı okur ve bir infolist ekler. Listedeki formu da döndürür.
`state` güncel başlık ve oylardır. Not düzenlenince bu durum değişir.
Girdiler Title, Votes ve Comments olur.
Sayfa ayrıca `sections` döndürür. `Details` başlık, oy, sahibi ve oluşturulma zamanını tutar.
Bu değer listedeki `createdAt` ile aynı UTC zaman damgasıdır.
Sayfa ayrıca `updated` gösterir. Bu değer listedeki `updatedAt` ile aynıdır. Sayfa `updatedAt` döndürür.
Sayfa `heading` olarak notun başlığını ve `breadcrumbs` döndürür: Dashboard, Notes, sonra o başlık.
Notes `/admin/notes` adresine bağlanır. Açık sayfanın `url` değeri boştur.
`Activity` yorum sayısını tutar. Düz `entries` listesi sırasını korur.
Yorum sayısı listenin her satırında da görünür. Bu bir sıralama kolonu değildir.
Aynı sayfa bir comments ilişkisi listeler. Sayısı infolist ile aynıdır ve adresi
`GET /admin/notes/{note}/comments` olur. İlişki ayrıca `body`, `author`, `created` ve `updated` için `columns` döndürür
ve en fazla beş yorumu, eskiden yeniye listeler. `count` beşin ötesindekiler dahil her yorumdur. Her önizleme satırı `url` içerir.
Notun yorumu yoksa `empty` başlığı `No comments` olur. Yorumu olan bir notun `empty` değeri boştur. `PATCH /admin/notes/{note}` bu iki kolonu değiştirir,
`DELETE /admin/notes/{note}` satırı siler. Olmayan bir not 404 döner. Başlık yoksa veya
çok uzunsa yanıt 422 olur.
Sayfa ayrıca `actions` döndürür. Misafir hiç eylem görmez. Oturum açmış her kullanıcı çoğaltmayı görür.
`POST /admin/notes/{note}/replicate` başlığı ve oyları, çağıranın sahibi olduğu yeni bir nota kopyalar.
Yorumlar kopyalanmaz. Asıl not durur. Ek dosya kopyalanmaz. Kopya `pinned` değerini korur. Misafir 401 alır. Olmayan bir not 404 döner.
Düzenleme ve silme, kullanıcı notun sahibiyse veya notun sahibi yoksa görünür. Silme onay ister.
Sahip ayrıca attach görür. `POST /admin/notes/{note}/attachment` en fazla 2048 kilobaytlık bir görsel saklar.
Bildirim başlığı `Attachment saved` olur. Sayfa `attachmentName` ve `attachmentUrl` döndürür.
`GET /admin/notes/{note}/attachment` bu görseli indirir. Görseli olmayan bir not 404 döner.
Görsel olmayan bir dosya 422 döner ve ileti `The attachment field must be an image.` olur.
Başka bir kullanıcı 403 alır ve hiçbir şey saklanmaz. `DELETE /admin/notes/{note}/attachment` dosyayı kaldırır.
Bildirim başlığı `Attachment removed` olur. Notu silmek dosyayı da kaldırır.

## Toplu silme

`POST /admin/notes/bulk` seçilen satırları siler. `confirmed` yoksa onay ister ve
hiçbir satırı silmez. Bilinmeyen bir eylem 422 döner.
`action` `edit` seçilen notların `votes` değerini yazar. `votes` zorunludur, yoksa yanıt 422 olur.
`confirmed` yoksa başlık `Confirm edit` olur ve oylar durur. `confirmed` varsa tür `edited` olur, `updated` değişen not sayısıdır ve bildirim başlığı `Notes updated` olur.
`all` true liste filtrelerini kullanır ve gönderilen numaraları yok sayar. Misafir 403 alır. Seçilen notlardan biri güncellenemezse yanıt 403 olur ve her oy durur.
Oturum açmış bir listenin toplu eylemleri önce silme, sonra düzenlemedir.

## Sahipler

Oturum açmış bir kullanıcı bir not oluşturur veya içe aktarırsa onun sahibi olur. Kimlik `userId` olarak saklanır.
Liste ve not sayfası bu kişinin adını `owner` olarak da gösterir. Kullanıcısı olmayan bir notun sahibi boştur.
Başlık veya oy değişince sahip değişmez.
Misafir not oluşturamaz ve içe aktaramaz.
Başka bir kullanıcı o notu günceller, siler, toplu siler veya silme eylemini çalıştırırsa 403 alır ve satır durur.
Sahibi olmayan bir notu oturum açmış her kullanıcı değiştirebilir. Bir notu silmek için oturum açmış bir kullanıcı gerekir.
Misafir 403 alır ve satır durur.
Bu, `DELETE /admin/notes/{note}`, toplu silme ve silme eylemi için geçerlidir.

## Yorumlar

`GET /admin/notes/{note}/comments` o notun yorumlarını eskiden yeniye listeler.
`tab` `all` veya `mine` olur. Liste bu iki sekmeyi döndürür ve açık olanı işaretler.
`mine` veya `mine=true` yalnız oturum açmış kullanıcının yazdığı yorumları bırakır. Misafir bunu
isterse 401 alır. Başka bir sekme 422 döner. Dışa aktarma aynı filtreyi kullanır.
`sort=body` metne göre sıralar. `direction=desc` bu sırayı ya da varsayılan kimlik sırasını ters çevirir.
Liste `sort` döndürür. `sort` sorgusu yoksa kolon `id` olur. Yön kuralları not listesiyle aynıdır.
`columns` `body`, `author`, `created` ve `updated` kolonlarını seçer. Varsayılan dördüdür. `columns=author` yalnız o kolonu döndürür.
Her yorum `createdAt` ve `updatedAt` içerir. `sort=created` o zamana göre sıralar. `sort=updated` son değişmeye göre sıralar. Dışa aktarma başlığı `body,author` olarak kalır.
`updated` aynı `today`, `before` ve `after` değerlerini yorumun son değişme zamanı için kullanır. Başka bir değer 422 döner.
Dışa aktarma ve `all` ile toplu silme bunu da kullanır.
Bir yorum kuralı `body` için `contains`, `starts`, `ends`, `eq` veya `ne` kullanır. Her kural eşleşmelidir. Dışa aktarma ve `all` ile toplu silme bu kuralları da kullanır.
Bilinmeyen bir ad 422 döner. Yorum kayıtları yine `body` içerir.
`sort=author` 422 döner çünkü yazar bir sıralama kolonu değildir. Gövde kolonu sıralanabilir olarak işaretlenir.
Not listesiyle aynı `per_page` değerlerini ve aynı `lastPage`, `from`, `to` ve `links` alanlarını kullanır.
`previous` ve `next` o notun aramasını, sıralamasını, sekmesini, kolonlarını ve `per_page` değerini korur.
Yorum listesi aynı `links.pages` numaralarını kullanır.
Her yorum kaydı `url` içerir. Bu, o yorumun adresidir. Eşleşen yorum yoksa `empty` başlığı `No comments` olur.
Satırı olan bir listenin `empty` değeri boştur.
Liste `heading` olarak `Comments` ve `breadcrumbs` döndürür: Dashboard, Notes, notun başlığı, sonra Comments.
Notun başlığı o nota bağlanır. Açık sayfanın `url` değeri boştur.
`GET /admin/notes/{note}/comments/{comment}` o yorumu okur. `heading` yorumun gövdesidir.
`breadcrumbs` sırası Dashboard, Notes, notun başlığı, Comments, sonra gövdedir. Comments o notun yorum listesine bağlanır.
Açık sayfanın `url` değeri boştur. `Details` gövde, yazar ve oluşturulma zamanını tutar. Ayrıca `updated` tutar ve bu değer `updatedAt` ile aynıdır. Oluşturulma değeri `createdAt` ile aynıdır.
Bir yorumu düzenlemek `updatedAt` değerini değiştirir ve `createdAt` değerini olduğu gibi bırakır.
Yazarı olmayan bir yorumun yazar alanı boştur. Sayfa liste formunu döndürür ve `state.body` güncel gövdedir.
Misafir sayfada eylem görmez. Oturum açmış her kullanıcı kopyalamayı görür.
`POST /admin/notes/{note}/comments/{comment}/replicate` gövdeyi aynı nota kopyalar ve yazarı çağıran kişi yapar.
Asıl yorum durur. Misafir 401 alır. Başka bir nottaki yorum 404 döner.
Her satırda görüntüleme vardır. Düzenleme ve silme yalnız yorumun yazarı veya notun sahibi içindir.
Başka bir nota ait yorum 404 döner.
Liste ayrıca `filters` döndürür. `author` bir seçim filtresidir. Değeri bir kullanıcı numarasıdır veya yazarı olmayan bir yorum için `none` olur.
Boş bir değer onu kapalı bırakır. Başka bir değer 422 döner. Seçenekler o nottaki yorumların yazarlarıdır; yazarı olmayan bir yorum varsa `No author` da eklenir.
`created` değeri `today`, `before` veya `after` olur ve UTC uygulama saatiyle karşılaştırılır. Başka bir değer 422 döner.
Dışa aktarma ve `all` ile toplu silme her iki filtreyi de kullanır. Benim sekmesi de uygulanır, bu yüzden ikisi listeyi boş bırakabilir.
Eylemleri o not için oluşturma, dışa aktarma ve içe aktarmadır. Toplu silme onay ister.
`search` yalnız o notun yorum metnini eşleştirir.
Boş bir arama her yorumu döndürür. Yüzde işareti düz bir karakterdir.
`GET /admin/notes/{note}/comments/export` `body` ve `author` kolonlarıyla `comments.csv` indirir.
`ids` indirmeyi bu nottaki o yorumlarla sınırlar. Boş bir değer her eşleşmeyi dışa aktarır. Diğer filtreler de uygulanır.
Başka bir nottaki yorum dışarıda kalır. Tekrar eden bir numara, boş bir parça veya tam sayı olmayan bir değer 422 döner. Başlık `body,author` olarak kalır.
Aynı arama ve sıralamayı kullanır, sayfalamayı yok sayar ve kullanıcısı olmayan yorumun yazar hücresini boş bırakır.
Gövdede virgül veya tırnak kaçırılır. `=` ile başlayan bir gövdenin başına işaret konur ki hesap tablosu onu formül sanmasın.
`POST /admin/notes/{note}/comments/import` aynı `body,author` dosyasını okur. Çağıran oturum açmış olmalıdır; değilse yanıt 401 olur.
İçe aktarılan her satır o nota yazılır ve yazar oturum açmış kullanıcı olur. Dosyadaki yazar hücresi yok sayılır.
Boş bir gövde, 1000 karakterden uzun bir gövde veya farklı bir başlık 422 döner ve o dosyadan hiçbir satır kaydedilmez.
İkinci veri satırındaki boş bir gövde `Row 2: body is empty.` der. Hatalı bir başlık `The header must be body,author.` der.
Satırı olmayan bir başlık hiçbir şey içe aktarmaz. Olmayan bir not 404 döner.
Yorum listesi bu formu da içerir. `body` zorunludur ve en fazla 1000 karakter olabilir.
Her yorum satırı düzenlenebilir veya silinebilir. Silme onay ister.
Misafir yalnız dışa aktarmayı görür. Oluşturma ve içe aktarma oturum açmış her kullanıcıda görünür.
Düzenleme ve silme, çağıran yorumu yazdıysa veya notun sahibiyse görünür.
Toplu silme, kullanıcı notun sahibiyse veya sayfadaki en az bir yorumu silebiliyorsa görünür.
`POST /admin/notes/{note}/comments` bir yorum ekler. Çağıran oturum açmış olmalıdır; değilse yanıt 401 olur.
Gövde zorunludur ve en fazla 1000 karakter olabilir. Yorum o kullanıcıyı `userId` olarak saklar ve kullanıcının adını `author` olarak gösterir.
Kullanıcısı olmayan bir yorumun yazarı boştur. Gövde düzenlenince yazar değişmez.
`PATCH /admin/notes/{note}/comments/{comment}` gövdeyi, yazan kişi veya notun sahibi değiştirir.
Yazar aynı kalır. `DELETE /admin/notes/{note}/comments/{comment}` yorumu aynı kural ile siler.
`POST /admin/notes/{note}/comments/bulk` o nottaki seçili yorumları siler. `confirmed` yoksa onay ister
ve hiçbir şey silmez. `all` true olursa o notta liste filtrelerine uyan her yorum silinir ve gönderilen numaralar yok sayılır.
Çağıran her eşleşmeyi silebilmelidir. Aksi halde yanıt 403 olur ve hiçbir yorum silinmez.
Misafir 401 alır. Başka bir kullanıcı 403 alır. Olmayan bir yorum veya başka notun
yorumu 404 döner ve hiçbir şey silinmez. Bilinmeyen bir eylem 422 döner.
Başka bir kullanıcı 403 alır. Misafir 401 alır. Başka bir nota ait yorum 404 döner.
Not silinince yorumları da silinir.

`POST /_filament/action`, `name` değeri `delete` ve bir `record` kimliği ile o notu
onaydan sonra siler. `confirmed` yoksa bir pencere açar ve satırı bırakır. Onaylı bir
silme, not yoksa 404 döner. Farklı bir eylem adı satırı silmez.
