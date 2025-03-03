'use client';
import { useTranslations } from 'next-intl';
import { useSelector } from 'react-redux';
import { Box, CircularProgress, Typography } from '@mui/material';
import { useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import languagesData from '@/store/static/Languages.json';
import HeaderTitle from '@/components/HeaderTitle/HeaderTitle';
import AuthBlock from '@/components/Auth/AuthBlock';
import IntroBlock from '@/components/HomePage/IntroBlock/IntroBlock';
import { StyledSubTitle } from '@/components/HeaderTitle/HeaderTitle.styles';
import StartEarningBlock from '@/components/StartEarningBlock/StartEarningBlock';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import { RocketLaunch } from '@/icons';
import { StyledRaitingContainer } from '@/components/HomePage/IntroBlock/IntroBlock.styles';
import StatisticsBlock from '@/components/StatisticsBlock/StatisticsBlock';
import WaysToEarn from '@/store/static/WaysToEarn.json';
import StartEarning from '@/store/static/StartEarning.json';
import ReasonsToMakeMoney from '@/store/static/ReasonsToMakeMoney.json';
import FAQ from '@/store/static/FAQ.json';
import CashoutsVia from '@/store/static/CashoutsVia.json';
import RecommendedBlock from '@/components/RecommendedBlock/RecommendedBlock';
import FAQSection from '@/components/FAQSection/FAQSection';
import HypeLanguageDropdown from '@/components/Common/HypeLanguageDropdown/HypeLanguageDropdown';
import CashoutsViaBlock from '@/components/CashoutsViaBlock/CashoutsViaBlock';
import LiveСashoutsBlock from '@/components/LiveСashoutsBlock/LiveСashoutsBlock';
import ReviewBlock from '@/components/ReviewBlock/ReviewBlock';
import HypeLiveAccounts from '@/components/Common/HypeLiveAccounts/HypeLiveAccounts';
import dataAccounts from '@/store/mocks/LiveAccounts.json'; // TODO: The data must be deleted after integration
import { useAuthLogic } from '@/components/Auth/useAuthLogic';
import { RootState } from '@/store/store';
import useStatistics from '@/hooks/use-statistics';
import { showSnackbar } from '../HypeSnackbarProvider';

export default function HomePage() {
  const searchParams = useSearchParams();
  const { fetchOffers, fetchReviews, fetchEarning, updatedStatisticCards } = useStatistics();
  const token = searchParams.get('token');
  const t = useTranslations();
  const tPaid = useTranslations('get_paid_for_testing_apps_block');
  const tWaysToEarn = useTranslations('ways_to_earn');
  const tReviewBlock = useTranslations('ReviewBlock');
  const tSiteToMakeMoney = useTranslations('site_to_make_money');
  const tWantToEarn = useTranslations('want_to_earn_free_cash');
  const tInroBlock = useTranslations('intro_block');
  const offerEarning = 15; // TODO: The data must be deleted after integration
  const { offers, reviews } = useSelector((state: RootState) => state.statisticSliceMode);
  const {
    handleSignInWithSteam,
  } = useAuthLogic();

  const handleToken = async () => {
    if (!token) return;
    try {
      await handleSignInWithSteam(token);
    } catch {
      showSnackbar(t('authentication_failed'), 'error');
    }
  };

  useEffect(() => {
    handleToken();
  }, [token]);

  useEffect(() => {
    fetchReviews();
    fetchOffers();
    fetchEarning();
  }, []);

  return (
    <Box component="main" display="flex" flexDirection="column" gap="40px" marginBottom="80px">
      <Box component="section" display="flex" alignItems="center" justifyContent="space-between" gap="10px" padding="20px 0">
        <HypeLanguageDropdown size="small" langs={languagesData} />
        <HypeLiveAccounts cards={dataAccounts} variant="row" />
      </Box>
      <Box display="flex" gap="80px" flexDirection="column">
        <Box component="section" display="flex" flexDirection="column" gap="91px" marginRight="40px">
          <Box>
            <HeaderTitle variant="h1">
              <span>
                {tPaid('title.get_paid')}
              </span>{' '}
              {tPaid('title.for_testing')}
            </HeaderTitle>
            <Box display="flex" gap="20px" justifyContent="center" alignItems="center" marginTop="20px">
              <StyledSubTitle>
                {tPaid('title.earn_up_to')}{' '}
                <Typography component="span" variant="inherit" color="white">
                  ${offerEarning.toFixed(2)}
                </Typography>{' '}
                {tPaid('title.per_offer')}
              </StyledSubTitle>
              <Box display="flex" flexDirection="row" alignItems="center" gap="8px">
                <Box borderRadius="50%" width="6px" height="6px" sx={{ backgroundColor: 'success.main' }} />
                <StyledSubTitle>
                  <Typography component="span" variant="inherit" color="white">
                    {offers ? offers.meta.total : <CircularProgress size={14} />}
                  </Typography>{' '}
                  {tPaid('title.available_offers_now')}
                </StyledSubTitle>
              </Box>
            </Box>
          </Box>
          <Box display="flex" flexDirection="row" justifyContent="center" gap="88px">
            <AuthBlock />
            <IntroBlock />
          </Box>
        </Box>
        <Box component="section" display="flex" marginRight="40px">
          {updatedStatisticCards ? <StatisticsBlock cards={updatedStatisticCards} /> :
            <Box display="flex" alignItems="center" justifyContent="center" width="100%" height="100%">
              <CircularProgress />
            </Box>
          }
        </Box>
        <Box component="section" display="flex" flexDirection="column" gap="40px" alignItems="center" marginRight="40px">
          <HeaderTitle variant="h2">
            {tWantToEarn('want_to_earn')}<br />
            <span>
              {tWantToEarn('here_how')}
            </span>
          </HeaderTitle>
          <StartEarningBlock cards={StartEarning} />
          <HypeButton
            variant="contained"
            color="success"
            height="70px"
            width="600px"
            texttransform="uppercase"
            startIcon={<RocketLaunch size="20px" />}
          >
            {t('start_earning')}
          </HypeButton>
          <Box>
            <Typography variant="subtitle1" color="primary.light" fontWeight={700} textAlign="center">
              {tInroBlock('see_our')} {reviews ? reviews.total : <CircularProgress size={14} />} {tInroBlock('reviews_on')}
            </Typography>
            <StyledRaitingContainer />
          </Box>
        </Box>
        <Box component="section">
          <RecommendedBlock />
        </Box>
        <Box
          paddingRight="40px"
          component="section"
          display="flex"
          flexDirection="column"
          justifyContent="center"
          alignItems="center"
          gap="38px">
          <HeaderTitle variant="h1">
            {tReviewBlock('everyones_talking_about')}{' '}
            <span>
              {t('hype_cash')}
            </span>
          </HeaderTitle>
          <ReviewBlock maxWidth="1105px" />
        </Box>
        <Box component="section" display="flex" flexDirection="column" justifyContent="center" gap="38px" marginRight="40px">
          <HeaderTitle variant="h1">
            {tWaysToEarn('best')}
            <span>{' '}
              {tWaysToEarn('ways_to_earn')}
            </span>
          </HeaderTitle>
          <StatisticsBlock typographyWidth="300px" cards={WaysToEarn} />
        </Box>
        <Box component="section" display="flex" flexDirection="column" justifyContent="center" gap="38px" marginRight="40px">
          <HeaderTitle variant="h1">
            {tSiteToMakeMoney('we_are_the_1_site_to_make_money')}
            <span>
              <br />
              {tSiteToMakeMoney('here_is_why')}
            </span>
          </HeaderTitle>
          <StatisticsBlock typographyWidth="300px" cards={ReasonsToMakeMoney} />
        </Box>
        <Box component="section">
          <CashoutsViaBlock icons={CashoutsVia} />
        </Box>
      </Box>
      <Box display="flex" flexDirection="column" gap="80px" marginRight="40px" marginTop="40px" alignItems="center">
        <Box component="section">
          <LiveСashoutsBlock />
        </Box>
        <Box component="section">
          <FAQSection data={FAQ} />
        </Box>
      </Box>
    </Box>
  );
}