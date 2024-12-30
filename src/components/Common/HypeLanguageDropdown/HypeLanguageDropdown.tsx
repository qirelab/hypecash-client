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
  const [selectedLanguage, setSelectedLanguage] = useState<string>('EN');

  const handleToggle = () => {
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
            {size === 'medium' &&
              <Typography fontWeight={500}>
                {selectedLang ? selectedLang?.code.charAt(0) + selectedLang?.code.charAt(1).toLocaleLowerCase() : ''}
              </Typography>
            }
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
      {langs.map(({ code, label, icon }) => (
        <MenuItem key={code} value={code}>
          {icon}
          <Typography>
            {size === 'medium' ? label : code}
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
