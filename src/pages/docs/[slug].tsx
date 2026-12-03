import type { GetStaticPaths, GetStaticProps } from 'next';

import { DocsScreen, type DocsScreenProps } from '@/components/screens/docs/DocsScreen';

import { docCatalog, docNames, readDoc } from '@/lib/docs';
import { docLocale } from '@/lib/docs-text';
import { pageTranslations } from '@/lib/page-translations';

export default function DocsPage(props: DocsScreenProps) {
  return <DocsScreen {...props} />;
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

export const getStaticProps: GetStaticProps<DocsScreenProps> = async ({ locale, params }) => {
  const slug = typeof params?.slug === 'string' ? params.slug : 'overview';
  return {
    props: {
      slug,
      markdown: readDoc(slug, locale),
      catalog: docCatalog(locale),
      locale: docLocale(locale),
      ...(await pageTranslations(locale, ['common', 'docs'])),
    },
  };
};
