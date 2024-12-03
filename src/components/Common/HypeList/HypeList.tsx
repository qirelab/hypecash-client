'use client';

import { ListItemButton, ListItemButtonProps } from '@mui/material';
import React from 'react';

const HypeListButton: React.FC<ListItemButtonProps> = ({ children, ...props }) => {
   return (
      <ListItemButton {...props}>
         {children}
      </ListItemButton>
   );
};

export default HypeListButton;