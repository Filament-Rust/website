import { docHref, parseMarkdown, searchDocs, slugify } from '@/lib/docs-text';

describe('parseMarkdown', () => {
  const markdown = [
    '# Overview',
    '',
    'A resource uses `form`.',
    '',
    '## Panel shell',
    '',
    '```json',
    '{ "user": null }',
    '```',
    '',
    '> Not affiliated.',
    '',
    '- [Filament](https://filamentphp.com)',
    '- [bad](javascript:alert(1))',
  ].join('\n');

  it('renders headings, code, quotes, and safe links', () => {
    const blocks = parseMarkdown(markdown);
    expect(blocks.map((block) => block.type)).toEqual([
      'heading',
      'paragraph',
      'heading',
      'code',
      'quote',
      'list',
    ]);
    expect(blocks[0]).toMatchObject({ text: 'Overview', id: 'overview' });
    expect(blocks[2]).toMatchObject({ text: 'Panel shell', id: 'panel-shell' });
    expect(blocks[3]).toMatchObject({ language: 'json', code: '{ "user": null }' });
    const list = blocks[5];
    expect(list).toMatchObject({ type: 'list' });
    if (list?.type === 'list') {
      expect(list.items[0]?.[0]).toEqual({
        type: 'link',
        text: 'Filament',
        href: 'https://filamentphp.com',
      });
      expect(list.items[1]?.[0]).toMatchObject({ type: 'text' });
    }
  });

  it('keeps heading ids unique', () => {
    const blocks = parseMarkdown('# Notes\n\n## Notes\n\n## Notes');
    const ids = blocks.flatMap((block) => (block.type === 'heading' ? [block.id] : []));
    expect(ids).toEqual(['notes', 'notes-2', 'notes-3']);
  });
});

describe('searchDocs', () => {
  const pages = [
    {
      slug: 'overview',
      title: 'Overview',
      headings: [{ id: 'dashboard', text: 'Dashboard', level: 2 as const }],
    },
  ];

  it('lists pages when the query is blank and headings when it matches', () => {
    expect(searchDocs(pages, '  ').map((hit) => hit.heading)).toEqual([undefined]);
    expect(searchDocs(pages, 'dash')).toEqual([
      expect.objectContaining({ slug: 'overview', headingId: 'dashboard', heading: 'Dashboard' }),
    ]);
  });
});

describe('docHref', () => {
  it('uses the docs index for the overview and a hash for a heading', () => {
    expect(docHref('overview')).toBe('/docs');
    expect(docHref('resources', 'comments')).toBe('/docs/resources#comments');
  });

  it('folds Turkish characters into the anchor', () => {
    expect(slugify('Genel bakış')).toBe('genel-bakis');
  });
});
