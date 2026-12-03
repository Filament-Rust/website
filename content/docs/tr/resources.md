# Kaynaklar

Bir resource tek bir modeli anlatır. Sandbox bunu notlar için kullanır.

`form` alanları listeler. `table_columns` sıralanabilir ve aranabilir kolonları listeler.
Bilinmeyen kolon adları, SQL kurulmadan önce reddedilir.

`GET /admin/notes` satırları MySQL'den okur. `search` başlıkta arar.
`sort` `title` veya `votes` olur. `direction=desc` sırayı tersine çevirir.
`votes_min` oyları en az bu sayı olan satırları bırakır. `has_comments=true` en az bir yorumu olan
notları bırakır. `has_comments=false` hiç yorumu olmayanları bırakır. `mine=true` yalnız oturum açmış kullanıcının
notlarını bırakır. Misafir `mine=true` isterse 401 alır. `per_page` 10, 15, 25 veya 50 olabilir.
Varsayılan 15'tir. Başka bir sayı 422 döner. Dışa aktarma aynı filtreleri kullanır ve sayfalanmaz.
`GET /admin/notes/export` aynı satırları CSV olarak indirir. Virgül ve tırnak işaretleri kaçırılır.
`=` ile başlayan bir hücrenin başına önek konur; böylece hesap tablosu onu formül olarak çalıştırmaz.
`POST /admin/notes/import` bu CSV'yi okur. Çağıran oturum açmış olmalıdır; değilse yanıt 401 olur.
Başlık satırı `title,votes` olmalıdır. Bir satır geçersizse dosyanın tamamı reddedilir; yarım bir içe aktarma kaydedilmez.

`POST /admin/notes`, `title` ve `votes` ile bir satır oluşturur. Çağıran oturum açmış olmalıdır; değilse
yanıt 401 olur ve hiçbir şey kaydedilmez. Doğrulamayı geçemeyen bir form yine 422 döner. Formun dışındaki alanlar yok sayılır.
Bir notu oluşturmak, güncellemek ve silmek bir başarı bildirimi döndürür. Reddedilen bir form döndürmez.
Dosya içe aktarma ve onaylı toplu silme de bir bildirim döndürür.
`GET /admin/notes/{note}` tek satırı okur ve bir infolist ekler. Girdiler Title, Votes ve Comments olur.
Yorum sayısı listenin her satırında da görünür. Bu bir sıralama kolonu değildir.
Aynı sayfa bir comments ilişkisi listeler. Sayısı infolist ile aynıdır ve adresi
`GET /admin/notes/{note}/comments` olur. `PATCH /admin/notes/{note}` bu iki kolonu değiştirir,
`DELETE /admin/notes/{note}` satırı siler. Olmayan bir not 404 döner. Başlık yoksa veya
çok uzunsa yanıt 422 olur.

`POST /admin/notes/bulk` seçilen satırları siler. `confirmed` yoksa onay ister ve
hiçbir satırı silmez. Bilinmeyen bir eylem 422 döner.

Oturum açmış bir kullanıcı bir not oluşturur veya içe aktarırsa onun sahibi olur. Kimlik `userId` olarak saklanır.
Liste ve not sayfası bu kişinin adını `owner` olarak da gösterir. Kullanıcısı olmayan bir notun sahibi boştur.
Başlık veya oy değişince sahip değişmez.
Misafir not oluşturamaz ve içe aktaramaz.
Başka bir kullanıcı o notu günceller, siler, toplu siler veya silme eylemini çalıştırırsa 403 alır ve satır durur.
Sahibi olmayan bir notu oturum açmış her kullanıcı değiştirebilir. Bir notu silmek için oturum açmış bir kullanıcı gerekir.
Misafir 403 alır ve satır durur.
Bu, `DELETE /admin/notes/{note}`, toplu silme ve silme eylemi için geçerlidir.

`GET /admin/notes/{note}/comments` o notun yorumlarını eskiden yeniye listeler.
`sort=body` metne göre sıralar. `direction=desc` bu sırayı ya da varsayılan kimlik sırasını ters çevirir.
`sort=author` 422 döner çünkü yazar bir sıralama kolonu değildir. Gövde kolonu sıralanabilir olarak işaretlenir.
Not listesiyle aynı `per_page` değerlerini kullanır. `search` yalnız o notun yorum metnini eşleştirir.
Boş bir arama her yorumu döndürür. Yüzde işareti düz bir karakterdir.
`GET /admin/notes/{note}/comments/export` `body` ve `author` kolonlarıyla `comments.csv` indirir.
Aynı arama ve sıralamayı kullanır, sayfalamayı yok sayar ve kullanıcısı olmayan yorumun yazar hücresini boş bırakır.
Gövdede virgül veya tırnak kaçırılır. `=` ile başlayan bir gövdenin başına işaret konur ki hesap tablosu onu formül sanmasın.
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
