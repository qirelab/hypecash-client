import { Box, styled } from '@mui/material';
import { JSX } from 'react';

export interface UserOffer {
  id: string;
  status: string;
  offer: {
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
  };
  tasks: UserTask[];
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