'use client';
import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import React from 'react';
import { useDispatch } from 'react-redux';
import HypeLiveAccounts from '@/components/Common/HypeLiveAccounts/HypeLiveAccounts';
import dataAccounts from '@/store/mocks/LiveAccounts.json'; // TODO: The data must be deleted after integration
import languagesData from '@/store/static/Languages.json';
import HypeLanguageDropdown from '@/components/Common/HypeLanguageDropdown/HypeLanguageDropdown';
import { useAuthStore } from '@/hooks/use-auth-store';
import HeaderTitle from '@/components/HeaderTitle/HeaderTitle';
import { StyledRaitingContainer } from '@/components/HomePage/IntroBlock/IntroBlock.styles';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import { Signature } from '@/icons';
import { reviewsCount } from '@/store/static/static.json'; // TODO: The data must be deleted after integration
import SignUpPopup from '@/components/SignUpPopup/SignUpPopup';
import { openModal } from '@/store/slice/modal';
import CategoriesStatisticsBlock from '@/components/CategoriesStatisticsBlock/CategoriesStatisticsBlock';
import categories from '@/store/static/categories.json';

export default function EarnPage() {
  const t = useTranslations();
  const dispatch = useDispatch();
  const { status } = useAuthStore();

  if (status === 'unauthenticated')
    return (
      <Box marginBottom="80px">
        <Box component="section" display="flex" alignItems="center" justifyContent="space-between" gap="10px">
          <HypeLanguageDropdown size="small" langs={languagesData} />
          <HypeLiveAccounts cards={dataAccounts} variant="row" />
        </Box>
        <Box component="main" marginTop="40px">
          <Box component="section" display="flex" flexDirection="column" gap="40px" alignItems="center" marginRight="40px">
            <HeaderTitle variant="h2" subtitle={t('earn_money.we_have_got')} subtitlePadding="10px">
              {t('earn_money.earn_money')}<br />{t('earn_money.in_the_next')}{' '}
              <span>
                15 {t('minutes')}
              </span>
            </HeaderTitle>
            <Box>
              <Typography variant="subtitle1" color="primary.light" fontWeight={700} textAlign="center">
                {t('intro_block.see_our')} {reviewsCount.toLocaleString('en-US')} {t('intro_block.reviews_on')}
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
          <Box component="section" display="flex" flexDirection="column" gap="40px" alignItems="center" margin="80px 40px 0 0">
            <HeaderTitle
              variant="h2"
              subtitle={
                <React.Fragment>{t('categories.discover_offer')}<br />{t('categories.explore_categories')}</React.Fragment>
              }
              subtitlePadding="10px"
            >
              <span>
                {t('categories.categories')}
              </span>
            </HeaderTitle>
            <CategoriesStatisticsBlock cards={categories} />
          </Box>
        </Box>
      </Box>
    );
}