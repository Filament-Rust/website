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

`GET /admin/dashboard` `heading` olarak `Dashboard` ve tek bir breadcrumb döndürür. O breadcrumb Dashboard olur ve `url` değeri boştur.
Notları sayar, oylarını toplar ve yorumları sayar. Sayılar MySQL'den gelir.
Boş bir tablo sıfır döner. `mine=true` yalnız oturum açmış kullanıcının notlarını sayar ve o
notlardaki yorumları sayar. Başkasının yazdığı yorum da dahildir. Başka birinin notundaki yorum
dışarıda kalır. Misafir bunu isterse 401 alır.
Aynı yanıt `Notes by owner` adlı bir çubuk grafik içerir. Her nokta bir sahibin adı ve not sayısıdır.
Kullanıcısı olmayan notlar `No owner` etiketli tek bir noktadır. Sahipler ada göre sıralanır.
`mine=true` yalnız oturum açmış kullanıcının noktasını bırakır. O kullanıcının notu yoksa grafik boştur.
Aynı yanıt `tables` içerir. İlk tablo `Recent notes` başlıklıdır ve kolonları `title`, `votes`, `owner`, `created` ve `updated` olur.
En fazla beş notu, en yeniden başlayarak listeler. Her satır `createdAt` ve `updatedAt` içerir ve `/admin/notes/{id}` adresine bağlanır.
`mine=true` yalnız oturum açmış kullanıcının notlarını listeler. Boş bir tabloda kayıt yoktur.

## Kimlik doğrulama

`POST /admin/login` e-posta ve parola ile oturum açar. E-posta küçük harfle eşleşir.
Yanlış parola 422 döner ve ziyaretçi oturum açmamış kalır. `GET /admin/me` oturum açmış kullanıcıyı
döndürür; misafir için 401 döner. `POST /admin/logout` oturumu kapatır. Not silme bu oturumu kabul eder.
`GET /admin/profile` oturum açmış kullanıcının adını ve e-postasını okur. Misafir 401 alır.
`PATCH /admin/profile` ad ve e-postayı değiştirir. E-posta küçük harfle saklanır. Başka bir kullanıcıda olan e-posta 422 döner ve profil durur.
`password` göndermek `currentPassword` ve `passwordConfirmation` da ister. Yanlış güncel parola 422 döner ve ileti `The password is incorrect.` olur.
Onay uyuşmazsa 422 döner. 8 karakterden kısa bir parola 422 döner. Eski parola artık oturum açmaz ve yeni parola çalışır.
Yanıtın bildirim başlığı `Profile updated` olur.
`POST /admin/forgot-password` hesabı olan e-postaya bir sıfırlama bağlantısı gönderir. Yanıt iletisi her zaman `If that email has an account, we've sent it a reset link.` olur.
Bir dakika içindeki ikinci istek başka bir bağlantı göndermez.
`POST /admin/reset-password` `email`, `token`, `password` ve `passwordConfirmation` ile yeni parola yazar. Parola en az 8 karakter olmalı ve onay eşleşmelidir.
Yanlış veya kullanılmış bir token 422 döner ve ileti `This password reset token is invalid.` olur. Eski parola artık oturum açmaz. Yanıt kullanıcıyı oturum açmış yapmaz.
Bildirim başlığı `Password reset` olur.
`POST /admin/email/verification-notification` oturum açmış kullanıcıya bir doğrulama bağlantısı e-postalar. Yanıt iletisi `We've sent a verification link.` olur. Misafir 401 alır. Adresi doğrulanmış bir kullanıcı `Your email is already verified.` alır ve e-posta gitmez.
`GET /admin/email/verify/{id}/{hash}` imzalı bağlantıyı açar ve `emailVerifiedAt` yazar. Bildirim başlığı `Email verified` olur. Aynı bağlantı ikinci kez de başarılı olur. Başka bir kullanıcıya ait bağlantı 403 döner ve ileti `This verification link is invalid.` olur.

## Arama

`GET /admin/search` notları başlığa veya bir yorumun metnine göre bulur. Bir not bir kez listelenir.
Boş bir arama hiçbir şey döndürmez ve `empty` boştur. Eşleşen not yoksa `empty` başlığı `No results` olur.
Not bulan bir aramanın `empty` değeri boştur. En fazla
beş sonuç gelir. Her birinin o nota giden bir bağlantısı, sahibinin adı ve `createdAt` değeri vardır. `updatedAt` değeri de vardır.
Kullanıcısı olmayan bir notun sahibi boştur. Her sonuç eşleşmenin yerini söyler: `title`, `comment`
veya `both`. Bir yorum eşleştiyse `detail` o nottaki en eski eşleşen yorumdur. Yalnız başlık
eşleşmesinde `detail` boştur. Yüzde işareti düz bir karakterdir.
`mine=true` sonuçları oturum açmış kullanıcıyla sınırlar. Misafir bunu isterse 401 alır.

> Bu proje Filament ekibiyle bağlantılı değildir.
