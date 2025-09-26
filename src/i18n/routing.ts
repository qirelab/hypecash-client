import { createNavigation } from 'next-intl/navigation';
import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'da', 'de', 'es', 'fr', 'it', 'ko', 'ja', 'nl', 'pl', 'pt', 'sv', 'tr'] as string[],
  defaultLocale: 'en',
  localeDetection: true,
});

export const { Link, redirect, usePathname, useRouter } =
  createNavigation(routing);