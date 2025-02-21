'use client';
import { Box, Typography } from '@mui/material';
import { useDispatch } from 'react-redux';
import { useTranslations } from 'next-intl';
import HowItWorksData from '@/store/static/HowItWorks.json';
import { useAuthStore } from '@/hooks/use-auth-store';
import HeaderTitle from '@/components/HeaderTitle/HeaderTitle';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import { Signature } from '@/icons';
import WithdrawData from '@/store/static/Withdraw.json';
import SignUpPopup from '@/components/SignUpPopup/SignUpPopup';
import { openModal } from '@/store/slice/modal';
import { StyledSubTitle } from '@/components/HeaderTitle/HeaderTitle.styles';
import StartEarningBlock from '@/components/StartEarningBlock/StartEarningBlock';
import HypeLanguageDropdown from '@/components/Common/HypeLanguageDropdown/HypeLanguageDropdown';
import HypeLiveAccounts from '@/components/Common/HypeLiveAccounts/HypeLiveAccounts';
import dataAccounts from '@/store/mocks/LiveAccounts.json'; // TODO: The data must be deleted after integration
import languagesData from '@/store/static/Languages.json';
import { StyledRaitingContainer } from '@/components/HomePage/IntroBlock/IntroBlock.styles';
import WithdrawSection from '@/components/WithdrawSection/WithdrawSection';
import { StyledBackgroundCashout } from '@/components/WithdrawSection/WithdrawBlock/WithdrawCard/WithdrawCard.styles';

export default function CashoutPage() {
  const reviewsCount = 82235; //TODO: The data is temporarily mocked
  const tHowItWorks = useTranslations('how_it_works_block');
  const { status } = useAuthStore();
  const dispatch = useDispatch();
  const tAuthBlock = useTranslations('auth_block');
  const t = useTranslations('');
  if (status === 'unauthenticated')
    return (
      <Box component="main" display="flex" flexDirection="column" width="100%">
        <Box component="section" display="flex" alignItems="center" justifyContent="space-between" gap="10px">
          <HypeLanguageDropdown size="small" langs={languagesData} />
          <HypeLiveAccounts cards={dataAccounts} variant="row" />
        </Box>
        <Box
          component="section"
          display="flex"
          flexDirection="column"
          gap="40px"
          alignItems="center"
          margin="60px 0 80px 0"
          padding="0 40px"
        >
          <HeaderTitle
            maxWidth="882px"
            variant="h2"
            subtitle={t('cashout_earnings.use_your_earned_coins')}
            subtitlePadding="10px">
            {t('cashout_earnings.sign_up_and_cashout')}<br />
            <span>
              {t('cashout_earnings.your_earnings')}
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
        <StyledBackgroundCashout>
          {WithdrawData.map(({ title, icon, cards }, index) => (
            <WithdrawSection
              key={index}
              marginBottom="40px"
              padding="0 40px"
              gap="20px"
              title={title}
              icon={icon}
              cards={cards}
            />
          ))}
          <Box
            component="section"
            display="flex"
            justifyContent="center"
            alignItems="center"
            flexDirection="column"
            width="100%"
            margin="40px 0 80px 0"
            padding="0 40px"
          >
            <HeaderTitle variant="h2" color="#91FF4D">
              {tHowItWorks('how_it_works')}
            </HeaderTitle>
            <StyledSubTitle marginTop="10px" color="#A7B1F4" maxWidth="840px" lineHeight="22px">
              {tHowItWorks('you_are_just_three_easy_steps')}
            </StyledSubTitle>
            <StartEarningBlock margin="35px 0" cards={HowItWorksData} />
            <Typography fontWeight={700} fontSize={16} color="#A7B1F4" marginBottom="20px">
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
        </StyledBackgroundCashout>
      </Box>
    );
}