import { Box, styled, Typography } from '@mui/material';
import HypeChip from '@/components/Common/HypeChip/HypeChip';

export interface Task {
  price: number;
  description: string;
  status: string;
  offerStatus: string;
  isOfferDetailsPopup?: boolean;
  taskId?: string; //must deleted, only for test
  gameId?: string; //must deleted, only for test
}

export const StyledTaskName = styled(Typography, {
  shouldForwardProp: (prop: string) => !['isStrikethrough'].includes(prop),
})<{ isStrikethrough?: boolean }>(({ isStrikethrough }) => ({
  fontWeight: 500,
  wordWrap: 'break-word',
  textDecoration: isStrikethrough ? 'line-through' : 'none',
  '@media (max-width: 1024px)': {
    whiteSpace: 'normal',
    maxWidth: '100%',
  },
}));

export const StyledContainer = styled(Box, {
  shouldForwardProp: (prop: string) => !['isOpacityBlock'].includes(prop),
})<{ isOpacityBlock?: boolean }>(({ isOpacityBlock }) => ({
  display: 'flex',
  gap: '10px',
  backgroundColor: '#4E548A',
  padding: '10px',
  opacity: isOpacityBlock ? '0.5' : '1',
  borderRadius: '8px',
  width: '100%',
  alignItems: 'center',
  '@media (max-width: 1024px)': {
    alignItems: 'stretch',
  },
}));

export const StyledHypeChip = styled(HypeChip, {
  shouldForwardProp: (prop: string) => !['isOfferDetailsPopup'].includes(prop),
})<{ isOfferDetailsPopup?: boolean }>(({
  isOfferDetailsPopup = false,
}) => ({
  backgroundColor: '#91FF4D33',
  color: '#91FF4D',
  width: '70px',
  height: '30px',
  display: 'flex',
  '& .MuiChip-label': {
    fontWeight: 900,
    overflow: 'visible',
  },
  ...(!isOfferDetailsPopup && {
    '@media (max-width: 1024px)': {
      minHeight: '40px',
      height: 'auto',
    },
    '@media (max-width: 768px)': {
      padding: '0 20px',
    },
  }),
}));
