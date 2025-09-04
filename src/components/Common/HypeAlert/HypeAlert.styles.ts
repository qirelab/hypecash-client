import { Alert, AlertProps, styled } from '@mui/material';

export interface HypeAlertProps extends AlertProps {
  width?: string;
  height?: string;
}

export const StyledHypeAlert = styled(Alert)<HypeAlertProps>(({
  width, height,
}) => ({
  width,
  height,
  '@media (width < 735px)': {
    padding: '10px',
  },
}));