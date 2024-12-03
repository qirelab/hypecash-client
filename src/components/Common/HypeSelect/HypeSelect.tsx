'use client';
import { CaretDown, CaretUp } from '@/icons';
import { Box, FormControl, FormControlProps, Modal, Select } from '@mui/material';
import React, { useState } from 'react';
import { CustomMenuProps, HypeSelect } from './HypeSelect.styles';

const HypeFormControl: React.FC<FormControlProps> = ({ children, ...props }) => {
  const [open, setOpen] = useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  return (
    <HypeSelect MenuProps={CustomMenuProps}
      onOpen={handleOpen}
      onClose={handleClose}
      IconComponent={() => (open ? <CaretUp size='20px' fill='#A7B1F4' /> : <CaretDown size='20px' fill='#A7B1F4' />)}>
      {children}
    </HypeSelect>
  );
};

export default HypeFormControl;