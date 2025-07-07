'use client';
import { Box, Typography } from '@mui/material';
import { 
  LeaderboardListBlockProps, StyledListContainer, 
  StyledNumberContainer, StyledSeparator, 
} from './LeaderboardListBlock.styles';

const LeaderboardListBlock: React.FC<LeaderboardListBlockProps> = ({ users, ...props }) => {
  return (
    <StyledListContainer {...props}>
      {
        users.map(({ name, totalEarned }, index) => (
          <Box key={index} display="flex" width="100%" flexDirection="column">
            <Box display="flex" justifyContent="space-between" gap="10px" alignItems="center" width="100%" padding="10px">
              <Box display="flex" gap="10px" alignItems="center">
                <StyledNumberContainer>
                  {4 + index}
                </StyledNumberContainer>
                <Typography fontWeight="700" fontSize="16px">
                  {name}
                </Typography>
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