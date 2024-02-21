import { CacheProvider, EmotionCache } from '@emotion/react';
import CssBaseline from '@mui/material/CssBaseline';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { ThemeToggle } from 'components/ThemeToggle';
import { ThemeContext } from 'contexts/theme';
import { AppProps } from 'next/app';
import Head from 'next/head';
import { Toaster } from 'react-hot-toast';
import { Provider } from 'react-redux';
import { store } from 'store';
import createEmotionCache from '../utils/createEmotionCache';

const clientSideEmotionCache = createEmotionCache();

export interface MyAppProps extends AppProps {
  emotionCache?: EmotionCache;
}

export default function MyApp(props: MyAppProps) {
  const { Component, emotionCache = clientSideEmotionCache, pageProps } = props;
  return (
    <CacheProvider value={emotionCache}>
      <Head>
        <meta name='viewport' content='initial-scale=1, width=device-width' />
        <title>
          {process.env.NEXT_PUBLIC_ORGANIZATION_NAME == 'SMC'
            ? 'SMC Ace'
            : 'Stoxkart'}
        </title>
      </Head>
      <Provider store={store}>
        <ThemeContext>
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <CssBaseline />
            <Toaster />
            <Component {...pageProps} />
            <ThemeToggle />
          </LocalizationProvider>
        </ThemeContext>
      </Provider>
    </CacheProvider>
  );
}
