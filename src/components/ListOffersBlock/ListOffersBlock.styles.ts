'use client';

import { ReactNode } from 'react';
import { Box, BoxProps, styled, Typography } from '@mui/material';
import { Link } from '@/i18n/routing';
import HypeButton from '../Common/HypeButton/HypeButton';
import Icon from '../Common/Icon/Icon';

export const StyledListOffersBlockContainer = styled(Box, {
  shouldForwardProp: (prop: string) => !['isEmpty'].includes(prop),
})<{ isEmpty?: boolean }>(({ isEmpty }) => ({
  minHeight: '250px',
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
  gap: '15px',
  paddingRight: isEmpty ? '40px' : '0',
  '@media (max-width: 1024px)': {
    minHeight: '140px',
    paddingRight: isEmpty ? '15px' : '0',
  },
}));

export const StyledListOffersBlockContainerInner = styled(Box)(() => ({
  display: 'flex',
  alignItems: 'center',
  width: '100%',
}));

export const StyledIcon = styled(Icon)(() => ({
  '@media (width < 1024px)': {
    width: '24px',
    height: '24px',
  },
}));

export const StyledNavContainer = styled(Box, {
  shouldForwardProp: (prop: string) => !['isEmpty'].includes(prop),
})<{ isEmpty?: boolean }>(({ isEmpty }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: '17px',
  paddingRight: isEmpty ? '0' : '40px',
  '@media (width < 1024px)': {
    paddingRight: '16px',
  },
}));

export const StyledTitle = styled(Typography, {
  shouldForwardProp: (prop: string) => !['capitalizeBoldMobileHeading'].includes(prop),
})<{ capitalizeBoldMobileHeading?: boolean }>(({ capitalizeBoldMobileHeading }) => ({
  fontWeight: '700',
  fontSize: '29px',
  '@media (width < 1024px)': {
    fontSize: '20px',
  },
  ...(capitalizeBoldMobileHeading && {
    display: 'none',
    textTransform: 'capitalize',
    whiteSpace: 'nowrap',
    fontWeight: 700,
    '@media (max-width: 1024px)': {
      display: 'block',
      fontSize: '24px',
    },
  }),
}));

export const StyledLink = styled(Link, {
  shouldForwardProp: (prop: string) => !['hideViewAllOnTablet'].includes(prop),
})<{ variant?: 'primary' | 'secondary', hideViewAllOnTablet?: boolean }>(
  ({ variant, hideViewAllOnTablet }) => ({
    fontWeight: variant === 'primary' ? '700' : '500',
    fontSize: '16px',
    color: variant === 'primary' ? '#A7B1F4' : '#91FF4D',
    '&:hover': {
      filter: 'brightness(0.8)',
    },
    ...(hideViewAllOnTablet && {
      '@media (width <= 1024px)': {
        display: 'none',
      },
    }),
  }));

export const StyledButton = styled(HypeButton)(() => ({
  width: '40px',
  height: '40px',
  background: 'rgba(77, 84, 146, 0.3)',
  '&:hover': {
    filter: 'brightness(0.8)',
  },
}));

export const StyledIconContainer = styled(Box)(() => ({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  width: '40px',
  height: '40px',
  background: 'rgba(145, 255, 77, 0.2)',
  borderRadius: '8px',
  border: '1px solid #91FF4D',
  marginBottom: '8px',
}));

export const StyledBlockedItemsContainer = styled(Box, {
  shouldForwardProp: (prop: string) => !['blocked'].includes(prop),
})<{ blocked: boolean }>(({ blocked }) => ({
  display: 'flex',
  gap: '10px',
  flex: 1,
  position: 'relative',
  overflow: blocked ? 'hidden' : 'unset',
}));

export const StyledNavButtonsContainer = styled(Box, {
  shouldForwardProp: (prop: string) => !['hideNavButtonsOnTablet'].includes(prop),
})<{ hideNavButtonsOnTablet?: boolean }>(({ hideNavButtonsOnTablet }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: '7px',
  ...(hideNavButtonsOnTablet && {
    '@media (width <= 1024px)': {
      display: 'none',
    },
  }),
}));

export const StyledBlockedBoxContainer = styled(Box)(() => ({
  width: '100%',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  position: 'absolute',
  background: 'rgba(31, 35, 80, 0.8)',
  border: '1px solid #4D5492',
  backdropFilter: 'blur(4px)',
  borderRadius: '8px 0 0 8px',
  paddingRight: '2px',
  pointerEvents: 'visible',
  zIndex: '2',
}));

export const StyledNoItemsContainer = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
  flexGrow: '1',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'rgba(31, 35, 80, 0.8)',
  borderRadius: '8px',
  border: '1px solid #4D5492',
  '@media (max-width: 1024px)': {
    paddingBlock: '40px',
  },
  '@media (max-width: 768px)': {
    textAlign: 'center',
    padding: '40px 20px',
  },
}));

export const StyledList = styled(Box)(() => ({
  width: '100%',
  display: 'flex',
  gap: '10px',
  overflow: 'auto',
  '& > *': {
    scrollSnapAlign: 'center',
  },
  '::-webkit-scrollbar': { display: 'none' },
}));

export interface ListOffersBlockProps extends BoxProps {
  href?: string,
  title?: string,
  icon?: string,
  nothingTitle: string,
  nothingSubtitile?: string,
  children?: ReactNode[] | ReactNode;
  blocked?: boolean,
  hideNavButtons?: boolean,
  hideNavButtonsOnTablet?: boolean,
  hideViewAll?: boolean,
  hideViewAllOnTablet?: boolean,
  viewAllButtonVariant?: 'primary' | 'secondary',
  blockedTitle?: string | null,
  blockedSubtitle?: string | null,
  countBlocked?: number | null,
  tooltip?: string | null,
  capitalizeBoldMobileHeading?: boolean;
  onScrollEnd?: () => void,
}
