import { Box, styled } from '@mui/material';
import { JSX } from 'react';
import EarningsProgressWithTabsBlock from './EarningsProgressWithTabsBlock/EarningsProgressWithTabsBlock';
import EarningsProgressTabletBlock from './EarningsProgressTabletBlock/EarningsProgressTabletBlock';

export interface UserOffer {
  id: string;
  status: string;
  offer: Offer,
  tasks: UserTask[];
}

export interface Offer {
  id: string;
  name: string;
  price: number;
  image: string;
  isAndroid: boolean;
  isIos: boolean;
  isDesktop: boolean;
  partner: string;
  type: string;
  supportUrl?: string;
}

export interface UserTask extends Task {
  completionDate: Date;
  rewardReceived: boolean;
  status: string;
}

export interface Task {
  id: string;
  offerId: number;
  price: number;
  description: string;
}

export interface UserReward {
  id: string;
  userUid: string;
  amount: string;
  type: string;
  reason: string;
  reasonCustom: string;
  relatedEntityId: string | null;
  createdAt: string;
}

export interface Row {
  name: JSX.Element;
  reward: string;
  device: JSX.Element;
  partner: JSX.Element;
  support: JSX.Element;
  details?: JSX.Element;
}

export const StyledTabContainer = styled(Box)(() => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  paddingBlock: '10px',
  cursor: 'pointer',
  backgroundColor: 'transparent',
  color: '#FFFFFF',
  borderRadius: '10px',
  transition: 'all 0.2s ease-in-out',
  '&:hover': {
    transform: 'translateX(2px)',
  },
}));

export const StyledBackButton = styled(Box)(() => ({
  backgroundColor: '#4D54924D',
  width: '32px',
  height: '32px',
  borderRadius: '8px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  '&:hover': {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    transform: 'translateX(2px)',
  },
}));

export const StyledEarningsProgressWithTabsBlock = styled(EarningsProgressWithTabsBlock)(() => ({
  display: 'block',
  '@media (width <= 1024px)': {
    display: 'none',
  },
}));

export const StyledEarningsProgressTabletBlock = styled(EarningsProgressTabletBlock)(() => ({
  display: 'none',
  '@media (width <= 1024px)': {
    display: 'block',
  },
}));
