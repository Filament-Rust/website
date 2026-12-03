export const DOC_LOCALES = ['en', 'tr'] as const;

export type DocLocale = (typeof DOC_LOCALES)[number];

export interface DocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface DocPage {
  slug: string;
  title: string;
  headings: DocHeading[];
}

export const DOC_NAV = [
  { id: 'start', pages: ['overview'] },
  { id: 'panel', pages: ['resources'] },
] as const;

export type DocGroupId = (typeof DOC_NAV)[number]['id'];

export type Inline =
  | { type: 'text'; text: string }
  | { type: 'code'; text: string }
  | { type: 'link'; text: string; href: string };

export type Block =
  | { type: 'heading'; level: 1 | 2 | 3; text: string; id: string }
  | { type: 'paragraph'; inlines: Inline[] }
  | { type: 'code'; language: string; code: string }
  | { type: 'list'; items: Inline[][] }
  | { type: 'quote'; inlines: Inline[] };

export interface DocSearchHit {
  slug: string;
  title: string;
  headingId?: string;
  heading?: string;
}

const FOLD: Record<string, string> = {
  ş: 's',
  ğ: 'g',
  ı: 'i',
  ö: 'o',
  ü: 'u',
  ç: 'c',
  Ş: 's',
  Ğ: 'g',
  İ: 'i',
  Ö: 'o',
  Ü: 'u',
  Ç: 'c',
};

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

export function docHref(slug: string, headingId?: string): string {
  const path = slug === 'overview' ? '/docs' : `/docs/${slug}`;
  return headingId ? `${path}#${headingId}` : path;
}

export function slugify(text: string): string {
  const folded = text.replace(/[şğıöüçŞĞİÖÜÇ]/g, (char) => FOLD[char] ?? char);
  return folded
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function safeHref(href: string): string | null {
  if (href.startsWith('/') || href.startsWith('#')) return href;
  try {
    const url = new URL(href);
    if (url.protocol === 'https:' || url.protocol === 'http:') return href;
  } catch {
    return null;
  }
  return null;
}

export function parseInlines(text: string): Inline[] {
  const pattern = /`([^`]+)`|\[([^\]]+)\]\(([^)\s]+)\)/g;
  const inlines: Inline[] = [];
  let cursor = 0;
  for (const match of text.matchAll(pattern)) {
    const index = match.index ?? 0;
    if (index > cursor) inlines.push({ type: 'text', text: text.slice(cursor, index) });
    if (match[1] !== undefined) {
      inlines.push({ type: 'code', text: match[1] });
    } else {
      const label = match[2] ?? '';
      const href = safeHref(match[3] ?? '');
      inlines.push(href ? { type: 'link', text: label, href } : { type: 'text', text: match[0] });
    }
    cursor = index + match[0].length;
  }
  if (cursor < text.length) inlines.push({ type: 'text', text: text.slice(cursor) });
  return inlines;
}

export function parseMarkdown(markdown: string): Block[] {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const blocks: Block[] = [];
  const used = new Set<string>();
  let index = 0;

  const nextId = (text: string) => {
    const base = slugify(text) || 'section';
    let id = base;
    let suffix = 2;
    while (used.has(id)) {
      id = `${base}-${suffix}`;
      suffix += 1;
    }
    used.add(id);
    return id;
  };

  while (index < lines.length) {
    const line = lines[index] ?? '';
    if (line.trim() === '') {
      index += 1;
      continue;
    }

    if (line.startsWith('```')) {
      const language = line.slice(3).trim();
      const code: string[] = [];
      index += 1;
      while (index < lines.length && !(lines[index] ?? '').startsWith('```')) {
        code.push(lines[index] ?? '');
        index += 1;
      }
      index += 1;
      blocks.push({ type: 'code', language, code: code.join('\n') });
      continue;
    }

    const heading = /^(#{1,3}) (.+)$/.exec(line);
    if (heading) {
      const marks = heading[1] ?? '#';
      const text = (heading[2] ?? '').trim();
      const level = marks.length as 1 | 2 | 3;
      blocks.push({ type: 'heading', level, text, id: nextId(text) });
      index += 1;
      continue;
    }

    if (line.startsWith('> ')) {
      const quote: string[] = [];
      while (index < lines.length && (lines[index] ?? '').startsWith('> ')) {
        quote.push((lines[index] ?? '').slice(2));
        index += 1;
      }
      blocks.push({ type: 'quote', inlines: parseInlines(quote.join(' ')) });
      continue;
    }

    if (line.startsWith('- ')) {
      const items: Inline[][] = [];
      while (index < lines.length && (lines[index] ?? '').startsWith('- ')) {
        items.push(parseInlines((lines[index] ?? '').slice(2)));
        index += 1;
      }
      blocks.push({ type: 'list', items });
      continue;
    }

    const paragraph: string[] = [];
    while (index < lines.length) {
      const current = lines[index] ?? '';
      if (
        current.trim() === '' ||
        current.startsWith('```') ||
        current.startsWith('#') ||
        current.startsWith('> ') ||
        current.startsWith('- ')
      ) {
        break;
      }
      paragraph.push(current);
      index += 1;
    }
    blocks.push({ type: 'paragraph', inlines: parseInlines(paragraph.join(' ')) });
  }

  return blocks;
}

export function pageFromMarkdown(slug: string, markdown: string): DocPage {
  const blocks = parseMarkdown(markdown);
  const title = blocks.find((block) => block.type === 'heading' && block.level === 1);
  const headings: DocHeading[] = [];
  for (const block of blocks) {
    if (block.type === 'heading' && (block.level === 2 || block.level === 3)) {
      headings.push({ id: block.id, text: block.text, level: block.level });
    }
  }
  return {
    slug,
    title: title && title.type === 'heading' ? title.text : slug,
    headings,
  };
}

export function searchDocs(pages: DocPage[], query: string): DocSearchHit[] {
  const needle = query.trim().toLowerCase();
  const hits: DocSearchHit[] = [];
  for (const page of pages) {
    if (!needle || page.title.toLowerCase().includes(needle)) {
      hits.push({ slug: page.slug, title: page.title });
    }
    if (!needle) continue;
    for (const heading of page.headings) {
      if (heading.text.toLowerCase().includes(needle)) {
        hits.push({
          slug: page.slug,
          title: page.title,
          headingId: heading.id,
          heading: heading.text,
        });
      }
    }
  }
  return hits.slice(0, 12);
}
