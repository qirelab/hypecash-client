'use client';

import { Box, Typography } from '@mui/material';
import { QRCodeCanvas } from 'qrcode.react';
import { useDispatch } from 'react-redux';
import { useTranslations } from 'next-intl';
import { CaretLeft, MoneyFlat } from '@/icons';
import Icon from '@/components/Common/Icon/Icon';
import { closeModal } from '@/store/slice/modal';
import { useSession } from '@/hooks/use-session';
import {
  QROfferPopupProps,
  StyledBackButtonPopup,
  StyledBackgroundContainerPopup,
  StyledDeviceBoxPopup,
  StyledMoneyContainerPopup,
  StyledOfferImagePopup,
  StyledQRContainerPopup,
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
  const dispatch = useDispatch();
  const t = useTranslations();
  const { user } = useSession();
  const apiUrl = `${process.env.NEXT_PUBLIC_SERVER}/offers`;

  const handleCloseModal = async () => {
    dispatch(closeModal('qr-offer'));
  };

  return (
    <Box
      width="520px"
      height="491px"
      display="flex"
      alignItems="center"
      flexDirection="column"
      padding="20px"
      gap="20px"
    >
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
        <Typography
          component="h1"
          textTransform="uppercase"
          fontWeight={700}
          fontSize={20}
          textAlign="center"
          lineHeight="10px"
        >
          {t('qr_offer.scan_the_qr_code')}
        </Typography>
        {user &&
          <StyledQRContainerPopup>
            <QRCodeCanvas value={`${apiUrl}/${id}/redirect/users/${user.uid}`} size={105} />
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
      </StyledBackgroundContainerPopup>
      <Box
        display="flex"
        alignItems="center"
        justifyContent="space-between"
        width="100%"
      >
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
      </Box>
    </Box>
  );
};

export default QROfferPopup;