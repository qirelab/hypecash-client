'use client';

import { SelectProps } from '@mui/material';
import React, { useState } from 'react';
import { CaretDown, CaretUp } from '@/icons';
import { HypeMenuProps, StyledSelect, HypeSelectProps } from './HypeSelect.styles';

const HypeSelect: React.FC<HypeSelectProps & SelectProps> = ({
  children, ...props
}) => {
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  return (
    <StyledSelect
      {...props}
      MenuProps={HypeMenuProps}
      onOpen={handleOpen}
      onClose={handleClose}
      IconComponent={() => (open ? <CaretUp size="20px" fill="#A7B1F4" /> : <CaretDown size="20px" fill="#A7B1F4" />)}
    >
      {children}
    </StyledSelect >
  );
};

export default HypeSelect;