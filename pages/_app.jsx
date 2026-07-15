import { AppCacheProvider } from '@mui/material-nextjs/v16-pagesRouter';
// Or `v1X-pages` if you are using Next.js v1X
import {createRtlCache} from "../src/createEmotionCache";

const clientCache = createRtlCache();

export default function MyApp({ Component, emotionCache = clientCache, pageProps: { ...pageProps } }) {
     return (
          <AppCacheProvider emotionCache={emotionCache}>
               <Component {...pageProps} />
          </AppCacheProvider>
     );
}
