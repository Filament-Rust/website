import { useEffect, useMemo, useRef, useState } from 'react';

import Head from 'next/head';

import fs from 'fs';
import path from 'path';

import { SiteHeader } from '@/components/common/SiteHeader';

import { filterLines } from '@/lib/docs';

import styles from '@/styles/site.module.scss';

interface DocsProps {
  markdown: string;
}

export default function Docs({ markdown }: DocsProps) {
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
        <title>Docs — Filament Rust</title>
      </Head>
      <SiteHeader />
      <article className={styles.doc}>
        <input
          ref={search}
          className={styles.search}
          placeholder="Search the docs (Cmd+K)"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-label="Search the docs"
        />
        <pre>{visible}</pre>
        <p>
          <a href="/docs.md">Copy as Markdown</a>
        </p>
      </article>
    </div>
  );
}

export function getStaticProps() {
  const markdown = fs.readFileSync(path.join(process.cwd(), 'content/docs/overview.md'), 'utf8');
  return { props: { markdown } };
}
