'use client';
import { styled, Box, Typography } from '@mui/material';
import { CashoutCardProps } from '@/components/Cashout/CashoutCard/CashoutCard.styles';
import { WithdrawCardWithAmount } from '@/components/CashoutPopup/CashoutPopup.styles';
import { AvailabilityFee } from '@/store/slice/cashout';

export interface CashoutCardsWithDetailInfo extends Omit<CashoutCardProps, 'currentAmount'> {
  withdrawalFee: number;
  backgroundImageMethod: string;
  note: string;
  isGiftCard?: boolean,
  method: string,
  brandName?: string;
  availabilityFee?: AvailabilityFee | null;
  cards: WithdrawCardWithAmount[];
}

export interface CashoutBlockProps {
  title: string;
  cashouts: CashoutCardsWithDetailInfo[];
  country: string;
  exchangeRate: number;
  currency: string;
}

export const CashoutCardsContainer = styled(Box)(() => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 260px))',
  gap: '20px',
  width: '100%',
  '@media (max-width: 1024px)': {
    gap: '10px',
    maxWidth: '740px',
    gridTemplateColumns: 'repeat(auto-fit, minmax(175px, max-content))',
  },
  '@media (max-width: 768px)': {
    maxWidth: '100%',
    gridTemplateColumns: 'repeat(auto-fit, minmax(165px, 1fr))',
  },
  '@media (max-width: 375px)': {
    gridTemplateColumns: 'repeat(auto-fit, minmax(125px, 1fr))',
  },
}));

export const StyledTitle = styled(Typography)(() => ({
  fontSize: '29px',
  fontWeight: 700,
  '@media (max-width: 1024px)': {
    fontSize: '20px',
  },
}));

export const StyledCashoutBlock = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
}));
