export const DOC_LOCALES = ['en', 'tr'] as const;

export type DocLocale = (typeof DOC_LOCALES)[number];

export function docLocale(value: string | undefined): DocLocale {
  return value === 'tr' ? 'tr' : 'en';
}

export function filterLines(markdown: string, query: string): string {
  const needle = query.trim().toLowerCase();
  if (!needle) return markdown;
  return markdown
    .split('\n')
    .filter((line) => line.toLowerCase().includes(needle))
    .join('\n');
}
