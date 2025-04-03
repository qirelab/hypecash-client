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
  maxWidth: '1105px',
  width: 'auto',
}));

export interface LiveCashoutsBlockProps {
  earning: Earning;
}