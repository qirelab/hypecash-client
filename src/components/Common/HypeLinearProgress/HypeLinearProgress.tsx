'use client';
import { LinearProgress, LinearProgressProps } from '@mui/material';
import React from 'react';

const HypeLinearProgress: React.FC<LinearProgressProps> = (props) => {
  return (
    <LinearProgress {...props} />
  );
};

export default HypeLinearProgress;
