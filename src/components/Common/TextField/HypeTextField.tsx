'use client';

import React, { useState } from 'react';
import { InputAdornment, IconButton, Box, Typography } from '@mui/material';
import { EyeOff, EyeOn } from '@/icons';
import styles from './hypetextfield.module.scss';
import StyledTextField, { CustomInputProps } from './HypeTextFiled.styles';


const HypeInput: React.FC<CustomInputProps> = ({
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
      className={styles.customInput}
      sx={{
        '& .MuiOutlinedInput-root': {
          ...(leftIcon && { paddingLeft: '3.5rem' }),
          ...(rightIcon && {
            paddingRight: `calc(${rightIcon.toString().length}ch + 1rem)`,
          }),
        },
      }}
      type={inputType === 'password' && !showPassword ? 'password' : 'text'}
      error={error || false}
      InputProps={{
        startAdornment: leftIcon && (
          <Box className={styles.startAdornment} sx={{ '& path': { fill: error ? '#FF8D8D' : '#A7B1F4', } }}>
            {leftIcon}
            <span className={styles.separator}></span>
          </Box>
        ),
        endAdornment: (
          <InputAdornment position="end" className={styles.endAdornment}>
            {inputType === 'password' ? (
              <IconButton onClick={togglePasswordVisibility} className={styles.passwordIcon}>
                {showPassword ? (
                  <EyeOn fill="#A7B1F4" size="24px" />
                ) : (
                  <EyeOff fill="#A7B1F4" size="24px" />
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
