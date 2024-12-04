'use client';
import React from 'react';
import { Avatar, styled } from '@mui/material';

const getAvatarSize = (size?: 'small' | 'large') => {
  switch (size) {
    case 'large':
      return { width: '140px', height: '140px' };
    case 'small':
      return { width: '36px', height: '36px' };
  }
};

interface HypeAvatarProps {
  size?: 'small' | 'large';
}

const StyledAvatar = styled(Avatar)<HypeAvatarProps>(({ size }) => getAvatarSize(size));

const HypeAvatar: React.FC<HypeAvatarProps> = (props) => {
  return (
    <StyledAvatar {...props} />
  );
};
export default HypeAvatar;