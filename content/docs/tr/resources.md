# Kaynaklar

Bir resource tek bir modeli anlatır. Sandbox bunu notlar için kullanır.

`form` alanları listeler. `table_columns` sıralanabilir ve aranabilir kolonları listeler.
Bilinmeyen kolon adları, SQL kurulmadan önce reddedilir.

## Notları listeleme

`GET /admin/notes` satırları MySQL'den okur. `search` başlıkta arar.
`sort` `title` veya `votes` olur. `direction=desc` sırayı tersine çevirir.
`votes_min` oyları en az bu sayı olan satırları bırakır. `has_comments=true` en az bir yorumu olan
notları bırakır. `has_comments=false` hiç yorumu olmayanları bırakır. `mine=true` yalnız oturum açmış kullanıcının
notlarını bırakır. Misafir `mine=true` isterse 401 alır.
`tab` `all`, `mine`, `commented` veya `silent` olur. Liste bu dört sekmeyi döndürür ve açık olanı işaretler.
`commented` ve `silent`, `has_comments` değerinin yerine geçer. `mine` oturum açmış kullanıcıyı kullanır ve
misafir bunu isterse 401 alır. Başka bir sekme 422 döner. `per_page` 10, 15, 25 veya 50 olabilir.
Varsayılan 15'tir. Başka bir sayı 422 döner. Liste ayrıca `lastPage` ile bu sayfadaki satırlar için
`from` ve `to` döndürür. Boş bir sayfada `from` ve `to` boştur. Son sayfadan sonraki bir sayfa boştur
ve `lastPage` gerçek son sayfa olarak kalır. Üst eylemler oluşturma, dışa aktarma ve içe aktarmadır.
Toplu eylem silmedir ve onay ister. Her satırın da görüntüleme, düzenleme ve silme eylemi vardır.
Görüntüleme notu okur, düzenleme onu değiştirir ve silme onay ister.
Liste ayrıca `filters` döndürür. `votesMin` bir sayı filtresidir ve `votes_min` verildiğinde açıktır.
`hasComments` üç durumlu bir filtredir: `yes`, `no` veya boş. Yorumlu ve sessiz sekmeler onu ayarlar.
Dışa aktarma aynı filtreleri kullanır ve sayfalanmaz.
`GET /admin/notes/export` aynı satırları CSV olarak indirir. Virgül ve tırnak işaretleri kaçırılır.
`=` ile başlayan bir hücrenin başına önek konur; böylece hesap tablosu onu formül olarak çalıştırmaz.
`POST /admin/notes/import` bu CSV'yi okur. Çağıran oturum açmış olmalıdır; değilse yanıt 401 olur.
Başlık satırı `title,votes` olmalıdır. Bir satır geçersizse dosyanın tamamı reddedilir; yarım bir içe aktarma kaydedilmez.

## Not formu

Liste bu formu da içerir. `title` zorunludur ve en fazla 255 karakter olabilir. `votes` zorunlu bir sayıdır.
`POST /admin/notes`, `title` ve `votes` ile bir satır oluşturur. Çağıran oturum açmış olmalıdır; değilse
yanıt 401 olur ve hiçbir şey kaydedilmez. Doğrulamayı geçemeyen bir form yine 422 döner. Formun dışındaki alanlar yok sayılır.
Bir notu oluşturmak, güncellemek ve silmek bir başarı bildirimi döndürür. Reddedilen bir form döndürmez.
Dosya içe aktarma ve onaylı toplu silme de bir bildirim döndürür.

## Tek notu okuma

`GET /admin/notes/{note}` tek satırı okur ve bir infolist ekler. Listedeki formu da döndürür.
`state` güncel başlık ve oylardır. Not düzenlenince bu durum değişir.
Girdiler Title, Votes ve Comments olur.
Yorum sayısı listenin her satırında da görünür. Bu bir sıralama kolonu değildir.
Aynı sayfa bir comments ilişkisi listeler. Sayısı infolist ile aynıdır ve adresi
`GET /admin/notes/{note}/comments` olur. `PATCH /admin/notes/{note}` bu iki kolonu değiştirir,
`DELETE /admin/notes/{note}` satırı siler. Olmayan bir not 404 döner. Başlık yoksa veya
çok uzunsa yanıt 422 olur.

## Toplu silme

`POST /admin/notes/bulk` seçilen satırları siler. `confirmed` yoksa onay ister ve
hiçbir satırı silmez. Bilinmeyen bir eylem 422 döner.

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
`sort=author` 422 döner çünkü yazar bir sıralama kolonu değildir. Gövde kolonu sıralanabilir olarak işaretlenir.
Not listesiyle aynı `per_page` değerlerini ve aynı `lastPage`, `from`, `to` alanlarını kullanır.
Eylemleri o not için oluşturma, dışa aktarma ve içe aktarmadır. Toplu silme onay ister.
`search` yalnız o notun yorum metnini eşleştirir.
Boş bir arama her yorumu döndürür. Yüzde işareti düz bir karakterdir.
`GET /admin/notes/{note}/comments/export` `body` ve `author` kolonlarıyla `comments.csv` indirir.
Aynı arama ve sıralamayı kullanır, sayfalamayı yok sayar ve kullanıcısı olmayan yorumun yazar hücresini boş bırakır.
Gövdede virgül veya tırnak kaçırılır. `=` ile başlayan bir gövdenin başına işaret konur ki hesap tablosu onu formül sanmasın.
`POST /admin/notes/{note}/comments/import` aynı `body,author` dosyasını okur. Çağıran oturum açmış olmalıdır; değilse yanıt 401 olur.
İçe aktarılan her satır o nota yazılır ve yazar oturum açmış kullanıcı olur. Dosyadaki yazar hücresi yok sayılır.
Boş bir gövde, 1000 karakterden uzun bir gövde veya farklı bir başlık 422 döner ve o dosyadan hiçbir satır kaydedilmez.
Satırı olmayan bir başlık hiçbir şey içe aktarmaz. Olmayan bir not 404 döner.
Yorum listesi bu formu da içerir. `body` zorunludur ve en fazla 1000 karakter olabilir.
Her yorum satırı düzenlenebilir veya silinebilir. Silme onay ister.
`POST /admin/notes/{note}/comments` bir yorum ekler. Çağıran oturum açmış olmalıdır; değilse yanıt 401 olur.
Gövde zorunludur ve en fazla 1000 karakter olabilir. Yorum o kullanıcıyı `userId` olarak saklar ve kullanıcının adını `author` olarak gösterir.
Kullanıcısı olmayan bir yorumun yazarı boştur. Gövde düzenlenince yazar değişmez.
`PATCH /admin/notes/{note}/comments/{comment}` gövdeyi, yazan kişi veya notun sahibi değiştirir.
Yazar aynı kalır. `DELETE /admin/notes/{note}/comments/{comment}` yorumu aynı kural ile siler.
`POST /admin/notes/{note}/comments/bulk` o nottaki seçili yorumları siler. `confirmed` yoksa onay ister
ve hiçbir şey silmez. Misafir 401 alır. Başka bir kullanıcı 403 alır. Olmayan bir yorum veya başka notun
yorumu 404 döner ve hiçbir şey silinmez. Bilinmeyen bir eylem 422 döner.
Başka bir kullanıcı 403 alır. Misafir 401 alır. Başka bir nota ait yorum 404 döner.
Not silinince yorumları da silinir.

`POST /_filament/action`, `name` değeri `delete` ve bir `record` kimliği ile o notu
onaydan sonra siler. `confirmed` yoksa bir pencere açar ve satırı bırakır. Onaylı bir
silme, not yoksa 404 döner. Farklı bir eylem adı satırı silmez.
