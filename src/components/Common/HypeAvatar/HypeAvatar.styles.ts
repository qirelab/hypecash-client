import styled from '@emotion/styled';
import { Avatar, AvatarProps } from '@mui/material';

export interface HypeAvatarProps extends AvatarProps {
  size?: string;
  showborder?: string;
}

export const StyledAvatar = styled(Avatar)<HypeAvatarProps>(({
  size = '36px', showborder = 'true',
}) => ({
  width: size,
  height: size,
  border: showborder === 'true' ? 'solid 1px #91FF4D' : 'none',
}));