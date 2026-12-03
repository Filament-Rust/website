import { useTranslation } from 'next-i18next/pages';
import Link from 'next/link';
import { useRouter } from 'next/router';

import styles from '@/styles/site.module.scss';

export function SiteHeader() {
  const { t } = useTranslation('common');
  const router = useRouter();

  return (
    <header className={styles.bar}>
      <Link className={styles.brand} href="/">
        {t('siteName')}
      </Link>
      <nav className={styles.nav} aria-label={t('siteName')}>
        <Link href="/docs">{t('nav.docs')}</Link>
        <Link href="/plugins">{t('nav.plugins')}</Link>
        <a href="https://github.com/Filament-Rust/filament">{t('nav.github')}</a>
        <span className={styles.langs}>
          <Link
            href={router.asPath}
            locale="en"
            aria-current={router.locale === 'en' ? 'true' : undefined}
          >
            {t('language.en')}
          </Link>
          <Link
            href={router.asPath}
            locale="tr"
            aria-current={router.locale === 'tr' ? 'true' : undefined}
          >
            {t('language.tr')}
          </Link>
        </span>
      </nav>
    </header>
  );
}
