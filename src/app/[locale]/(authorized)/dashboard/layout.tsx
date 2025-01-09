import WithAuth from '@/components/Common/HOC/WithAuth';
import MainLayout from '@/components/MainLayout/MainLayout';

export default async function LocaleLayout({ children }: { children: React.ReactNode; }) {
  return (
    <WithAuth>
      <MainLayout>
        {children}
      </MainLayout >
    </WithAuth >
  );
}
