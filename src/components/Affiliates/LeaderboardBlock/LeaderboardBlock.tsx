'use client';
import { Box, BoxProps, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import LeaderboardSpotsBlock from './LeaderboardSpotsBlock/LeaderboardSpotsBlock';
import LeaderboardListBlock from './LeaderboardListBlock/LeaderboardListBlock';

const LeaderboardBlock: React.FC<BoxProps> = ({...props}) => {
  const t = useTranslations('');
  return (
    <Box display="flex" flexDirection="column" width="100%" {...props}>
      <Typography fontSize="16px" fontWeight="500" color="#A7B1F4">
        {t('these_are_our_top_affiliate_earners')}
      </Typography>
      <LeaderboardSpotsBlock marginTop="40px" />
      <LeaderboardListBlock marginTop="40px" />
    </Box>
  );
};

export default LeaderboardBlock;