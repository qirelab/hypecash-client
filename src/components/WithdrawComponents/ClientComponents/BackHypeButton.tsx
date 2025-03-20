'use client';

import { styled } from '@mui/material';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import { HypeButtonProps } from '@/components/Common/HypeButton/HypeButton.styles';

const StyledHypeButton = styled(HypeButton)(() => ({
  color: '#FFF',
  fontWeight: '500',
  fontSize: '24px',
  position: 'absolute',
  top: '40px',
  left: '40px',
  '&: hover': {
    color: '#FFF',
  },
}));

const BackHypeButton: React.FC<HypeButtonProps> = ({ children, ...props }) => {
  return (
    <StyledHypeButton {...props}
      onClick={() => window.history.back()}
    >
      {children}
    </StyledHypeButton>
  );
};

export default BackHypeButton;