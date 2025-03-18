'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Box } from '@mui/material';
import { usePathname, useRouter } from '@/i18n/routing';
import { StyledTabsButton } from './TabsComponent.styles';

const TabsComponent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string | null>(null);
  const t = useTranslations('');
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const pathParts = pathname.split('/').filter(Boolean);
    const section = pathParts[0] || null;
    setActiveTab(section);
  }, [pathname]);

  const handleClick = (url: string) => {
    router.push(url);
  };

  return (
    <Box display="flex" justifyContent="left" gap="20px">
      <StyledTabsButton
        variant="outlined"
        active={activeTab === 'terms-of-service'}
        onClick={() => handleClick('terms-of-service')}
      >
        {t('terms_of_services')}
      </StyledTabsButton>
      <StyledTabsButton
        variant="outlined"
        active={activeTab === 'privacy-policy'}
        onClick={() => handleClick('privacy-policy')}
      >
        {t('privacy_policy')}
      </StyledTabsButton>
      <StyledTabsButton
        variant="outlined"
        active={activeTab === 'cookie-policy'}
        onClick={() => handleClick('cookie-policy')}
      >
        {t('cookie_policy')}
      </StyledTabsButton>
    </Box>
  );
};

export default TabsComponent;