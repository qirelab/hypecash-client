import WithAuth from '@/components/Common/HOC/WithAuth';
import MainLayout from '@/components/MainLayout/MainLayout';
import { ChangeBackgroundProvider } from '../ChangeBackgroundProvider';

export default async function LocaleLayout({ children }: { children: React.ReactNode; }) {
  return (
    <WithAuth>
      <MainLayout>
        <ChangeBackgroundProvider background="url(/images/bg-page.png)">
          {children}
        </ChangeBackgroundProvider>
      </MainLayout>
    </WithAuth>
  );
}
