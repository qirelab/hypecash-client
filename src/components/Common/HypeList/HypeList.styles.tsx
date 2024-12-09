'use client';

import { ListItemButton, styled } from '@mui/material';

export interface HypeListButtonProps {
  width?: string;
  height?: string;
}

export const StyledListButton = styled(ListItemButton)<HypeListButtonProps>(({
  width, height,
}) => ({
  width,
  height,
}));