import styled from '@emotion/styled';
import { Avatar, AvatarProps } from '@mui/material';

export interface HypeAvatarProps extends AvatarProps {
  size?: string;
  showBorder?: boolean;
}

export const StyledAvatar = styled(Avatar)<HypeAvatarProps>(({ 
  size = '36px', showBorder = true, 
}) => ({
  width: size,
  height: size,
  border: showBorder ? 'solid 1px #91FF4D' : 'none',
}));