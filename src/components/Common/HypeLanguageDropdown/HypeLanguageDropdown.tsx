'use client';
import { MenuItem, Typography, SelectProps } from '@mui/material';
import React, { useState } from 'react';
import { Locale, useLocale } from 'next-intl';
import { useSearchParams } from 'next/navigation';
import { usePathname, useRouter } from '@/i18n/routing';
import languagesData from '@/store/static/Languages.json';
import Icon from '@/components/Common/Icon/Icon';
import {
  HypeSelectProps, HypeMenuProps, StyledSelect,
  StyledBackgroundContainer, DropdownProps,
  StyledCode,
} from './HypeLanguageDropdown.styles';

const languages = languagesData.map((lang) => ({
  ...lang,
  iconName: lang.label,
}));

const SelectArrowIcon: React.FC<{ className: string }> = ({ className }) => (
  <Icon className={className} name="CaretDown" size="20px" fill="white"  />
);

const HypeLanguageDropdown: React.FC<HypeSelectProps & SelectProps & DropdownProps> = ({
  size, isTabletMenu = false, ...props
}) => {
  const searchParams = useSearchParams();
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [selectedLanguage, setSelectedLanguage] = useState<string>(locale.toUpperCase());

  const selectComponent = (
    <StyledSelect
      size={size}
      isTabletMenu={isTabletMenu}
      {...props}
      MenuProps={HypeMenuProps}
      renderValue={(value) => {
        const selectedLang = languages.find(language => language.code === value);
        return (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {selectedLang?.iconName && <Icon name={selectedLang.iconName} />}
            {(size === 'medium' || isTabletMenu) &&
              <StyledCode isTabletMenu={isTabletMenu} fontWeight={500}>
                {selectedLang ? selectedLang.code.charAt(0) + selectedLang.code.charAt(1).toLocaleLowerCase() : ''}
              </StyledCode>
            }
          </div>
        );
      }}
      value={selectedLanguage}
      onChange={(event) => {
        const nextLocale = (event.target.value as string).toLowerCase() as Locale;
        if (nextLocale === selectedLanguage.toLowerCase()) return;
        const query = Object.fromEntries(searchParams.entries());
        router.replace(
          { pathname, query },
          { locale: nextLocale, scroll: false },
        );
        setSelectedLanguage(event.target.value as string);
      }
      }
      IconComponent={!isTabletMenu
        ? SelectArrowIcon
        : undefined
      }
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
