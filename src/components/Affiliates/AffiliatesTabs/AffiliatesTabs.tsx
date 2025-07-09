import React from 'react';
import { useTranslations } from 'next-intl';
import HypeTabs from '@/components/Common/HypeTabs/HypeTabs';
import { StyledTabPanel } from '@/components/Common/HypeTabs/HypeTabs.styles';
import { useUtils } from '@/utils/utils';
import LeaderboardBlock from '../LeaderboardBlock/LeaderboardBlock';
import TierTab from './TierTab/TierTab';
import EarningsChart from './EarningsСhart/EarningsChart';
import { StyledTabsContainer } from './AffiliatesTabs.styles';
import AffiliatesTable from './AffiliatesTable/AffiliatesTable';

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
        <StyledTabPanel value="2">
          <AffiliatesTable />
        </StyledTabPanel>
        <StyledTabPanel value="3">
          <LeaderboardBlock />
        </StyledTabPanel>
        <StyledTabPanel value="4">
          <EarningsChart />
        </StyledTabPanel>
      </HypeTabs>
    </StyledTabsContainer>
  );
};

export default AffiliatesTabs;
