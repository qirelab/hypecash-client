'use client';
import React from 'react';
import { HypeAvatarProps, StyledAvatar } from './HypeAvatar.styles';

const HypeAvatar: React.FC<HypeAvatarProps> = (props) => {
  return (
    <StyledAvatar {...props} />
  );
};
export default HypeAvatar;