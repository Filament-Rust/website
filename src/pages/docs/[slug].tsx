import type { GetStaticPaths, GetStaticProps } from 'next';

import { DocsArticle, articleProps } from '@/components/common/DocsArticle';

import { docNames, readDoc } from '@/lib/docs';
import { pageTranslations } from '@/lib/page-translations';

interface DocsPageProps {
  slug: string;
  markdown: string;
  pages: string[];
  locale: 'en' | 'tr';
}

export default function DocsPage(props: DocsPageProps) {
  return <DocsArticle {...props} />;
}

export const getStaticPaths: GetStaticPaths = () => {
  return {
    paths: docNames()
      .filter((slug) => slug !== 'overview')
      .flatMap((slug) => [
        { params: { slug }, locale: 'en' },
        { params: { slug }, locale: 'tr' },
      ]),
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps<DocsPageProps> = async ({ locale, params }) => {
  const slug = typeof params?.slug === 'string' ? params.slug : 'overview';
  return {
    props: {
      ...articleProps(locale, slug, readDoc(slug, locale), docNames()),
      ...(await pageTranslations(locale, ['common', 'docs'])),
    },
  };
};
