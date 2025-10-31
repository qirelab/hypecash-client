import { Box, styled } from '@mui/material';
import HypeButton from '@/components/Common/HypeButton/HypeButton';

export interface Task {
  id: string;
  price: number;
  description: string;
  status: string;
  taskId?: string; // must deleted, only for test
}

export interface OfferDetailsProps {
  id: string;
  hiddenDetails?: boolean;
}

export interface OfferDetailsProps1 {
  id: string;
  name: string;
  image: string;
  price: number;
  popularity: number;
  gameUrl: string;
  description: string;
  requirements: string;
  type: string;
  provider: string;
  status: string;
  isAndroid?: boolean;
  isIos?: boolean;
  isDesktop?: boolean;
  tasks: Task[];
  hiddenDetails?: boolean;
}

export const StyledLoadingContainer = styled(Box)(() => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '520px',
  maxWidth: '100%',
  height: '500px',
  maxHeight: '100%',
}));

export const StyledContainer = styled(Box)(() => ({
  width: '520px',
  maxWidth: '100%',
  display: 'flex',
  flexDirection: 'column',
  padding: '20px',
  gap: '20px',
  height: '100%',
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

export const StyledImageContainer = styled(Box, {
  shouldForwardProp: (prop: string) => !['iconURL'].includes(prop),
})<{ iconURL: string }>(({ iconURL }) => ({
  backgroundImage: `url(${iconURL})`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  width: '126px',
  height: '126px',
  borderRadius: '8px',
}));

export const StyledButton = styled(HypeButton)(() => ({
  height: '48px',
  width: '100%',
  color: 'success',
  fontSize: '14px',
  textTransform: 'uppercase',
}));
