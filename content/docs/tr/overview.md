# Genel bakış

Filament Rust, Filament 5.x'in Laravel Rust için resmi olmayan bir topluluk uyarlamasıdır.

Bir resource bir Rust tipidir. `form` bir şema döndürür. `table_columns` kolonları adlandırır.
Panel bu şemayı tarayıcıya JSON olarak gönderir. React renderer onu çizer.

Bir alan `live` ise tarayıcı yeni durumu sunucuya gönderir. Sunucu closure'ları çalıştırır ve
sonraki durumu döndürür. Tarayıcı kuralları yeniden uygulamaz.

`GET /admin/dashboard` notları sayar, oylarını toplar ve yorumları sayar. Sayılar MySQL'den gelir.
Boş bir tablo sıfır döner. `mine=true` yalnız oturum açmış kullanıcının notlarını sayar ve o
notlardaki yorumları sayar. Başkasının yazdığı yorum da dahildir. Başka birinin notundaki yorum
dışarıda kalır. Misafir bunu isterse 401 alır.

`POST /admin/login` e-posta ve parola ile oturum açar. E-posta küçük harfle eşleşir.
Yanlış parola 422 döner ve ziyaretçi oturum açmamış kalır. `GET /admin/me` oturum açmış kullanıcıyı
döndürür; misafir için 401 döner. `POST /admin/logout` oturumu kapatır. Not silme bu oturumu kabul eder.

`GET /admin/search` notları başlığa veya bir yorumun metnine göre bulur. Bir not bir kez listelenir.
Boş bir arama hiçbir şey döndürmez. En fazla
beş sonuç gelir. Her birinin o nota giden bir bağlantısı ve sahibinin adı vardır.
Kullanıcısı olmayan bir notun sahibi boştur. Yüzde işareti düz bir karakterdir.
`mine=true` sonuçları oturum açmış kullanıcıyla sınırlar. Misafir bunu isterse 401 alır.

Bu proje Filament ekibiyle bağlantılı değildir.
