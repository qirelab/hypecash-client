import { Box, styled } from '@mui/material';

export const StyledBoxContainerFooter = styled(Box)(() => ({
  background: 'rgba(77, 84, 146, 0.3)',
  borderTop: '1px solid #313665',
  marginLeft: '256px',
  height: '211px',
  display: 'flex',
  justifyContent: 'space-between',
  padding: '25px 40px',
}));

export const StyledLinkItemFooter = styled(Box)(() => ({
  fontWeight: 500,
  fontSize: 16,
  color: '#A7B1F4',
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
}));