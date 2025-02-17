import { styled, Typography, TypographyProps } from '@mui/material';

export interface HeaderTitleProps extends TypographyProps {
  subtitle?: React.ReactNode;
  subtitlePadding?: string;
  subtitleMaxWidth?: string;
}

export const StyledSubTitle = styled(Typography)(() => ({
  fontSize: '16px',
  fontWeight: 700,
  textTransform: 'uppercase',
  textAlign: 'center',
  color: '#A7B1F4',
}));

export const StyledMainTitle = styled(Typography)(() => ({
  textTransform: 'uppercase',
  textAlign: 'center',
  'span': {
    color: '#91FF4D',
    variant: 'inherit',
  },
}));