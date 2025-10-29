import styled from '@emotion/styled';
import { Avatar, AvatarProps } from '@mui/material';

export interface HypeAvatarProps extends AvatarProps {
  size?: string;
  showborder?: boolean;
  bordercolor?: string;
}

export const StyledAvatar = styled(Avatar, {
  shouldForwardProp: (prop) => prop !== 'showborder',
})<HypeAvatarProps>(
  ({ size = '36px', showborder = true, bordercolor = '#91FF4D' }) => ({
    width: size,
    height: size,
    border: showborder ? 'solid 1px #91FF4D' : 'none',
    borderColor: bordercolor,
  })
);
