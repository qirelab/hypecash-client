'use client';
import { useDispatch } from 'react-redux';
import { Box, Typography } from '@mui/material';
import { openModal } from '@/store/slice/modal';
import HypePagination from '@/components/Common/HypePagination/HypePagination';
import { useAuthStore } from '@/hooks/use-auth-store';
import HypeAvatar from '@/components/Common/HypeAvatar/HypeAvatar';
import ClockOutline from '@/icons/ClockOutline';
import SvgArrowSquareOut from '@/icons/ArrowSquareOut';

import LeaderboardStatsPopup from '../LeaderboardStatsPopup/LeaderboardStatsPopup';
import {
  LeaderboardListBlockProps,
  StyledListContainer,
  StyledName,
  StyledNumberContainer,
  StyledSeparator,
} from './LeaderboardListBlock.styles';

const LeaderboardListBlock: React.FC<LeaderboardListBlockProps> = ({
  users,
  ...props
}) => {
  const dispatch = useDispatch();
  const { user } = useAuthStore();

  return (
    <StyledListContainer {...props}>
      <Box display="flex" justifyContent="space-between" marginBottom="20px">
        <Box display="flex" gap="10px" alignItems="center">
          <HypeAvatar showborder={false} src={user?.avatarUrl} size="28px" />
          <Typography fontWeight="700" fontSize="16px">
            You earned today - and are ranked - out of 131,034.
          </Typography>
        </Box>
        <Box display="flex" gap="10px" alignItems="center">
          <ClockOutline fill="#FFFFFF" size={17} />
          <Typography fontWeight="700" fontSize="16px">
            Ends in 10h 58m 05s
          </Typography>
        </Box>
      </Box>
      <Box display="flex" width="100%" flexDirection="column">
        <Box
          display="flex"
          justifyContent="space-between"
          gap="10px"
          alignItems="center"
          width="100%"
          padding="10px"
        >
          <Typography fontWeight="700" fontSize="16px" minWidth={'30%'}>
            Rank user
          </Typography>
          <Typography fontWeight="700" fontSize="16px">
            Earnings
          </Typography>
          <Typography fontWeight="700" fontSize="16px">
            Prize
          </Typography>
        </Box>
        <StyledSeparator />
      </Box>
      {users.map(({ user, totalEarnings }, index) => (
        <Box key={index} display="flex" width="100%" flexDirection="column">
          <Box
            display="flex"
            justifyContent="space-between"
            gap="10px"
            alignItems="center"
            width="100%"
            padding="10px"
          >
            <Box display="flex" gap="10px" alignItems="center" minWidth={'30%'}>
              <StyledNumberContainer
                /* eslint-disable */
                color={
                  index === 0
                    ? '#EFC045'
                    : index === 1
                    ? '#A7B1F4'
                    : index === 2
                    ? '#FF9123'
                    : '#91FF4D'
                }
                backgroundColor={
                  index === 0
                    ? '#EFC04533'
                    : index === 1
                    ? '#A7B1F433'
                    : index === 2
                    ? '#FF912333'
                    : '#91FF4D33'
                }
                /* eslint-disable */
              >
                {1 + index}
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
            <Typography fontWeight="700" fontSize="16px">
              ${(totalEarnings / 1000).toFixed(2)}
            </Typography>
            <Typography fontWeight="700" fontSize="16px">
              ${(totalEarnings / 1000).toFixed(2)}
            </Typography>
          </Box>
          <StyledSeparator />
        </Box>
      ))}
      <Box display="flex" justifyContent="center" marginTop="20px">
        <HypePagination count={10} shape="rounded" />
      </Box>
    </StyledListContainer>
  );
};

export default LeaderboardListBlock;
