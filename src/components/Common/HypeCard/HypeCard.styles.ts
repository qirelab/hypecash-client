import styled from '@emotion/styled';
import { Button, ButtonProps, Card, CardContent, CardProps, Typography, TypographyProps } from '@mui/material';

export interface HypeCardProps extends CardProps {
  width?: string;
  height?: string;
  align?: string;
  type?: string;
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
      gap: type === 'feedback'? '20px': '10px',
      'p': {
        fontSize: type === 'feedback' ? '16px': '20px',
      }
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
    overflow: isExpanded ? 'visible' : 'hidden',
    textOverflow: isExpanded ? 'unset' : 'ellipsis',
    display: isExpanded ? 'block' : '-webkit-box',
    WebkitBoxOrient: 'vertical',
    maxHeight: isExpanded ? 'none' : maxHeight ? `${maxHeight}px` : 'unset',
    lineClamp: isExpanded ? 'none' : 'unset',
    WebkitLineClamp: 'unset',
  })
);
