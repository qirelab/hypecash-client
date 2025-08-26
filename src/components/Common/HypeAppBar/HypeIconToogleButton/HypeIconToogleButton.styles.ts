import { styled } from '@mui/material';
import { HypeButtonProps } from '../../HypeButton/HypeButton.styles';
import HypeButton from '../../HypeButton/HypeButton';

export const StyledHypeButton = styled(HypeButton, {
  shouldForwardProp: (prop) => prop !== 'active',
})<HypeButtonProps & { active?: boolean }>(
  ({ active = false }) => ({
    border: active ? '1px solid #91FF4D' : 'none',
    width: '68px',
    height: '68px',
    '--variant-containedBg': 'rgba(62, 68, 121, 0.3)',
    '@media (width <= 1024px)': {
      height: '48px',
      width: '48px',
      '& svg, & img': {
        width: '24px',
        height: '24px',
      },
    },
  })
);

export interface HypeIconToggleButtonProps extends HypeButtonProps {
  icon: React.ElementType;
  isActive: boolean;
}