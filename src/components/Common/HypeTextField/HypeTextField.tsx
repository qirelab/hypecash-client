'use client';

import React, { useState } from 'react';
import { InputAdornment, Box, Typography, TextFieldProps } from '@mui/material';
import { EyeOff, EyeOn } from '@/icons';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import StyledTextField, { CustomInputProps } from './HypeTextFiled.styles';

const HypeInput: React.FC<CustomInputProps & TextFieldProps> = ({
  lefticon,
  righticon,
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
      lefticon={lefticon}
      righticon={righticon}
      type={inputType === 'password' && !showPassword ? 'password' : 'text'}
      error={error || false}
      InputProps={{
        startAdornment: lefticon && (
          <Box>
            {lefticon}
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
              righticon && (
                <Typography color="success" onClick={onRightIconClick}>
                  {righticon}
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
