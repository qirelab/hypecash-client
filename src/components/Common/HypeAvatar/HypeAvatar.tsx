'use client';
import React from 'react';
import { HypeAvatarProps, StyledAvatar } from './HypeAvatar.styles';

const HypeAvatar: React.FC<HypeAvatarProps> = ({ showborder, ...props }) => {
  return (
    <StyledAvatar showborder={showborder} {...props} slotProps={{ img: { referrerPolicy: 'no-referrer', loading: 'lazy' } }} />
  );
};
export default HypeAvatar;