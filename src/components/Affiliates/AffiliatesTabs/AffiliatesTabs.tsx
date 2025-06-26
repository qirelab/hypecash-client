import React from 'react';
import { useTranslations } from 'next-intl';
import HypeTabs from '@/components/Common/HypeTabs/HypeTabs';
import { StyledTabPanel } from '@/components/Common/HypeTabs/HypeTabs.styles';
import { useUtils } from '@/utils/utils';
import TierTab from './TierTab/TierTab';
import { StyledTabsContainer } from './AffiliatesTabs.styles';

const AffiliatesTabs: React.FC = () => {
  const t = useTranslations();
  const { capitalize } = useUtils();
  return (
    <StyledTabsContainer>
      <HypeTabs
        tabs={[
          { label: capitalize(t('tiers')), value: '1' },
          { label: capitalize(t('affiliates')), value: '2' },
          { label: capitalize(t('leaderboard')), value: '3' },
          { label: capitalize(t('earnings')), value: '4' },
        ]}
      >
        <StyledTabPanel value="1">
          <TierTab />
        </StyledTabPanel>
        <StyledTabPanel value="2"></StyledTabPanel>
        <StyledTabPanel value="3"></StyledTabPanel>
        <StyledTabPanel value="4"></StyledTabPanel>
      </HypeTabs>
    </StyledTabsContainer>
  );
};

export default AffiliatesTabs;
