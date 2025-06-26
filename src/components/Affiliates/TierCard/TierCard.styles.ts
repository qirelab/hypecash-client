'use client';
import { BoxProps } from '@mui/material';

export interface TierCardProps extends BoxProps {
  tierNumber: number;
  commissionPercent: number;
  earningsRequirement: number;
  earningsRequirement30d?: number;
  isActive?: boolean;
}

