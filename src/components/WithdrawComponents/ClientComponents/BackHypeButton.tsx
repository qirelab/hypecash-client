'use client';

import { styled } from '@mui/material';
import { useRouter } from '@/i18n/routing';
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
    '& svg path': {
      filter: 'brightness(0.4)',
    },
  },
}));

const BackHypeButton: React.FC<HypeButtonProps> = ({ children, ...props }) => {
  const router = useRouter();
  return (
    <StyledHypeButton {...props}
      onClick={() => router.push('/cashout')}
    >
      {children}
    </StyledHypeButton>
  );
};

export default BackHypeButton;