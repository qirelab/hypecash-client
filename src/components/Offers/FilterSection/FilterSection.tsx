import { Box, BoxProps, MenuItem, TextField, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import HypeSelect from '@/components/Common/HypeSelect/HypeSelect';
import HypeCheckbox from '@/components/Common/HypeCheckbox/HypeCheckbox';
import { FiltersOffers } from '@/app/[locale]/dashboard/(authorized)/offers/page';
import { AndroidLogo, AppleLogo, ArrowDown, ArrowUp, Desktop, Search, Star } from '@/icons';
import { StyledFilterSearch, StyledFilterSectionContainer, StyledTypography } from './FilterSection.styles';

interface FilterSectionProps extends BoxProps {
  updateFilters: (filters: Omit<FiltersOffers, 'limit'>) => void;
  includeSearch?: boolean;
  includeSort?: boolean;
  titleText: string;
  atLeastOnePlatform?: boolean;
}

const FilterSection: React.FC<FilterSectionProps> = ({
  titleText,
  updateFilters,
  includeSearch = true,
  includeSort = true,
  atLeastOnePlatform = false,
  ...props
}) => {
  const t = useTranslations('filter_offer');
  const [platformSelection, setPlatformSelection] = useState({
    android: atLeastOnePlatform,
    ios: false,
    desktop: false,
  });
  const [searchInput, setSearchInput] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [sortOption, setSortOption] = useState('popular');

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchInput);
    }, 500);
    return () => {
      clearTimeout(handler);
    };
  }, [searchInput]);

  const handleCheckboxChange = (platform: string, checked: boolean) => {
    if (atLeastOnePlatform && !checked && Object.values(platformSelection).filter(Boolean).length <= 1) return;

    setPlatformSelection((prevState) => ({
      ...prevState,
      [platform]: checked,
    }));
  };

  const handleSortChange = (value: string) => {
    setSortOption(value);
  };

  useEffect(() => {
    updateFilters({
      search: debouncedSearch,
      platforms: platformSelection,
      sort: sortOption,
    });
  }, [debouncedSearch, platformSelection, sortOption]);

  return (
    <StyledFilterSectionContainer {...props}>
      <Box display="flex" gap="10px" alignItems="center">
        <Typography variant="h5" fontWeight={900} textTransform="uppercase">{titleText}</Typography>
        <Typography variant="h5" color="text.secondary" fontWeight={700}>{t('on')}</Typography>
        <HypeCheckbox
          labelPlacement="start"
          label={
            <Box display="flex" alignItems="center" gap="10px">
              <AndroidLogo size="20px" fill="#A7B1F4" />
              <Typography variant="subtitle1" fontWeight={500}>
                Android
              </Typography>
            </Box>
          }
          checked={platformSelection.android}
          onChange={(event) => handleCheckboxChange('android', event.target.checked)}
        />
        <HypeCheckbox
          labelPlacement="start"
          label={
            <Box display="flex" alignItems="center" gap="10px">
              <AppleLogo size="20px" fill="#A7B1F4" />
              <Typography variant="subtitle1" fontWeight={500}>
                iOS
              </Typography>
            </Box>
          }
          checked={platformSelection.ios}
          onChange={(event) => handleCheckboxChange('ios', event.target.checked)}
        />
        <HypeCheckbox
          labelPlacement="start"
          label={
            <Box display="flex" alignItems="center" gap="10px">
              <Desktop size="20px" fill="#A7B1F4" />
              <Typography variant="subtitle1" fontWeight={500}>
                Desktop
              </Typography>
            </Box>
          }
          checked={platformSelection.desktop}
          onChange={(event) => handleCheckboxChange('desktop', event.target.checked)}
        />
        {includeSearch &&
          <StyledFilterSearch>
            <Search size="20px" fill="#A7B1F4" />
            <TextField
              placeholder={t('search')}
              variant="standard"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
          </StyledFilterSearch>
        }
      </Box>
      {includeSort &&
        <Box display="flex" alignItems="center" gap="10px" marginRight="40px">
          <Typography variant="subtitle1" fontWeight={700} color="text.secondary">{t('sort_by')}</Typography>
          <HypeSelect
            width="210px"
            height="42px"
            value={sortOption}
            onChange={(e) => handleSortChange(e.target.value as string)}
          >
            <MenuItem value="highest"><ArrowUp /><StyledTypography>{t('highest_reward')}</StyledTypography></MenuItem>
            <MenuItem value="lowest"><ArrowDown /><StyledTypography>{t('lowest_reward')}</StyledTypography></MenuItem>
            <MenuItem value="popular"><Star /><StyledTypography>{t('most_popular')}</StyledTypography></MenuItem>
          </HypeSelect>
        </Box>
      }
    </StyledFilterSectionContainer>
  );
};

export default FilterSection;