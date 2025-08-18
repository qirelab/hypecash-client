import { styled } from '@mui/material';
import HypeButton from '@/components/Common/HypeButton/HypeButton';

export const StyledHypeButton = styled(HypeButton)(() => ({
  backgroundColor: 'transparent',
  '& svg': {
    width: '20px',
    height: '20px',
  },
}));