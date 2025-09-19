import { Box, List, styled, Typography, TypographyProps } from '@mui/material';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import HypeInput from '@/components/Common/HypeTextField/HypeTextField';

export const StyledAuthBoxContainer = styled(Box)({
  backgroundColor: 'rgba(77, 84, 146, 0.3)',
  maxWidth: '480px',
  '@media (width <= 1024px)': {
    maxWidth: '100%',
  },
});

export const StyledAuthTitle = styled(Typography)<TypographyProps>(() => ({
  fontWeight: 900,
  textTransform: 'uppercase',
  textAlign: 'center',
  '& > span': {
    color: '#91FF4D',
  },
}));

export const StyledAuthForm = styled('form')({
  marginTop: '10px',
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
});

export const StyledAuthList = styled(List)<{ maxheight?: string; opacity?: number }>(({ maxheight, opacity = 1 }) => ({
  display: 'flex',
  flexDirection: 'column',
  transition: 'all 0.7s ease-in-out',
  gap: '10px',
  flexWrap: 'nowrap',
  maxHeight: maxheight || 'none',
  opacity,
  overflow: 'hidden',
}));

export const StyledAuthButton = styled(HypeButton)({
  marginTop: '10px',
});

export const StyledOAuthGoogle = styled(HypeButton)({
  backgroundColor: 'white',
  color: '#070C16',
  border: '1px solid rgba(0, 0, 0, 0.23)',
});

export const StyledOAuthFacebook = styled(HypeButton)({
  backgroundColor: '#1877f2',
  color: 'white',
  border: '1px solid rgba(0, 0, 0, 0.23)',
});

export const StyledOAuthSteam = styled(HypeButton)({
  backgroundColor: '#3E5B8D',
  color: 'white',
  border: '1px solid rgba(0, 0, 0, 0.23)',
});

export const StyledAuthDivider = styled(Box)({
  '& img': {
    width: '13rem',
    height: '0.25rem',
    objectFit: 'contain',
  },
});

export const StyledAuthAnimatedBox = styled(Box)(() => ({
  transition: 'all 0.7s ease-in-out',
  overflow: 'hidden',
}));

export const StyledAuthAnimatedInput = styled(HypeInput)<{
  maxheight?: string;
  opacity?: number;
}>(({ maxheight, opacity = 1 }) => ({
  transition: 'all 0.7s ease-in-out',
  overflow: 'hidden',
  maxHeight: maxheight || 'none',
  opacity,
}));