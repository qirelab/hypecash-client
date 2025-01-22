import styled from '@emotion/styled';
import { Button, ButtonProps } from '@mui/material';

export interface HypeButtonProps extends ButtonProps {
  width?: string;
  height?: string;
  borderradius?: string;
  fontweight?: string;
  fontsize?: string;
  texttransform?: 'none' | 'uppercase' | 'lowercase';
  backgroundcolor?: string;
  textcolor?: string;
  hovercolor?: string;
}

export const StyledHypeButton = styled(Button)<HypeButtonProps>(({
  width, height, borderradius, fontweight, fontsize,
  texttransform, backgroundcolor, textcolor, hovercolor,
}) => ({
  width,
  height,
  borderRadius: borderradius,
  fontWeight: fontweight,
  fontSize: fontsize,
  textTransform: texttransform,
  backgroundColor: backgroundcolor,
  color: textcolor,
  'path': {
    fill: textcolor,
  },
  ':hover': {
    backgroundColor: hovercolor,
  },
}));