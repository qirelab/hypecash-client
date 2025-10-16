'use client';

import { HypeButtonProps } from '@/components/Common/HypeButton/HypeButton.styles';
import ArrowRightSecond from '@/icons/ArrowRightSecond';
import { StyledHypeButton } from './DetailsButton.styles';

const DetailsButton: React.FC<HypeButtonProps> = ({ ...props }) => {
  return (
    <StyledHypeButton {...props}>
      <ArrowRightSecond size={20} />
    </StyledHypeButton>
  );
};

export default DetailsButton;