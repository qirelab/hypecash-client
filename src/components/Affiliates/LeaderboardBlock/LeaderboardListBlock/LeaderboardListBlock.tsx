'use client';
import { useDispatch } from 'react-redux';
import { Box, Typography } from '@mui/material';
import { openModal } from '@/store/slice/modal';
import LeaderboardStatsPopup from '../LeaderboardStatsPopup/LeaderboardStatsPopup';
import {
  LeaderboardListBlockProps, StyledListContainer,
  StyledName,
  StyledNumberContainer, StyledSeparator,
} from './LeaderboardListBlock.styles';

const LeaderboardListBlock: React.FC<LeaderboardListBlockProps> = ({ users, ...props }) => {
  const dispatch = useDispatch();

  return (
    <StyledListContainer {...props}>
      {
        users.map(({ uid, name, totalEarned }, index) => (
          <Box key={index} display="flex" width="100%" flexDirection="column">
            <Box display="flex" justifyContent="space-between" gap="10px" alignItems="center" width="100%" padding="10px">
              <Box display="flex" gap="10px" alignItems="center">
                <StyledNumberContainer>
                  {4 + index}
                </StyledNumberContainer>
                <StyledName
                  onClick={() => dispatch(openModal({
                    content: <LeaderboardStatsPopup uid={uid} />,
                    id: 'affiliates-leaderboard-popup',
                  }))}
                >
                  {name}
                </StyledName>
              </Box>
              <Typography fontWeight="700" fontSize="16px">
                ${(totalEarned / 1000).toFixed(2)}
              </Typography>
            </Box>
            <StyledSeparator />
          </Box>
        ))
      }
    </StyledListContainer>
  );
};

export default LeaderboardListBlock;