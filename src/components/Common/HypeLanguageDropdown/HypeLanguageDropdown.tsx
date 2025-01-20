import { MenuItem, Typography, SelectProps } from '@mui/material';
import React, { useState } from 'react';
import languagesData from '@/store/static/Languages.json';
import Icon from '@/components/Common/Icon/Icon';
import {
  HypeSelectProps, HypeMenuProps, StyledSelect,
  StyledBackgroundContainer, DropdownProps,
} from './HypeLanguageDropdown.styles';

const languages = languagesData.map((lang) => ({
  ...lang,
  iconName: lang.label, 
}));

const HypeLanguageDropdown: React.FC<HypeSelectProps & SelectProps & DropdownProps> = ({
  size, ...props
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
        const selectedLang = languages.find(language => language.code === value);
        return (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {selectedLang?.iconName && <Icon name={selectedLang.iconName} />}
            {size === 'medium' &&
              <Typography fontWeight={500}>
                {selectedLang ? selectedLang.code.charAt(0) + selectedLang.code.charAt(1).toLocaleLowerCase() : ''}
              </Typography>
            }
          </div>
        );
      }}
      value={selectedLanguage}
      onChange={(event) => setSelectedLanguage(event.target.value as string)}
      IconComponent={() => (
        open ? (
          <Icon name="CaretUp" size="20px" fill="white" onClick={handleToggle} />
        ) : (
          <Icon name="CaretDown" size="20px" fill="white" onClick={handleToggle} />
        )
      )}
    >
      {languages.map(({ code, label, iconName }) => (
        <MenuItem key={code} value={code}>
          {iconName && <Icon name={iconName} />}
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
