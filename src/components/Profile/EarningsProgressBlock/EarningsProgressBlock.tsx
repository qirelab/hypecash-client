import React, { useState } from 'react';
import { Box, Typography, useMediaQuery, useTheme } from '@mui/material';
import { useTranslations } from 'next-intl';
import HypeTabs from '@/components/Common/HypeTabs/HypeTabs';
import { StyledTabPanel } from '@/components/Common/HypeTabs/HypeTabs.styles';
import { ArrowRight } from '@/icons';
import EarningsInProgressTab from './EarningsInProgressTab/EarningsInProgressTab';
import WithdrawalTab from './WithdrawalTab/WithdrawalTab';
import EarningsTab from './EarningsTab/EarningsTab';
import { StyledTabContainer } from './EarningsProgressBlock.styles';

const EarningsProgressBlock: React.FC = () => {
  const t = useTranslations('earnings_progress');
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down(1024));

  const [isCardView, setCardView] = useState(false);

  const handleTabClick = (tabValue: string) => {
    switch (tabValue) {
      case '1':
        break;
      case '2':
        window.location.href = '/dashboard/profile/earnings';
        break;
      case '3':
        window.location.href = '/dashboard/profile/withdrawals';
        break;
      case '4':
        window.location.href = '/dashboard/profile/surveys-in-progress';
        break;
    }
  };

  const tabsConfig = [
    { label: t('earnings_in_progress'), value: '1' },
    { label: t('earnings'), value: '2' },
    { label: t('withdrawals'), value: '3' },
    { label: t('surveys_in_progress'), value: '4' },
  ];

  return (
    <Box>
      {!isMobile && (
        <HypeTabs tabs={tabsConfig}>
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
      )}
      {isMobile && (
        <>
          <EarningsInProgressTab isCardView={isCardView} setCardView={setCardView} />
          <Box marginTop="20px">
            {tabsConfig.slice(1).map((tab, index) => (
              <Box key={tab.value}>
                <StyledTabContainer
                  onClick={() => handleTabClick(tab.value)}
                >
                  <Typography fontWeight={700} fontSize="20px" color="#FFFFFF">
                    {tab.label}
                  </Typography>
                  <ArrowRight fill="#91FF4D" width={24} height={24} />
                </StyledTabContainer>
                {index < tabsConfig.length - 2 && (
                  <Box borderBottom="1px solid #4D54924D" />
                )}
              </Box>
            ))}
          </Box>
        </>
      )}
    </Box>
  );
};

export default EarningsProgressBlock;