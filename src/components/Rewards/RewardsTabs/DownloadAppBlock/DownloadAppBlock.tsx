'use client';
import React from 'react';
import { useTranslations } from 'next-intl';
import { QRCodeCanvas } from 'qrcode.react';
import { Typography } from '@mui/material';
import { Link } from '@/i18n/routing';
import {
  StyledBlockContainer, StyledGooglePlayButton,
  StyledGoogleTypography, StyledQRContainer,
} from './DownloadAppBlock.styles';

const DownloadAppBlock: React.FC = () => {
  const t = useTranslations();
  const googlePlayUrl = '#';
  return (
    <StyledBlockContainer>
      <Typography fontWeight={700} fontSize="24px" textAlign="center" color="#FFF">
        {t('upgrade_your_experience')}
      </Typography>
      <Typography fontWeight={700} fontSize="16px" color="#A7B1F4" textAlign="center" marginTop="10px">
        {t('stay_connected_and_never_miss')}
      </Typography>
      <StyledQRContainer>
        <QRCodeCanvas value={googlePlayUrl} size={105} />
      </StyledQRContainer>
      <Link href={googlePlayUrl}>
        <StyledGooglePlayButton>
          <img src="/images/google-play.svg" width="44px" height="44px" />
          <StyledGoogleTypography
            dangerouslySetInnerHTML={{ __html: t.raw('download_on_the_google_play') }} />
        </StyledGooglePlayButton>
      </Link>
    </StyledBlockContainer>
  );
};

export default DownloadAppBlock;
