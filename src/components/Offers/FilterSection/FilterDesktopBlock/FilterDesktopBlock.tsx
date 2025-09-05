import { Box, BoxProps, MenuItem, TextField, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import HypeSelect from '@/components/Common/HypeSelect/HypeSelect';
import HypeCheckbox from '@/components/Common/HypeCheckbox/HypeCheckbox';
import Icon from '@/components/Common/Icon/Icon';
import { ArrowDown, ArrowUp, Search, Star } from '@/icons';
import { SortOption } from '../useFilterLogic';
import {
  StyledFilterSearch,
  StyledFilterSectionContainer,
  StyledHeading,
  StyledTypography,
  StyledDesktopFilterContainer,
} from './FilterDesktopBlock.styles';

interface FilterBlockProps extends BoxProps {
  includeSearch: boolean;
  includeSort: boolean;
  titleText: string;
  platformSelection: {
    android: boolean;
    ios: boolean;
    desktop: boolean;
  };
  searchInput: string;
  sortOption: string;
  handleCheckboxChange: (platform: string, checked: boolean) => void;
  handleSortChange: (value: SortOption) => void;
  handleSearchChange: (value: string) => void;
}

const FilterDesktopBlock: React.FC<FilterBlockProps> = ({
  includeSearch, includeSort, titleText, platformSelection,
  searchInput, sortOption, handleCheckboxChange,
  handleSortChange, handleSearchChange,
  ...props
}) => {
  const tFilter = useTranslations('filter_offer');
  const t = useTranslations();

  const platforms = [
    {
      key: 'android',
      label: 'Android',
      icon: 'AndroidLogo',
    },
    {
      key: 'ios',
      label: 'iOS',
      icon: 'AppleLogo',
    },
    {
      key: 'desktop',
      label: 'Desktop',
      icon: 'Desktop',
    },
  ];

  return (
    <StyledFilterSectionContainer {...props}>
      <StyledDesktopFilterContainer>
        <StyledHeading variant="h5">{titleText}</StyledHeading>
        <Typography variant="h5" color="text.secondary" fontWeight={700}>{t('on')}</Typography>
        {platforms.map(({ key, label, icon }, index) => (
          <HypeCheckbox
            key={index}
            labelPlacement="start"
            label={
              <Box display="flex" alignItems="center" gap="10px">
                <Icon name={icon} size="20px" fill="#A7B1F4" />
                <Typography variant="subtitle1" fontWeight={500}>
                  {label}
                </Typography>
              </Box>
            }
            checked={platformSelection[key as keyof typeof platformSelection]}
            onChange={(event) => handleCheckboxChange(key, event.target.checked)}
          />
        ))}
        {includeSearch &&
          <StyledFilterSearch>
            <Search size="20px" fill="#A7B1F4" />
            <TextField
              placeholder={tFilter('search')}
              variant="standard"
              value={searchInput}
              onChange={(e) => handleSearchChange(e.target.value)}
            />
          </StyledFilterSearch>
        }
      </StyledDesktopFilterContainer>
      {includeSort && (
        <StyledDesktopFilterContainer>
          <Typography variant="subtitle1" fontWeight={700} color="text.secondary">{tFilter('sort_by')}</Typography>
          <HypeSelect
            width="210px"
            height="42px"
            value={sortOption}
            onChange={(e) => handleSortChange(e.target.value as SortOption)}
          >
            <MenuItem value="highest"><ArrowUp /><StyledTypography>{tFilter('highest_reward')}</StyledTypography></MenuItem>
            <MenuItem value="lowest"><ArrowDown /><StyledTypography>{tFilter('lowest_reward')}</StyledTypography></MenuItem>
            <MenuItem value="popular"><Star /><StyledTypography>{tFilter('most_popular')}</StyledTypography></MenuItem>
          </HypeSelect>
        </StyledDesktopFilterContainer>
      )}
    </StyledFilterSectionContainer>
  );
};

export default FilterDesktopBlock;