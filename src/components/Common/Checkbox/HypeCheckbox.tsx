'use client';

import React from 'react';
import { CheckboxProps, FormControlLabel, Checkbox } from '@mui/material';

interface CustomCheckboxProps extends CheckboxProps {
  label?: React.ReactNode;
}

const HypeCheckbox: React.FC<CustomCheckboxProps> = ({ label, ...props }) => {
  return (
    <FormControlLabel
      control={
        <Checkbox
          {...props}
        />
      }
      label={label}
    />
  );
};

export default HypeCheckbox;
