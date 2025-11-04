'use client';
import { Box } from '@mui/material';
import { useTranslations } from 'next-intl';
import LeaderboardSpotsData from '@/store/static/Leaderboard/LeaderboardSpots.json';
import { useUtils } from '@/utils/utils';
import {
  LeaderboardSpotsBlockProps,
  StyledSpotsContainer,
  StyledHypeAvatar,
  StyledMedal,
  StyledName,
  StyledPrize,
  StyledPrizeAmount,
  LeaderboardSpot,
} from './LeaderboardSpotsBlock.styles';

const LeaderboardSpotsBlock: React.FC<LeaderboardSpotsBlockProps> = ({
  topUsers,
  type,
  ...props
}) => {
  const t = useTranslations('');
  const { parseNumberParts } = useUtils();

  const users = [];
  const tempUsers = [...topUsers];
  users[0] = tempUsers[1] || {};
  users[1] = tempUsers[0] || {};
  users[2] = tempUsers[2] || {};

  return (
    <Box
      display="flex"
      flex={1}
      justifyContent="center"
      alignItems="end"
      {...props}
    >
      {users.map(({ user }, index) => {
        const {
          spot,
          avatarColor,
          medalUrl,
          medalSize,
          dailyPrize,
          monthlyPrize,
        } = LeaderboardSpotsData[index] as LeaderboardSpot;
        const { integer, fraction } = parseNumberParts(
          type === 'Daily' ? dailyPrize : monthlyPrize
        );

        return (
          user && (
            <StyledSpotsContainer key={user.uid} spot={spot}>
              {' '}
              <StyledHypeAvatar
                src={user.avatarUrl}
                bordercolor={avatarColor}
              />
              <StyledMedal
                src={medalUrl}
                size={medalSize}
                alt={`${spot}-medal`}
              />
              <Box
                display="flex"
                flexDirection="column"
                overflow="hidden"
                width="90%"
              >
                <StyledName color={avatarColor}>{user.name}</StyledName>
                <StyledPrizeAmount>
                  ${integer}
                  {fraction && <span>.{fraction}</span>}
                </StyledPrizeAmount>
                <StyledPrize>{t('prize')}</StyledPrize>
              </Box>
            </StyledSpotsContainer>
          )
        );
      })}
    </Box>
  );
};

export default LeaderboardSpotsBlock;
