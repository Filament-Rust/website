/**
 * next-i18next config. English is the default locale. Turkish is the second locale.
 * Next's built-in routing prefixes the non-default locale (`/tr/...`).
 *
 * @type {import('next-i18next/pages').UserConfig}
 */
const config = {
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'tr'],
    localeDetection: false,
  },
  fallbackLng: 'en',
  // Keep this list equal to the files in public/locales/<lng>/. Pass the namespaces a page
  // needs to serverSideTranslations — without a list it loads EVERY file in localePath.
  ns: ['common', 'docs'],
  defaultNS: 'common',
  localePath: './public/locales',
  reloadOnPrerender: process.env.NODE_ENV === 'development',
};

module.exports = config;
