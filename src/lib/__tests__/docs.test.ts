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
    expect(readDoc('resources', 'en')).toContain('with `state` set to the current title and votes');
    expect(readDoc('resources', 'tr')).toContain('`state` güncel başlık ve oylardır');
    expect(readDoc('resources', 'en')).toContain('Each row also has view, edit, and delete');
    expect(readDoc('resources', 'tr')).toContain('Her satırın da görüntüleme, düzenleme ve silme eylemi vardır');
    expect(readDoc('resources', 'en')).toContain('`votesMin` is a number filter and is active when `votes_min` is set');
    expect(readDoc('resources', 'tr')).toContain('`votesMin` bir sayı filtresidir ve `votes_min` verildiğinde açıktır');
    expect(readDoc('resources', 'en')).toContain('Each comment row can be edited or deleted');
    expect(readDoc('resources', 'tr')).toContain('Her yorum satırı düzenlenebilir veya silinebilir');
    expect(readDoc('resources', 'en')).toContain('`mine`, or `mine=true`, keeps only comments written by the signed-in user');
    expect(readDoc('resources', 'tr')).toContain('`mine` veya `mine=true` yalnız oturum açmış kullanıcının yazdığı yorumları bırakır');
  });
});
