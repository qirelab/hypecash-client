import { Box, styled } from '@mui/material';
import { Link } from '@/i18n/routing';
import HypeButton from '@/components/Common/HypeButton/HypeButton';

export const StyledImageContainer = styled(Box)(() => ({
  backgroundImage: 'url(/images/sign-popup.png)',
  backgroundSize: 'cover',
  width: '50%',
  backgroundColor: '#0E112D',
  borderRadius: ' 0 16px 16px 0',
  display: 'flex',
  alignItems: 'center',
  flexDirection: 'column',
  gap: '10px',
  paddingTop: '207px',
}));

export const StyledMoneyContainer = styled(Box)(() => ({
  width: '290px',
  height: '96px',
  padding: '10px 20px',
  backgroundColor: '#91FF4D',
  borderRadius: '16px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

export const StyledLink = styled(Link)(() => ({
  fontSize: '14px',
  color: '#91FF4D',
  fontWeight: 500,
  '&:hover': {
    color: '#5BEF00',
  },
}));

export const StyledOAuthButton = styled(HypeButton)<{ fontcolor?: string }>(({
  fontcolor,
}) => ({
  height: '48px',
  width: '100%',
  border: '1px solid rgba(0, 0, 0, 0.23)',
  color: fontcolor,
}));
