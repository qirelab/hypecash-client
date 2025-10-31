import styled from '@emotion/styled';
import { Button, ButtonProps, lighten } from '@mui/material';

export interface HypeButtonProps extends ButtonProps {
  width?: string;
  height?: string;
  borderradius?: string;
  fontWeight?: string;
  fontSize?: string;
  texttransform?: 'none' | 'uppercase' | 'lowercase';
  backgroundcolor?: string;
  textcolor?: string;
  hovercolor?: string;
  isLoading?: boolean;
}

export const StyledHypeButton = styled(Button)<HypeButtonProps>(({
  width, height, borderradius, fontWeight, fontSize,
  texttransform, backgroundcolor, textcolor, hovercolor, variant,
}) => ({
  width,
  height,
  borderRadius: borderradius,
  fontWeight: fontWeight,
  fontSize: fontSize,
  textTransform: texttransform,
  backgroundColor: backgroundcolor,
  color: textcolor,
  'path': {
    fill: textcolor,
  },
  ':hover': {
    backgroundColor: hovercolor,
    color: variant !== 'contained' && variant !== 'outlined' ? lighten(textcolor || '#4D5492', 0.2) : undefined,
  },
}));
