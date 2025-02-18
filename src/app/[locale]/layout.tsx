import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { ClientProviders } from '@/app/[locale]/ClientProvider';
import HypeModal from '@/components/Common/HypeModal/HypeModal';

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

  return (
    <html lang={locale}>
      <head>
        <meta property="og:title" content="HypeCash" />
        <meta property="og:description" content="HypeCash" />
        <meta property="og:image" content="/images/start_earning1.png" />
        <meta property="og:url" content="https://example.com" />
        <meta property="og:type" content="website" />
        <meta name="twitter:title" content="HypeCash" />
        <meta name="twitter:description" content="HypeCash" />
        <meta name="twitter:image" content="/images/start_earning1.png" />
        <meta name="twitter:card" content="summary_large_image" />
      </head>
      <body style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <NextIntlClientProvider messages={messages}>
          <ClientProviders>
            <HypeModal />
            {children}
          </ClientProviders>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
