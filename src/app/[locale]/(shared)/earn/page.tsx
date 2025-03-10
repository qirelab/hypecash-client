'use client';
import { Box, CircularProgress, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import HypeLiveAccounts from '@/components/Common/HypeLiveAccounts/HypeLiveAccounts';
import languagesData from '@/store/static/Languages.json';
import HypeLanguageDropdown from '@/components/Common/HypeLanguageDropdown/HypeLanguageDropdown';
import { useAuthStore } from '@/hooks/use-auth-store';
import HeaderTitle from '@/components/HeaderTitle/HeaderTitle';
import FeedbacksBlock from '@/components/FeedbacksBlock/FeedbacksBlock';
import { StyledRaitingContainer } from '@/components/HomePage/IntroBlock/IntroBlock.styles';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import { Signature } from '@/icons';
import SignUpPopup from '@/components/SignUpPopup/SignUpPopup';
import { openModal } from '@/store/slice/modal';
import CategoriesStatisticsBlock from '@/components/CategoriesStatisticsBlock/CategoriesStatisticsBlock';
import categories from '@/store/static/categories.json';
import FeaturedPartnersSection from '@/components/FeaturedPartnersSection/FeaturedPartnersSection';
import images from '@/store/static/FeaturedPartners.json';
import MakeMoneyCards from '@/store/mocks/MakeMoneyData.json';
import MakeMoneyBlock from '@/components/MakeMoneyBlock/MakeMoneyBlock';
import { StyledSubTitle } from '@/components/HeaderTitle/HeaderTitle.styles';
import FAQSection from '@/components/FAQSection/FAQSection';
import FAQ from '@/store/static/FAQ.json';
import HowItWorksData from '@/store/static/HowItWorksEarn.json';
import StartEarningBlock from '@/components/StartEarningBlock/StartEarningBlock';
import useStatistics from '@/hooks/use-statistics';
import { RootState } from '@/store/store';
import FeaturedOffersSection from '@/components/FeaturedSections/FeaturedOffersSection';
import FeaturedSurveysSection from '@/components/FeaturedSections/FeaturedSurveysSection';
import OfferPartnersSection from '@/components/FeaturedSections/OfferPartnersSection';
import SurveysPartnerSection from '@/components/FeaturedSections/SurveysPartnerSection';
import { StyledBackgroundContainer } from './page.styles';

export default function EarnPage() {
  const { fetchReviews } = useStatistics();
  const dispatch = useDispatch();
  const t = useTranslations('');
  const tInroBlock = useTranslations('intro_block');
  const tAuthBlock = useTranslations('auth_block');
  const tFAQ = useTranslations('faq');
  const tHowItWorks = useTranslations('how_it_works_block');
  const tReviewBlock = useTranslations('ReviewBlock');
  const tSiteToMakeMoney = useTranslations('site_to_make_money');
  const { status } = useAuthStore();
  const { reviews } = useSelector((state: RootState) => state.statisticSliceMode);

  useEffect(() => {
    fetchReviews();
  }, []);
  return (
    <Box component="main" display="flex" flexDirection="column" width="100%">
      {status === 'unauthenticated' && <>
        <Box component="section" display="flex" alignItems="center" justifyContent="space-between" gap="10px">
          <HypeLanguageDropdown size="small" langs={languagesData} />
          <HypeLiveAccounts variant="row" />
        </Box>
        <Box
          component="section"
          display="flex"
          flexDirection="column"
          gap="40px"
          alignItems="center"
          marginTop="40px"
          padding="0 40px"
        >
          <HeaderTitle variant="h2" subtitle={t('earn_money.we_have_got')} subtitlePadding="10px">
            {t('earn_money.earn_money')}<br />{t('earn_money.in_the_next')}{' '}
            <span>
              15 {t('minutes')}
            </span>
          </HeaderTitle>
          <Box>
            <Typography variant="subtitle1" color="primary.light" fontWeight={700} textAlign="center">
              {t('intro_block.see_our')} {reviews ? reviews.total : <CircularProgress size={14} />} {t('intro_block.reviews_on')}
            </Typography>
            <StyledRaitingContainer />
          </Box>
          <HypeButton
            variant="contained"
            color="success"
            height="70px"
            width="600px"
            texttransform="uppercase"
            startIcon={<Signature size="20px" />}
            onClick={() => dispatch(openModal({ content: <SignUpPopup />, id: 'signup-popup' }))}
          >
            {t('auth_block.sign_up_now')}
          </HypeButton>
        </Box>
        <Box component="section" marginTop="60px" width="100%" display="flex" justifyContent="center">
          <FeaturedPartnersSection images={images} />
        </Box>
        <Box
          component="section"
          display="flex"
          flexDirection="column"
          gap="40px"
          alignItems="center"
          marginTop="80px"
          padding="0 40px"
        >
          <HeaderTitle
            variant="h2"
            subtitle={
              <>{t('categories.discover_offer')}<br />{t('categories.explore_categories')}</>
            }
            subtitlePadding="10px"
          >
            <span>
              {t('categories.categories')}
            </span>
          </HeaderTitle>
          <CategoriesStatisticsBlock cards={categories} />
        </Box>
        <Box
          component="section"
          display="flex"
          flexDirection="column"
          gap="40px"
          alignItems="center"
          marginTop="80px"
          padding="0 40px"
        >
          <HeaderTitle
            variant="h2"
            color="#91FF4D"
            subtitle={tHowItWorks('you_are_just_three_easy_steps')}
            subtitlePadding="10px"
            maxWidth="850px"
          >
            {tHowItWorks('how_it_works')}
          </HeaderTitle>
          <StartEarningBlock cards={HowItWorksData} />
          <Box display="flex" flexDirection="column" gap="20px">
            <Typography fontWeight={700} fontSize={16} color="#A7B1F4" align="center">
              {tHowItWorks('to_withdraw_your_earned_coins')}
            </Typography>
            <HypeButton
              variant="contained"
              color="success"
              height="70px"
              width="600px"
              texttransform="uppercase"
              startIcon={<Signature size="20px" />}
              onClick={() => dispatch(openModal({ content: <SignUpPopup />, id: 'signup-popup' }))}
            >
              {tAuthBlock('sign_up')}
            </HypeButton>
          </Box>
        </Box>
        <Box
          component="section"
          display="flex"
          justifyContent="center"
          alignItems="center"
          flexDirection="column"
          width="100%"
          margin="75px 0"
          padding="0 40px"
        >
          <HeaderTitle variant="h2" lineHeight="55px">
            {tSiteToMakeMoney('we_are_the_1_site_to_make_money')}{'.'}<br />
            <span>
              {tSiteToMakeMoney('here_is_why')}{':'}
            </span>
          </HeaderTitle>
          <StyledSubTitle maxWidth="455px" lineHeight="22px">
            {tSiteToMakeMoney('where_profitable_opportunity')}
          </StyledSubTitle>
          <MakeMoneyBlock cards={MakeMoneyCards} marginTop="40px" />
        </Box>
        <Box
          component="section"
          display="flex"
          justifyContent="center"
          alignItems="center"
          flexDirection="column"
          width="100%"
          marginBottom="75px"
          padding="0 40px"
          gap="40px"
        >
          <HeaderTitle variant="h2" lineHeight="55px">
            {tReviewBlock('everyones_talking_about')}{' '}
            <span>
              {t('hype_cash')}
            </span>
          </HeaderTitle>
          <FeedbacksBlock />
          <Box display="flex" alignItems="center" justifyContent="center" flexDirection="column" gap="10px">
            <Box display="flex" alignItems="center" gap="10px">
              <Typography variant="subtitle1" color="primary.light" fontWeight={700} textAlign="center">
                {tInroBlock('see_our')} {reviews ? reviews.total : <CircularProgress size={14} />} {tInroBlock('reviews_on')}
              </Typography>
              <StyledRaitingContainer />
            </Box>
            <HypeButton
              variant="contained"
              color="success"
              height="70px"
              width="600px"
              texttransform="uppercase"
              startIcon={<Signature size="20px" />}
              onClick={() => dispatch(openModal({ content: <SignUpPopup />, id: 'signup-popup' }))}
            >
              {tAuthBlock('sign_up_now')}
            </HypeButton>
          </Box>
        </Box>
        <Box
          component="section"
          display="flex"
          flexDirection="column"
          alignItems="center"
          width="100%"
          marginBottom="75px"
          padding="0 40px"
          gap="40px"
        >
          <HeaderTitle variant="h2" lineHeight="55px">
            {tFAQ('frequently')}{' '}
            <span>
              {tFAQ('asked_questions')}
            </span>
          </HeaderTitle>
          <FAQSection data={FAQ} />
        </Box>
      </>
      }
      {status === 'authenticated' &&
        <>
          <StyledBackgroundContainer>
            <FeaturedOffersSection
              width="100%"
              display="flex"
              alignItems="center" />
            <FeaturedSurveysSection
              width="100%"
              display="flex"
              alignItems="center" />
            <OfferPartnersSection
              width="100%"
              display="flex"
              alignItems="center" />
            <SurveysPartnerSection
              width="100%"
              display="flex"
              alignItems="center" />
          </StyledBackgroundContainer>
        </>
      }
    </Box>
  );
}