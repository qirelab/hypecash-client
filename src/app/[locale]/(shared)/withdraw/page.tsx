'use client';
//TODO: Replace path with paypal or others
import { Box, Typography } from '@mui/material';
import { useDispatch } from 'react-redux';
import { useTranslations } from 'next-intl';
import { useAuthStore } from '@/hooks/use-auth-store';
import HeaderTitle from '@/components/HeaderTitle/HeaderTitle';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import { Signature } from '@/icons';
import SignUpPopup from '@/components/SignUpPopup/SignUpPopup';
import { openModal } from '@/store/slice/modal';
import AvailableWaysBlock from '@/components/AvailableWaysBlock/AvailableWaysBlock';
import DefaultCardsData from '@/store/static/AvailableWays/DefaultCards.json';
import DescriptionCards from '@/store/static/AvailableWays/DescriptionCards.json';
import SkinsCards from '@/store/static/AvailableWays/SkinsCard.json';
import WithdrawCard from '@/components/WithdrawSection/WithdrawBlock/WithdrawCard/WithdrawCard';
import DescriptionCard from '@/components/AvailableWaysBlock/AvailableWaysCards/DescriptionCard/DescriptionCard';
import SkinCard from '@/components/AvailableWaysBlock/AvailableWaysCards/SkinCard/SkinCard';
import WaysToEarnBlock from '@/components/WaysToEarnBlock/WaysToEarnBlock';
import waysToEarnCards from '@/store/static/WaysToEarnBlock.json';
import { StyledBackgroundSection, StyledBackgroundWithdraw, StyledHeaderTitleAlign, StyledSubTitleAlign } from './page.style';

export default function WithdrawPage() {
  const tHowItWorks = useTranslations('how_it_works_block');
  const tHowToEarn = useTranslations('how_to_earn_money_easily');
  const tWaysToEarn = useTranslations('ways_to_earn_block');
  const t = useTranslations('');
  const { status } = useAuthStore();
  const dispatch = useDispatch();
  const tAuthBlock = useTranslations('auth_block');
  if (status === 'unauthenticated')
    return (
      <Box component="main" display="flex" flexDirection="column" width="100%">
        <Box
          component="section"
          display="flex"
          justifyContent="center"
          alignItems="center"
          flexDirection="column"
          width="100%"
          margin="75px 0"
          padding="0 40px">
          <HeaderTitle variant="h2">
            {tWaysToEarn('methods_of_earning')}{' '}
            <span>{tWaysToEarn('paypal_money')}</span>
          </HeaderTitle>
          <WaysToEarnBlock margin="40px" cards={waysToEarnCards} />
        </Box>
        <StyledBackgroundWithdraw>
          <Box
            component="section"
            display="flex"
            justifyContent="center"
            alignItems="start"
            flexDirection="column"
            width="100%"
            margin="75px 0"
            padding="0 40px"
            gap="115px"
          >
            <Box width="100%" maxWidth="780px">
              <StyledHeaderTitleAlign variant="h2"
                dangerouslySetInnerHTML={{ __html: tHowToEarn.raw('how_to_earn_paypal_money_easily') }} />
              <StyledSubTitleAlign>
                {tHowToEarn('PayPal_is_one_of_the_most')}
              </StyledSubTitleAlign>
            </Box>
            <HypeButton
              variant="contained"
              color="success"
              height="70px"
              width="280px"
              texttransform="uppercase"
              startIcon={<Signature size="20px" />}
              onClick={() => dispatch(openModal({ content: <SignUpPopup />, id: 'signup-popup' }))}
            >
              {tAuthBlock('sign_up')}
            </HypeButton>
          </Box>
        </StyledBackgroundWithdraw>
        <StyledBackgroundSection
          component="section"
        >
          <Typography fontWeight={700} fontSize={29} lineHeight="40px" textAlign="center">
            {t('available_ways.currently_available_ways')} {DefaultCardsData[0].title}
          </Typography>
          {/* TODO: Blocks for displaying cards */}
          <AvailableWaysBlock maxWidth="1105px" margin="20px 0 40px 0">
            {(DefaultCardsData[0].cards.map(({ id, title, imagesrc, background }) => (
              <WithdrawCard key={id} flex={1} title={title} background={background} imagesrc={imagesrc} />
            )))}
          </AvailableWaysBlock>
          <AvailableWaysBlock maxWidth="1105px" margin="20px 0 40px 0">
            {(DescriptionCards[0].cards.map(({ id, title, bonus, description, imagesrc }) => (
              <DescriptionCard key={id} title={title} bonus={bonus} description={description} imagesrc={imagesrc} />
            )))}
          </AvailableWaysBlock>
          <AvailableWaysBlock maxWidth="1105px" margin="20px 0 40px 0" showMore={true}>
            {(SkinsCards[0].cards.map(({ id, imagesrc }) => (
              <SkinCard key={id} imagesrc={imagesrc} />
            )))}
          </AvailableWaysBlock>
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
        </StyledBackgroundSection>
      </Box>
    );
}