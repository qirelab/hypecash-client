'use client';
import { Box, BoxProps, Typography } from '@mui/material';
import { StyledListContainer, StyledNumberContainer, StyledSeparator } from './LeaderboardListBlock.styles';

const LeaderboardListBlock: React.FC<BoxProps> = ({ ...props }) => {
  return (
    <StyledListContainer {...props}>
      {
        [
          { color: 'red' }, { color: 'red' }, { color: 'red' },
          { color: 'red' }, { color: 'red' }, { color: 'red' },
        ].map((_, index) => (
          <Box key={index} display="flex" width="100%" flexDirection="column">
            <Box display="flex" justifyContent="space-between" gap="10px" alignItems="center" width="100%" padding="10px">
              <Box display="flex" gap="10px" alignItems="center">
                <StyledNumberContainer>
                  {4 + index}
                </StyledNumberContainer>
                <Typography fontWeight="700" fontSize="16px">
                  Anonymous
                </Typography>
              </Box>
              <Typography fontWeight="700" fontSize="16px">
                $67,944.65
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