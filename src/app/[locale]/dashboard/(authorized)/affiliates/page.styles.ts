import { Box, BoxProps, styled, Typography } from '@mui/material';
import HypeButton from '@/components/Common/HypeButton/HypeButton';

export const StyledAffiliatesContainer = styled(Box)<BoxProps>(() => ({
  backgroundColor: '#4D54924D',
  borderRadius: '20px 20px 0 0',
  display: 'flex',
  flexDirection: 'column',
  flex: 1,
  width: '100%',
  '@media (width <= 1024px)': {
    borderRadius: 'unset',
  },
}));

export const StyledWrapper = styled(Box)(() => ({
  maxWidth: '1104px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  width: '100%',
}));

export const StyledReferralSection = styled(Box)<BoxProps>(() => ({
  display: 'flex',
  justifyContent: 'center',
  padding: '0 40px',
  marginTop: '40px',
  scrollMarginTop: '170px',
  '@media (width <= 1024px)': {
    marginTop: '20px',
    padding: '0 16px',
    scrollMarginTop: '70px',
  },
}));

export const HeaderSection = styled(Box)<BoxProps>(() => ({
  display: 'flex',
  width: '100%',
  padding: '40px 40px 0 40px',
  justifyContent: 'center',
  alignItems: 'center',
  '@media (width <= 1024px)': {
    padding: '20px 16px',
  },
}));

export const StyledHeaderTitle = styled(Typography)(() => ({
  color: '#FFF',
  fontSize: '29px',
  fontWeight: '700',
  '@media (width <= 1024px)': {
    fontSize: '20px',
  },
}));

export const StyledHowItWorksButton = styled(HypeButton)(() => ({
  height: '42px',
  fontWeight: '700',
  fontSize: '16px',
  width: '127px',
}));

export const StyledTabsContainer = styled(Box)<BoxProps>(() => ({
  display: 'flex',
  padding: '0 40px',
  marginTop: '40px',
  justifyContent: 'center',
  '@media (width <= 1024px)': {
    padding: '0 16px',
  },
}));