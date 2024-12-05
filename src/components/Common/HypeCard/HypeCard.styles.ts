import styled from '@emotion/styled';
import { Button, ButtonProps, Card, CardProps } from '@mui/material';

export interface HypeCardProps extends CardProps {
  width?: string;
  height?: string;
  align?: string;
}

export const StyledCard = styled(Card)<HypeCardProps>(({
  width, height, align,
}) => ({
  width,
  height,
}));