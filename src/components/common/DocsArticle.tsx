import { useEffect, useMemo, useRef, useState } from 'react';

import { useTranslation } from 'next-i18next/pages';
import Head from 'next/head';
import Link from 'next/link';

import { SiteHeader } from '@/components/common/SiteHeader';

import { type DocLocale, docLocale, filterLines } from '@/lib/docs-text';

import styles from '@/styles/site.module.scss';

interface DocsArticleProps {
  slug: string;
  markdown: string;
  pages: string[];
  locale: DocLocale;
}

export function DocsArticle({ slug, markdown, pages, locale }: DocsArticleProps) {
  const { t } = useTranslation('docs');
  const [query, setQuery] = useState('');
  const search = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        search.current?.focus();
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const visible = useMemo(() => filterLines(markdown, query), [markdown, query]);

  return (
    <div className={styles.page}>
      <Head>
        <title>{`${t('title')} — Filament Rust`}</title>
        <link
          rel="alternate"
          hrefLang="en"
          href={slug === 'overview' ? '/docs' : `/docs/${slug}`}
        />
        <link
          rel="alternate"
          hrefLang="tr"
          href={slug === 'overview' ? '/tr/docs' : `/tr/docs/${slug}`}
        />
        <link rel="alternate" hrefLang="x-default" href="/docs" />
      </Head>
      <SiteHeader />
      <article className={styles.doc}>
        <nav aria-label={t('pages')}>
          {pages.map((page) => (
            <Link key={page} href={page === 'overview' ? '/docs' : `/docs/${page}`}>
              {page}
            </Link>
          ))}
        </nav>
        <input
          ref={search}
          className={styles.search}
          placeholder={t('search')}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-label={t('searchLabel')}
        />
        <pre>{visible}</pre>
        <p>
          <a href={`/api/docs/${locale}?page=${slug}`}>{t('markdown')}</a>
        </p>
      </article>
    </div>
  );
}

export function articleProps(
  locale: string | undefined,
  slug: string,
  markdown: string,
  pages: string[]
) {
  return { slug, markdown, pages, locale: docLocale(locale) };
}
