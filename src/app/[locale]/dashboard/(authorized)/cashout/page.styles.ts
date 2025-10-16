import { styled, Box, Typography } from '@mui/material';
import HypeButton from '@/components/Common/HypeButton/HypeButton';

export const StyledContainer = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
  backgroundColor: '#4D54924D',
  borderRadius: '20px 20px 0 0',
  padding: '40px',
  gap: '40px',
  flex: 1,
  '@media (max-width: 1024px)': {
    padding: '20px 16px',
    borderRadius: 'unset',
    borderBlock: '1px solid #4D54924D',
  },
}));

export const StyledTitle = styled(Typography)(() => ({
  fontSize: '29px',
  fontWeight: 700,
  '@media (max-width: 1024px)': {
    fontSize: '20px',
  },
}));

export const StyledButton = styled(HypeButton)({
  justifyContent: 'left',
  alignSelf: 'flex-start',
});

export const StyledDescription = styled(Typography)(({ theme }) => ({
  fontWeight: 500,
  color: theme.palette.primary.light,
  maxWidth: '430px',
  '@media (max-width: 1024px)': {
    maxWidth: 'unset',
  },
}));