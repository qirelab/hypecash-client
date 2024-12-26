'use client';

import { MenuItem, SelectProps, Typography } from '@mui/material';
import React, { useState } from 'react';
import { CaretDown, CaretUp, English } from '@/icons';
import { HypeMenuProps, HypeSelectProps, StyledBackgroundContainer, StyledSelect } from './HypeLanguageDropdown.styles';

const HypeLanguageDropdown: React.FC<HypeSelectProps & SelectProps> = ({
  size, ...props
}) => {
  const [open, setOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<string>('En');

  const handleToggle = (event: React.MouseEvent) => {
    event.stopPropagation();
    setOpen((prev) => !prev);
  };

  return (
    <StyledBackgroundContainer>
      <StyledSelect
        size={size}
        {...props}
        MenuProps={HypeMenuProps}
        open={open}
        onOpen={() => setOpen(true)}
        onClose={() => setOpen(false)}
        renderValue={(value) => (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {value === 'En' && <English />}
            {size === 'medium' && <Typography>{value as string}</Typography>}
          </div>
        )}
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
        <MenuItem value="En">
          <English />
          <Typography>
            {size == 'medium' ? 'English' : 'EN'}
          </Typography>
        </MenuItem>
      </StyledSelect>
    </StyledBackgroundContainer>
  );
};

export default HypeLanguageDropdown;
