'use client';

import { SelectProps } from '@mui/material';
import React, { useState } from 'react';
import { CaretDown, CaretUp } from '@/icons';
import { HypeMenuProps, StyledSelect, HypeSelectProps } from './HypeSelect.styles';

const HypeSelect: React.FC<HypeSelectProps & SelectProps> = ({
  children, ...props
}) => {
  const [open, setOpen] = useState(false);
  const handleToggle = (event: React.MouseEvent) => {
    event.stopPropagation();
    setOpen((prev) => !prev);
  };
  return (
    <StyledSelect
      {...props}
      open={open}
      MenuProps={HypeMenuProps}
      onOpen={() => setOpen(true)}
      onClose={() => setOpen(false)}
      IconComponent={() => (
        open ? (
          <CaretUp size="20px" fill="#A7B1F4" onClick={handleToggle} />
        ) : (
          <CaretDown size="20px" fill="#A7B1F4" onClick={handleToggle} />
        )
      )}
    >
      {children}
    </StyledSelect >
  );
};

export default HypeSelect;