import React from 'react';
import { useTranslations } from 'next-intl';
import { Box } from '@mui/material';
import { useBreakpoint } from '@/hooks/use-breakpoint';
import HypeTabs from '@/components/Common/HypeTabs/HypeTabs';
import { useUtils } from '@/utils/utils';
import DownloadAppBlock from './DownloadAppBlock/DownloadAppBlock';
import SevenDayStreakBlock from './SevenDayStreakBlock/SevenDayStreakBlock';
import BonusCodesBlock from './BonusCodesBlock/BonusCodesBlock';
import DailyBonusLadderBlock from './DailyBonusLadderBlock/DailyBonusLadderBlock';
import {
  StyledBaclgroundContainer, StyledHeaderTabs,
  StyledTabPanelWithFlex, StyledTabsContainer,
  StyledWrapper,
} from './RewardsTabs.styles';

const RewardsTabs: React.FC = () => {
  const t = useTranslations();
  const { capitalize } = useUtils();
  const { isTablet } = useBreakpoint();
  return (
    <StyledTabsContainer>
      <HypeTabs
        header={<StyledHeaderTabs>{t('extra_rewards')}</StyledHeaderTabs>}
        tabs={[
          { label: capitalize(t('7_day_streak')), value: '1' },
          { label: capitalize(t('daily_bonus_ladder')), value: '2' },
          { label: capitalize(t('download_app')), value: '3' },
          { label: capitalize(t('bonus_codes')), value: '4' },
        ].filter(tab => !(isTablet && tab.value.includes('3')))}
      >
        <StyledTabPanelWithFlex value="1">
          <StyledBaclgroundContainer>
            <Box component="section" display="flex" flex={1} justifyContent="center" width="100%">
              <StyledWrapper tabletWidth="736px">
                <SevenDayStreakBlock />
              </StyledWrapper>
            </Box>
          </StyledBaclgroundContainer>
        </StyledTabPanelWithFlex>
        <StyledTabPanelWithFlex value="2">
          <StyledBaclgroundContainer>
            <Box component="section" display="flex" flex={1} justifyContent="center" width="100%">
              <StyledWrapper tabletWidth="736px">
                <DailyBonusLadderBlock />
              </StyledWrapper>
            </Box>
          </StyledBaclgroundContainer>
        </StyledTabPanelWithFlex>
        <StyledTabPanelWithFlex value="3">
          <StyledBaclgroundContainer>
            <Box component="section" display="flex" flex={1} justifyContent="center" width="100%">
              <StyledWrapper>
                <DownloadAppBlock />
              </StyledWrapper>
            </Box>
          </StyledBaclgroundContainer>
        </StyledTabPanelWithFlex>
        <StyledTabPanelWithFlex value="4">
          <StyledBaclgroundContainer>
            <Box component="section" display="flex" flex={1} justifyContent="center" width="100%">
              <StyledWrapper tabletWidth="736px">
                <BonusCodesBlock />
              </StyledWrapper>
            </Box>
          </StyledBaclgroundContainer>
        </StyledTabPanelWithFlex>
      </HypeTabs>
    </StyledTabsContainer>
  );
};

export default RewardsTabs;
