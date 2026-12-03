import type { GetStaticProps } from 'next';

import { DocsScreen, type DocsScreenProps } from '@/components/screens/docs/DocsScreen';

import { docCatalog, readDoc } from '@/lib/docs';
import { docLocale } from '@/lib/docs-text';
import { pageTranslations } from '@/lib/page-translations';

export default function DocsIndex(props: DocsScreenProps) {
  return <DocsScreen {...props} />;
}

export const getStaticProps: GetStaticProps<DocsScreenProps> = async ({ locale }) => {
  return {
    props: {
      slug: 'overview',
      markdown: readDoc('overview', locale),
      catalog: docCatalog(locale),
      locale: docLocale(locale),
      ...(await pageTranslations(locale, ['common', 'docs'])),
    },
  };
};
