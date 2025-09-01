import React from 'react';
import { useTranslations } from 'next-intl';
import HypeTabs from '@/components/Common/HypeTabs/HypeTabs';
import { StyledTabPanel } from '@/components/Common/HypeTabs/HypeTabs.styles';
import { StyledContainer } from './EarningsTab.styles';
import { OfferEarningsTab } from './OfferEarningsTab/OfferEarningsTab';

const EarningsTab: React.FC = () => {
  const t = useTranslations();

  return (
    <StyledContainer>
      <HypeTabs
        tabs={[
          { label: t('offers'), value: '1' },
        ]}
      >
        <StyledTabPanel value="1" padding="0">
          <OfferEarningsTab />
        </StyledTabPanel>
      </HypeTabs>
    </StyledContainer>
  );
};

export default EarningsTab;