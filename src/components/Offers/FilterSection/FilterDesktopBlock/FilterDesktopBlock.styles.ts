import { Box, styled, Typography } from '@mui/material';

export const StyledFilterSectionContainer = styled(Box)(() => ({
  display: 'flex',
  alignItems: 'center',
  flexWrap: 'wrap',
  justifyContent: 'space-between',
  padding: '35px 40px 35px 0',
  '& .MuiFormControlLabel-root': {
    background: '#4D54924D',
    borderRadius: '8px',
    padding: '10px',
    height: '42px',
    margin: 0,
  },
  '@media (width <= 1024px)': {
    background: 'transparent',
    padding: '15px 0 15px 15px',
    height: 'auto',
  },
  '@media (width < 580px)': {
    display: 'none',
  },
}));

export const StyledFilterSearch = styled(Box)(() => ({
  backgroundColor: '#3E4479',
  borderRadius: '8px',
  height: '42px',
  maxWidth: '200px',
  display: 'flex',
  alignItems: 'center',
  padding: '10px 20px',
  gap: '10px',
  '& input': {
    height: '22px',
    maxWidth: '130px',
    fontSize: '16px',
    padding: 0,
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

export const StyledDesktopFilterContainer = styled(Box)(() => ({
  display: 'flex',
  gap: '10px',
  alignItems: 'center',
}));

export const StyledTypography = styled(Typography)(() => ({
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  fontWeight: 700,
}));

export const StyledHeading = styled(Typography)(() => ({
  textTransform: 'uppercase',
  whiteSpace: 'nowrap',
  fontWeight: 900,
  '& > span': {
    textTransform: 'lowercase',
    color: '#A7B1F4',
  },
  '@media (max-width: 1024px)': {
    textTransform: 'capitalize',
    fontWeight: 700,
    fontSize: '20px',
  },
}));