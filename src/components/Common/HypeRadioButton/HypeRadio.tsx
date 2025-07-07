'use client';
import React from 'react';
import { Radio, RadioProps } from '@mui/material';
import { RadioOff, RadioOn, RadioOnCheck } from '@/icons';

const HypeRadio: React.FC<RadioProps & { withcheck?: boolean }> = ({
  withcheck = false,
  ...props
}) => {
  return (
    <Radio {...props}
      icon={<RadioOff size={20} />}
      checkedIcon={withcheck ? <RadioOnCheck size={20} />
        : <RadioOn size={20} />}
    />
  );
};
export default HypeRadio;