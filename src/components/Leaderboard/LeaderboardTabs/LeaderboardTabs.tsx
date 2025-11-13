import * as React from 'react';
import TabContext from '@mui/lab/TabContext';
import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useBreakpoint } from '@/hooks/use-breakpoint';
import {
  StyledBoxContainer,
  HypeTabsProps,
  StyledTabList,
  StyledBox,
  StyledTab,
} from './LeaderboardTabs.styles';

export default function LeaderboardTabs({
  tabs,
  children,
  ...props
}: HypeTabsProps) {
  const t = useTranslations('');
  const { isTablet } = useBreakpoint();
  const [value, setValue] = React.useState('500');

  const handleChange = (newValue: string) => {
    setValue(newValue);
  };

  return (
    <>
      <Box display="flex" justifyContent="center" padding={'20px 0'}>
        <StyledBoxContainer>
          <Typography
            sx={{
              fontSize: {
                xs: '20px',
                sm: '20px',
                md: '64px',
              },
            }}
            fontWeight={900}
            textTransform="uppercase"
            textAlign="center"
          >
            ${value} {t('leaderboard')}
          </Typography>
        </StyledBoxContainer>
      </Box>
      <TabContext value={value} {...props}>
        <Box display="flex" justifyContent="center">
          <StyledBox>
            <StyledTabList onChange={(_, newValue) => handleChange(newValue)}>
              {tabs.map(({ value, label }) => (
                <StyledTab key={value} label={isTablet ? label.split(' ')[1] : label.toLowerCase()} value={value} />
              ))}
            </StyledTabList>
          </StyledBox>
        </Box>
        {children}
      </TabContext>
    </>
  );
}
