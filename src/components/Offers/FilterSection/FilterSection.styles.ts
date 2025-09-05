import { BoxProps, styled } from '@mui/material';
import { FiltersOffers } from '@/app/[locale]/dashboard/(authorized)/offers/page';
import FilterTabletBlock from './FilterTabletBlock/FilterTabletBlock';
import FilterDesktopBlock from './FilterDesktopBlock/FilterDesktopBlock';

export const StyledFilterTabletBlock = styled(FilterTabletBlock)(() => ({
  display: 'none',
  '@media (width <= 1380px)': {
    display: 'flex',
  },
}));

export const StyledFilterDesktopBlock = styled(FilterDesktopBlock)<{ showTabletView: boolean }>(({
  showTabletView,
}) => ({
  display: 'flex',
  ...(showTabletView && {
    '@media (width <= 1380px)': {
      display: 'none',
    },
  }),
}));

export interface FilterSectionProps extends BoxProps {
  updateFilters: (filters: Omit<FiltersOffers, 'limit'>) => void;
  includeSearch?: boolean;
  includeSort?: boolean;
  titleText: string;
  atLeastOnePlatform?: boolean;
  showTabletView?: boolean
}