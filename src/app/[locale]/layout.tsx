import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import Head from 'next/head';
import { getMessages } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { ClientProviders } from '@/app/[locale]/ClientProvider';
import HypeModal from '@/components/Common/HypeModal/HypeModal';
import HypeSnackbarProvider from '@/app/[locale]/HypeSnackbarProvider';
import { BackgroundProviders } from './BackgroundProvider';
import WebSocketInitializer from './WebSocketInitializer';

export interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!routing.locales.includes(locale)) {
    notFound();
  }

  const messages = await getMessages();
  const getPaidText = String(messages['get_paid']);
  return (
    <html lang={locale}>
      <Head>
        <title>HypeCash</title>
        <meta property="og:title" content="Earn - Freecash.com" />
        <meta property="og:description" content={getPaidText} />
        <meta property="og:image" content="/images/start_earning1.png" /> {/* TODO: Image should be replaced after it appears */}
        <meta property="og:url" content="https://example.com" />
        <meta property="og:type" content="website" />
        <meta name="twitter:title" content="Earn - Freecash.com" />
        <meta name="twitter:description" content={getPaidText} />
        <meta name="twitter:image" content="/images/start_earning1.png" /> {/* TODO: Image should be replaced after it appears */}
        <meta name="twitter:card" content="summary_large_image" />
      </Head>
      <body style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <NextIntlClientProvider messages={messages}>
          <ClientProviders>
            <BackgroundProviders>
              <WebSocketInitializer />
              <HypeModal />
              <HypeSnackbarProvider>
                {children}
              </HypeSnackbarProvider>
            </BackgroundProviders>
          </ClientProviders>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
