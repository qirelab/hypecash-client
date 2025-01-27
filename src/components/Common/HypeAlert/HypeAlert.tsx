'use client';

import { AlertProps } from '@mui/material';
import React from 'react';
import { Close, Info } from '@/icons';
import HypeButton from '../HypeButton/HypeButton';
import { HypeAlertProps, StyledHypeAlert } from './HypeAlert.styles';

const HypeAlert: React.FC<AlertProps & HypeAlertProps> = ({
  children, severity, onClose, ...props
}) => {
  return (
    <StyledHypeAlert
      {...props}
      severity={severity}
      icon={severity === 'info' ? false : <Info size="28px" fill="#070C16" />}
      action={
        severity === 'info'
          ? false
          : (
            <HypeButton onClick={onClose} startIcon={<Close size="28px" fill="#070C16" />} />
          )
      }
    >
      {children}
    </StyledHypeAlert>
  );
};

export default HypeAlert;