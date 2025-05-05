import React, { useState } from 'react';
import { Box } from '@mui/material';
import { useTranslations } from 'next-intl';
import HypeTabs from '@/components/Common/HypeTabs/HypeTabs';
import { StyledTabPanel } from '@/components/Common/HypeTabs/HypeTabs.styles';
import EarningsInProgressTab from './EarningsInProgressTab/EarningsInProgressTab';
import WithdrawalTab from './WithdrawalTab/WithdrawalTab';
import EarningsTab from './EarningsTab/EarningsTab';

const EarningsProgressBlock: React.FC = () => {
  const t = useTranslations('earnings_progress');
  const [isCardView, setCardView] = useState(false);

  return (
    <Box>
      <HypeTabs
        tabs={[
          { label: t('earnings_in_progress'), value: '1' },
          { label: t('earnings'), value: '2' },
          { label: t('withdrawals'), value: '3' },
          { label: t('surveys_in_progress'), value: '4' },
        ]}
      >
        <StyledTabPanel value="1">
          <EarningsInProgressTab isCardView={isCardView} setCardView={setCardView} />
        </StyledTabPanel>
        <StyledTabPanel value="2" padding="20px 0 0 0">
          <EarningsTab />
        </StyledTabPanel>
        <StyledTabPanel value="3">
          <WithdrawalTab />
        </StyledTabPanel>
        <StyledTabPanel value="4"></StyledTabPanel>
      </HypeTabs>
    </Box>
  );
};

export default EarningsProgressBlock;
