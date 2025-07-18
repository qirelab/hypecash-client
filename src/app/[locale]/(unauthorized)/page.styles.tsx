'use client';
import { Box, BoxProps, styled } from '@mui/material';
import HeaderTitle from '@/components/HeaderTitle/HeaderTitle';
import { HeaderTitleProps } from '@/components/HeaderTitle/HeaderTitle.styles';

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

export const StatisticBlockSection = styled(Box)<BoxProps>(() => ({
  marginTop: '90px',
  display: 'flex',
  justifyContent: 'center',
  padding: '0 40px',
  '@media (width <= 1024px)': {
    marginTop: '40px',
    '& p:last-child': {
      fontWeight: 500,
    },
  },
  '@media (width <= 375px)': {
    padding: '0 15px',
  },
}));

export const WantToEarnSection = styled(Box)<BoxProps>(() => ({
  display: 'flex',
  marginTop: '80px',
  flexDirection: 'column',
  alignItems: 'center',
  width: '100%',
  padding: '0 40px',
  '& > div': {
    gap: '40px',
  },
  '@media (width <= 1024px)': {
    marginTop: '40px',
    '& > div': {
      gap: '20px',
    },
    '& h2': {
      fontSize: '20px',
      lineHeight: '30px',
    },
    '& button': {
      height: '48px',
      width: '100%',
    },
  },
  '@media (width <= 375px)': {
    padding: '0 15px',
  },
}));

export const BestWaysEarnSection = styled(Box)<BoxProps>(() => ({
  marginTop: '80px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  width: '100%',
  padding: '0 40px',
  justifyContent: 'center',
  '@media (width <= 1024px)': {
    marginTop: '25px',
    '& h1': {
      fontSize: '20px',
    },
    '& > div': {
      gap: '5px',
      '& p': {
        maxWidth: '100%',
      },
    },
  },
  '@media (width <= 375px)': {
    padding: '0 15px',
  },
}));

export const LiveCashoutSection = styled(Box)<BoxProps>(() => ({
  marginTop: '80px',
  display: 'flex',
  flexDirection: 'column',
  gap: '80px',
  width: '100%',
  padding: '0 40px',
  alignItems: 'center',
  '@media (width <= 460px)': {
    padding: 0,
    '& > div': {
      maxWidth: '100%',
      width: '100%',
    },
  },
  '@media (width <= 1024px)': {
    marginTop: '40px',
  },
}));

export const MakeMoneySection = styled(Box)<BoxProps>(() => ({
  marginTop: '80px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  width: '100%',
  padding: '0 40px',
  justifyContent: 'center',
  '@media (width <= 1024px)': {
    marginTop: '40px',
    '& h1': {
      fontSize: '20px',
      lineHeight: '30px',
    },
    '& > div': {
      gap: '15px',
      '& p': {
        maxWidth: '100%',
        '&:last-child': {
          fontWeight: 500,
        },
      },
    },
  },
  '@media (width <= 375px)': {
    padding: '0 15px',
  },
}));

export const AboutHypecashSection = styled(Box)<BoxProps>(() => ({
  marginTop: '80px',
  width: '100%',
  padding: '0 40px',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  '@media (width <= 1024px)': {
    '& > div': {
      gap: '15px',
    },
    marginTop: '35px',
    '& h1': {
      fontSize: '20px',
      lineHeight: '30px',
    },
  },
  '@media (width <= 375px)': {
    padding: '0 15px',
  },
}));

export const FAQHelpSection = styled(Box)<BoxProps>(() => ({
  marginTop: '80px',
  marginBottom: '80px',
  display: 'flex',
  flexDirection: 'column',
  gap: '80px',
  width: '100%',
  padding: '0 40px',
  alignItems: 'center',
  '@media (width <= 1024px)': {
    marginTop: '40px',
    padding: '0',
    marginBottom: '0px',
    '& > div': {
      maxWidth: '100%',
    },
  },
  '@media (width <= 460px)': {
    marginTop: '0px',
  },
}));

export const MainSubtitleBox = styled(Box)<BoxProps>(() => ({
  display: 'flex',
  gap: '20px',
  justifyContent: 'center',
  alignItems: 'center',
  marginTop: '20px',
  '@media (width <= 1024px)': {
    flexDirection: 'column',
    alignItems: 'center',
    gap: '10px',
  },
}));

export const StyledHeaderTitle = styled(HeaderTitle)<HeaderTitleProps>(() => ({
  '@media (width <= 1024px)': {
    fontSize: '20px',
    lineHeight: '100%',
  },
}));

export const StyledAuthContainer = styled(Box)<BoxProps>(() => ({
  display: 'flex',
  justifyContent: 'center',
  gap: '88px',
  width: '100%',
  '@media (width <= 1024px)': {
    gap: '40px',
    flexDirection: 'column-reverse',
    alignItems: 'center',
  },
  '& > *': {
    flex: '1 1 50%',
  },
}));

export const StyledAuthSection = styled(Box)<BoxProps>(() => ({
  marginTop: '40px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  width: '100%',
  padding: '0 40px',
  '@media (width <= 375px)': {
    padding: '0 15px',
    marginTop: '20px',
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