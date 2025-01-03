'use client';
import { useTranslations } from 'next-intl';
import { Box, Typography } from '@mui/material';
import HeaderTitle from '@/components/HeaderTitle/HeaderTitle';
import AuthBlock from '@/components/Auth/AuthBlock';
import IntroBlock from '@/components/HomePage/IntroBlock/IntroBlock';
import { StyledSubTitle } from '@/components/HeaderTitle/HeaderTitle.styles';
import StartEarningCard, { } from '@/components/StartEarningBlock/StartEarningCard/StartEarningCard'
import StartEarningBlock from '@/components/StartEarningBlock/StartEarningBlock';
import { startEarningData } from '@/components/StartEarningBlock/StartEarningMass';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import { RocketLaunch } from '@/icons';
import { StyledRaitingContainer } from '@/components/HomePage/IntroBlock/IntroBlock.styles';

export default function HomePage() {
  const t = useTranslations('HomePage');
  const offersCount = 190;
  const offerEarning = 15;
  const reviewsCount = 82235;
  return (
    <Box display="flex" gap="80px" flexDirection="column" marginRight="40px" marginBottom="80px">
      <Box>
        <HeaderTitle variant="h1">
          <span>
            {t('title.get_paid')}
          </span>{' '}
          {t('title.for_testing')}
        </HeaderTitle>
        <Box display="flex" gap="20px" justifyContent="center" alignItems="center" marginTop="20px">
          <StyledSubTitle>
            {t('title.earn_up_to')}{' '}
            <Typography component="span" variant="inherit" color="white">
              ${offerEarning.toFixed(2)}
            </Typography>{' '}
            {t('title.per_offer')}
          </StyledSubTitle>
          <Box display="flex" flexDirection="row" alignItems="center" gap="8px" >
            <Box borderRadius="50%" width="6px" height="6px" sx={{ backgroundColor: 'success.main' }} />
            <StyledSubTitle>
              <Typography component="span" variant="inherit" color="white">
                {offersCount}
              </Typography>{' '}
              {t('title.available_offers_now')}
            </StyledSubTitle>
          </Box>
        </Box>
      </Box>
      <Box display="flex" flexDirection="row" justifyContent="center" gap="88px">
        <AuthBlock />
        <IntroBlock />
      </Box>
      <Box display='flex' flexDirection='column' gap='40px' alignItems='center'>
        <HeaderTitle variant="h2">
          {t('want_to_earn')}<br />
          <span>
            {t('here_how')}
          </span>
        </HeaderTitle>
        <StartEarningBlock cards={startEarningData} />
        <HypeButton
          variant='contained'
          color='success'
          height='70px'
          width='600px'
          texttransform='uppercase'
          startIcon={<RocketLaunch size='20px' />}>
          {t('start_earning')}
        </HypeButton>
        <Box>
          <Typography variant="subtitle1" color="primary.light" fontWeight={700} textAlign='center'>
            {t('see_our')} {reviewsCount.toLocaleString('en-US')} {t('reviews_on')}
          </Typography>
          <StyledRaitingContainer />
        </Box>
      </Box>
    </Box>
  );
}