import { Box, styled } from '@mui/material';
import { Link } from '@/i18n/routing';

export const StyledLinkContainer = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
  marginTop: '20px',
  paddingRight: '20px',
  '& > *:not(:last-child)': {
    borderBottom: '1px solid rgba(77, 84, 146, 0.3)',
  },
}));

export const StyledLink = styled(Link)(() => ({
  display: 'flex',
  width: '100%',
  justifyContent: 'space-between',
  height: '48px',
  alignItems: 'center',
  transition: 'transform 0.3s ease, filter 0.3s ease',
  '&:hover': {
    transform: 'translateX(2px)',
    '& > svg': {
      filter: 'brightness(0.8)',
    },
  },
}));