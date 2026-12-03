import Link from 'next/link';

import styles from '@/styles/site.module.scss';

export function SiteHeader() {
  return (
    <header className={styles.bar}>
      <Link className={styles.brand} href="/">
        Filament Rust
      </Link>
      <nav className={styles.nav}>
        <Link href="/docs">Docs</Link>
        <Link href="/plugins">Plugins</Link>
        <a href="https://github.com/Filament-Rust/filament">GitHub</a>
      </nav>
    </header>
  );
}
