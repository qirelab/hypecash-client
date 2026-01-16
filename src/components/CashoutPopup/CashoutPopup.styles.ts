import { Box, BoxProps, styled, Typography } from '@mui/material';
import { AvailabilityFee } from '@/store/slice/cashout';
import HypeInput from '../Common/HypeTextField/HypeTextField';
import HypeButton from '../Common/HypeButton/HypeButton';
import { WithdrawCardProps } from '../WithdrawSection/WithdrawBlock/WithdrawCard/WithdrawCard.styles';

export const StyledCashoutPopupContainer = styled(Box)(() => ({
  width: '720px',
  maxWidth: '100%',
  display: 'flex',
  flexDirection: 'column',
  padding: '20px',
  '@media (width < 1024px)': {
    width: '536px',
    padding: '20px 16px',
  },
}));

export const StyledWithdrawCardContainer = styled(Box)(() => ({
  display: 'grid',
  gap: '20px',
  gridTemplateColumns: 'repeat(auto-fill, minmax(155px, 1fr))',
  '@media (width < 1024px)': {
    gap: '10px',
    gridTemplateColumns: 'repeat(3, 1fr)',
    '& > *': {
      maxWidth: 'unset',
      width: '100%',
    },
  },
  '@media (width < 480px)': {
    gridTemplateColumns: 'repeat(2, 1fr)',
  },
}));

export const StyledTypographyHead = styled(Typography)(() => ({
  fontSize: '14px',
  fontWeight: 500,
  color: '#A7B1F4',
  '& span': {
    color: '#FFF',
  },
}));

export const StyledTypographyTable = styled(Typography)(() => ({
  fontSize: '16px',
  fontWeight: 700,
}));

export const StyledImageMethodCashout = styled(Box)<{ background: string }>(({ background }) => ({
  position: 'relative',
  borderRadius: '10px',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  width: '120px',
  height: '86px',
  overflow: 'hidden',
  backgroundColor: background,
  '& > img': {
    height: '100%',
  },
}));

export const StyledTypography = styled(Typography)(() => ({
  fontSize: '16px',
  fontWeight: 700,
}));

export const StyledTypographyCheckBox = styled(Typography)(() => ({
  fontSize: '14px',
  fontWeight: 500,
  color: '#A7B1F4',
}));

export const StyledTypographyPolicy = styled(Typography)(() => ({
  marginTop: '20px',
  fontSize: '14px',
  fontWeight: 500,
  color: '#A7B1F4',
  '& span': {
    display: 'block',
  },
}));

export const StyledSeparator = styled(Box)(() => ({
  width: '100%',
  background: 'rgba(62, 68, 121, 0.5)',
  height: '1px',
}));

export const StyledHypeButton = styled(HypeButton)(() => ({
  width: '100%',
  height: '70px',
  borderRadius: '8px',
  transition: 'opacity 0.3s ease, background-color 0.3s ease',
}));

export const StyledHypeButtonInput = styled(HypeButton)(() => ({
  fontWeight: 700,
  fontSize: '16px',
}));

export const StyledHypeInputAccount = styled(HypeInput)(() => ({
  marginTop: '10px',
}));

export interface WithdrawCardWithAmount extends WithdrawCardProps {
  amount: number;
}

export interface CashoutPopupProps extends BoxProps {
  title: string;
  withdrawalFee: number;
  note: string;
  imageMethod: string;
  backgroundImageMethod: string;
  cards: WithdrawCardWithAmount[];
  currency?: string;
  isGiftCardPopup?: boolean;
  method: string,
  country: string;
  brandName?: string;
  availabilityFee?: AvailabilityFee | null;
  exchangeRate: number;
}
