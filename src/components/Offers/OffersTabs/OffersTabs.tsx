import React, { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';
import { Typography } from '@mui/material';
import { useSmartRouter } from '@/hooks/use-smart-route';
import { StyledTab, StyledTabsContainer } from './OffersTabs.styles';

interface OffersTabsProps {
  currentTab: string;
}

const OffersTabs: React.FC<OffersTabsProps> = ({ currentTab }) => {
  const t = useTranslations('');
  const searchParams = useSearchParams();
  const router = useSmartRouter();
  const [activeTab, setActiveTab] = useState(currentTab);

  useEffect(() => {
    const tab = searchParams.get('tab') || 'all';
    setActiveTab(tab);
  }, [searchParams]);

  useEffect(() => {
    setActiveTab(currentTab);
  }, [currentTab]);

  const handleTabChange = (newTab: string) => {
    if (newTab === currentTab) return;
    if (newTab === 'my_offers') {
      router.push(`/dashboard/my-offers`);
      return;
    }

    router.replace(`/dashboard/offers`, { extraParams: { tab: newTab === 'all' ? null : newTab } });
  };

  const handleTabClick = (tabValue: string) => {
    setActiveTab(tabValue);
    handleTabChange(tabValue);
  };

  const tabs = [
    { value: 'all', label: t('all') },
    { value: 'my_offers', label: t('my_offers') },
    { value: 'game', label: t('games') },
    { value: 'other', label: t('other') },
  ];

  return (
    <StyledTabsContainer>
      {tabs.map((tab) => (
        <StyledTab
          key={tab.value}
          isActive={activeTab === tab.value}
          onClick={() => handleTabClick(tab.value)}
        >
          <Typography variant="subtitle1" fontWeight="bold">
            {tab.label}
          </Typography>
        </StyledTab>
      ))}
    </StyledTabsContainer>
  );
};

export default OffersTabs; 