'use client';
import { Chip, ChipProps, styled } from '@mui/material';

export interface HypeChipProps extends ChipProps {
  backgroundcolor?: string;
  textcolor?: string;
  width?: string;
  height?: string;
  padding?: string;
}

export const StyledHypeChip = styled(Chip)<HypeChipProps>(({
  backgroundcolor, textcolor, width, height, padding,
}) => ({
  backgroundColor: backgroundcolor,
  color: textcolor,
  minWidth: width,
  height: height,
  'span': {
    padding: padding,
  },
}));
