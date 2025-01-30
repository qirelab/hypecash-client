'use client';
import React from 'react';
import { HypeAvatarProps, StyledAvatar } from './HypeAvatar.styles';

const HypeAvatar: React.FC<HypeAvatarProps> = ({ showborder, ...props }) => {
  return (
    <StyledAvatar showborder={showborder} {...props} />
  );
};
export default HypeAvatar;