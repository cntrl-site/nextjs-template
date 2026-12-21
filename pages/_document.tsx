import { DocumentProps, Head, Html, Main, NextScript } from 'next/document';

export default function CntrlDocument({ __NEXT_DATA__ }: DocumentProps) {
  const lang = __NEXT_DATA__.props?.pageProps?.lang;
  return (
    <Html lang={typeof lang === 'string' && lang ? lang : undefined}>
      <Head />
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
