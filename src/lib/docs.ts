import fs from 'fs';
import path from 'path';

import { type DocPage, docLocale, pageFromMarkdown } from '@/lib/docs-text';

export {
  DOC_LOCALES,
  DOC_NAV,
  docHref,
  docLocale,
  filterLines,
  parseMarkdown,
  searchDocs,
} from '@/lib/docs-text';
export type { DocLocale, DocPage } from '@/lib/docs-text';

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

export function docCatalog(locale: string | undefined): DocPage[] {
  return docNames().map((slug) => pageFromMarkdown(slug, readDoc(slug, locale)));
}
