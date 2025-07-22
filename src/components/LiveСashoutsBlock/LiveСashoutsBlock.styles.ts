'use client';
import { Box, styled } from '@mui/material';
import { Earning } from '@/app/[locale]/(unauthorized)/page';

export const StyledImageContainer = styled(Box)(() => ({
  backgroundImage: 'url(/images/live_cashouts.png)',
  backgroundSize: 'contain',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  flexDirection: 'column',
  gap: '10px',
  width: '552px',
  paddingLeft: '30px',
  '@media (width <= 1230px)': {
    width: '100%',
    height: '320px',
    '& > h6': {
      textAlign: 'center',
    },
  },
  '@media (width <= 1024px)': {
    backgroundSize: 'cover',
    paddingLeft: '0px',
    '& > div': {
      height: '75px',
      '& > p': {
        fontSize: '40px',
      },
    },
  },
}));

export const StyledContainer = styled(Box)(() => ({
  display: 'flex',
  gap: '10px',
  backgroundColor: '#242954',
  borderRadius: '20px',
  padding: '20px',
  justifyContent: 'center',
  height: '412px',
  width: 'auto',
  '@media (width <= 1230px)': {
    flexWrap: 'wrap-reverse',
    height: '768px',
    padding: '15px',
  },
  '@media (width <= 460px)': {
    borderRadius: '0px',
  },
}));

export const StyledLiveCashoutBox = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
  width: '502px',
  '@media (width <= 1230px)': {
    height: '100%',
    maxHeight: '372px',
    width: '100%',
  },
}));

export const StyledMoneyContainer = styled(Box)(() => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '287px',
  height: '107px',
  backgroundColor: '#4D54924D',
  borderRadius: '16px',
}));

export const StyledBackgroundContainer = styled(Box)(() => ({
  padding: '3px',
  borderRadius: '20px',
  background: 'linear-gradient(180deg, #2e3462, #242954)',
  width: '100%',
  '@media (width <= 460px)': {
    borderRadius: '0',
    padding: '0',
  },
}));

export interface LiveCashoutsBlockProps {
  earning: Earning;
  disableFetch?: boolean;
}