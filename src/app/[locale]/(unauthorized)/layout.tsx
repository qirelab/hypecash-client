import WithoutAuth from '@/components/Common/HOC/WithoutAuth';
import MainLayout from '@/components/MainLayout/MainLayout';
import { ChangeBackgroundProvider } from '../ChangeBackgroundProvider';

export default async function LocaleLayout({ children }: { children: React.ReactNode; }) {
  return (
    <WithoutAuth>
      <MainLayout>
        <ChangeBackgroundProvider background="url(/images/bg-page.png)">
          {children}
        </ChangeBackgroundProvider>
      </MainLayout>
    </WithoutAuth>
  );
}
