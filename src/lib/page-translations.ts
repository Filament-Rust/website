import { serverSideTranslations } from 'next-i18next/pages/serverSideTranslations';

import nextI18NextConfig from '../../next-i18next.config';

export function pageTranslations(locale: string | undefined, namespaces: string[]) {
  return serverSideTranslations(locale ?? 'en', namespaces, nextI18NextConfig);
}
