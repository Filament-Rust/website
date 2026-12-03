import { fireEvent, render, screen, within } from '@testing-library/react';
import { axe } from 'jest-axe';

import { DocsScreen } from '../DocsScreen';

jest.mock('next/font/google', () => ({
  Source_Sans_3: () => ({ variable: 'font-sans' }),
  Source_Serif_4: () => ({ variable: 'font-serif' }),
  IBM_Plex_Mono: () => ({ variable: 'font-mono' }),
}));

jest.mock('next/router', () => ({
  useRouter: () => ({ locale: 'en', asPath: '/docs', pathname: '/docs' }),
}));

jest.mock('next-i18next/pages', () => ({
  useTranslation: () => ({
    t: (key: string) =>
      ({
        'groups.start': 'Getting started',
        'groups.panel': 'Panel',
        pages: 'Pages',
        pager: 'Adjacent pages',
        skip: 'Skip to content',
        search: 'Search the docs (Cmd+K)',
        searchLabel: 'Search the docs',
        openMenu: 'Menu',
        closeSearch: 'Close',
        onThisPage: 'On this page',
        previous: 'Previous',
        next: 'Next',
        markdown: 'Copy as Markdown',
        copyCode: 'Copy code',
        copied: 'Copied',
        breadcrumb: 'Docs',
        title: 'Docs',
        noResults: 'No results',
        siteName: 'Filament Rust',
        'nav.docs': 'Docs',
        'nav.plugins': 'Plugins',
        'nav.github': 'GitHub',
        'language.en': 'English',
        'language.tr': 'Türkçe',
      })[key] ?? key,
  }),
}));

const markdown = `# Overview

A resource uses \`form\`.

## Dashboard

The dashboard counts notes.

\`\`\`json
{ "user": null }
\`\`\`
`;

const catalog = [
  {
    slug: 'overview',
    title: 'Overview',
    headings: [{ id: 'dashboard', text: 'Dashboard', level: 2 as const }],
  },
  { slug: 'resources', title: 'Resources', headings: [] },
];

describe('DocsScreen', () => {
  it('renders the article, the sidebar, and the page outline', async () => {
    const { container } = render(
      <DocsScreen slug="overview" markdown={markdown} catalog={catalog} locale="en" />
    );

    expect(screen.getByRole('heading', { level: 1, name: 'Overview' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Dashboard' })).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Pages' })).toHaveTextContent('Getting started');
    expect(screen.getByRole('navigation', { name: 'On this page' })).toHaveTextContent('Dashboard');
    expect(screen.getByText('{ "user": null }')).toBeInTheDocument();
    expect(screen.queryByText(markdown)).not.toBeInTheDocument();
    expect(await axe(container)).toHaveNoViolations();
  });

  it('opens search and finds a heading', () => {
    render(<DocsScreen slug="overview" markdown={markdown} catalog={catalog} locale="en" />);
    fireEvent.click(screen.getByRole('button', { name: 'Search the docs' }));
    fireEvent.change(screen.getByRole('textbox', { name: 'Search the docs' }), {
      target: { value: 'dash' },
    });
    const dialog = screen.getByRole('dialog', { name: 'Search the docs' });
    expect(within(dialog).getByRole('link', { name: /Dashboard/ })).toHaveAttribute(
      'href',
      '/docs#dashboard'
    );
  });
});
