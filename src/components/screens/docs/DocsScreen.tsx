import { useEffect, useState } from 'react';

import { useTranslation } from 'next-i18next/pages';
import { IBM_Plex_Mono, Source_Sans_3, Source_Serif_4 } from 'next/font/google';
import Head from 'next/head';
import Link from 'next/link';

import cn from 'clsx';

import { SiteHeader } from '@/components/common/SiteHeader';
import Button from '@/components/ui/Button';

import {
  DOC_NAV,
  type DocGroupId,
  type DocLocale,
  type DocPage,
  docHref,
  parseMarkdown,
} from '@/lib/docs-text';

import { DocSearch } from './DocSearch';
import styles from './DocsScreen.module.scss';
import { MarkdownView } from './MarkdownView';

const sans = Source_Sans_3({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '600', '700'],
  display: 'swap',
  variable: '--font-sans',
});

const serif = Source_Serif_4({
  subsets: ['latin', 'latin-ext'],
  weight: ['600', '700'],
  display: 'swap',
  variable: '--font-serif',
});

const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
  variable: '--font-mono',
});

const groupKey: Record<DocGroupId, 'groups.start' | 'groups.panel'> = {
  start: 'groups.start',
  panel: 'groups.panel',
};

export interface DocsScreenProps {
  slug: string;
  markdown: string;
  catalog: DocPage[];
  locale: DocLocale;
}

export function DocsScreen({ slug, markdown, catalog, locale }: DocsScreenProps) {
  const { t } = useTranslation('docs');
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [tocOpen, setTocOpen] = useState(false);
  const blocks = parseMarkdown(markdown);
  const current = catalog.find((page) => page.slug === slug);
  const order: string[] = DOC_NAV.flatMap((group) => [...group.pages]);
  const index = order.indexOf(slug);
  const previous = catalog.find((page) => page.slug === order[index - 1]);
  const next = catalog.find((page) => page.slug === order[index + 1]);
  const pagePath = docHref(slug);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 960px)');
    const sync = () => setTocOpen(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen(true);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div
      className={cn(styles.shell, sans.variable, serif.variable, mono.variable)}
      data-menu={menuOpen ? 'open' : 'closed'}
    >
      <Head>
        <title>{`${current?.title ?? t('title')} — Filament Rust`}</title>
        <link rel="alternate" hrefLang="en" href={pagePath} />
        <link rel="alternate" hrefLang="tr" href={`/tr${pagePath}`} />
        <link rel="alternate" hrefLang="x-default" href={pagePath} />
      </Head>
      <a className={styles.skip} href="#docs-article">
        {t('skip')}
      </a>
      <SiteHeader />
      <main className={styles.frame}>
        <nav className={styles.sidebar} aria-label={t('pages')}>
          <Button className={styles.sidebarClose} onClick={() => setMenuOpen(false)}>
            {t('closeSearch')}
          </Button>
          {DOC_NAV.map((group) => (
            <div key={group.id}>
              <p className={styles.groupLabel}>{t(groupKey[group.id])}</p>
              <ul className={styles.navList}>
                {group.pages.map((page) => {
                  const item = catalog.find((entry) => entry.slug === page);
                  return (
                    <li key={page}>
                      <Link
                        className={styles.navLink}
                        href={docHref(page)}
                        aria-current={page === slug ? 'page' : undefined}
                        onClick={() => setMenuOpen(false)}
                      >
                        {item?.title ?? page}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
        <article id="docs-article" className={styles.article}>
          <div className={styles.toolbar}>
            <Button className={styles.menuButton} onClick={() => setMenuOpen(true)}>
              {t('openMenu')}
            </Button>
            <p className={styles.crumb}>
              {t('breadcrumb')}
              <span aria-hidden="true"> / </span>
              {current?.title}
            </p>
            <Button onClick={() => setSearchOpen(true)}>{t('searchLabel')}</Button>
          </div>
          <MarkdownView blocks={blocks} copyLabel={t('copyCode')} copiedLabel={t('copied')} />
          <nav className={styles.pager} aria-label={t('pager')}>
            {previous ? (
              <Link className={cn(styles.pagerLink, styles.previous)} href={docHref(previous.slug)}>
                <span className={styles.pagerLabel}>{t('previous')}</span>
                {previous.title}
              </Link>
            ) : null}
            {next ? (
              <Link className={cn(styles.pagerLink, styles.next)} href={docHref(next.slug)}>
                <span className={styles.pagerLabel}>{t('next')}</span>
                {next.title}
              </Link>
            ) : null}
          </nav>
          <p className={styles.source}>
            <a className={styles.textLink} href={`/api/docs/${locale}?page=${slug}`}>
              {t('markdown')}
            </a>
          </p>
        </article>
        <nav className={styles.toc} aria-label={t('onThisPage')}>
          <details
            className={styles.tocDetails}
            open={tocOpen}
            onToggle={(event) => setTocOpen(event.currentTarget.open)}
          >
            <summary className={styles.tocTitle}>{t('onThisPage')}</summary>
            <ul className={styles.tocList}>
              {current?.headings.map((heading) => (
                <li key={heading.id}>
                  <a className={styles.tocLink} href={`#${heading.id}`}>
                    {heading.text}
                  </a>
                </li>
              ))}
            </ul>
          </details>
        </nav>
      </main>
      <DocSearch
        catalog={catalog}
        isOpen={searchOpen}
        label={t('searchLabel')}
        placeholder={t('search')}
        emptyLabel={t('noResults')}
        closeLabel={t('closeSearch')}
        query={query}
        onQueryChange={setQuery}
        onClose={() => setSearchOpen(false)}
      />
    </div>
  );
}
