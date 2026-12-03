# Genel bakış

Filament Rust, Filament 5.x'in Laravel Rust için resmi olmayan bir topluluk uyarlamasıdır.

## Resource nedir

Bir resource bir Rust tipidir. `form` bir şema döndürür. `table_columns` kolonları adlandırır.
Panel bu şemayı tarayıcıya JSON olarak gönderir. React renderer onu çizer.

## Panel kabuğu

`GET /admin` kabuğu döndürür. Gezinme, `/admin/dashboard` adresinde Dashboard ve `/admin/notes`
adresinde Notes içerir. Her birinin etiketi ve simgesi vardır. Misafirin `user` alanı boştur.
Oturum açmış çağıran kişinin adı ve e-postası gelir.

```json
{
  "navigation": [
    { "label": "Dashboard", "url": "/admin/dashboard", "icon": "chart-bar" },
    { "label": "Notes", "url": "/admin/notes", "icon": "document-text" }
  ],
  "user": null
}
```

## Canlı alanlar

Bir alan `live` ise tarayıcı yeni durumu sunucuya gönderir. Sunucu closure'ları çalıştırır ve
sonraki durumu döndürür. Tarayıcı kuralları yeniden uygulamaz.

## Pano

`GET /admin/dashboard` notları sayar, oylarını toplar ve yorumları sayar. Sayılar MySQL'den gelir.
Boş bir tablo sıfır döner. `mine=true` yalnız oturum açmış kullanıcının notlarını sayar ve o
notlardaki yorumları sayar. Başkasının yazdığı yorum da dahildir. Başka birinin notundaki yorum
dışarıda kalır. Misafir bunu isterse 401 alır.
Aynı yanıt `Notes by owner` adlı bir çubuk grafik içerir. Her nokta bir sahibin adı ve not sayısıdır.
Kullanıcısı olmayan notlar `No owner` etiketli tek bir noktadır. Sahipler ada göre sıralanır.
`mine=true` yalnız oturum açmış kullanıcının noktasını bırakır. O kullanıcının notu yoksa grafik boştur.

## Kimlik doğrulama

`POST /admin/login` e-posta ve parola ile oturum açar. E-posta küçük harfle eşleşir.
Yanlış parola 422 döner ve ziyaretçi oturum açmamış kalır. `GET /admin/me` oturum açmış kullanıcıyı
döndürür; misafir için 401 döner. `POST /admin/logout` oturumu kapatır. Not silme bu oturumu kabul eder.

## Arama

`GET /admin/search` notları başlığa veya bir yorumun metnine göre bulur. Bir not bir kez listelenir.
Boş bir arama hiçbir şey döndürmez. En fazla
beş sonuç gelir. Her birinin o nota giden bir bağlantısı ve sahibinin adı vardır.
Kullanıcısı olmayan bir notun sahibi boştur. Yüzde işareti düz bir karakterdir.
`mine=true` sonuçları oturum açmış kullanıcıyla sınırlar. Misafir bunu isterse 401 alır.

> Bu proje Filament ekibiyle bağlantılı değildir.
