import React from 'react';
import { Box, BoxProps, Typography } from '@mui/material';
import { useDispatch } from 'react-redux';
import { closeModal } from '@/store/slice/modal';
import { useRouter } from '@/i18n/routing';
import HypeButton from '../Common/HypeButton/HypeButton';
import { StyledArrowSquareOut, StyledIframe } from './OfferPartnerPopup.styles';

export interface OfferPartnerPopupProps extends BoxProps {
  title: string;
  partnerUrl: string;
  linkHref: string;
}

const OfferPartnerPopup: React.FC<OfferPartnerPopupProps> = (
  {
    title,
    partnerUrl,
    linkHref,
    ...props
  }) => {
  const dispatch = useDispatch();
  const router = useRouter();
  const handleClick = () => {
    dispatch(closeModal('offer-partner'));
    router.push(linkHref);
  };

  return (
    <Box width="520px" maxWidth="100%" height="510px" display="flex" flexDirection="column" {...props}>
      <Box width="100%" height="70px" display="flex" alignItems="center" padding="15px" gap="8px">
        <Typography fontWeight={900} fontSize={20} textTransform="uppercase">
          {title}
        </Typography>
        <HypeButton onClick={handleClick} startIcon={<StyledArrowSquareOut size="20px" fill="#A7B1F4" />} />
      </Box>
      <StyledIframe src={partnerUrl} />
    </Box>
  );
};

export default OfferPartnerPopup;
