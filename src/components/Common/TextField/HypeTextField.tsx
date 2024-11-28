'use client';

import React, { useState } from 'react';
import { InputAdornment, IconButton, Box, Typography } from '@mui/material';
import styles from './hypetextfield.module.scss';
import StyledTextField, { CustomInputProps } from './HypeTextFiled.styles';

const HypeInput: React.FC<CustomInputProps> = ({
  leftIcon,
  rightIcon,
  onRightIconClick,
  inputType = 'text',
  errorState,
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const togglePasswordVisibility = () => setShowPassword((prev) => !prev);

  return (
    <StyledTextField
      {...props}
      className={styles.customInput}
      sx={{
        '& .MuiOutlinedInput-root': {
          ...(leftIcon && { paddingLeft: '3.5rem' }),
          ...(rightIcon && {
            paddingRight: `calc(${rightIcon.toString().length}ch + 1rem)`, // Adjust padding based on rightIcon text size
          }),
        },
      }}
      type={inputType === 'password' && !showPassword ? 'password' : 'text'}
      error={errorState}
      InputProps={{
        startAdornment: leftIcon && (
          <Box className={styles.startAdornment}>
            {leftIcon}
            <span className={styles.separator}></span>
          </Box>
        ),
        endAdornment: (
          <InputAdornment position="end" className={styles.endAdornment}>
            {inputType === 'password' ? (
              <IconButton onClick={togglePasswordVisibility} className={styles.passwordIcon}>
                {showPassword ? (
                  <img src="/images/eye-on.png" alt="Show Password" />
                ) : (
                  <img src="/images/eye-off.png" alt="Hide Password" />
                )}
              </IconButton>
            ) : (
              rightIcon && (
                <Typography color="success" className={styles.rightIcon} onClick={onRightIconClick}>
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
