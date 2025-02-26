import styled from '@emotion/styled';
import { Box, BoxProps, Typography } from '@mui/material';
import { StyledBoxSeparator } from '../HypeAppBar/HypeAppBar.styles';

export interface HypeLiveAccountsProps extends BoxProps {
  variant?: 'row' | 'column';
}

export const StyledLiveCardBox = styled(Box)<Omit<HypeLiveAccountsProps, 'cards'>>(
  ({ variant }) => ({
    background: variant === 'row' ? '#4D54924D' : '#3E4479',
    padding: '10px',
    minWidth: '230px',
    height: '60px',
    borderRadius: '8px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  })
);

export const StyledLiveAccountTypography = styled(Typography)(() => ({
  fontSize: 14,
  fontWeight: 500,
  color: '#A7B1F4',
}));

export const StyledLiveAccountBoxSeparator = styled(StyledBoxSeparator)(() => ({
  width: '1px',
  height: '20px',
  background: '#A7B1F4',
}));

export const StyledLiveAccountList = styled(Box)<Omit<HypeLiveAccountsProps, 'cards'>>(
  ({ variant }) => ({
    width: '100%',
    height: '100%',
    display: 'flex',
    flexDirection: variant === 'row' ? 'row' : 'column',
    gap: '10px',
    overflow: 'auto',
    scrollSnapType: 'x mandatory',
    '& > *': {
      scrollSnapAlign: 'center',
    },
    '::-webkit-scrollbar': { display: 'none' },
  })
);

export const StyledNameTypography = styled(Typography)<{ alignVariant: 'row' | 'column' }>(
  ({ alignVariant }) => ({
    fontSize: 14,
    fontWeight: 700,
    ...(alignVariant === 'row' && {
      maxWidth: '70px',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap',
    }),
  })
);