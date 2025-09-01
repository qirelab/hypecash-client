'use client';

import { Box, Typography } from '@mui/material';
import { QRCodeCanvas } from 'qrcode.react';
import { useDispatch } from 'react-redux';
import { useTranslations } from 'next-intl';
import { CaretLeft, MoneyFlat } from '@/icons';
import Icon from '@/components/Common/Icon/Icon';
import { closeModal } from '@/store/slice/modal';
import { useSession } from '@/hooks/use-session';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import { useDeviceDetect } from '@/hooks/use-device-detect';
import HypeCircularProgress from '@/components/Common/HypeCircularProgress/HypeCircularProgress';
import {
  QROfferPopupProps,
  StyledBackButtonPopup,
  StyledBackgroundContainerPopup,
  StyledContainer,
  StyledDeviceBoxPopup,
  StyledMoneyContainerPopup,
  StyledOfferContainer,
  StyledOfferImagePopup,
  StyledQRContainerPopup,
  StyledTitlePopup,
} from './QROfferPopup.styles';

const QROfferPopup: React.FC<QROfferPopupProps> = ({
  isDesktop = false,
  isAndroid = false,
  isIos = false,
  id,
  name,
  image,
  price,
  description,
}) => {
  const availableDevices = [
    { available: isAndroid, icon: 'AndroidLogo' },
    { available: isIos, icon: 'AppleLogo' },
    { available: isDesktop, icon: 'Desktop' },
  ].filter(device => device.available);
  const {
    isAndroid: isDeviceAndroid, isIOS: isDeviceIOS,
    isDesktop: isDeviceDesktop,
  } = useDeviceDetect();
  const dispatch = useDispatch();
  const t = useTranslations();
  const { user } = useSession();
  const apiUrl = `${process.env.NEXT_PUBLIC_SERVER}/offers/${id}/redirect/users/${user?.uid}`;
  const showOpenButton =
    (isDeviceDesktop && isDesktop) ||
    (isDeviceAndroid && isAndroid) ||
    (isDeviceIOS && isIos);

  const handleCloseModal = async () => {
    dispatch(closeModal('qr-offer'));
  };

  const handleOpenOffer = () => {
    window.open(apiUrl, '_blank', 'noopener,noreferrer');
  };

  if (!user) {
    return (
      <StyledContainer>
        <Box display="flex" justifyContent="center" alignItems="center" width="100%" height="100%">
          <HypeCircularProgress width="50px" height="50px" />
        </Box>
      </StyledContainer>
    );
  }

  return (
    <StyledContainer>
      <Box
        display="flex"
        width="100%"
        justifyContent="left"
        alignItems="center"
      >
        <StyledBackButtonPopup
          variant="contained"
          color="secondary"
          startIcon={<CaretLeft fill="#A7B1F4" width="8px" height="14px" />}
          onClick={handleCloseModal}
        >
          {t('go_back')}
        </StyledBackButtonPopup>
      </Box>
      <StyledBackgroundContainerPopup>
        <StyledTitlePopup component="h1">
          {t('qr_offer.scan_the_qr_code')}
        </StyledTitlePopup>
        {user &&
          <StyledQRContainerPopup>
            <QRCodeCanvas value={apiUrl} size={105} />
          </StyledQRContainerPopup>
        }
        <Typography
          component="p"
          fontWeight={700}
          fontSize={16}
          textAlign="center"
          lineHeight="10px"
        >
          {t('qr_offer.available_devices')}
        </Typography>
        <Box
          width="100%"
          display="flex"
          justifyContent="center"
          alignItems="center"
          gap="5px"
        >
          {availableDevices.map((device, index) => (
            <StyledDeviceBoxPopup key={index}>
              <Icon name={device.icon} size="24px" fill="#FFFFFF" />
            </StyledDeviceBoxPopup>
          ))}
        </Box>
        {showOpenButton &&
          <HypeButton
            variant="contained"
            color="secondary"
            height="40px"
            width="170px"
            onClick={handleOpenOffer}>
            {t('open_on_your_device')}
          </HypeButton>
        }
      </StyledBackgroundContainerPopup>
      <StyledOfferContainer>
        <StyledOfferImagePopup backgroundimage={image} />
        <Box
          display="flex"
          flexDirection="column"
          justifyContent="center"
          alignItems="left"
          flexGrow={1}
          minWidth={0}
          padding="0 10px"
        >
          <Typography
            component="p"
            fontSize={16}
            fontWeight={700}
          >
            {name}
          </Typography>
          <Typography
            component="p"
            fontSize={14}
            fontWeight={400}
            color="#A7B1F4"
            overflow="hidden"
            whiteSpace="nowrap"
            textOverflow="ellipsis"
          >
            {description}
          </Typography>
        </Box>
        <StyledMoneyContainerPopup>
          <MoneyFlat fill="#91FF4D" size="20px" />
          <Typography
            fontWeight={700}
            fontSize={16}
          >
            ${price / 1000}
          </Typography>
        </StyledMoneyContainerPopup>
      </StyledOfferContainer>
    </StyledContainer>
  );
};

export default QROfferPopup;