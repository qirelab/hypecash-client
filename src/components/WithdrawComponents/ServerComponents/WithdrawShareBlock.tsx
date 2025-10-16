import { useTranslations } from 'next-intl';
import { Box, Typography } from '@mui/material';
import {
  AvailableWaysSkinCards,
  AvailableWaysTitle,
  AvailableWaysWithdrawCards,
  StyledBackgroundSection,
  StyledBackgroundWithdraw,
  StyledContentContainer,
  StyledHeaderTitleAlign,
  StyledQuestionsContainer,
  StyledSubTitleAlign,
  StyledWaysToEarnContainer,
  StyledWithdrawHypeButton,
  WaysToEarnTitle,
} from '@/components/WithdrawComponents/ServerComponents/withdraw.styles';
import WithdrawLayoutData from '@/store/static/WithdrawLayoutData.json';
import DefaultCardsData from '@/store/static/AvailableWays/DefaultCards.json';
import DescriptionCardsData from '@/store/static/AvailableWays/DescriptionCards.json';
import SkinsCardsData from '@/store/static/AvailableWays/SkinsCard.json';
import { ArrowLeft, Signature } from '@/icons';
import AvailableWaysBlock from '@/components/AvailableWaysBlock/AvailableWaysBlock';
import WithdrawCard from '@/components/WithdrawSection/WithdrawBlock/WithdrawCard/WithdrawCard';
import WaysToEarnBlock from '@/components/WaysToEarnBlock/WaysToEarnBlock';
import DescriptionCard from '@/components/AvailableWaysBlock/AvailableWaysCards/DescriptionCard/DescriptionCard';
import SkinCard from '@/components/AvailableWaysBlock/AvailableWaysCards/SkinCard/SkinCard';
import FAQSection from '@/components/FAQSection/FAQSection';
import WithdrawHypeButtonIntro from '@/components/WithdrawComponents/ClientComponents/WithdrawHypeButtonIntro';
import BackHypeButton from '@/components/WithdrawComponents/ClientComponents/BackHypeButton/BackHypeButton';

const WithdrawShareBlock: React.FC<{ children: React.ReactNode; pathname: string }> = ({ children, pathname }) => {
  const t = useTranslations('');
  const pageData = WithdrawLayoutData.find((item) => item.page === pathname);
  const defaultCards = DefaultCardsData.find((item) => item.page === pathname);
  const descriptionCards = DescriptionCardsData.find((item) => item.page === pathname);
  const skinsCards = SkinsCardsData.find((item) => item.page === pathname);
  const tAuthBlock = useTranslations('auth_block');
  const tHowItWorks = useTranslations('how_it_works_block');
  const selectedCards = defaultCards || descriptionCards || skinsCards || null;

  return (
    <Box component="main" display="flex" flex={1} flexDirection="column" width="100%" position="relative">
      {pageData &&
        <StyledBackgroundWithdraw url={pageData.bg}>
          <BackHypeButton
            startIcon={<ArrowLeft fill="#91FF4D" />}
          >
            {t('back')}
          </BackHypeButton>
          <StyledContentContainer>
            <Box width="100%" maxWidth="780px">
              <StyledHeaderTitleAlign variant="h2" dangerouslySetInnerHTML={{ __html: t.raw(pageData.title) }} />
              <StyledSubTitleAlign
                dangerouslySetInnerHTML={{ __html: t.raw(pageData.subtitle) }} />
            </Box>
            <WithdrawHypeButtonIntro
              variant="contained"
              color="success"
              height="70px"
              width="280px"
              texttransform="uppercase"
              startIcon={<Signature size="20px" />}
            >
              {tAuthBlock('sign_up')}
            </WithdrawHypeButtonIntro>
          </StyledContentContainer>
        </StyledBackgroundWithdraw>
      }
      {selectedCards &&
        <StyledBackgroundSection
          component="section"
        >
          <AvailableWaysTitle>
            {t('available_ways.currently_available_ways')} {selectedCards.title}
          </AvailableWaysTitle>
          <AvailableWaysBlock
            maxWidth="1105px"
            margin={{
              xs: '20px 0 20px 0',
              lg: '20px 0 40px 0',
            }}
            showMore={skinsCards ? true : false}
          >
            {defaultCards && (
              <AvailableWaysWithdrawCards>
                {defaultCards.cards.map(({ id, title, imagesrc, background }) => (
                  <WithdrawCard key={id} title={title} background={background} imagesrc={imagesrc} />
                ))}
              </AvailableWaysWithdrawCards>
            )}
            {(descriptionCards?.cards.map(({ id, title, bonus, description, imagesrc }) => (
              <DescriptionCard key={id} title={title} bonus={bonus ?? undefined} description={description} imagesrc={imagesrc} />
            )))}
            {skinsCards && (
              <AvailableWaysSkinCards>
                {skinsCards.cards.map(({ id, imagesrc }) => (
                  <SkinCard key={id} imagesrc={imagesrc} />
                ))}
              </AvailableWaysSkinCards>
            )}
          </AvailableWaysBlock>
          <Typography fontWeight={700} fontSize={16} color="#A7B1F4" marginBottom="20px" textAlign="center">
            {tHowItWorks('to_withdraw_your_earned_coins')}
          </Typography>
          <StyledWithdrawHypeButton
            variant="contained"
            color="success"
            height="70px"
            width="600px"
            texttransform="uppercase"
            startIcon={<Signature size="20px" />}
          >
            {tAuthBlock('sign_up')}
          </StyledWithdrawHypeButton>
        </StyledBackgroundSection>
      }
      {pageData && pageData.waysToEarn &&
        <StyledWaysToEarnContainer>
          <WaysToEarnTitle variant="h2" dangerouslySetInnerHTML={{ __html: t.raw(pageData.waysToEarn.title) }} />
          <WaysToEarnBlock cards={pageData.waysToEarn.cards} />
          <Typography fontWeight={700} fontSize={16} color="#A7B1F4" marginBottom="20px">
            {tHowItWorks('to_withdraw_your_earned_coins')}
          </Typography>
          <StyledWithdrawHypeButton
            variant="contained"
            color="success"
            height="70px"
            width="600px"
            texttransform="uppercase"
            startIcon={<Signature size="20px" />}
          >
            {tAuthBlock('sign_up')}
          </StyledWithdrawHypeButton>
        </StyledWaysToEarnContainer>}
      {selectedCards && pageData && pageData.faq &&
        <StyledQuestionsContainer>
          <FAQSection data={pageData.faq} />
        </StyledQuestionsContainer>
      }
      {children}
    </Box>
  );
};

export default WithdrawShareBlock;