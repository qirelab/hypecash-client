'use client';

import { AlertProps } from '@mui/material';
import React, { useState } from 'react';
import { Close, Info } from '@/icons';
import HypeButton from '../HypeButton/HypeButton';
import { HypeAlertProps, StyledHypeAlert } from './HypeAlert.styles';

const HypeAlert: React.FC<AlertProps & HypeAlertProps> = ({
   children, severity, ...props
}) => {
   const [isVisible, setIsVisible] = useState(true);
   if (!isVisible) return null;
   return (
      <StyledHypeAlert
         {...props}
         severity={severity}
         icon={severity === 'info' ? false : <Info size="28px" fill="#070C16" />}
         action={
            severity === 'info'
               ? false
               : (
                  <HypeButton onClick={() => setIsVisible(false)} startIcon={<Close size="28px" fill="#070C16" />}>
                  </HypeButton>
               )
         }
      >
         {children}
      </StyledHypeAlert>
   );
};

export default HypeAlert;