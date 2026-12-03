import { useEffect, useId, useRef } from 'react';
import type { KeyboardEvent } from 'react';

import Link from 'next/link';

import Button from '@/components/ui/Button';

import type { DocPage, DocSearchHit } from '@/lib/docs-text';
import { docHref, searchDocs } from '@/lib/docs-text';

import styles from './DocsScreen.module.scss';

export interface DocSearchProps {
  catalog: DocPage[];
  isOpen: boolean;
  label: string;
  placeholder: string;
  emptyLabel: string;
  closeLabel: string;
  query: string;
  onQueryChange: (value: string) => void;
  onClose: () => void;
}

export function DocSearch({
  catalog,
  isOpen,
  label,
  placeholder,
  emptyLabel,
  closeLabel,
  query,
  onQueryChange,
  onClose,
}: DocSearchProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const listId = useId();
  const titleId = useId();
  const hits = searchDocs(catalog, query);

  useEffect(() => {
    const node = dialog.current;
    if (!node) return;
    if (isOpen && !node.open) {
      node.showModal();
      node.querySelector('input')?.focus();
    }
    if (!isOpen && node.open) node.close();
  }, [isOpen]);

  function onKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    const links = Array.from(dialog.current?.querySelectorAll<HTMLAnchorElement>('a') ?? []);
    const first = links[0];
    if (!first) return;
    event.preventDefault();
    const current = links.findIndex((link) => link === document.activeElement);
    const nextIndex =
      event.key === 'ArrowDown'
        ? (current + 1) % links.length
        : (current - 1 + links.length) % links.length;
    links[nextIndex]?.focus();
  }

  return (
    <dialog
      ref={dialog}
      className={styles.dialog}
      aria-labelledby={titleId}
      onClose={onClose}
      onKeyDown={onKeyDown}
    >
      <div className={styles.dialogHead}>
        <h2 id={titleId} className={styles.dialogTitle}>
          {label}
        </h2>
        <Button onClick={onClose}>{closeLabel}</Button>
      </div>
      <input
        className={styles.searchInput}
        value={query}
        placeholder={placeholder}
        aria-label={label}
        aria-controls={listId}
        onChange={(event) => onQueryChange(event.target.value)}
      />
      {hits.length === 0 ? (
        <p className={styles.empty}>{emptyLabel}</p>
      ) : (
        <ul id={listId} className={styles.results}>
          {hits.map((hit) => (
            <li key={hitKey(hit)}>
              <Link
                className={styles.resultLink}
                href={docHref(hit.slug, hit.headingId)}
                onClick={onClose}
              >
                <span>{hit.heading ?? hit.title}</span>
                {hit.heading ? <small className={styles.resultMeta}>{hit.title}</small> : null}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </dialog>
  );
}

function hitKey(hit: DocSearchHit): string {
  return `${hit.slug}:${hit.headingId ?? 'page'}`;
}
