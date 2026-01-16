'use client';
import styled from '@emotion/styled';
import { Box, Card, CardProps, Typography, TypographyProps } from '@mui/material';

export interface HypeCardProps extends CardProps {
  width?: string;
  height?: string;
  align?: 'left' | 'center' | 'right';
  type?: 'default' | 'feedback';
}

export const StyledCard = styled(Card)<HypeCardProps>(({
  width, height, align, type,
}) => ({
  width: width ? `${width}` : 'auto',
  height,
  boxShadow: 'none',
  justifyContent: 'space-between',
  '& .MuiCardContent-root': {
    gap: align === 'center' ? '5px' : '10px',
    justifyContent: align === 'right' ? 'flex-end' : align === 'center' ? 'center' : 'flex-start',
    '& .MuiBox-root': {
      flexDirection: align === 'right' ? 'row-reverse' : align === 'center' || type === 'feedback' ? 'column' : 'row',
      alignItems: type === 'feedback' ? 'flex-start' : 'center',
      gap: type === 'feedback' ? '20px' : '10px',
      'p': {
        fontSize: type === 'feedback' ? '16px' : '20px',
        textAlign: align === 'right' ? 'right' : 'left',
      },
    },
  },
  '& .MuiCardActions-root': {
    justifyContent: align === 'right' ? 'flex-end' : align === 'center' ? 'center' : 'flex-start',
  },
}));

export const StyledBackgroundContainer = styled(Box)(() => ({
  borderRadius: '16px',
  background: 'linear-gradient(180deg, #2e3462, #242954)',
  padding: '0.15rem',
}));

interface LimitedTypographyProps extends TypographyProps {
  maxheight?: string;
  isExpanded?: boolean;
}

export const LimitedTypography = styled(Typography, {
  shouldForwardProp: (prop: string) => !['isExpanded'].includes(prop),
})<LimitedTypographyProps>(
  ({ maxheight, isExpanded }) => ({
    overflow: 'hidden',
    display: '-webkit-box',
    WebkitBoxOrient: 'vertical',
    WebkitLineClamp: isExpanded ? 'none' : 'unset',
    maxHeight: isExpanded ? '1500px' : `${maxheight}`,
    transition: 'max-height 1s ease-in-out',
  })
);
