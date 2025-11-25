import { useTranslations } from 'next-intl';
import React, { useEffect, useState } from 'react';
import { Box, BoxProps } from '@mui/material';
import HypeTabs from '@/components/Common/HypeTabs/HypeTabs';
import { StyledTabPanel } from '@/components/Common/HypeTabs/HypeTabs.styles';
import EarningsInProgressTab from '../EarningsInProgressTab/EarningsInProgressTab';
import EarningsTab from '../EarningsTab/EarningsTab';
import WithdrawalTab from '../WithdrawalTab/WithdrawalTab';

const EarningsProgressWithTabsBlock: React.FC<BoxProps> = ({ ...props }) => {
  const t = useTranslations('earnings_progress');
  const [isCardView, setCardView] = useState(false);
  const [activeTab, setActiveTab] = useState('1');

  const tabsConfig = [
    { label: t('earnings_in_progress'), value: '1' },
    { label: t('earnings'), value: '2' },
    { label: t('withdrawals'), value: '3' },
    // { label: t('surveys_in_progress'), value: '4' }, // ! hidden-functionality - surveys
  ];

  useEffect(() => {
    const hashToTabMap: Record<string, string> = {
      'earnings-in-progress': '1',
      'earnings': '2',
      'withdrawals': '3',
      'surveys-in-progress': '4',
    };

    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash && hashToTabMap[hash]) {
        setActiveTab(hashToTabMap[hash]);
      }
    };

    handleHashChange();

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <Box width="100%" {...props}>
      <HypeTabs tabs={tabsConfig} value={activeTab} onTabChange={setActiveTab}>
        <StyledTabPanel value="1">
          <EarningsInProgressTab isCardView={isCardView} setCardView={setCardView} />
        </StyledTabPanel>
        <StyledTabPanel value="2" padding="20px 0 0 0">
          <EarningsTab />
        </StyledTabPanel>
        <StyledTabPanel value="3">
          <WithdrawalTab />
        </StyledTabPanel>
        <StyledTabPanel value="4">
        </StyledTabPanel>
      </HypeTabs>
    </Box>
  );
};

export default EarningsProgressWithTabsBlock;