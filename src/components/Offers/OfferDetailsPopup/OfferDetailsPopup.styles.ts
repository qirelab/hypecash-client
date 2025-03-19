import { Box, styled } from '@mui/material';

export interface Task {
  id: string;
  price: number;
  description: string;
}

export interface OfferDetailsProps {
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
}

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