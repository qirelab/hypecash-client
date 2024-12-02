import { Chip, ChipProps, styled } from '@mui/material';

export interface HypeChipProps extends ChipProps {
  backgroundcolor?: string;
  textcolor?: string;
}

export const StyledHypeChip = styled(Chip)<HypeChipProps>(({
  backgroundcolor, textcolor,
}) => ({
  backgroundColor: backgroundcolor,
  color: textcolor,
}));
