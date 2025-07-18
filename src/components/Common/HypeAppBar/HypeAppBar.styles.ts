import { AppBar, AppBarProps, Box, BoxProps, styled, Toolbar, ToolbarProps } from '@mui/material';
import { HypeButtonProps } from '../HypeButton/HypeButton.styles';
import HypeButton from '../HypeButton/HypeButton';

export const StyledAppBar = styled(AppBar, {
  shouldForwardProp: (prop) => prop !== 'isblurred',
})<AppBarProps & { isblurred?: boolean }>(({ isblurred }) => ({
  height: '167px',
  background: 'none',
  boxShadow: 'none',
  backdropFilter: isblurred ? 'blur(10px)' : 'none',
  transition: 'backdrop-filter .3s ease',
  '@media (width <= 1024px)': {
    height: '68px',
  },
}));

export const StyledToolbar = styled(Toolbar)<ToolbarProps>(() => ({
  height: '100%',
  padding: '0 40px !important',
  justifyContent: 'space-between',
  '@media (width <= 1024px)': {
    padding: '0 16px !important',
  },
}));

export const StyledBoxLogo = styled(Box)<BoxProps>(() => ({
  '& img': {
    width: '68px',
    height: '68px',
  },
  '& span': {
    color: '#91FF4D',
  },
  '@media (max-width: 1024px)': {
    '& p': {
      display: 'none',
    },
    '& img': {
      width: '40px',
      height: '40px',
    },
  },
}));

export const StyledHypeButtonBackground = styled(HypeButton)<HypeButtonProps>(() => ({
  '--variant-containedBg': 'rgba(62, 68, 121, 0.3)',
  '@media (width <= 1024px)': {
    height: '48px',
  },
}));

export const StyledHypeButton = styled(HypeButton)<HypeButtonProps>(() => ({
  '@media (width <= 1024px)': {
    height: '48px',
  },
}));

export const StyledHypeButtonWithPadding = styled(StyledHypeButtonBackground)<HypeButtonProps & { textmaxwidth?: string }>(
  ({ textmaxwidth = '70%' }) => ({
    padding: '0 16px',
    maxWidth: '180px',
    minWidth: '100px',
    '& p': {
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      maxWidth: textmaxwidth,
      whiteSpace: 'nowrap',
    },
  })
);

export const StyledHypeButtonWithToogle = styled(StyledHypeButtonBackground, {
  shouldForwardProp: (prop) => prop !== 'active',
})<HypeButtonProps & { active?: boolean }>(
  ({ active = false }) => ({
    border: active ? '1px solid #91FF4D' : 'none',
  })
);

export const StyledBoxSeparator = styled(Box)<BoxProps & { background?: string }>(
  ({ background = '#292E5B' }) => ({
    background,
  })
);

export interface HypeAppBarProps extends AppBarProps {
  handleChat?: () => void;
  handleNotification?: () => void;
}