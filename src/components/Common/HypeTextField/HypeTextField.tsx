'use client';

import React, { useState } from 'react';
import { InputAdornment, Box, Typography, TextFieldProps } from '@mui/material';
import { EyeOff, EyeOn } from '@/icons';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import StyledTextField, { CustomInputProps } from './HypeTextFiled.styles';

const HypeInput: React.FC<CustomInputProps & TextFieldProps> = ({
  leftIcon,
  rightIcon,
  onRightIconClick,
  inputType = 'text',
  error,
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const togglePasswordVisibility = () => setShowPassword((prev) => !prev);

  return (
    <StyledTextField
      {...props}
      leftIcon={leftIcon}
      rightIcon={rightIcon}
      type={inputType === 'password' && !showPassword ? 'password' : 'text'}
      error={error || false}
      InputProps={{
        startAdornment: leftIcon && (
          <Box>
            {leftIcon}
            <span></span>
          </Box>
        ),
        endAdornment: (
          <InputAdornment position="end">
            {inputType === 'password' ? (
              <HypeButton onClick={togglePasswordVisibility}
                startIcon={showPassword ? (
                  <EyeOn fill="#A7B1F4" size="24px" />
                ) : (
                  <EyeOff fill="#A7B1F4" size="24px" />
                )}>
              </HypeButton>
            ) : (
              rightIcon && (
                <Typography color="success" onClick={onRightIconClick}>
                  {rightIcon}
                </Typography>
              )
            )}
          </InputAdornment>
        ),
      }}
    />
  );
};

export default HypeInput;