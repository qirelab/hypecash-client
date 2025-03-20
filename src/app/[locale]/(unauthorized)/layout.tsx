import WithoutAuth from '@/components/Common/HOC/WithoutAuth';
import MainLayout from '@/components/MainLayout/MainLayout';

export default async function LocaleLayout({ children }: { children: React.ReactNode; }) {
  return (
    <WithoutAuth>
      <MainLayout>
        {children}
      </MainLayout>
    </WithoutAuth>
  );
}
