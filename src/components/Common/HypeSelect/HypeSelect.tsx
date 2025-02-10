'use client';

import { SelectProps } from '@mui/material';
import React, { useState } from 'react';
import Icon from '@/components/Common/Icon/Icon';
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
        <Icon name={open ? 'CaretUp' : 'CaretDown'} size="20px" fill="white" />
      )}
    >
      {children}
    </StyledSelect>
  );
};

export default HypeSelect;