'use client';

import { Collapse, CollapseProps, ListItemButton, styled } from '@mui/material';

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

export const HypeDropdownCollapse = styled(Collapse)<CollapseProps>(() => ({
  padding: '0 40px',
  '& .MuiList-root': {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    borderLeft: '1px solid #4D54924D',
  },
  '& .MuiButtonBase-root': {
    width: '176px',
    padding: '0 0 0 10px',
    height: '19px',
    '&[color="success"]': {
      '& .MuiTypography-root': {
        color: '#91FF4D',
      },
    },
    '& .MuiTypography-root': {
      height: '19px',
    },
  },
}));
