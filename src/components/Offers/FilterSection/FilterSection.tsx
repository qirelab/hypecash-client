import { Box, BoxProps, MenuItem, TextField, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import HypeSelect from '@/components/Common/HypeSelect/HypeSelect';
import HypeCheckbox from '@/components/Common/HypeCheckbox/HypeCheckbox';
import { FiltersOffers } from '@/app/[locale]/dashboard/(authorized)/offers/page';
import { AndroidLogo, AppleLogo, ArrowDown, ArrowUp, Desktop, Search, Star, Filter, Close } from '@/icons';
import { useUtils } from '@/utils/utils';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import {
  StyledFilterSearch,
  StyledFilterSectionContainer,
  StyledHeading,
  StyledTypography,
  StyledMobileFilterContainer,
  StyledDesktopFilterContainer,
  StyledMainFilterContainer,
  StyledClearAllButton,
} from './FilterSection.styles';
import FilterSectionTablet from './FilterSectionTablet/FilterSectionTablet';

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
  const defaultFilters = {
    search: '',
    sort: 'popular',
    platforms: {
      android: atLeastOnePlatform,
      ios: false,
      desktop: false,
    },
  };
  const tFilter = useTranslations('filter_offer');
  const { capitalize } = useUtils();
  const t = useTranslations();
  const [platformSelection, setPlatformSelection] = useState({
    android: atLeastOnePlatform,
    ios: false,
    desktop: false,
  });
  const [searchInput, setSearchInput] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [sortOption, setSortOption] = useState('popular');
  const [isOpenFilter, setIsOpenFilter] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const [countFilters, setCountFilters] = useState(0);
  useEffect(() => {
    const handleResize = () => {
      setIsTablet(window.innerWidth <= 1380);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchInput);
    }, 500);
    return () => {
      clearTimeout(handler);
    };
  }, [searchInput]);

  useEffect(() => {
    let count = 0;
    if (debouncedSearch !== defaultFilters.search) {
      count += 1;
    }
    if (sortOption !== defaultFilters.sort) {
      count += 1;
    }
    const samePlatforms =
      JSON.stringify(platformSelection) === JSON.stringify(defaultFilters.platforms);
    if (!samePlatforms) {
      count += 1;
    }
    setCountFilters(count);
  }, [debouncedSearch, sortOption, platformSelection, atLeastOnePlatform]);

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

  const handleClearAll = () => {
    setPlatformSelection(defaultFilters.platforms);
    setSearchInput(defaultFilters.search);
    setDebouncedSearch(defaultFilters.search);
    setSortOption(defaultFilters.sort);
  };
  return (
    <StyledFilterSectionContainer {...props} includeSearch={includeSearch} includeSort={includeSort}>
      <StyledDesktopFilterContainer includeSearch={includeSearch} includeSort={includeSort}>
        <StyledHeading variant="h5">{titleText}</StyledHeading>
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
              placeholder={tFilter('search')}
              variant="standard"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
          </StyledFilterSearch>
        }
      </StyledDesktopFilterContainer>
      {includeSort && (
        <StyledDesktopFilterContainer includeSearch={includeSearch} includeSort={includeSort}>
          <Typography variant="subtitle1" fontWeight={700} color="text.secondary">{tFilter('sort_by')}</Typography>
          <HypeSelect
            width="210px"
            height="42px"
            value={sortOption}
            onChange={(e) => handleSortChange(e.target.value as string)}
          >
            <MenuItem value="highest"><ArrowUp /><StyledTypography>{tFilter('highest_reward')}</StyledTypography></MenuItem>
            <MenuItem value="lowest"><ArrowDown /><StyledTypography>{tFilter('lowest_reward')}</StyledTypography></MenuItem>
            <MenuItem value="popular"><Star /><StyledTypography>{tFilter('most_popular')}</StyledTypography></MenuItem>
          </HypeSelect>
        </StyledDesktopFilterContainer>
      )}
      <StyledMainFilterContainer>
        <StyledMobileFilterContainer includeSearch={includeSearch} includeSort={includeSort}>
          <StyledHeading variant="h5">{titleText}</StyledHeading>
          <Box display="flex" alignItems="center" gap="15px">
            {countFilters > 0 && !isOpenFilter && (
              <StyledClearAllButton onClick={handleClearAll}>
                {t('clear_all')}
              </StyledClearAllButton>
            )}
            <HypeButton
              variant="contained"
              backgroundcolor="#3E4479"
              textcolor={countFilters > 0 && !isOpenFilter ? '#91FF4D' : '#A7B1F4'}
              fontWeight="700"
              startIcon={isOpenFilter ? <Close size="20px" fill="#A7B1F4" /> : <Filter size="20px" fill="#A7B1F4" />}
              width="112px"
              height="42px"
              onClick={() => setIsOpenFilter(!isOpenFilter)}
            >
              {isOpenFilter ? capitalize(t('close')) : tFilter('filter') + (countFilters > 0 ? ` ${countFilters}` : '')}
            </HypeButton>
          </Box>
        </StyledMobileFilterContainer>
        {isTablet && (
          <FilterSectionTablet
            isOpenFilter={isOpenFilter}
            sortOption={sortOption}
            handleSortChange={handleSortChange}
            searchInput={searchInput}
            handleSearchChange={setSearchInput}
            platformSelection={platformSelection}
            handleCheckboxChange={handleCheckboxChange}
          />
        )}
      </StyledMainFilterContainer>
    </StyledFilterSectionContainer>
  );
};

export default FilterSection;