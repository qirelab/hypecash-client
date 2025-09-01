import React from 'react';
import { getTranslations } from 'next-intl/server';
import { Box, Typography } from '@mui/material';
import HeaderTitle from '@/components/HeaderTitle/HeaderTitle';
import FeedbacksBlock from '@/components/FeedbacksBlock/FeedbacksBlock';
import { StyledRaitingContainer } from '@/components/HomePage/IntroBlock/IntroBlock.styles';
import HypeLiveAccounts from '@/components/Common/HypeLiveAccounts/HypeLiveAccounts';
import languagesData from '@/store/static/Languages.json';
import HypeLanguageDropdown from '@/components/Common/HypeLanguageDropdown/HypeLanguageDropdown';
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
import { FeedBack } from '@/components/FeedbacksBlock/FeedbacksBlock.styles';
import HypeCircularProgress from '@/components/Common/HypeCircularProgress/HypeCircularProgress';
import { SignUpButton } from './EarnComponents/ClientComponents';
import {
  StyledCategoriesSection,
  StyledFAQSection,
  StyledFeaturedPartnersSection,
  StyledHowItWorksSection,
  StyledIntroBlockSection,
  StyledLiveAccountsSection,
  StyledMakeMoneySection,
  StyledRaitingSection,
  StyledReviewsSection,
  StyledSignUpButton, StyledSignUpButtonSection, StyledWrapper,
} from './page.styles';

export interface Reviews {
  total: number;
  data: FeedBack[];
}

const fetchReviews = async () => { //fetch is used because caching on axios does not work
  const res = await fetch(process.env.NEXT_PUBLIC_SERVER + '/reviews?limit=30&offset=0', { next: { revalidate: 3600 } });
  return res.json();
};

export default async function UnauthenticatedEarnPage() {
  const t = await getTranslations('');
  const tFAQ = await getTranslations('faq');
  const tHowItWorks = await getTranslations('how_it_works_block');
  const tReviewBlock = await getTranslations('ReviewBlock');
  const tSiteToMakeMoney = await getTranslations('site_to_make_money');
  const reviews = await fetchReviews();
  return (
    <>
      <StyledLiveAccountsSection component="section">
        {process.env.NEXT_PUBLIC_FEATURE_X_ENABLED === 'true' &&
          <HypeLanguageDropdown size="small" langs={languagesData} />
        }
        <HypeLiveAccounts variant="row" />
      </StyledLiveAccountsSection>
      <StyledIntroBlockSection component="section">
        <StyledWrapper>
          <HeaderTitle variant="h2" subtitle={t('earn_money.we_have_got')} subtitlePadding="10px">
            {t('earn_money.earn_money')}<br />{t('earn_money.in_the_next')}{' '}
            <span>
              15 {t('minutes')}
            </span>
          </HeaderTitle>
          <Box>
            <Typography variant="subtitle1" color="primary.light" fontWeight={700} textAlign="center">
              {t('intro_block.see_our')} {reviews ?
                reviews.total :
                <HypeCircularProgress width="14px" height="14px" />
              } {t('intro_block.reviews_on')}
            </Typography>
            <StyledRaitingContainer />
          </Box>
          <SignUpButton>
            {t('auth_block.sign_up_now')}
          </SignUpButton>
        </StyledWrapper>
      </StyledIntroBlockSection>
      <StyledFeaturedPartnersSection component="section">
        <FeaturedPartnersSection images={images} />
      </StyledFeaturedPartnersSection>
      <StyledCategoriesSection component="section">
        <StyledWrapper>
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
        </StyledWrapper>
      </StyledCategoriesSection>
      <StyledHowItWorksSection component="section">
        <StyledWrapper>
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
          <StyledSignUpButton>
            <Typography fontWeight={700} fontSize={16} color="#A7B1F4" align="center">
              {tHowItWorks('to_withdraw_your_earned_coins')}
            </Typography>
            <SignUpButton>
              {t('auth_block.sign_up')}
            </SignUpButton>
          </StyledSignUpButton>
        </StyledWrapper>
      </StyledHowItWorksSection>
      <StyledMakeMoneySection component="section">
        <StyledWrapper>
          <Box display="flex" flexDirection="column" gap="10px" alignItems="center">
            <HeaderTitle
              variant="h2"
              lineHeight="55px"
            >
              {tSiteToMakeMoney('we_are_the_1_site_to_make_money')}{'.'}<br />
              <span>
                {tSiteToMakeMoney('here_is_why')}{':'}
              </span>
            </HeaderTitle>
            <StyledSubTitle maxWidth="455px" lineHeight="22px">
              {tSiteToMakeMoney('where_profitable_opportunity')}
            </StyledSubTitle>
          </Box>
          <MakeMoneyBlock cards={MakeMoneyCards} />
        </StyledWrapper>
      </StyledMakeMoneySection>
      <StyledReviewsSection component="section">
        <StyledWrapper>
          <HeaderTitle variant="h2" lineHeight="55px">
            {tReviewBlock('everyones_talking_about')}{' '}
            <span>
              {t('hype_cash')}
            </span>
          </HeaderTitle>
          <FeedbacksBlock reviews={reviews} />
          <StyledSignUpButtonSection>
            <StyledRaitingSection>
              <Typography variant="subtitle1" color="primary.light" fontWeight={700} textAlign="center">
                {t('intro_block.see_our')}
                {reviews ? reviews.total : <HypeCircularProgress width="14px" height="14px" />}
                {t('intro_block.reviews_on')}
              </Typography>
              <StyledRaitingContainer />
            </StyledRaitingSection>
            <SignUpButton>
              {t('auth_block.sign_up_now')}
            </SignUpButton>
          </StyledSignUpButtonSection>
        </StyledWrapper>
      </StyledReviewsSection>
      <StyledFAQSection component="section">
        <HeaderTitle variant="h2" lineHeight="55px">
          {tFAQ('frequently')}{' '}
          <span>
            {tFAQ('asked_questions')}
          </span>
        </HeaderTitle>
        <FAQSection data={FAQ} />
      </StyledFAQSection>
    </>
  );
}