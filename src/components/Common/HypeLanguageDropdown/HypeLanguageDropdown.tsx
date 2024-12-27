import { MenuItem, Typography, SelectProps } from '@mui/material';
import React, { useState } from 'react';
import { CaretDown, CaretUp } from '@/icons';
import {
  HypeSelectProps, HypeMenuProps, StyledSelect,
  StyledBackgroundContainer, DropdownProps,
} from './HypeLanguageDropdown.styles';

const HypeLanguageDropdown: React.FC<HypeSelectProps & SelectProps & DropdownProps> = ({
  size, langs, ...props
}) => {
  const [open, setOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<string>('En');

  const handleToggle = (event: React.MouseEvent) => {
    event.stopPropagation();
    setOpen((prev) => !prev);
  };

  const selectComponent = (
    <StyledSelect
      size={size}
      {...props}
      MenuProps={HypeMenuProps}
      open={open}
      onOpen={() => setOpen(true)}
      onClose={() => setOpen(false)}
      renderValue={(value) => {
        const selectedLang = langs.find(language => language.code === value);
        return (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {selectedLang?.icon}
            {size === 'medium' && <Typography>{selectedLang?.code}</Typography>}
          </div>
        );
      }}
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
      {langs.map((language) => (
        <MenuItem key={language.code} value={language.code}>
          {language.icon}
          <Typography>
            {size === 'medium' ? language.label : language.code.toUpperCase()}
          </Typography>
        </MenuItem>
      ))}
    </StyledSelect>
  );

  return (
    <>
      {size === 'small' ? (
        <StyledBackgroundContainer>
          {selectComponent}
        </StyledBackgroundContainer>
      ) : (
        selectComponent
      )}
    </>
  );
};

export default HypeLanguageDropdown;
