import { Box, styled, Typography, TypographyProps } from '@mui/material';

export const StyledBoxContainerFooter = styled(Box)(() => ({
  background: 'rgba(77, 84, 146, 0.3)',
  borderTop: '1px solid #313665',
  marginLeft: '256px',
  height: '211px',
  display: 'flex',
  justifyContent: 'space-between',
  padding: '25px 40px',
  '@media (width <= 1120px)': {
    gap: '20px',
  },
  '@media (width <= 1040px)': {
    gap: '10px',
  },
  '@media (width <= 1024px)': {
    marginLeft: '0px',
    marginBottom: '38px',
    padding: '20px 15px',
  },
  '@media (width <= 690px)': {
    flexDirection: 'column',
    height: 'auto',
    gap: '20px',
    paddingBottom: '35px',
  },
}));

export const StyledLinkItemFooter = styled(Box)(() => ({
  fontWeight: 500,
  fontSize: 16,
  color: '#A7B1F4',
  '@media (width <= 1300px)': {
    fontSize: '13px',
  },
  '@media (width <= 780px)': {
    fontSize: '11px',
  },
  '@media (width <= 690px)': {
    fontSize: '16px',
  },
}));

export const StyledLinkTitle = styled(Typography)<TypographyProps>(() => ({
  marginBottom: '8px',
  '@media (width <= 690px)': {
    textAlign: 'center',
    marginBottom: '15px',
  },
}));

export const StyledTextLogo = styled(Typography)(() => ({
  fontWeight: 900,
  fontSize: '40px',
  '@media (width <= 1220px)': {
    fontSize: '20px',
  },
  '@media (width <= 690px)': {
    fontSize: '40px',
    textAlign: 'center',
  },
}));

export const StyledLinkContainerFooter = styled(Box)(() => ({
  '& h4': {
    fontWeight: 700,
    fontSize: 20,
  },
  'ul': {
    listStyle: 'none',
    margin: 0,
    padding: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  'li': {
    margin: 0,
    padding: 0,
    whiteSpace: 'nowrap',
  },
  '@media (width <= 690px)': {
    'ul': {
      alignItems: 'center',
    },
  },
}));

export const StyledLinksContainer = styled(Box)(() => ({
  display: 'flex',
  gap: '40px',
  flexWrap: 'nowrap',
  '@media (width <= 690px)': {
    flexDirection: 'column',
    alignItems: 'center',
    gap: '45px',
  },
}));

export const StyledBoxLogoContainerFooter = styled(Box)(() => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '22px',
  'img': {
    width: '48px',
    height: '48px',
  },
  '& span': {
    color: '#91FF4D',
  },
  '@media (width <= 1220px)': {
    gap: '10px',
    'img': {
      width: '30px',
      height: '30px',
    },
  },
  '@media (width <= 1024px)': {
    'img': {
      width: '24px',
      height: '24px',
    },
  },
  '@media (width <= 690px)': {
    'img': {
      width: '48px',
      height: '48px',
    },
  },
}));