import fs from 'fs';
import path from 'path';

import { docLocale } from '@/lib/docs-text';

export { DOC_LOCALES, docLocale, filterLines } from '@/lib/docs-text';
export type { DocLocale } from '@/lib/docs-text';

const DOCS_ROOT = path.join(process.cwd(), 'content/docs');

export function docNames(): string[] {
  return fs
    .readdirSync(path.join(DOCS_ROOT, 'en'))
    .filter((file) => file.endsWith('.md'))
    .map((file) => file.slice(0, -3))
    .sort();
}

export function readDoc(name: string, locale: string | undefined): string {
  const language = docLocale(locale);
  const localized = path.join(DOCS_ROOT, language, `${name}.md`);
  const file = fs.existsSync(localized) ? localized : path.join(DOCS_ROOT, 'en', `${name}.md`);
  return fs.readFileSync(file, 'utf8');
}
