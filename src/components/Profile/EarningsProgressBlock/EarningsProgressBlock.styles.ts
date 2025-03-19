import { JSX } from 'react';

export interface DataItem {
  id: string;
  name: string;
  price: number;
  image: string;
  isAndroid: boolean;
  isIos: boolean;
  isDesktop: boolean;
  partner: string;
  type: string;
  status: string;
}

export interface Row {
  name: JSX.Element;
  reward: string;
  device: JSX.Element;
  partner: JSX.Element;
  support: JSX.Element;
}

export interface EarningsProgressBlockProps {
  data: DataItem[];
}