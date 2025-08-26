import React, { useEffect, useState } from 'react';
import { Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';
import { StyledTab, StyledTabsContainer } from './OffersTabs.styles';

interface OffersTabsProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
}

const OffersTabs: React.FC<OffersTabsProps> = ({ currentTab, onTabChange }) => {
  const t = useTranslations('');
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState(currentTab);

  useEffect(() => {
    const tab = searchParams.get('tab') || 'all';
    setActiveTab(tab);
  }, [searchParams]);

  useEffect(() => {
    setActiveTab(currentTab);
  }, [currentTab]);

  const handleTabClick = (tabValue: string) => {
    setActiveTab(tabValue);
    onTabChange(tabValue);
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