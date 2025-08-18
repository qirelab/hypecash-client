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
