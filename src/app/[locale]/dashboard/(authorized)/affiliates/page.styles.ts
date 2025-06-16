import { Box, BoxProps, styled } from '@mui/material';

export const StyledAffiliatesContainer = styled(Box)<BoxProps>(() => ({
  backgroundColor: '#4D54924D',
  borderRadius: '20px 20px 0 0',
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
}));

export const StyledWrapper = styled(Box)(() => ({
  maxWidth: '1104px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  width: '100%',
  '@media (width <= 1024px)': {
    maxWidth: '536px',
    gap: '40px',
  },
}));

export const StyledReferralContainer = styled(Box)<BoxProps>(() => ({
  display: 'flex',
  justifyContent: 'center',
  padding: '0 40px',
  marginTop: '40px',
  '@media (width <= 1024px)': {
    marginTop: '20px',
  },
}));



export const HeaderSection = styled(Box)<BoxProps>(() => ({
  display: 'flex',
  marginTop: '80px',
  flexDirection: 'column',
  alignItems: 'center',
  width: '100%',
  padding: '0 40px',
}));

export const LeftSide = styled(Box)<BoxProps>(() => ({
  flex: '1',
  display: 'flex',
  height: '217px',
  backgroundColor: '#3E4479',
  borderRadius: '16px',
  padding: '20px',
}));

export const RightSide = styled(Box)<BoxProps>(() => ({
  flex: '1',
  display: 'flex',
  height: '217px',
  backgroundColor: '#3E4479',
  borderRadius: '16px',
  padding: '20px',
}));