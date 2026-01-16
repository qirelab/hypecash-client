import { Box, Modal, ModalProps, styled } from '@mui/material';
import HypeButton from '@/components/Common/HypeButton/HypeButton';

export interface HypeModalProps extends Omit<ModalProps, 'children' | 'open'> {
  onClose?: () => void;
  fullScreenOnMobile?: boolean;
}

export const StyledModal = styled(Modal, {
  shouldForwardProp: (prop: string) => !['paddingOnMobile'].includes(prop),
})<{
  position: 'center' | 'end'; paddingOnMobile?: string;
}>(({ position, paddingOnMobile }) => ({
  padding: '20px',
  '@media (width <= 480px)': {
    alignItems: position,
    padding: paddingOnMobile ? paddingOnMobile : 'unset',
  },
}));

export const StyledModalWrapper = styled(Box, {
  shouldForwardProp: (prop: string) => !['fullScreenOnMobile', 'paddingOnMobile'].includes(prop),
})<{
  fullScreenOnMobile?: boolean; paddingOnMobile?: string;
}>(({ fullScreenOnMobile, paddingOnMobile }) => ({
  backgroundColor: '#252A55',
  borderRadius: '16px',
  maxHeight: '95%',
  overflowY: 'auto',
  overflowX: 'hidden',
  position: 'relative',
  '@media (width <= 480px)': {
    borderRadius: '0px',
    minWidth: '100%',
    height: fullScreenOnMobile ? '100vh' : 'auto',
    maxHeight: fullScreenOnMobile ? '100%' : '95%',
    display: fullScreenOnMobile ? 'flex' : 'block',
    ...(paddingOnMobile && {
      maxHeight: '100%',
    }),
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
  width: '100%',
  margin: 'auto 0',
}));

export const StyledModalCloseButton = styled(HypeButton, {
  shouldForwardProp: (prop: string) => !['fullScreenOnMobile', 'withoutBackButton'].includes(prop),
})<{ fullScreenOnMobile?: boolean, withoutBackButton?: boolean }>(({
  fullScreenOnMobile,
  withoutBackButton,
}) => ({
  '@media (width <= 480px)': {
    display: fullScreenOnMobile && !withoutBackButton ? 'none' : 'inline-flex',
  },
  pointerEvents: 'auto',
  position: 'sticky',
  top: '20px',
  zIndex: 1,
  background: 'rgba(77, 84, 146, 0.3)',
}));

export const StyledModalCloseButtonMobile = styled(HypeButton, {
  shouldForwardProp: (prop: string) => !['fullScreenOnMobile', 'withoutBackButton'].includes(prop),
})<{ fullScreenOnMobile?: boolean, withoutBackButton?: boolean }>(({
  fullScreenOnMobile,
  withoutBackButton,
}) => ({
  display: 'none',
  '@media (width <= 480px)': {
    display: fullScreenOnMobile && !withoutBackButton ? 'inline-flex' : 'none',
  },
  position: 'sticky',
  top: '15%',
  zIndex: 1,
  '&:hover': {
    color: '#91FF4D',
  },
  '& path': {
    fill: '#91FF4D',
  },
}));

export const StyledButtonContainer = styled(Box, {
  shouldForwardProp: (prop: string) => !['fullScreenOnMobile', 'withoutBackButton'].includes(prop),
})<{ fullScreenOnMobile?: boolean, withoutBackButton?: boolean }>(({
  fullScreenOnMobile,
  withoutBackButton,
}) => ({
  position: 'absolute',
  right: '20px',
  pointerEvents: 'none',
  '@media (width <= 480px)': {
    left: fullScreenOnMobile && !withoutBackButton ? '20px' : 'unset',
  },
  height: '100%',
}));
