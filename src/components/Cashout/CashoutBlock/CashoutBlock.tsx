'use client';
import React from 'react';
import { useTranslations } from 'next-intl';
import { useDispatch } from 'react-redux';
import { Box } from '@mui/material';
import CashoutCard from '@/components/Cashout/CashoutCard/CashoutCard';
import { openModal } from '@/store/slice/modal';
import CashoutPopup from '@/components/CashoutPopup/CashoutPopup';
import { useAuthStore } from '@/hooks/use-auth-store';
import HypeCircularProgress from '@/components/Common/HypeCircularProgress/HypeCircularProgress';
import { CashoutBlockProps, CashoutCardsContainer, StyledCashoutBlock, StyledTitle } from './CashoutBlock.styles';

const CashoutBlock: React.FC<CashoutBlockProps> = ({
  title, cashouts,
  country,
  exchangeRate,
  currency,
}) => {
  const t = useTranslations();
  const dispatch = useDispatch();
  const { user } = useAuthStore();
  const hidden = ['paypal'];
  return (
    <StyledCashoutBlock>
      <StyledTitle>
        {t(title)}
      </StyledTitle>
      {!user ? (
        <Box display="flex" alignItems="center" justifyContent="center" height="33vh">
          <HypeCircularProgress width="50px" height="50px" />
        </Box>
      ) : (
        <CashoutCardsContainer>
          {cashouts
            .filter(({ name }) => {
              const isFeatureEnabled = process.env.NEXT_PUBLIC_FEATURE_X_ENABLED === 'true';
              return isFeatureEnabled || !hidden.includes(name.toLowerCase());
            })
            .map(({ name, image, minAmount,
              withdrawalFee, backgroundImageMethod,
              note, isGiftCard, method, cards, brandName, availabilityFee,
            }) => (
              <CashoutCard
                key={name}
                name={name}
                image={image}
                currentAmount={user.balance / 1000}
                minAmount={minAmount}
                currency={currency}
                exchangeRate={exchangeRate}
                method={method}
                onClick={() =>
                  dispatch(
                    openModal({
                      id: 'cashout-popup',
                      fullScreenOnMobile: true,
                      withoutBackButton: true,
                      content: (
                        <CashoutPopup
                          imageMethod={image}
                          withdrawalFee={withdrawalFee}
                          backgroundImageMethod={backgroundImageMethod}
                          isGiftCardPopup={isGiftCard}
                          note={note}
                          cards={cards}
                          title={name}
                          method={method}
                          country={country}
                          brandName={brandName}
                          availabilityFee={availabilityFee}
                          exchangeRate={exchangeRate}
                          currency={currency}
                        />
                      ),
                    })
                  )
                }
              />
            ))}
        </CashoutCardsContainer>
      )}
    </StyledCashoutBlock>
  );
};

export default CashoutBlock;
