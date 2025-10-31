import { BoxProps, styled } from '@mui/material';
import FilterTabletBlock from './FilterTabletBlock/FilterTabletBlock';
import FilterDesktopBlock from './FilterDesktopBlock/FilterDesktopBlock';
import { FiltersOffers } from './useFilterLogic';

export const StyledFilterTabletBlock = styled(FilterTabletBlock)(() => ({
  display: 'none',
  '@media (width <= 1530px)': {
    display: 'flex',
  },
}));

export const StyledFilterDesktopBlock = styled(FilterDesktopBlock, {
  shouldForwardProp: (prop: string) => !['showTabletView'].includes(prop),
})<{ showTabletView: boolean }>(({
  showTabletView,
}) => ({
  display: 'flex',
  ...(showTabletView && {
    '@media (width <= 1530px)': {
      display: 'none',
    },
  }),
}));

export interface FilterSectionProps extends BoxProps {
  updateFilters: (filters: FiltersOffers) => void;
  includeSearch?: boolean;
  includeSort?: boolean;
  titleText: string;
  atLeastOnePlatform?: boolean;
  showTabletView?: boolean
}
