import Document, { Html, Head, Main, NextScript } from "next/document";
import { DocumentHeadTags, documentGetInitialProps } from '@mui/material-nextjs/v16-pagesRouter';
// or `v1X-pagesRouter` if you are using Next.js v1X
import {createRtlCache} from "../src/createEmotionCache";

export default function MyDocument(props) {
     return (
          <Html lang="fa-IR" dir="rtl">
               <Head>
                    <DocumentHeadTags {...props} />
               </Head>
               <body>
                    <Main />
                    <NextScript />
               </body>
          </Html>
     );
}

MyDocument.getInitialProps = async (ctx) => {
     const finalProps = await documentGetInitialProps(ctx, {
          emotionCache: createRtlCache(),
     });
     return finalProps;
};
