import { useState } from 'react';

import Button from '@/components/ui/Button';

import type { Block, Inline } from '@/lib/docs-text';

import styles from './DocsScreen.module.scss';

export interface MarkdownViewProps {
  blocks: Block[];
  copyLabel: string;
  copiedLabel: string;
}

function renderInlines(inlines: Inline[], keyPrefix: string) {
  return inlines.map((inline, index) => {
    const key = `${keyPrefix}-${index}`;
    if (inline.type === 'code') {
      return (
        <code key={key} className={styles.inline}>
          {inline.text}
        </code>
      );
    }
    if (inline.type === 'link') {
      const external = inline.href.startsWith('http');
      return (
        <a
          key={key}
          className={styles.textLink}
          href={inline.href}
          rel={external ? 'noreferrer noopener' : undefined}
          target={external ? '_blank' : undefined}
        >
          {inline.text}
        </a>
      );
    }
    return <span key={key}>{inline.text}</span>;
  });
}

export function MarkdownView({ blocks, copyLabel, copiedLabel }: MarkdownViewProps) {
  const [copied, setCopied] = useState<number | null>(null);
  const firstParagraph = blocks.findIndex((block) => block.type === 'paragraph');

  async function copyCode(code: string, index: number) {
    try {
      await navigator.clipboard?.writeText(code);
      setCopied(index);
    } catch {
      setCopied(null);
    }
  }

  return (
    <div className={styles.prose}>
      {blocks.map((block, index) => {
        if (block.type === 'heading' && block.level === 1) {
          return (
            <h1 key={block.id} id={block.id} className={styles.title}>
              {block.text}
            </h1>
          );
        }
        if (block.type === 'heading') {
          const Tag = block.level === 2 ? 'h2' : 'h3';
          return (
            <Tag key={block.id} id={block.id} className={styles.heading}>
              <a className={styles.headingLink} href={`#${block.id}`}>
                {block.text}
              </a>
            </Tag>
          );
        }
        if (block.type === 'code') {
          return (
            <figure key={`code-${index}`} className={styles.fence}>
              {block.language ? (
                <figcaption className={styles.fenceCaption}>{block.language}</figcaption>
              ) : null}
              <Button className={styles.fenceCopy} onClick={() => void copyCode(block.code, index)}>
                {copied === index ? copiedLabel : copyLabel}
              </Button>
              <pre className={styles.fenceCode}>
                <code>{block.code}</code>
              </pre>
            </figure>
          );
        }
        if (block.type === 'list') {
          return (
            <ul key={`list-${index}`} className={styles.list}>
              {block.items.map((item, itemIndex) => (
                <li key={itemIndex}>{renderInlines(item, `li-${index}-${itemIndex}`)}</li>
              ))}
            </ul>
          );
        }
        if (block.type === 'quote') {
          return (
            <blockquote key={`quote-${index}`} className={styles.quote}>
              {renderInlines(block.inlines, `q-${index}`)}
            </blockquote>
          );
        }
        return (
          <p
            key={`p-${index}`}
            className={index === firstParagraph ? styles.lead : styles.paragraph}
          >
            {renderInlines(block.inlines, `p-${index}`)}
          </p>
        );
      })}
    </div>
  );
}
