'use client';
import React from 'react';
import { Radio } from '@mui/material';
import { RadioOff, RadioOn } from '@/icons';

const HypeRadio: React.FC = (props) => {
  return (
    <Radio {...props} icon={<RadioOff size="auto" />} checkedIcon={<RadioOn size="auto" />} />
  );
};
export default HypeRadio;