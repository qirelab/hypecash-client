'use client';

import WithdrawShareBlock from '@/components/WithdrawComponents/ServerComponents/WithdrawShareBlock';
import { usePathname } from '@/i18n/routing';
import { ChangeBackgroundProvider } from './ChangeBackgroundProvider';

export default function ClientPathname({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <ChangeBackgroundProvider background="#0E112D">
      <WithdrawShareBlock pathname={pathname}>
        {children}
      </WithdrawShareBlock>
    </ChangeBackgroundProvider>
  );
}
