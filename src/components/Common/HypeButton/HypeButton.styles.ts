import styled from '@emotion/styled';
import { Button, ButtonProps } from '@mui/material';

export interface HypeButtonProps extends ButtonProps {
  width?: string;
  height?: string;
  borderradius?: string;
  fontweight?: string;
  fontsize?: string;
  texttransform?: 'none' | 'uppercase' | 'lowercase';
}

export const StyledHypeButton = styled(Button)<HypeButtonProps>
  (({ width, height, borderradius, fontweight, fontsize, texttransform }) => ({
    width,
    height,
    borderRadius: borderradius,
    fontWeight: fontweight,
    fontSize: fontsize,
    textTransform: texttransform,
  }));