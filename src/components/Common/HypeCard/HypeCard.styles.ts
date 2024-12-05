import styled from '@emotion/styled';
import { Card, CardProps, Typography, TypographyProps } from '@mui/material';

export interface HypeCardProps extends CardProps {
  width?: string;
  height?: string;
  align?: 'left' | 'center';
  type?: 'default' | 'feedback';
}

export const StyledCard = styled(Card)<HypeCardProps>(({
  width, height, align, type,
}) => ({
  width,
  height,
  '& .MuiCardContent-root': {
    gap: align === 'center' ? '5px' : '10px',
    '& .MuiBox-root': {
      flexDirection: align === 'center' || type === 'feedback' ? 'column' : 'row',
      alignItems: type === 'feedback' ? 'flex-start' : 'center',
      gap: type === 'feedback' ? '20px' : '10px',
      'p': {
        fontSize: type === 'feedback' ? '16px' : '20px',
      },
    },
  },
  '& .MuiCardActions-root': {
    justifyContent: align === 'center' ? 'center' : 'left',
  },
}));

interface LimitedTypographyProps extends TypographyProps {
  maxHeight?: string;
  isExpanded?: boolean;
}

export const LimitedTypography = styled(Typography)<LimitedTypographyProps>(
  ({ maxHeight, isExpanded }) => ({
    overflow: 'hidden',
    display: '-webkit-box',
    WebkitBoxOrient: 'vertical',
    WebkitLineClamp: isExpanded ? 'none' : 'unset',
    maxHeight: isExpanded ? '1500px' : `${maxHeight}px`,
    transition: 'max-height 1s ease-in-out',
  })
);
