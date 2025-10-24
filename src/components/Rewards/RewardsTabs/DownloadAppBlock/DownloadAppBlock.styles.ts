import { Box, BoxProps, styled, Typography } from '@mui/material';

export const StyledBlockContainer = styled(Box)<BoxProps>(() => ({
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  padding: '20px',
  backgroundColor: '#3E4479',
  borderRadius: '16px',
}));

export const StyledQRContainer = styled(Box)(() => ({
  width: '125px',
  height: '125px',
  background: '#FFFFFF',
  borderRadius: '8px',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  marginTop: '20px',
}));

export const StyledGooglePlayButton = styled(Box)(() => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: '#070C16',
  borderRadius: '8px',
  padding: '10px 20px',
  gap: '10px',
  marginTop: '20px',
}));

export const StyledGoogleTypography = styled(Typography)(() => ({
  fontWeight: 400,
  fontSize: '14px',
  color: '#FFF',
  '& > span': {
    fontWeight: 500,
    fontSize: '16px',
    letterSpacing: '0.12em',
  },
}));