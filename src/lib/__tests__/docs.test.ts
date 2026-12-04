import { docLocale, docNames, filterLines, readDoc } from '@/lib/docs';
import { DOC_NAV, pageFromMarkdown } from '@/lib/docs-text';

describe('filterLines', () => {
  it('keeps the lines that match the query', () => {
    expect(filterLines('Hello\nRust\npanel', 'rust')).toBe('Rust');
  });

  it('returns the whole document when the query is blank', () => {
    expect(filterLines('Hello\nRust', '  ')).toBe('Hello\nRust');
  });
});

describe('documentation locales', () => {
  it('treats Turkish as Turkish and everything else as English', () => {
    expect(docLocale('tr')).toBe('tr');
    expect(docLocale('en')).toBe('en');
    expect(docLocale(undefined)).toBe('en');
  });

  it('ships the same pages in English and Turkish', () => {
    expect(docNames()).toEqual(['overview', 'resources']);
    for (const name of docNames()) {
      const english = readDoc(name, 'en');
      const turkish = readDoc(name, 'tr');
      expect(english).not.toBe(turkish);
      expect(turkish.length).toBeGreaterThan(40);
    }
  });

  it('reads the Turkish overview and falls back to English for an unknown locale', () => {
    expect(readDoc('overview', 'tr')).toContain('Genel bakış');
    expect(readDoc('overview', 'fr')).toContain('Overview');
  });

  it('gives both languages the same section outline', () => {
    for (const name of docNames()) {
      const english = pageFromMarkdown(name, readDoc(name, 'en'));
      const turkish = pageFromMarkdown(name, readDoc(name, 'tr'));
      expect(english.headings.length).toBeGreaterThan(2);
      expect(turkish.headings.map((heading) => heading.level)).toEqual(
        english.headings.map((heading) => heading.level)
      );
    }
    const listed = DOC_NAV.flatMap((group) => [...group.pages]).sort();
    expect(listed).toEqual([...docNames()].sort());
  });

  it('describes the note form in both languages', () => {
    expect(readDoc('resources', 'en')).toContain('`votes` is a required number');
    expect(readDoc('resources', 'tr')).toContain('`votes` zorunlu bir sayıdır');
    expect(readDoc('resources', 'en')).toContain('`today`, `before`, and `after` compare the note\'s creation date');
    expect(readDoc('resources', 'tr')).toContain('`today`, `before` ve `after`, notun oluşturulma tarihini');
    expect(readDoc('resources', 'en')).toContain('`Details` holds title, votes, owner, and created');
    expect(readDoc('resources', 'tr')).toContain('`Details` başlık, oy, sahibi ve oluşturulma zamanını tutar');
    expect(readDoc('overview', 'en')).toContain('A search with no matching note returns `empty` with heading `No results`');
    expect(readDoc('overview', 'tr')).toContain('Eşleşen not yoksa `empty` başlığı `No results` olur');
    expect(readDoc('overview', 'en')).toContain('each with a link to that note, the owner\'s name, and `createdAt`');
    expect(readDoc('overview', 'tr')).toContain('sahibinin adı ve `createdAt` değeri vardır');
    expect(readDoc('resources', 'en')).toContain('with `state` set to the current title and votes');
    expect(readDoc('resources', 'tr')).toContain('`state` güncel başlık ve oylardır');
    expect(readDoc('resources', 'en')).toContain('Each row also has view, edit, and delete');
    expect(readDoc('resources', 'tr')).toContain('Her satırın da görüntüleme, düzenleme ve silme eylemi vardır');
    expect(readDoc('resources', 'en')).toContain('Row 2: title is empty.');
    expect(readDoc('resources', 'tr')).toContain('Row 2: title is empty.');
    expect(readDoc('resources', 'en')).toContain('Row 2: body is empty.');
    expect(readDoc('resources', 'tr')).toContain('Row 2: body is empty.');
    expect(readDoc('resources', 'en')).toContain('Notes with no owner come first, then owners in the order');
    expect(readDoc('resources', 'tr')).toContain('Sahibi olmayan notlar önce gelir, sonra sahipler');
    expect(readDoc('resources', 'en')).toContain('The default is `title` and `asc`');
    expect(readDoc('resources', 'tr')).toContain('Varsayılan `title` ve `asc` olur');
    expect(readDoc('resources', 'en')).toContain('With no `sort` query the column is `id`');
    expect(readDoc('resources', 'tr')).toContain('`sort` sorgusu yoksa kolon `id` olur');
    expect(readDoc('resources', 'en')).toContain('Comments are not copied. The original note stays.');
    expect(readDoc('resources', 'tr')).toContain('Yorumlar kopyalanmaz. Asıl not durur.');
    expect(readDoc('overview', 'en')).toContain('returns `heading` `Dashboard` and one breadcrumb, Dashboard, with a null `url`');
    expect(readDoc('overview', 'tr')).toContain('`heading` olarak `Dashboard` ve tek bir breadcrumb döndürür');
    expect(readDoc('resources', 'en')).toContain('The list also returns `heading` `Notes` and `breadcrumbs`');
    expect(readDoc('resources', 'tr')).toContain('Liste ayrıca `heading` olarak `Notes` ve `breadcrumbs` döndürür');
    expect(readDoc('resources', 'en')).toContain('The page returns `heading` set to the note title, and `breadcrumbs`');
    expect(readDoc('resources', 'tr')).toContain('Sayfa `heading` olarak notun başlığını ve `breadcrumbs` döndürür');
    expect(readDoc('overview', 'en')).toContain('If that email has an account, we\'ve sent it a reset link.');
    expect(readDoc('overview', 'tr')).toContain('If that email has an account, we\'ve sent it a reset link.');
    expect(readDoc('overview', 'en')).toContain('This password reset token is invalid.');
    expect(readDoc('overview', 'en')).toContain('We\'ve sent a verification link.');
    expect(readDoc('overview', 'tr')).toContain('We\'ve sent a verification link.');
    expect(readDoc('overview', 'en')).toContain('This verification link is invalid.');
    expect(readDoc('overview', 'tr')).toContain('This verification link is invalid.');
    expect(readDoc('overview', 'tr')).toContain('This password reset token is invalid.');
    expect(readDoc('overview', 'en')).toContain('`GET /admin/profile` reads the signed-in user');
    expect(readDoc('overview', 'tr')).toContain('`GET /admin/profile` oturum açmış kullanıcının adını');
    expect(readDoc('overview', 'en')).toContain('The password is incorrect.');
    expect(readDoc('overview', 'tr')).toContain('The password is incorrect.');
    expect(readDoc('resources', 'en')).toContain('`pinned` is a toggle');
    expect(readDoc('resources', 'tr')).toContain('`pinned` bir açma kapama alanıdır');
    expect(readDoc('resources', 'en')).toContain('`pinned=yes` keeps pinned notes');
    expect(readDoc('resources', 'tr')).toContain('`pinned=yes` sabitlenmiş notları tutar');
    expect(readDoc('resources', 'en')).toContain('`POST /admin/notes/{note}/attachment`');
    expect(readDoc('resources', 'tr')).toContain('`POST /admin/notes/{note}/attachment`');
    expect(readDoc('resources', 'en')).toContain('The attachment field must be an image.');
    expect(readDoc('resources', 'tr')).toContain('The attachment field must be an image.');
    expect(readDoc('resources', 'en')).toContain('`action` `edit` sets `votes`');
    expect(readDoc('resources', 'tr')).toContain('`action` `edit` seçilen notların `votes` değerini yazar');
    expect(readDoc('resources', 'en')).toContain('`rules` is a query filter');
    expect(readDoc('resources', 'tr')).toContain('`rules` bir sorgu filtresidir');
    expect(readDoc('resources', 'en')).toContain('A comment rule uses `body`');
    expect(readDoc('resources', 'tr')).toContain('Bir yorum kuralı `body` için');
    expect(readDoc('resources', 'en')).toContain('`links.pages` lists the page numbers to show');
    expect(readDoc('resources', 'tr')).toContain('`links.pages` gösterilecek sayfa numaralarını listeler');
    expect(readDoc('resources', 'en')).toContain('The comment list uses the same `links.pages` numbers');
    expect(readDoc('resources', 'tr')).toContain('Yorum listesi aynı `links.pages` numaralarını kullanır');
    expect(readDoc('resources', 'en')).toContain('Editing a note changes `updatedAt` and leaves `createdAt` as it was');
    expect(readDoc('resources', 'tr')).toContain('Bir notu düzenlemek `updatedAt` değerini değiştirir');
    expect(readDoc('resources', 'en')).toContain('Editing a comment changes `updatedAt` and leaves `createdAt`');
    expect(readDoc('resources', 'tr')).toContain('Bir yorumu düzenlemek `updatedAt` değerini değiştirir');
    expect(readDoc('resources', 'en')).toContain('up to five comments, oldest first');
    expect(readDoc('resources', 'tr')).toContain('en fazla beş yorumu, eskiden yeniye listeler');
    expect(readDoc('resources', 'en')).toContain('`ids` limits the export to those rows');
    expect(readDoc('resources', 'tr')).toContain('`ids` dışa aktarmayı o satırlarla sınırlar');
    expect(readDoc('resources', 'en')).toContain('`ids` limits that download to those comments on this note');
    expect(readDoc('resources', 'tr')).toContain('`ids` indirmeyi bu nottaki o yorumlarla sınırlar');
    expect(readDoc('resources', 'en')).toContain('copies the body onto the same note and sets the author to the caller');
    expect(readDoc('resources', 'tr')).toContain('gövdeyi aynı nota kopyalar ve yazarı çağıran kişi yapar');
    expect(readDoc('resources', 'en')).toContain('`GET /admin/notes/{note}/comments/{comment}` reads that comment');
    expect(readDoc('resources', 'tr')).toContain('`GET /admin/notes/{note}/comments/{comment}` o yorumu okur');
    expect(readDoc('resources', 'en')).toContain('`Details` holds body, author, and created');
    expect(readDoc('resources', 'tr')).toContain('`Details` gövde, yazar ve oluşturulma zamanını tutar');
    expect(readDoc('resources', 'en')).toContain('The list returns `heading` `Comments` and `breadcrumbs`');
    expect(readDoc('resources', 'tr')).toContain('Liste `heading` olarak `Comments` ve `breadcrumbs` döndürür');
    expect(readDoc('overview', 'en')).toContain('The first table is `Recent notes`');
    expect(readDoc('overview', 'tr')).toContain('İlk tablo `Recent notes` başlıklıdır');
    expect(readDoc('overview', 'en')).toContain('`detail` is the oldest matching comment on that note');
    expect(readDoc('overview', 'tr')).toContain('`detail` o nottaki en eski eşleşen yorumdur');
    expect(readDoc('resources', 'en')).toContain('Someone else\'s note stays view-only');
    expect(readDoc('resources', 'tr')).toContain('Başkasının notu yalnız görüntülenir');
    expect(readDoc('resources', 'en')).toContain('`all` set to true deletes every comment on that note');
    expect(readDoc('resources', 'tr')).toContain('`all` true olursa o notta liste filtrelerine uyan her yorum silinir');
    expect(readDoc('resources', 'en')).toContain('`all` set to true deletes every note that matches the list filters');
    expect(readDoc('resources', 'tr')).toContain('`all` true olursa liste filtrelerine uyan her not silinir');
    expect(readDoc('resources', 'en')).toContain('`author` is a select filter. Its value is a user id, or `none` for a comment with no author');
    expect(readDoc('resources', 'tr')).toContain('`author` bir seçim filtresidir. Değeri bir kullanıcı numarasıdır');
    expect(readDoc('resources', 'en')).toContain('Both URLs keep the current search, sort, filters, tab, columns, and `per_page`');
    expect(readDoc('resources', 'tr')).toContain('İki adres de güncel aramayı, sıralamayı, filtreleri, sekmeyi, kolonları ve `per_page` değerini korur');
    expect(readDoc('resources', 'en')).toContain('`columns` chooses the visible columns');
    expect(readDoc('resources', 'tr')).toContain('`columns` görünen kolonları seçer');
    expect(readDoc('resources', 'en')).toContain('`sort=created` orders by that time, and `direction=desc` lists the newest note first');
    expect(readDoc('resources', 'tr')).toContain('`sort=created` o zamana göre sıralar. `direction=desc` en yeni notu başa alır');
    expect(readDoc('resources', 'en')).toContain('`columns` chooses `body`, `author`, `created`, and `updated`');
    expect(readDoc('resources', 'tr')).toContain('`columns` `body`, `author`, `created` ve `updated` kolonlarını seçer');
    expect(readDoc('resources', 'en')).toContain('`owner` is a select filter');
    expect(readDoc('resources', 'tr')).toContain('`owner` bir seçim filtresidir');
    expect(readDoc('resources', 'en')).toContain('When `total` is 0 the list returns `empty`, with heading `No notes`');
    expect(readDoc('resources', 'tr')).toContain('`total` 0 ise liste `empty` döndürür ve başlığı `No notes` olur');
    expect(readDoc('resources', 'en')).toContain('When no comment matches, `empty` has heading `No comments`');
    expect(readDoc('resources', 'tr')).toContain('Eşleşen yorum yoksa `empty` başlığı `No comments` olur');
    expect(readDoc('resources', 'en')).toContain('An empty match has count `0` and null `min` and `max`');
    expect(readDoc('resources', 'tr')).toContain('Eşleşme yoksa sayı `0` olur, `min` ve `max` boştur');
    expect(readDoc('resources', 'en')).toContain('The votes summary is a `sum` of every matching note');
    expect(readDoc('resources', 'tr')).toContain('Oy özeti, diğer sayfalardaki notlar dahil');
    expect(readDoc('resources', 'en')).toContain('`votesMin` is a number filter and is active when `votes_min` is set');
    expect(readDoc('resources', 'tr')).toContain('`votesMin` bir sayı filtresidir ve `votes_min` verildiğinde açıktır');
    expect(readDoc('resources', 'en')).toContain('Each comment row can be edited or deleted');
    expect(readDoc('resources', 'tr')).toContain('Her yorum satırı düzenlenebilir veya silinebilir');
    expect(readDoc('resources', 'en')).toContain('`mine`, or `mine=true`, keeps only comments written by the signed-in user');
    expect(readDoc('resources', 'tr')).toContain('`mine` veya `mine=true` yalnız oturum açmış kullanıcının yazdığı yorumları bırakır');
  });
});
