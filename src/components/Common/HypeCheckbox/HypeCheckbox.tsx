'use client';

import React from 'react';
import { FormControlLabel, Checkbox } from '@mui/material';
import { CheckOff, CheckOn } from '@/icons';
import CustomCheckboxProps from './HypeCheckbox.styles';

const HypeCheckbox: React.FC<CustomCheckboxProps> = ({
  label, labelPlacement, ...props
}) => {
  return label ? (
    <FormControlLabel
      control={
        <Checkbox
          {...props}
          icon={<CheckOff />}
          checkedIcon={<CheckOn />}
        />
      }
      label={label}
      labelPlacement={labelPlacement}
    />
  ) : (
    <Checkbox
      {...props}
      icon={<CheckOff />}
      checkedIcon={<CheckOn />}
    />
  );
};

export default HypeCheckbox;
