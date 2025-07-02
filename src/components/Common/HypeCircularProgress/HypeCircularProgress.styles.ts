import { Box, CircularProgress, styled } from '@mui/material';

export const StyledCircularProgress = styled(CircularProgress)(() => ({
  width: '100%',
  height: '100%',
  color: '#91FF4D',
}));

export const StyledCircularContainer = styled(Box)(() => ({
  aspectRatio: '1/1',
  '&::after': {
    position: 'absolute',
    top: '50%',
    left: '50%',
    translate: '-50% -50%',
    content: '" "',
    width: '87%',
    height: '87%',
    backgroundImage: `url(/images/logo-new.svg)`,
    backgroundSize: '100% 100%',
  },
  '&::before': {
    position: 'absolute',
    top: '0px',
    left: '0px',
    content: '" "',
    width: '100%',
    height: '100%',
    backgroundImage: `url(/images/logotest.svg)`,
    backgroundSize: '100% 100%',
  },
}));