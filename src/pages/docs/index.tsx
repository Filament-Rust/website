import type { GetStaticProps } from 'next';

import { DocsArticle, articleProps } from '@/components/common/DocsArticle';

import { docNames, readDoc } from '@/lib/docs';
import { pageTranslations } from '@/lib/page-translations';

interface DocsPageProps {
  slug: string;
  markdown: string;
  pages: string[];
  locale: 'en' | 'tr';
}

export default function DocsIndex(props: DocsPageProps) {
  return <DocsArticle {...props} />;
}

export const getStaticProps: GetStaticProps<DocsPageProps> = async ({ locale }) => {
  return {
    props: {
      ...articleProps(locale, 'overview', readDoc('overview', locale), docNames()),
      ...(await pageTranslations(locale, ['common', 'docs'])),
    },
  };
};
