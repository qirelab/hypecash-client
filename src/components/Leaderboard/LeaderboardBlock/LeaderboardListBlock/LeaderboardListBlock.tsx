'use client';
import { useDispatch } from 'react-redux';
import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { openModal } from '@/store/slice/modal';
import HypeAvatar from '@/components/Common/HypeAvatar/HypeAvatar';
import SvgArrowSquareOut from '@/icons/ArrowSquareOut';
import { useUtils } from '@/utils/utils';
import LeaderboardStatsPopup from '../LeaderboardStatsPopup/LeaderboardStatsPopup';
import {
  LeaderboardListBlockProps,
  StyledListContainer,
  StyledName,
  StyledNumberContainer,
} from './LeaderboardListBlock.styles';
import LeaderboardTimer from './LeaderboardTimer';

const LeaderboardListBlock: React.FC<LeaderboardListBlockProps> = ({
  users,
  meta,
  isDaily,
  userStats,
  ...props
}) => {
  const t = useTranslations();
  const dispatch = useDispatch();
  const { capitalize } = useUtils();
 
  const { totalEarnings, position } = userStats;

  return (
    <StyledListContainer {...props}>
      <LeaderboardTimer isDaily={isDaily} totalEarnings={totalEarnings} position={position} total={meta?.total || 0} />
      <Box
        display="grid"
        gridTemplateColumns="1fr 120px 120px"
        alignItems="center"
        padding="10px"
      >
        <Typography
          fontWeight="700"
          fontSize="14px"
          color="#A7B1F4"
          textAlign="left"
        >
          {t('rank_user')}
        </Typography>
        <Typography
          fontWeight="700"
          fontSize="14px"
          color="#A7B1F4"
          textAlign="right"
        >
          {capitalize(t('earnings'))}
        </Typography>
        <Typography
          fontWeight="700"
          fontSize="14px"
          color="#A7B1F4"
          textAlign="right"
        >
          {t('prize')}
        </Typography>
      </Box>

      {users.map(({ user, totalEarnings, prize }, index) => {
        const rank = index + (meta?.offset || 0);

        return (
          <Box
            key={user.uid}
            display="grid"
            gridTemplateColumns="1fr 80px 120px"
            alignItems="center"
            padding="10px"
            borderTop="1px solid #323867"
          >
            <Box display="flex" alignItems="center" gap="10px" minWidth="0">
              <StyledNumberContainer
                color={
                  rank === 0
                    ? '#EFC045'
                    : rank === 1
                      ? '#A7B1F4'
                      : rank === 2
                        ? '#FF9123'
                        : '#91FF4D'
                }
                backgroundColor={
                  rank === 0
                    ? '#EFC04533'
                    : rank === 1
                      ? '#A7B1F433'
                      : rank === 2
                        ? '#FF912333'
                        : '#91FF4D33'
                }
              >
                {rank + 1}
              </StyledNumberContainer>
              <HypeAvatar showborder={false} src={user.avatarUrl} size="28px" />
              <StyledName>{user.name}</StyledName>
              <SvgArrowSquareOut
                style={{ cursor: 'pointer' }}
                fill="#91FF4D"
                size={16}
                onClick={() =>
                  dispatch(
                    openModal({
                      content: <LeaderboardStatsPopup uid={user.uid} />,
                      id: 'affiliates-leaderboard-popup',
                    })
                  )
                }
              />
            </Box>

            <Typography fontWeight="700" fontSize="16px" textAlign="right">
              ${(totalEarnings / 1000).toFixed(2)}
            </Typography>
            <Typography fontWeight="700" fontSize="16px" textAlign="right">
              ${(prize / 1000).toFixed(2)}
            </Typography>

          </Box>
        );
      })}
    </StyledListContainer>
  );
};

export default LeaderboardListBlock;
