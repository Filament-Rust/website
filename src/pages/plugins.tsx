import type { GetStaticProps } from 'next';
import Head from 'next/head';

import { SiteHeader } from '@/components/common/SiteHeader';

import { pageTranslations } from '@/lib/page-translations';

import styles from '@/styles/site.module.scss';

const plugins = [
  ['filament-shield', 'Roles and permissions'],
  ['filament-settings', 'Settings pages'],
  ['filament-tags', 'Tags'],
  ['filament-media-library', 'Uploads and conversions'],
  ['filament-impersonate', 'Sign in as another user'],
  ['filament-environment-indicator', 'Show the current environment'],
  ['filament-quick-create', 'Create from the header'],
  ['filament-activity-log', 'Who changed what'],
  ['filament-translatable', 'Per-locale fields'],
  ['filament-kanban', 'Boards'],
  ['filament-advanced-tables', 'Saved table views'],
  ['filament-spotlight', 'Command palette'],
  ['filament-custom-fields', 'Fields defined at runtime'],
  ['filament-custom-dashboards', 'Dashboards a user arranges'],
];

export default function Plugins() {
  return (
    <div className={styles.page}>
      <Head>
        <title>Plugins — Filament Rust</title>
      </Head>
      <SiteHeader />
      <section className={styles.grid}>
        {plugins.map(([name, text]) => (
          <article key={name} className={styles.card}>
            <h2>{name}</h2>
            <p>{text}</p>
          </article>
        ))}
      </section>
    </div>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => {
  return { props: { ...(await pageTranslations(locale, ['common'])) } };
};
