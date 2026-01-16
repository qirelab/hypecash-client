'use client';
import { Box, BoxProps, lighten, styled, Typography, TypographyProps } from '@mui/material';
import StartEarningBlock from '@/components/StartEarningBlock/StartEarningBlock';
import HeaderTitle from '@/components/HeaderTitle/HeaderTitle';
import { HeaderTitleProps } from '@/components/HeaderTitle/HeaderTitle.styles';
import WithdrawSection, { WithdrawSectionProps } from '@/components/WithdrawSection/WithdrawSection';

export const StyledStartEarningBlock = styled(StartEarningBlock)(() => ({
  '& > div': {
    background: '#3E4479',
    '& a: hover': {
      color: lighten('#91FF4D', 0.4),
      textDecoration: 'underline',
    },
  },
  '@media (width <= 1024px)': {
    margin: '20px 0',
  },
}));

export const StyledLiveCashouts = styled(Box)(() => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '10px',
  padding: '20px 0 0 40px',
}));

export const StyledHeaderTitleSection = styled(Box)<BoxProps>(() => ({
  marginTop: '60px',
  width: '100%',
  display: 'flex',
  justifyContent: 'center',
  padding: '0 40px',
  '@media (width <= 1024px)': {
    marginTop: '40px',
  },
  '@media (width <= 375px)': {
    padding: '0 15px',
  },
}));

export const StyledWrapperHeaderTitle = styled(Box)(() => ({
  maxWidth: '882px',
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

export const StyledHeaderTitle = styled(HeaderTitle)<HeaderTitleProps>(() => ({
  fontSize: '40px',
  fontWeight: 900,
  '@media (width <= 1024px)': {
    fontSize: '20px',
    lineHeight: 'normal',
    '& + p': {
      marginTop: '20px',
    },
  },
}));

export const StyledWithdrawSection = styled(WithdrawSection)<WithdrawSectionProps>(() => ({
  marginBottom: '40px',
  padding: '0 40px',
  gap: '20px',
  '@media (width <= 1024px)': {
    padding: '0 15px',
    marginBottom: '20px',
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
    padding: '0 0 0 15px',
  },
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

export const HowItWorksSection = styled(Box)<BoxProps>(() => ({
  display: 'flex',
  marginTop: '40px',
  justifyContent: 'center',
  width: '100%',
  padding: '0 40px',
  '& > div': {
    gap: '0px',
  },
  '@media (width <= 1024px)': {
    marginTop: '20px',
  },
  '@media (width <= 375px)': {
    padding: '0 15px',
  },
}));

export const StyledTitleHowItWorks = styled(HeaderTitle)<HeaderTitleProps>(() => ({
  color: '#91FF4D',
  '@media (width <= 1024px)': {
    fontSize: '20px',
    lineHeight: '30px',
  },
}));

export const StyledSubtitleHowItWorks = styled(Typography)(() => ({
  fontSize: '16px',
  fontWeight: 700,
  textTransform: 'uppercase',
  textAlign: 'center',
  marginTop: '10px',
  color: '#A7B1F4',
  maxWidth: '840px',
  lineHeight: '22px',
}));

export const StyledToWithdrawTypography = styled(Typography)<TypographyProps>(() => ({
  fontWeight: 700,
  fontSize: '16px',
  color: '#A7B1F4',
  marginBottom: '20px',
  textAlign: 'center',
  '@media (width <= 1024px)': {
    maxWidth: '237px',
  },
}));
