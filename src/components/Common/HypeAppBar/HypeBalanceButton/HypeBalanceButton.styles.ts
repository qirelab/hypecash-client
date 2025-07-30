import { Box, BoxProps, styled } from '@mui/material';
import { HypeButtonProps } from '../../HypeButton/HypeButton.styles';
import HypeButton from '../../HypeButton/HypeButton';

export interface HypeBalanceButtonProps extends HypeButtonProps {
  balance: number;
}

export const StyledBoxSeparator = styled(Box)<BoxProps & { background?: string }>(
  ({ background = '#292E5B' }) => ({
    background,
  })
);

export const StyledHypeButton = styled(HypeButton)<HypeButtonProps & { textmaxwidth?: string }>(
  ({ textmaxwidth = '70%' }) => ({
    '--variant-containedBg': 'rgba(62, 68, 121, 0.3)',
    padding: '0 16px',
    maxWidth: '180px',
    minWidth: '100px',
    height: '68px',
    fontWeight: 700,
    fontSize: '16px',
    '& p': {
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      maxWidth: textmaxwidth,
      whiteSpace: 'nowrap',
    },
    '@media (width <= 1024px)': {
      height: '48px',
    },
  })
);