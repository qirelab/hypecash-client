'use client';

import React from 'react';
import { Box, Typography } from '@mui/material';
import { useDispatch } from 'react-redux';
import { useTranslations } from 'next-intl';
import { ArrowSquareOut, AndroidLogo, AppleLogo, Desktop, Offer as OfferIcon } from '@/icons';
import { openModal } from '@/store/slice/modal';
import OfferDetailsPopup from '@/components/Offers/OfferDetailsPopup/OfferDetailsPopup';
import {
  EarningDetailsProps,
  StyledButton,
  StyledContainer,
  StyledRow,
  StyledLine,
  StyledContent,
} from './EarningDetailsPopup.styles';

const EarningDetailsPopup: React.FC<EarningDetailsProps> = ({
  id,
  name,
  reward,
  rewardRaw,
  rewardStatus,
  rewardStatusColor = '#91FF4D',
  withdrawalStatusColor = '#91FF4D',
  withdrawalStatus,
  partner,
  from,
  date,
  isAndroid,
  isDesktop,
  isIos,
  supportUrl,
  showStatus = false,
  showSupport = false,
  showCTA = false,
  emailAddress,
  transactionId,
}) => {
  const dispatch = useDispatch();
  const t = useTranslations();

  const handleOpenOfferDetails = async () => {
    dispatch(openModal({
      content: <OfferDetailsPopup
        id={id}
        hiddenDetails={false}
      />,
      id: 'offer-details-popup',
      fullScreenOnMobile: true,
      withoutBackButton: true,
    }));
  };

  return (
    <StyledContainer>
      <StyledContent>
        <Box>
          <StyledLine>
            <StyledRow>
              <Typography variant="subtitle1" fontWeight={700}>{name}</Typography>
            </StyledRow>
          </StyledLine>
          <StyledLine>
            <Typography variant="subtitle1" fontWeight={700}>{t('reward')}</Typography>
            <Typography fontWeight={700} fontSize={14}>${reward ? (reward / 1000).toFixed(2) : rewardRaw}</Typography>
          </StyledLine>
          {emailAddress && (
            <StyledLine>
              <Typography variant="subtitle1" fontWeight={700} textTransform="capitalize">{`Email/${t('address')}`}</Typography>
              <Typography fontWeight={700} fontSize={14}>{emailAddress}</Typography>
            </StyledLine>
          )}
          {transactionId && (
            <StyledLine>
              <Typography variant="subtitle1" fontWeight={700}>{t('transaction_id')}</Typography>
              <Typography fontWeight={700} fontSize={14}>{transactionId}</Typography>
            </StyledLine>
          )}
          {(isAndroid || isIos || isDesktop) && (
            <StyledLine>
              <Typography variant="subtitle1" fontWeight={700}>{t('earnings_progress.device')}</Typography>
              <Box display="flex" alignItems="center" gap="10px">
                {isAndroid && <AndroidLogo size="20px" fill="white" />}
                {isIos && <AppleLogo size="20px" fill="white" />}
                {isDesktop && <Desktop size="20px" fill="white" />}
              </Box>
            </StyledLine>
          )}
          {showStatus && (
            <StyledLine>
              <Typography variant="subtitle1" fontWeight={700}>{t('reward_status')}</Typography>
              <Typography color={rewardStatusColor} fontWeight={700} fontSize={14}>{rewardStatus}</Typography>
            </StyledLine>
          )}
          {partner && (
            <StyledLine>
              <Typography variant="subtitle1" fontWeight={700}>{t('offer_partner')}</Typography>
              <Box display="flex" alignItems="center" gap="10px">
                <OfferIcon />
                <Typography fontWeight={700}>{partner}</Typography>
              </Box>
            </StyledLine>
          )}
          {from && (
            <StyledLine>
              <Typography variant="subtitle1" fontWeight={700}>{t('reward_from')}</Typography>
              <Box display="flex" alignItems="center" gap="10px">
                <Typography fontWeight={700}>{from}</Typography>
              </Box>
            </StyledLine>
          )}
          {date && (
            <StyledLine>
              <Typography variant="subtitle1" fontWeight={700}>{t('date')}</Typography>
              <Typography fontSize={14} fontWeight={700}>{date}</Typography>
            </StyledLine>
          )}
          {showSupport && (
            <StyledLine>
              <Typography variant="subtitle1" fontWeight={700}>{t('earnings_progress.support')}</Typography>
              <Box>
                {supportUrl && (
                  <a href={supportUrl} target="_blank" rel="noreferrer">
                    <ArrowSquareOut fill="#91FF4D" size={24} />
                  </a>
                )}
              </Box>
            </StyledLine>
          )}
          {withdrawalStatus && (
            <StyledLine>
              <Typography variant="subtitle1" fontWeight={700}>{t('status')}</Typography>
              <Typography color={withdrawalStatusColor} fontWeight={700} fontSize={14}>{withdrawalStatus}</Typography>
            </StyledLine>
          )}
        </Box>
        {showCTA && (
          <StyledButton variant="contained" color="success" onClick={handleOpenOfferDetails}>
            {t('earnings_progress.view_offer')}
          </StyledButton>
        )}
      </StyledContent>
    </StyledContainer>
  );
};

export default EarningDetailsPopup;
