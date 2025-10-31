import { Box, styled } from '@mui/material';

export const StyledChatContainer = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'column',
  height: '100%',
}));

export const StyledChatHeaderContainer = styled(Box)(() => ({
  height: '167px',
  padding: '50px 40px',
  backgroundColor: '#3E447980',

  '@media (width <= 1024px)': {
    height: '88px',
    padding: '20px 16px',
  },
}));

export const StyledChatMessagesContainer = styled(Box)(() => ({
  overflowY: 'auto',
  flex: 1,
  padding: '20px 40px',

  '@media (width <= 1024px)': {
    padding: '16px',
  },
}));

export const StyledMessagesList = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
}));

export const StyledChatInputContainer = styled(Box)(() => ({
  padding: '10px 40px',
  backgroundColor: '#3E4479',

  '@media (width <= 1024px)': {
    padding: '10px 16px',
  },
}));
