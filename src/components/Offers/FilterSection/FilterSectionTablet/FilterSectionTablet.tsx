import { Box, MenuItem, TextField } from '@mui/material';
import { useTranslations } from 'next-intl';
import { AndroidLogo, AppleLogo, ArrowDown, ArrowUp, Desktop, Search, Star } from '@/icons';
import HypeCheckbox from '@/components/Common/HypeCheckbox/HypeCheckbox';
import { StyledTypography } from '../FilterSection.styles';
import {
  StyledFilterLine,
  StyledFilterSearch,
  StyledFilterSectionContainer,
  StyledFilterTabletrops,
  StyledFilterTitle,
  StyledHypeSelect,
  StyledHypeSelectType,
} from './FilterSectionTablet.styles';

const FilterSectionTablet: React.FC<StyledFilterTabletrops> = ({
  isOpenFilter,
  handleSortChange,
  sortOption,
  searchInput,
  handleSearchChange,
  platformSelection,
  handleCheckboxChange,
}) => {
  const tFilter = useTranslations('filter_offer');
  const selectedPlatforms = Object.keys(platformSelection).filter(
    key => platformSelection[key as keyof typeof platformSelection]
  );
  return (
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
          <StyledHypeSelect
            width="100%"
            height="42px"
            value={sortOption}
            onChange={(e) => handleSortChange(e.target.value as string)}
          >
            <MenuItem value="highest"><ArrowUp /><StyledTypography>{tFilter('highest_reward')}</StyledTypography></MenuItem>
            <MenuItem value="lowest"><ArrowDown /><StyledTypography>{tFilter('lowest_reward')}</StyledTypography></MenuItem>
            <MenuItem value="popular"><Star /><StyledTypography>{tFilter('most_popular')}</StyledTypography></MenuItem>
          </StyledHypeSelect>
          <StyledHypeSelectType
            width="100%"
            height="42px"
            multiple
            value={selectedPlatforms}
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
            <MenuItem value="desktop" onClick={(e) => e.stopPropagation()}>
              <Box display="flex" justifyContent="space-between" alignItems="center" gap="10px" width="100%">
                <Box display="flex" gap="10px" alignItems="center">
                  <Desktop />
                  <StyledTypography>Desktop</StyledTypography>
                </Box>
                <HypeCheckbox
                  checked={platformSelection.desktop}
                  onChange={(e) => {
                    e.stopPropagation();
                    handleCheckboxChange('desktop', e.target.checked);
                  }}
                />
              </Box>
            </MenuItem>
            <MenuItem value="ios" onClick={(e) => e.stopPropagation()}>
              <Box display="flex" justifyContent="space-between" alignItems="center" gap="10px" width="100%">
                <Box display="flex" gap="10px" alignItems="center">
                  <AppleLogo />
                  <StyledTypography>IOS</StyledTypography>
                </Box>
                <HypeCheckbox
                  checked={platformSelection.ios}
                  onChange={(e) => {
                    e.stopPropagation();
                    handleCheckboxChange('ios', e.target.checked);
                  }}
                />
              </Box>
            </MenuItem>
            <MenuItem value="android" onClick={(e) => e.stopPropagation()}>
              <Box display="flex" justifyContent="space-between" alignItems="center" gap="10px" width="100%">
                <Box display="flex" gap="10px" alignItems="center">
                  <AndroidLogo />
                  <StyledTypography>Android</StyledTypography>
                </Box>
                <HypeCheckbox
                  checked={platformSelection.android}
                  onChange={(e) => {
                    e.stopPropagation();
                    handleCheckboxChange('android', e.target.checked);
                  }}
                />
              </Box>
            </MenuItem>
          </StyledHypeSelectType>
        </Box>
      </StyledFilterSectionContainer>
      <StyledFilterLine />
    </Box>
  );
};

export default FilterSectionTablet;