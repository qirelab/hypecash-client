import { Box, Divider, styled, Typography } from '@mui/material';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import HypeLinearProgress from '@/components/Common/HypeLinearProgress/HypeLinearProgress';

export const StyledLevelsList = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '10px',
  width: '100%',
  marginTop: '20px',
}));

export const StyledTitle = styled(Box)(() => ({
  display: 'flex',
  justifyContent: 'space-between',
  width: '100%',

  '& > a': {
    fontWeight: 700,
  },

  '@media (width <= 1094px)': {
    flexDirection: 'column',
    gap: '10px',
    alignItems: 'center',
  },
}));

export const BackdropFilter = styled(Box, {
  shouldForwardProp: (prop: string) => !['blur'].includes(prop),
})<{ blur: boolean }>(({ blur }) => (blur ? {
  position: 'relative',
  overflow: 'hidden',
  width: '100%',
  borderRadius: '12px',
  pointerEvents: 'none',
  '&::before': {
    content: '""',
    position: 'absolute',
    pointerEvents: 'none',
    inset: 0,
    top: 16,
    borderRadius: '12px',
    backdropFilter: 'blur(12px)',
    backgroundColor: '#1F2350CC',
    zIndex: 1,
  },
} : {
  width: '100%',
}));

export const StyledLevel = styled(Box)<{
  index: number;
  bg: string;
  color: string;
  border: string;
}>(({ index, bg, color, border }) => ({
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  width: `calc(100% - ${index * 10}px)`,
  backgroundColor: bg,
  color: color,
  border: `1px solid ${border}`,
  borderRadius: '8px',
  padding: '10px',

  '& > :nth-of-type(2)': {
    position: 'absolute',
    left: '50%',
    transform: 'translateX(-50%)',
  },

  '@media (width <= 1024px)': {
    width: `calc(100% - ${index * 5}px)`,
    padding: '3px 10px',
  },
}));

export const StyledDoubleButton = styled(HypeButton)(() => ({
  width: '100%',
  height: '68px',
  marginTop: '20px',
  backgroundColor: '#A7B1F4',
  color: '#070C16',
  '@media (width <= 1024px)': {
    height: '48px',
  },
}));

export const StyledClaimButton = styled(HypeButton)(() => ({
  width: '100%',
  height: '68px',
  marginTop: '10px',
  '@media (width <= 1024px)': {
    height: '48px',
  },
}));

export const StyledLinearProgress = styled(HypeLinearProgress)(() => ({
  width: '100%',
}));


export const StyledAmountMoney = styled(Typography)(() => ({
  fontWeight: 700,
  fontSize: '16px',
  color: '#91FF4D',
}));

export const StyledLine = styled(Divider)(() => ({
  width: '100%',
  marginTop: '20px',
}));
