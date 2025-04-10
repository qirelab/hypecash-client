import BackAppBar from '@/components/BackAppBar/BackAppBar';
import WithAuth from '@/components/Common/HOC/WithAuth';

export default async function LocaleLayout({ children }: { children: React.ReactNode; }) {
  return (
    <WithAuth>
      <BackAppBar />
      {children}
    </WithAuth>
  );
}
