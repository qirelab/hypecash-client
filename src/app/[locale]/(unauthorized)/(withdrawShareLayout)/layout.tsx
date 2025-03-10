import ClientPathname from '../../ClientPathname';

export default function LocaleLayout({ children }: { children: React.ReactNode }) {

  return (
    <ClientPathname>
      {children}
    </ClientPathname>
  );
}

