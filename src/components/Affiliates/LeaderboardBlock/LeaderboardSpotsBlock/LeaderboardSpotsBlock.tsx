'use client';
import { useDispatch } from 'react-redux';
import { Box } from '@mui/material';
import { openModal } from '@/store/slice/modal';
import LeaderboardStatsPopup from '../LeaderboardStatsPopup/LeaderboardStatsPopup';
import {
  LeaderboardSpotsBlockProps,
  StyledFirstSpotsContainer, StyledMoney,
  StyledName, StyledSecondSpotsContainer,
  StyledSpotsBox, StyledThirdSpotsContainer,
} from './LeaderboardSpotsBlock.styles';

const LeaderboardSpotsBlock: React.FC<LeaderboardSpotsBlockProps> = ({ topUsers, ...props }) => {
  const dispatch = useDispatch();
  const first = topUsers[0];
  const second = topUsers[1];
  const third = topUsers[2];

  return (
    <Box display="flex" justifyContent="center" alignItems="center" width="100%" gap="10px" {...props}>
      {second && (
        <StyledSecondSpotsContainer>
          <StyledSpotsBox textColor="#A7B1F4" background="rgba(167, 177, 244, 0.2)">
            2
          </StyledSpotsBox>
          <StyledName color="#A7B1F4"
            onClick={() => dispatch(openModal({
              content: <LeaderboardStatsPopup uid={second.uid} />,
              id: 'affiliates-leaderboard-popup',
            }))}
          >{second.name}</StyledName>
          <StyledMoney>${(second.totalEarned / 1000).toFixed(2)}</StyledMoney>
        </StyledSecondSpotsContainer>
      )}
      {first && (
        <StyledFirstSpotsContainer>
          <StyledSpotsBox textColor="#EFC045" background="rgba(239, 192, 69, 0.2)">
            1
          </StyledSpotsBox>
          <StyledName color="#EFC045"
            onClick={() => dispatch(openModal({
              content: <LeaderboardStatsPopup uid={first.uid} />,
              id: 'affiliates-leaderboard-popup',
            }))}
          >{first.name}</StyledName>
          <StyledMoney>${(first.totalEarned / 1000).toFixed(2)}</StyledMoney>
        </StyledFirstSpotsContainer>
      )}
      {third && (
        <StyledThirdSpotsContainer>
          <StyledSpotsBox textColor="#FF9123" background="rgba(255, 145, 35, 0.2)">
            3
          </StyledSpotsBox>
          <StyledName color="#FF9123"
            onClick={() => dispatch(openModal({
              content: <LeaderboardStatsPopup uid={third.uid} />,
              id: 'affiliates-leaderboard-popup',
            }))}
          >{third.name}</StyledName>
          <StyledMoney>${(third.totalEarned / 1000).toFixed(2)}</StyledMoney>
        </StyledThirdSpotsContainer>
      )}
    </Box>
  );
};

export default LeaderboardSpotsBlock;