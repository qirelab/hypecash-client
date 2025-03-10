import BothAuth from '@/components/Common/HOC/BothAuth';
import MainLayout from '@/components/MainLayout/MainLayout';
import { ChangeBackgroundProvider } from '../ChangeBackgroundProvider';

export default async function LocaleLayout({ children }: { children: React.ReactNode; }) {
  return (
    <BothAuth>
      <MainLayout>
        <ChangeBackgroundProvider background="url(/images/bg-page.png)">
          {children}
        </ChangeBackgroundProvider>
      </MainLayout>
    </BothAuth>
  );
}
