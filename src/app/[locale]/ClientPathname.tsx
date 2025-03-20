'use client';

import WithdrawShareBlock from '@/components/WithdrawComponents/ServerComponents/WithdrawShareBlock';
import { usePathname } from '@/i18n/routing';

export default function ClientPathname({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <WithdrawShareBlock pathname={pathname}>
      {children}
    </WithdrawShareBlock>
  );
}
