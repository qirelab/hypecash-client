import { ResponsiveRedirectProvider } from './ResponsiveRedirectProvider';

export default async function LocaleLayout({ children }: { children: React.ReactNode; }) {
  return (
    <ResponsiveRedirectProvider>
      {children}
    </ResponsiveRedirectProvider>
  );
}
