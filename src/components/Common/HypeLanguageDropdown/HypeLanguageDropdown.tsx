'use client';

import { MenuItem, SelectProps, Typography } from '@mui/material';
import React, { useState } from 'react';
import { CaretDown, CaretUp, English } from '@/icons';
import { HypeMenuProps, HypeSelectProps, StyledSelect } from './HypeLanguageDropdown.styles';

const HypeLanguageDropdown: React.FC<HypeSelectProps & SelectProps> = ({
  ...props
}) => {
  const [open, setOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<string>('EN');

  const handleToggle = (event: React.MouseEvent) => {
    event.stopPropagation();
    setOpen((prev) => !prev);
  };
  return (
    <StyledSelect
      {...props}
      MenuProps={HypeMenuProps}
      open={open}
      onOpen={() => setOpen(true)}
      onClose={() => setOpen(false)}
      value={selectedLanguage}
      onChange={(event) => setSelectedLanguage(event.target.value as string)} 
      IconComponent={() => (
        open ? (
          <CaretUp size="20px" fill="white" onClick={handleToggle} />
        ) : (
          <CaretDown size="20px" fill="white" onClick={handleToggle} />
        )
      )}
    >
      <MenuItem value="EN">
        <English /> <Typography> En</Typography>
      </MenuItem>
      <MenuItem value="ES">
        <English /> ES
      </MenuItem> 
    </StyledSelect>
  );
};

export default HypeLanguageDropdown;
