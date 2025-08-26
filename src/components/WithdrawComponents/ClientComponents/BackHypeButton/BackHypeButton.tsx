'use client';

import { HypeButtonProps } from '@/components/Common/HypeButton/HypeButton.styles';
import { StyledHypeButton } from './BackHypeButton.styles';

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