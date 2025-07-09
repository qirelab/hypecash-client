import { Box, Modal, ModalProps, styled } from '@mui/material';
import HypeButton from '@/components/Common/HypeButton/HypeButton';

export interface HypeModalProps extends Omit<ModalProps, 'children' | 'open'> {
  onClose?: () => void;
}

export const StyledModal = styled(Modal)(() => ({
  padding: '20px',
  '@media (width <= 480px)': {
    padding: '0',
  },
}));

export const StyledModalWrapper = styled(Box)(() => ({
  backgroundColor: '#252A55',
  borderRadius: '16px',
  maxHeight: '95%',
  overflowY: 'auto',
  overflowX: 'hidden',
  '@media (width <= 480px)': {
    borderRadius: '0px',
    minWidth: '100%',
  },
}));

export const StyledBackgroundContainer = styled(Box)(() => ({
  padding: '3px',
  borderRadius: '17px',
  background: 'linear-gradient(180deg, #2F3463 0%, #252a55 62.5%)',
}));

export const StyledModalContainer = styled(Box)(() => ({
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: '100px',
  minWidth: '100px',
}));

export const StyledModalCloseButton = styled(HypeButton)(() => ({
  position: 'sticky',
  top: '20px',
  zIndex: 1,
  background: 'rgba(77, 84, 146, 0.3)',
}));