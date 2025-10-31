import { Box, styled, Typography } from '@mui/material';

export const StyledMessageContainer = styled(Box, {
  shouldForwardProp: (prop: string) => !['blurBg'].includes(prop),
})<{ blurBg: boolean }>(({ blurBg }) => ({
  padding: '20px',
  backgroundColor: blurBg ? '#4D54924D' : '#3E4479',
  borderRadius: '16px',
}));

export const StyledRating = styled(Typography)(() => ({
  marginLeft: 'auto',
  fontWeight: 700,
  fontSize: '14px',

  '& svg': {
    marginRight: '5px',
    marginBottom: '-3px',
  },
}));

export const StyledTimeStamp = styled(Typography)(() => ({
  width: '72px',
  marginLeft: 'auto',
  textAlign: 'right',
  fontSize: '14px',
  fontWeight: 500,
  cursor: 'pointer',
  '&:hover': {
    color: '#fff',
  },
}));

export const StyledTextMessage = styled(Typography)(() => ({
  marginTop: '8px',
  flex: 1,
  fontWeight: 500,
  color: '#A7B1F4',
}));
