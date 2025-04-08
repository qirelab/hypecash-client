'use client';

import { ReactNode } from 'react';
import { Box, BoxProps, styled } from '@mui/material';
import { Link } from '@/i18n/routing';
import HypeButton from '../Common/HypeButton/HypeButton';

export const StyledLink = styled(Link)(() => ({
  fontWeight: '700',
  fontSize: '16px',
  color: '#A7B1F4',
  '&:hover': {
    filter: 'brightness(0.8)',
  },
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

export const StyledBlockedItemsContainer = styled(Box)<{ blocked: boolean }>(({ blocked }) => ({
  display: 'flex',
  gap: '20px',
  position: 'relative',
  overflow: blocked ? 'hidden' : 'unset',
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
}));

export const StyledList = styled(Box)(() => ({
  width: '100%',
  display: 'flex',
  gap: '20px',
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
  blockedTitle?: string | null,
  blockedSubtitle?: string | null,
  countBlocked?: number | null,
  tooltip?: string | null,
  onScrollEnd?: () => void,
}