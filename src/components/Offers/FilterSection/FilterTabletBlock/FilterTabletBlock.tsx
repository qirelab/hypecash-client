import { Box, MenuItem, TextField } from '@mui/material';
import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import HypeCheckbox from '@/components/Common/HypeCheckbox/HypeCheckbox';
import { useUtils } from '@/utils/utils';
import { AndroidLogo, AppleLogo, ArrowDown, ArrowUp, Desktop, Search, Star, Filter, Close } from '@/icons';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import { SortOption } from '../useFilterLogic';
import {
  StyledClearAllButton, StyledHeading, StyledTabletFilterContainer,
  StyledHeadButtonsContainer, StyledFilterSectionContainer, StyledFilterTitle,
  StyledFilterSearch, StyledHypeSelect, StyledHypeSelectType, StyledTypography,
  StyledFilterLine, FilterTabletBlockProps,
} from './FilterTabletBlock.styles';

const FilterTabletBlock: React.FC<FilterTabletBlockProps> = ({
  sortOption, platformSelection, searchInput, titleText,
  countFilters, handleSortChange, handleSearchChange,
  handleCheckboxChange, handleClearAll,
  ...props
}) => {
  const tFilter = useTranslations('filter_offer');
  const t = useTranslations();
  const { capitalize } = useUtils();
  const [isOpenFilter, setIsOpenFilter] = useState(false);
  const platforms = [
    { value: 'desktop', label: 'Desktop', icon: <Desktop /> },
    { value: 'ios', label: 'IOS', icon: <AppleLogo /> },
    { value: 'android', label: 'Android', icon: <AndroidLogo /> },
  ];
  const selectedPlatforms = Object.keys(platformSelection).filter(
    key => platformSelection[key as keyof typeof platformSelection]
  );

  return (
    <StyledTabletFilterContainer {...props}>
      <StyledHeadButtonsContainer>
        <StyledHeading variant="h5"
          dangerouslySetInnerHTML={{ __html: t.raw(titleText) }} />
        <Box display="flex" alignItems="center" gap="15px">
          {countFilters > 0 && !isOpenFilter && (
            <StyledClearAllButton onClick={handleClearAll}>
              {t('clear_all')}
            </StyledClearAllButton>
          )}
          <HypeButton
            variant="contained" fontWeight="700" width="112px" height="42px" backgroundcolor="#3E4479"
            textcolor={countFilters > 0 && !isOpenFilter ? '#91FF4D' : '#A7B1F4'}
            startIcon={isOpenFilter ? <Close size="20px" fill="#A7B1F4" /> : <Filter size="20px" fill="#A7B1F4" />}
            onClick={() => setIsOpenFilter(prev => !prev)}
          >
            {isOpenFilter ? capitalize(t('close')) : tFilter('filter') + (countFilters > 0 ? ` ${countFilters}` : '')}
          </HypeButton>
        </Box>
      </StyledHeadButtonsContainer>
      <Box>
        <StyledFilterSectionContainer open={isOpenFilter}>
          <Box display="flex" flexDirection="column" gap="10px">
            <StyledFilterTitle>{tFilter('search')}</StyledFilterTitle>
            <StyledFilterTitle>{tFilter('sort_by')}</StyledFilterTitle>
            <StyledFilterTitle>{tFilter('device')}</StyledFilterTitle>
          </Box>
          <Box display="flex" gap="10px" width="100%" maxWidth="360px" flexDirection="column">
            <StyledFilterSearch width="100%">
              <TextField
                placeholder={tFilter('what_are_you_looking_for')}
                variant="standard"
                value={searchInput}
                onChange={(e) => handleSearchChange(e.target.value)}
              />
              <Search size="20px" fill="#A7B1F4" />
            </StyledFilterSearch>
            <StyledHypeSelect width="100%" height="42px"
              value={sortOption}
              onChange={(e) => handleSortChange(e.target.value as SortOption)}
            >
              <MenuItem value="highest"><ArrowUp /><StyledTypography>{tFilter('highest_reward')}</StyledTypography></MenuItem>
              <MenuItem value="lowest"><ArrowDown /><StyledTypography>{tFilter('lowest_reward')}</StyledTypography></MenuItem>
              <MenuItem value="popular"><Star /><StyledTypography>{tFilter('most_popular')}</StyledTypography></MenuItem>
            </StyledHypeSelect>
            <StyledHypeSelectType width="100%" height="42px"
              multiple
              value={selectedPlatforms}
              renderValue={(selected) => {
                const selectedArray = selected as string[];
                return (
                  <>
                    {selectedArray.map((platform) => {
                      const { icon } = platforms.find(p => p.value === platform)!;
                      return <React.Fragment key={platform}>{icon}</React.Fragment>;
                    })}
                  </>
                );
              }}
              onChange={({ target: { value } }) => {
                const newSelectedPlatforms = value as string[];
                Object.keys(platformSelection).forEach(platform => {
                  const isSelected = newSelectedPlatforms.includes(platform);
                  if (platformSelection[platform as keyof typeof platformSelection] !== isSelected) {
                    handleCheckboxChange(platform, isSelected);
                  }
                });
              }}
            >
              {platforms.map(({ value, label, icon }) => (
                <MenuItem key={value} value={value} onClick={(e) => e.stopPropagation()}>
                  <Box display="flex" justifyContent="space-between" alignItems="center" gap="10px" width="100%">
                    <Box display="flex" gap="10px" alignItems="center">
                      {icon}
                      <StyledTypography>{label}</StyledTypography>
                    </Box>
                    <HypeCheckbox
                      checked={platformSelection[value as keyof typeof platformSelection]}
                      onChange={(e) => {
                        e.stopPropagation();
                        handleCheckboxChange(value, e.target.checked);
                      }}
                    />
                  </Box>
                </MenuItem>
              ))}
            </StyledHypeSelectType>
          </Box>
        </StyledFilterSectionContainer>
        <StyledFilterLine />
      </Box>
    </StyledTabletFilterContainer>
  );
};

export default FilterTabletBlock;