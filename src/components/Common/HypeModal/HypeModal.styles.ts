import { Box, ModalProps, styled } from '@mui/material';
import HypeButton from '@/components/Common/HypeButton/HypeButton';

export interface HypeModalProps extends Omit<ModalProps, 'children' | 'open'> {
  onClose?: () => void;
}
 
export const StyledModalWrapper = styled(Box)(() => ({
  backgroundColor: '#252A55',
  padding: '20px',
  borderRadius: '16px',
}));

export const StyledBackgroundContainer = styled(Box)(() => ({
  padding: '3px',
  borderRadius: '17px',
  background: 'linear-gradient(180deg, #2F3463 0%, #252a55 62.5%)',
}));

export const StyledModalContainer = styled(Box)(() => ({
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: '100px',
  minWidth: '100px',
}));
  
export const StyledModalCloseButton = styled(HypeButton)(() => ({
  position: 'absolute',
  right: 0,
  top: 0,
}));