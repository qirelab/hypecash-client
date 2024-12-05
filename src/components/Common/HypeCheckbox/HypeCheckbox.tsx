'use client';

import React from 'react';
import { FormControlLabel, Checkbox } from '@mui/material';
import { CheckOff, CheckOn } from '@/icons';
import CustomCheckboxProps from './HypeCheckbox.styles';

const HypeCheckbox: React.FC<CustomCheckboxProps> = ({ label, ...props }) => {
  return (
    <FormControlLabel control={
      <Checkbox
        {...props}
        icon={<CheckOff />}
        checkedIcon={<CheckOn />}
      />
    }
      label={label}
    />
  );
};

export default HypeCheckbox;
