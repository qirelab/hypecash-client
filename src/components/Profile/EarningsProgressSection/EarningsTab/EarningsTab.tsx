import React from 'react';
import { useTranslations } from 'next-intl';
import HypeTabs from '@/components/Common/HypeTabs/HypeTabs';
import { StyledTabPanel } from '@/components/Common/HypeTabs/HypeTabs.styles';
import { useUtils } from '@/utils/utils';
import { StyledContainer } from './EarningsTab.styles';
import { OfferEarningsTab } from './OfferEarningsTab/OfferEarningsTab';
import { ReferralsEarningsTab } from './ReferralsEarningsTab/ReferralsEarningsTab';

const EarningsTab: React.FC = () => {
  const t = useTranslations();
  const { capitalize } = useUtils();

  return (
    <StyledContainer>
      <HypeTabs
        tabs={[
          { label: t('offers'), value: '1' },
          { label: capitalize(t('referrals')), value: '2' },
        ]}
      >
        <StyledTabPanel value="1" padding="0">
          <OfferEarningsTab />
        </StyledTabPanel>
        <StyledTabPanel value="2" padding="0">
          <ReferralsEarningsTab />
        </StyledTabPanel>
      </HypeTabs>
    </StyledContainer>
  );
};

export default EarningsTab;