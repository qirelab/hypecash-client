import styled from '@emotion/styled';
import { Button, ButtonProps } from '@mui/material';

export interface HypeButtonProps extends ButtonProps {
  width?: string;
  height?: string;
  borderradius?: string;
  fontweight?: string;
  fontSize?: string;
  texttransform?: 'none' | 'uppercase' | 'lowercase';
  backgroundcolor?: string;
  textcolor?: string;
  hovercolor?: string;
}

export const StyledHypeButton = styled(Button)<HypeButtonProps>(({
  width, height, borderradius, fontweight, fontSize,
  texttransform, backgroundcolor, textcolor, hovercolor,
}) => ({
  width,
  height,
  borderRadius: borderradius,
  fontWeight: fontweight,
  fontSize: fontSize,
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