import { appWithTranslation } from 'next-i18next/pages';
import type { AppProps } from 'next/app';

import '@/styles/globals.css';
import '@/styles/tokens.scss';

import nextI18NextConfig from '../../next-i18next.config';

function App({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />;
}

export default appWithTranslation(App, nextI18NextConfig);
