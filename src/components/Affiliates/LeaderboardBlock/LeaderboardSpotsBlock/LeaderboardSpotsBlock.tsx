'use client';
import { Box, BoxProps } from '@mui/material';
import {
  StyledFirstSpotsContainer, StyledMoney,
  StyledName, StyledSecondSpotsContainer,
  StyledSpotsBox, StyledThirdSpotsContainer,
} from './LeaderboardSpotsBlock.styles';

const LeaderboardSpotsBlock: React.FC<BoxProps> = ({ ...props }) => {
  return (
    <Box display="flex" justifyContent="center" alignItems="center" width="100%" gap="10px" {...props}>
      <StyledSecondSpotsContainer>
        <StyledSpotsBox textColor="#A7B1F4" background="rgba(167, 177, 244, 0.2)">
          2
        </StyledSpotsBox>
        <StyledName color="#A7B1F4">
          Name
        </StyledName>
        <StyledMoney>
          $67,944.65
        </StyledMoney>
      </StyledSecondSpotsContainer>
      <StyledFirstSpotsContainer>
        <StyledSpotsBox textColor="#EFC045" background="rgba(239, 192, 69, 0.2)">
          1
        </StyledSpotsBox>
        <StyledName color="#EFC045">
          Name
        </StyledName>
        <StyledMoney>
          $67,944.65
        </StyledMoney>
      </StyledFirstSpotsContainer>
      <StyledThirdSpotsContainer>
        <StyledSpotsBox textColor="#FF9123" background="rgba(255, 145, 35, 0.2)">
          3
        </StyledSpotsBox>
        <StyledName color="#FF9123">
          Name
        </StyledName>
        <StyledMoney>
          $67,944.65
        </StyledMoney>
      </StyledThirdSpotsContainer>
    </Box>
  );
};

export default LeaderboardSpotsBlock;