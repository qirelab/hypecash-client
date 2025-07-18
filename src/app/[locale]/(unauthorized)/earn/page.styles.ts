'use client';
import { Box, BoxProps, styled } from '@mui/material';

export const StyledWrapper = styled(Box)(() => ({
  maxWidth: '1104px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  width: '100%',
  gap: '40px',
  '@media (width <= 1024px)': {
    maxWidth: '536px',
    gap: '20px',
  },
}));

export const StyledLiveAccountsSection = styled(Box)<BoxProps>(() => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '10px',
  marginTop: '10px',
  padding: '0 0 0 40px',
  '@media (width <= 1024px)': {
    marginTop: '20px',
    padding: '0 0 0 15px',
  },
}));

export const StyledIntroBlockSection = styled(Box)<BoxProps>(() => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  marginTop: '60px',
  padding: '0 40px',
  width: '100%',
  '@media (width <= 1024px)': {
    marginTop: '40px',
    '& h2': {
      fontSize: '20px',
      lineHeight: '1.35',
    },
    '& p': {
      marginTop: '20px',
      maxWidth: '350px',
    },
  },
  '@media (width <= 375px)': {
    marginTop: '20px',
    padding: '0 15px',
  },
}));

export const StyledFeaturedPartnersSection = styled(Box)<BoxProps>(() => ({
  marginTop: '60px',
  width: '100%',
  display: 'flex',
  justifyContent: 'center',
  '@media (width <= 1024px)': {
    marginTop: '40px',
  },
}));

export const StyledCategoriesSection = styled(Box)<BoxProps>(() => ({
  display: 'flex',
  flexDirection: 'column',
  gap: '40px',
  alignItems: 'center',
  marginTop: '80px',
  padding: '0 40px',
  '@media (width <= 1024px)': {
    marginTop: '40px',
    gap: '20px',
    '& h2': {
      fontSize: '20px',
      lineHeight: '1.35',
    },
    '& p': {
      maxWidth: '460px',
    },
  },
  '@media (width <= 375px)': {
    padding: '0 15px',
  },
}));

export const StyledHowItWorksSection = styled(Box)<BoxProps>(() => ({
  display: 'flex',
  flexDirection: 'column',
  gap: '40px',
  alignItems: 'center',
  marginTop: '80px',
  padding: '0 40px',
  '@media (width <= 1024px)': {
    marginTop: '40px',
    gap: '20px',
    '& h2': {
      fontSize: '20px',
      lineHeight: '1.35',
    },
  },
  '@media (width <= 375px)': {
    padding: '0 15px',
  },
}));

export const StyledSignUpButton = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
  width: '600px',
  '@media (width <= 1024px)': {
    width: '100%',
  },
}));

export const StyledMakeMoneySection = styled(Box)<BoxProps>(() => ({
  display: 'flex',
  flexDirection: 'column',
  gap: '40px',
  alignItems: 'center',
  marginTop: '80px',
  padding: '0 40px',
  '@media (width <= 1024px)': {
    marginTop: '40px',
    gap: '20px',
    '& h2': {
      fontSize: '20px',
      lineHeight: '1.35',
    },
  },
  '@media (width <= 375px)': {
    padding: '0 15px',
  },
}));

export const StyledReviewsSection = styled(Box)<BoxProps>(() => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  marginTop: '80px',
  padding: '0 40px',
  '@media (width <= 1024px)': {
    marginTop: '40px',
    '& h2': {
      fontSize: '20px',
      lineHeight: '1.35',
    },
  },
  '@media (width <= 375px)': {
    padding: '0 15px',
  },
}));

export const StyledRaitingSection = styled(Box)(() => ({
  display: 'flex',
  gap: '10px',
  alignItems: 'center',
  '@media (width <= 1024px)': {
    flexDirection: 'column',
    '& h6': {
      lineHeight: '22px',
    },
  },
}));

export const StyledSignUpButtonSection = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '10px',
  width: '600px',
  '@media (width <= 1024px)': {
    width: '100%',
  },
}));

export const StyledFAQSection = styled(Box)<BoxProps>(() => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '40px',
  padding: '0 40px',
  margin: '80px 0',
  '@media (width <= 1024px)': {
    marginTop: '40px',
    marginBottom: '0',
    padding: '0',
    '& .header-title': {
      display: 'none',
    },
  },
}));
