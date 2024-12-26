import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import Skeleton from '@/components/Skeleton/Skeleton';
import WithAuth from '@/components/Common/HOC/WithAuth';
import { ClientProviders } from '@/app/[locale]/ClientProvider';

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
      <body style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
        <NextIntlClientProvider messages={messages}>
          <ClientProviders>
            <WithAuth>
              <Skeleton>
                {children}
              </Skeleton>
            </WithAuth>
          </ClientProviders>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}