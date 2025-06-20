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
      icon={<RadioOff size="auto" />}
      checkedIcon={withcheck ? <RadioOnCheck size="auto" />
        : <RadioOn size="auto" />}
    />
  );
};
export default HypeRadio;