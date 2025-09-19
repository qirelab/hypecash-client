import { getTranslations } from 'next-intl/server';
import { Box, Typography } from '@mui/material';
import languagesData from '@/store/static/Languages.json';
import HeaderTitle from '@/components/HeaderTitle/HeaderTitle';
import AuthBlock from '@/components/Auth/AuthBlock';
import IntroBlock from '@/components/HomePage/IntroBlock/IntroBlock';
import { StyledSubTitle } from '@/components/HeaderTitle/HeaderTitle.styles';
import StartEarningBlock from '@/components/StartEarningBlock/StartEarningBlock';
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
import LiveCashoutsBlock from '@/components/LiveСashoutsBlock/LiveСashoutsBlock';
import ReviewBlock from '@/components/ReviewBlock/ReviewBlock';
import HypeLiveAccounts from '@/components/Common/HypeLiveAccounts/HypeLiveAccounts';
import HypeCircularProgress from '@/components/Common/HypeCircularProgress/HypeCircularProgress';
import { getFormatedEarnings } from '@/utils/serverUtils';
import SteamAuth from './HomePageComponents/SteamAuth';
import {
  AboutHypecashSection, BestWaysEarnSection,
  FAQHelpSection, LiveCashoutSection, MainSubtitleBox, MakeMoneySection,
  StyledAuthSection,
  StatisticBlockSection, StyledAuthContainer, StyledHeaderTitle, StyledLiveAccountsSection, StyledWrapper, WantToEarnSection,
} from './page.styles';
import { SignUpButton } from './HomePageComponents/ClientComponents';
import Cashouts from './HomePageComponents/Cashouts';
import OpenPopup from './HomePageComponents/OpenModal';
import OpenSignInPopup from './HomePageComponents/OpenSignInPopup';

export interface Earning {
  averageTime: number | string;
  averageEarningYesterday: number;
  cashoutsYesterday: number;
  total: number;
}

export const dynamicParams = true;

const fetchOffers = async () => { //fetch is used because caching on axios does not work
  const res = await fetch(process.env.NEXT_PUBLIC_SERVER + '/offers?sort=popular&limit=3&offset=0',
    { next: { revalidate: 3600 } });
  return res.json();
};

const fetchReviews = async () => {
  const res = await fetch(process.env.NEXT_PUBLIC_SERVER + '/reviews?limit=30&offset=0', { next: { revalidate: 3600 } });
  return res.json();
};

const fetchEarning = async () => {
  const res = await fetch(process.env.NEXT_PUBLIC_SERVER + '/earnings', { next: { revalidate: 3600 } });
  return res.json();
};

export default async function HomePage() {
  const reviews = await fetchReviews();
  const offers = await fetchOffers();
  const earnings = await fetchEarning();
  const t = await getTranslations();
  const tPaid = await getTranslations('get_paid_for_testing_apps_block');
  const tWaysToEarn = await getTranslations('ways_to_earn');
  const tReviewBlock = await getTranslations('ReviewBlock');
  const tSiteToMakeMoney = await getTranslations('site_to_make_money');
  const tWantToEarn = await getTranslations('want_to_earn_free_cash');
  const tInroBlock = await getTranslations('intro_block');
  const offerEarning = 15;

  return (
    <Box component="main" display="flex" flexDirection="column" width="100%">
      <SteamAuth />
      <Cashouts />
      <OpenPopup />
      <OpenSignInPopup />
      <StyledLiveAccountsSection component="section">
        {process.env.NEXT_PUBLIC_FEATURE_X_ENABLED === 'true' &&
          <HypeLanguageDropdown size="small" langs={languagesData} />
        }
        <HypeLiveAccounts variant="row" disableFetch={true} />
      </StyledLiveAccountsSection>
      <StyledAuthSection component="section">
        <StyledWrapper gap="91px">
          <Box>
            <StyledHeaderTitle variant="h1">
              <span>
                {tPaid('title.get_paid')}
              </span>{' '}
              {tPaid('title.for_testing')}
            </StyledHeaderTitle>
            <MainSubtitleBox>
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
                    {offers ? offers.meta.total : <HypeCircularProgress width="14px" height="14px" />}
                  </Typography>{' '}
                  {tPaid('title.available_offers_now')}
                </StyledSubTitle>
              </Box>
            </MainSubtitleBox>
          </Box>
          <StyledAuthContainer>
            <AuthBlock />
            <IntroBlock offers={offers} reviews={reviews} />
          </StyledAuthContainer>
        </StyledWrapper>
      </StyledAuthSection>
      <StatisticBlockSection component="section">
        <StyledWrapper>
          {earnings ? <StatisticsBlock cards={getFormatedEarnings(earnings)} /> :
            <Box display="flex" alignItems="center" justifyContent="center" width="100%" height="100%">
              <HypeCircularProgress width="50px" height="50px" />
            </Box>
          }
        </StyledWrapper>
      </StatisticBlockSection>
      <WantToEarnSection component="section">
        <StyledWrapper>
          <HeaderTitle variant="h2">
            {tWantToEarn('want_to_earn')}<br />
            <span>
              {tWantToEarn('here_how')}
            </span>
          </HeaderTitle>
          <StartEarningBlock cards={StartEarning} />
          <SignUpButton>
            {t('start_earning')}
          </SignUpButton>
          <Box>
            <Typography variant="subtitle1" color="primary.light" fontWeight={700} textAlign="center">
              {tInroBlock('see_our')} {reviews ?
                reviews.total :
                <HypeCircularProgress width="14px" height="14px" />
              } {tInroBlock('reviews_on')}
            </Typography>
            <StyledRaitingContainer />
          </Box>
        </StyledWrapper>
      </WantToEarnSection>
      <Box component="section" width="100%" marginTop="80px">
        <RecommendedBlock />
      </Box>
      <BestWaysEarnSection component="section">
        <StyledWrapper gap="38px">
          <HeaderTitle variant="h1">
            {tWaysToEarn('best')}
            <span>{' '}
              {tWaysToEarn('ways_to_earn')}
            </span>
          </HeaderTitle>
          <StatisticsBlock typographyWidth="300px" cards={WaysToEarn} />
        </StyledWrapper>
      </BestWaysEarnSection>
      <MakeMoneySection component="section">
        <StyledWrapper gap="38px">
          <HeaderTitle variant="h1">
            {tSiteToMakeMoney('we_are_the_1_site_to_make_money')}
            <span>
              <br />
              {tSiteToMakeMoney('here_is_why')}
            </span>
          </HeaderTitle>
          <StatisticsBlock typographyWidth="300px" cards={ReasonsToMakeMoney} />
        </StyledWrapper>
      </MakeMoneySection>
      <Box component="section" marginTop="80px" width="100%">
        <CashoutsViaBlock icons={CashoutsVia} />
      </Box>
      <AboutHypecashSection component="section">
        <StyledWrapper gap="38px">
          <HeaderTitle variant="h1">
            {tReviewBlock('everyones_talking_about')}{' '}
            <span>
              {t('hype_cash')}
            </span>
          </HeaderTitle>
          <ReviewBlock reviews={reviews} maxWidth="1105px" />
        </StyledWrapper>
      </AboutHypecashSection>
      <LiveCashoutSection component="section">
        <StyledWrapper>
          <LiveCashoutsBlock earning={earnings} disableFetch={true} />
        </StyledWrapper>
      </LiveCashoutSection>
      <FAQHelpSection component="section">
        <StyledWrapper>
          <FAQSection data={FAQ} />
        </StyledWrapper>
      </FAQHelpSection>
    </Box>
  );
}