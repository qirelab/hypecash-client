import { Box, BoxProps, styled, Typography } from '@mui/material';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import HypeSelect from '@/components/Common/HypeSelect/HypeSelect';
import { SortOption } from '../useFilterLogic';

export const StyledHeadButtonsContainer = styled(Box)(() => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  width: '100%',
  '@media (max-width: 1380px)': {
    gap: '10px',
  },
}));

export const StyledHeading = styled(Typography)(() => ({
  textTransform: 'uppercase',
  whiteSpace: 'nowrap',
  fontWeight: 900,
  '& > span': {
    display: 'none',
  },
  '@media (max-width: 1024px)': {
    textTransform: 'capitalize',
    fontWeight: 700,
    fontSize: '20px',
  },
}));

export const StyledClearAllButton = styled(HypeButton)(() => ({
  fontSize: '16px',
  fontWeight: 700,
  color: '#A7B1F4',
  textDecoration: 'underline',
  textUnderlineOffset: '3px',
  textDecorationThickness: '1px',
  cursor: 'pointer',
}));

export const StyledTabletFilterContainer = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
  padding: '35px 40px 35px 0px',
  '@media (width <= 1024px)': {
    padding: '20px 16px 0px',
    background: 'rgba(77, 84, 146, 0.3)',
  },
}));

export const StyledFilterSectionContainer = styled(Box)<{ open: boolean }>(({
  open,
}) => ({
  display: 'flex',
  width: '100%',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: '40px',
  transition: 'opacity 0.7s ease-in-out, visibility 0.7s ease-in-out, max-height 0.7s ease-in-out, padding-top 0.7s ease-in-out',
  maxHeight: '0px',
  opacity: 0,
  visibility: 'hidden',
  overflow: 'hidden',
  paddingTop: '0px',
  ...(open && {
    paddingTop: '20px',
    maxHeight: '166px',
    opacity: 1,
    visibility: 'visible',
  }),
}));

export const StyledFilterTitle = styled(Typography)(() => ({
  height: '42px',
  fontSize: '16px',
  fontWeight: 700,
  display: 'flex',
  alignItems: 'center',
  whiteSpace: 'nowrap',
}));

export const StyledFilterSearch = styled(Box)(() => ({
  backgroundColor: '#3E4479',
  borderRadius: '8px',
  height: '42px',
  maxWidth: '360px',
  display: 'flex',
  alignItems: 'center',
  padding: '10px 10px',
  gap: '10px',
  '& input': {
    height: '22px',
    width: '100%',
    fontSize: '16px',
    padding: 0,
  },
  '& .MuiFormControl-root': {
    width: '100%',
  },
  '& .MuiInputBase-input::placeholder': {
    color: '#A7B1F4',
    fontSize: '16px',
    fontWeight: 500,
  },
  '& .MuiInput-underline:before': {
    borderBottom: 'none',
    height: '22px',
  },
  '& .MuiInput-underline:after': {
    borderBottom: 'none',
  },
  '& .MuiInput-underline:hover:not(.Mui-disabled):before': {
    borderBottom: 'none',
  },
  '& svg': {
    flexShrink: 0,
    minWidth: '20px',
  },
}));

export const StyledHypeSelect = styled(HypeSelect)(() => ({
  padding: '10px 10px !important',
  'svg': {
    'path': {
      fill: '#A7B1F4',
    },
  },
  '& .MuiSelect-select': {
    'p': {
      color: '#A7B1F4',
      fontWeight: 400,
    },
    'svg': {
      'path': {
        fill: '#91FF4D',
      },
    },
  },
}));

export const StyledHypeSelectType = styled(HypeSelect)(() => ({
  padding: '10px 10px !important',
  'svg': {
    'path': {
      fill: '#A7B1F4',
    },
  },
  '& .MuiSelect-select': {
    'p': {
      display: 'none',
    },
    '& span': {
      display: 'none',
    },
  },
  '& .MuiSelect-select > div': {
    width: 'auto',
  },
  '& .Mui-selected': {
    '& .MuiBox-root::after': {
      content: '""',
    },
  },
}));

export const StyledTypography = styled(Typography)(() => ({
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  fontWeight: 700,
}));

export const StyledFilterLine = styled(Box)(() => ({
  width: '100%',
  height: '1px',
  backgroundColor: '#4D54924D',
  marginTop: '20px',
  display: 'none',
  '@media (max-width: 480px)': {
    display: 'flex',
  },
}));

export interface FilterTabletBlockProps extends BoxProps {
  titleText: string;
  platformSelection: {
    android: boolean;
    ios: boolean;
    desktop: boolean;
  };
  countFilters: number;
  searchInput: string;
  sortOption: string;
  handleSortChange: (value: SortOption) => void;
  handleSearchChange: (value: string) => void;
  handleClearAll: () => void;
  handleCheckboxChange: (platform: string, checked: boolean) => void;
}