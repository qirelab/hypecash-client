import { JSX } from 'react';
import { Box, styled, Typography } from '@mui/material';
import HypeButton from '@/components/Common/HypeButton/HypeButton';

export interface EarningDetailsProps {
  id: string;
  name: string | JSX.Element;
  image?: string;
  reward?: number;
  rewardRaw?: string;
  rewardStatusColor?: string;
  withdrawalStatusColor?: string;
  partner?: string;
  from?: string;
  rewardStatus?: string;
  withdrawalStatus?: string;
  date?: string;
  isAndroid?: boolean;
  isIos?: boolean;
  isDesktop?: boolean;
  supportUrl?: string;
  showStatus?: boolean;
  showSupport?: boolean;
  showCTA?: boolean;
  emailAddress?: string;
  transactionId?: string;
}

export const StyledContainer = styled(Box)(() => ({
  width: '535px',
  display: 'flex',
  flexDirection: 'column',
  padding: '20px 16px',
  height: '100%',
  marginTop: '72px',
  maxWidth: '100%',
}));

export const StyledContent = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
}));

export const StyledBackgroundContainer = styled(Box)(() => ({
  backgroundImage: 'url(/images/offer-background.png)',
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  width: '100%',
  height: '220px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '8px',
}));

export const StyledImageContainer = styled(Box)<{ iconURL: string }>(({ iconURL }) => ({
  backgroundImage: `url(${iconURL})`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  width: '126px',
  height: '126px',
  borderRadius: '8px',
}));

export const StyledRow = styled(Box)(() => ({
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
}));

export const StyledLine = styled(Box)(() => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '10px 0',
  borderBottom: '1px solid #394065',
  '&:last-of-type': {
    borderBottom: 'none',
  },
}));

export const StyledLabel = styled(Typography)(() => ({
  fontWeight: 700,
}));

export const StyledButton = styled(HypeButton)(() => ({
  height: '48px',
  width: '100%',
  color: 'success',
  fontSize: '14px',
  textTransform: 'uppercase',
}));
