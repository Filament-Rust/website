import type { GetStaticProps } from 'next';
import Head from 'next/head';
import Link from 'next/link';

import { SiteHeader } from '@/components/common/SiteHeader';

import { pageTranslations } from '@/lib/page-translations';

import styles from '@/styles/site.module.scss';

const areas = [
  {
    href: '/docs',
    title: 'Resources',
    text: 'List, create, edit and view records from a Rust resource.',
  },
  {
    href: '/docs',
    title: 'Forms and tables',
    text: 'Fields, columns, filters and actions described on the server.',
  },
  {
    href: '/plugins',
    title: 'Plugins',
    text: 'Shield, media, settings, kanban, spotlight and the rest, in the open.',
  },
];

export default function Home() {
  return (
    <div className={styles.page}>
      <Head>
        <title>Filament Rust</title>
        <meta
          name="description"
          content="An unofficial community port of Filament to Laravel Rust."
        />
      </Head>
      <SiteHeader />
      <section className={styles.hero}>
        <p className={styles.kicker}>Unofficial community port</p>
        <h1>The admin panel, written in Rust.</h1>
        <p className={styles.lead}>
          Describe forms, tables and actions in Rust. A React renderer shipped inside the crate
          draws them. Not affiliated with the Filament team.
        </p>
      </section>
      <section className={styles.grid}>
        {areas.map((area) => (
          <Link key={area.title} className={styles.card} href={area.href}>
            <h2>{area.title}</h2>
            <p>{area.text}</p>
          </Link>
        ))}
      </section>
    </div>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => {
  return { props: { ...(await pageTranslations(locale, ['common'])) } };
};
