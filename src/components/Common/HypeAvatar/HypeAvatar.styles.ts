import styled from '@emotion/styled';
import { Avatar } from '@mui/material';

const getAvatarSize = (size?: 'small' | 'large') => {
  switch (size) {
    case 'large':
      return { width: '140px', height: '140px' };
    case 'small':
      return { width: '36px', height: '36px' };
  }
};

export interface HypeAvatarProps {
  size?: 'small' | 'large';
}

export const StyledAvatar = styled(Avatar)<HypeAvatarProps>(({ size }) => getAvatarSize(size));