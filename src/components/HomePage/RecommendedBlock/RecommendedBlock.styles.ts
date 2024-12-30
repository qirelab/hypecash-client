import { Box } from '@mui/material';
import { BoxProps, styled } from '@mui/system';

interface BackgroundBoxProps extends BoxProps {
  backgroundImage: string; 
}

export const StyledContainer = styled(Box)(() => ({
  display: 'flex',
  gap: '10px',
  flexDirection: 'row',
  justifyContent: 'center', 
  alignItems: 'center', 
  padding: '20px 40px',
  backgroundColor: '#4D54924D',
}));

export const StyledBackgroundBox = styled(Box)<BackgroundBoxProps>(({ backgroundImage }) => ({
  width: '225px',
  height: '90px',
  backgroundImage: `url(${backgroundImage})`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
}));
