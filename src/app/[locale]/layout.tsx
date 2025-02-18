import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import type { Metadata } from 'next';
import { getMessages } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { ClientProviders } from '@/app/[locale]/ClientProvider';
import HypeModal from '@/components/Common/HypeModal/HypeModal';

export interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export const metadata: Metadata = {
  title: 'HypeCash',
  description: 'HypeCash',
};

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
