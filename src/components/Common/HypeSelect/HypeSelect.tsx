'use client';

import { SelectProps } from '@mui/material';
import React, { useState } from 'react';
import { CaretDown, CaretUp } from '@/icons';
import { HypeMenuProps, StyledSelect, HypeSelectProps } from './HypeSelect.styles';

const HypeSelect: React.FC<HypeSelectProps & SelectProps> = ({
  children, ...props
}) => {
  const [open, setOpen] = useState(false);
  return (
    <StyledSelect
      {...props}
      open={open}
      MenuProps={HypeMenuProps}
      onClick={() => setOpen(!open)}
      IconComponent={() => (
        open ? (
          <CaretUp size="20px" fill="#A7B1F4" />
        ) : (
          <CaretDown size="20px" fill="#A7B1F4" />
        )
      )}
    >
      {children}
    </StyledSelect>
  );
};

export default HypeSelect;