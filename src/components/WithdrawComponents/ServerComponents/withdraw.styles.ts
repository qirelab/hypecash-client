'use client';

import { Box, BoxProps, styled, Typography } from '@mui/material';
import HeaderTitle from '@/components/HeaderTitle/HeaderTitle';
import { StyledSubTitle } from '@/components/HeaderTitle/HeaderTitle.styles';
import WithdrawHypeButtonIntro from '../ClientComponents/WithdrawHypeButtonIntro';

export const StyledSubTitleAlign = styled(StyledSubTitle)(() => ({
  fontSize: '24px',
  fontWeight: 500,
  textAlign: 'left',
  color: '#A7B1F4',
  textTransform: 'none',
  lineHeight: '32px',
  marginTop: '15px',
  '@media (width <= 1024px)': {
    fontSize: '16px',
    lineHeight: '24px',
  },
}));

export const AvailableWaysTitle = styled(Typography)(() => ({
  fontSize: '29px',
  fontWeight: 700,
  lineHeight: '40px',
  textAlign: 'center',
  '@media (width <= 1024px)': {
    fontSize: '20px',
    lineHeight: '28px',
  },
}));

export const WaysToEarnTitle = styled(HeaderTitle)(() => ({
  '@media (width <= 1024px)': {
    fontSize: '20px',
    lineHeight: '28px',
  },
}));

export const StyledWithdrawHypeButton = styled(WithdrawHypeButtonIntro)(() => ({
  '@media (width <= 1024px)': {
    width: '100%',
    maxWidth: '542px',
  },
}));

export const StyledHeaderTitleAlign = styled(HeaderTitle)(() => ({
  textAlign: 'left',
  '@media (width <= 1024px)': {
    fontSize: '20px',
    lineHeight: '28px',
  },
}));

export const StyledBackgroundWithdraw = styled(Box)<{ url: string }>(({
  url,
}) => ({
  backgroundImage: `url(${url})`,
  backgroundPosition: 'left',
  backgroundSize: 'cover',
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
  '@media (width <= 768px)': {
    paddingInline: '16px',
  },
}));

export const StyledBackgroundSection = styled(Box)<BoxProps>(() => ({
  background: '#21254C',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  flexDirection: 'column',
  width: '100%',
  padding: '40px',
  '@media (width <= 1024px)': {
    padding: '20px 16px',
  },
}));

export const StyledContentContainer = styled(Box)(() => ({
  component: 'section',
  display: 'flex',
  alignItems: 'start',
  justifyContent: 'space-between',
  gap: '115px',
  flexDirection: 'column',
  width: '100%',
  minHeight: '490px',
  padding: '120px 40px 75px 40px',
  '@media (width <= 1024px)': {
    padding: '40px 0px 40px 16px',
    minHeight: 'calc(100vh - 250px)',
    gap: '40px',
    maxWidth: '650px',
  },
  '@media (width <= 768px)': {
    padding: '70px 0px 40px 0px',
  },
}));

export const StyledQuestionsContainer = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  width: '100%',
  marginBottom: '75px',
  padding: '0 40px',
  gap: '40px',
  '@media (width <= 1024px)': {
    padding: 'unset',
    marginBottom: 'unset',
  },
}));

export const StyledWaysToEarnContainer = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  width: '100%',
  marginBlock: '80px',
  padding: '0 40px',
  '@media (width <= 1024px)': {
    padding: '20px 0',
    marginBlock: 'unset',
  },
  '@media (width <= 768px)': {
    padding: '20px 16px',
  },
}));

export const AvailableWaysWithdrawCards = styled(Box)(() => ({
  position: 'relative',
  display: 'grid',
  gridTemplateColumns: 'repeat(4, 1fr)',
  justifyContent: 'center',
  width: '100%',
  gap: '20px',
  '@media (width <= 1024px)': {
    gap: '10px',
    display: 'flex',
    flexWrap: 'wrap',
  },
  '@media (width <= 842px)': {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(167px, 1fr))',
    gridTemplateRows: 'repeat(4, auto)',
    overflow: 'hidden',
    '& > *:nth-child(3n + 4):last-child': {
      gridColumnStart: 2,
    },
  },
  '@media (width <= 375px)': {
    gridTemplateColumns: 'repeat(2, 1fr)',
  },
}));

export const AvailableWaysSkinCards = styled(Box)(() => ({
  position: 'relative',
  display: 'grid',
  gridTemplateColumns: 'repeat(5, 1fr)',
  width: '100%',
  justifyContent: 'center',
  gap: '20px',
  '@media (width <= 1024px)': {
    gap: '10px',
    gridTemplateColumns: 'repeat(3, 1fr)',
    maxWidth: '536px',
  },
  '@media (width <= 768px)': {
    gridTemplateColumns: 'repeat(auto-fit, minmax(165px, 1fr))',
  },
  '@media (width <= 375px)': {
    gridTemplateColumns: 'repeat(2, 1fr)',
  },
}));
