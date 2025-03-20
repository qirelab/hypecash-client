import BothAuth from '@/components/Common/HOC/BothAuth';
import MainLayout from '@/components/MainLayout/MainLayout';

export default async function LocaleLayout({ children }: { children: React.ReactNode; }) {
  return (
    <BothAuth>
      <MainLayout>
        {children}
      </MainLayout>
    </BothAuth>
  );
}
