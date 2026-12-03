import { docLocale, docNames, filterLines, readDoc } from '@/lib/docs';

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
});
