import { notFound } from 'next/navigation';
import { Nunito_Sans } from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';
import type { Metadata, Viewport } from 'next';
import { getMessages } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { ClientProviders } from '@/app/[locale]/ClientProvider';
import HypeModal from '@/components/Common/HypeModal/HypeModal';
import HypeSnackbarProvider from '@/app/[locale]/HypeSnackbarProvider';
import { BackgroundProviders } from './BackgroundProvider';
import WebSocketInitializer from './WebSocketInitializer';
import { ChangeBackgroundProvider } from './ChangeBackgroundProvider';

const nunitoSansFont = Nunito_Sans({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-nunito',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#15193E',
};

export async function generateMetadata(
): Promise<Metadata> {
  const messages = await getMessages();
  const getPaidText = String(messages['get_paid']);
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
  return {
    applicationName: 'HypeCash',
    title: 'HypeCash',
    icons: {
      icon: '/favicon.ico?v3',
      shortcut: '/favicon.ico?v3',
    },
    appleWebApp: {
      capable: true,
      statusBarStyle: 'default',
      title: 'HypeCash',
    },
    formatDetection: {
      telephone: false,
    },
    openGraph: {
      title: 'Earn - HypeCash.com',
      description: getPaidText,
      url: 'https://example.com',
      type: 'website',
      images: {
        url: baseUrl + '/images/start_earning1.png',
      },
    },
    twitter: {
      title: 'Earn - HypeCash.com',
      description: getPaidText,
      images: {
        url: baseUrl + '/images/start_earning1.png',
      },
      card: 'summary_large_image',
    },
  };
}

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
    <html lang={locale} className={nunitoSansFont.variable}>
      <body style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <NextIntlClientProvider messages={messages}>
          <ClientProviders>
            <ChangeBackgroundProvider>
              <BackgroundProviders>
                <WebSocketInitializer />
                <HypeModal />
                <HypeSnackbarProvider>
                  {children}
                </HypeSnackbarProvider>
              </BackgroundProviders>
            </ChangeBackgroundProvider>
          </ClientProviders>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
