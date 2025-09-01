import { Box, styled, Typography, TypographyProps } from '@mui/material';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import { HypeButtonProps } from '@/components/Common/HypeButton/HypeButton.styles';

export const StyledBackButtonPopup = styled(HypeButton)<HypeButtonProps>(() => ({
  width: '100px',
  height: '32px',
  fontWeight: '500',
  fontSize: '14px',
  color: '#A7B1F4',
  gap: '15px',
}));

export const StyledBackgroundContainerPopup = styled(Box)(() => ({
  width: '100%',
  height: '100%',
  maxWidth: '480px',
  backgroundImage: 'url(/images/offer-background.png)',
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  borderRadius: '8px',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  gap: '25px',
  padding: '20px 10px',
  '@media (width <= 1024px)': {
    maxHeight: '100%',
  },
}));

export const StyledQRContainerPopup = styled(Box)(() => ({
  width: '125px',
  height: '125px',
  background: '#FFFFFF',
  borderRadius: '8px',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
}));

export const StyledDeviceBoxPopup = styled(Box)(() => ({
  width: '44px',
  height: '44px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '50%',
  background: 'rgba(77, 84, 146, 0.3)',
}));

export const StyledOfferImagePopup = styled(Box)<{ backgroundimage: string }>(({ backgroundimage }) => ({
  minWidth: '60px',
  width: '60px',
  height: '60px',
  borderRadius: '8px',
  backgroundImage: `url(${backgroundimage})`,
  backgroundSize: 'cover',
}));

export const StyledMoneyContainerPopup = styled(Box)(() => ({
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  justifyContent: 'center',
  padding: '8px 10px',
  height: '60px',
  background: 'rgba(77, 84, 146, 0.3)',
  borderRadius: '8px',
}));

export const StyledContainer = styled(Box)(() => ({
  width: '520px',
  display: 'flex',
  alignItems: 'center',
  flexDirection: 'column',
  padding: '20px',
  gap: '20px',
  '@media (width <= 1024px)': {
    width: '375px',
    padding: '20px 16px',
  },
  '@media (width <= 480px)': {
    width: '100%',
    height: '100%',
  },
}));

export const StyledTitlePopup = styled(Typography)<TypographyProps>({
  textTransform: 'uppercase',
  fontWeight: 700,
  fontSize: 20,
  textAlign: 'center',
  lineHeight: '10px',
  '@media (width <= 1024px)': {
    lineHeight: 'unset',
  },
});

export const StyledOfferContainer = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  width: '100%',
  '@media (width <= 1024px)': {
    display: 'none',
  },
});

export interface QROfferPopupProps {
  id: string;
  isAndroid?: boolean;
  isIos?: boolean;
  isDesktop?: boolean;
  gameUrl: string;
  name: string;
  image: string;
  price: number;
  description: string;
}