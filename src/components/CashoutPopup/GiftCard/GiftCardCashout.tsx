import { useEffect, useState } from 'react';
import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import WithdrawCard from '@/components/WithdrawSection/WithdrawBlock/WithdrawCard/WithdrawCard';
import HypeCheckbox from '@/components/Common/HypeCheckbox/HypeCheckbox';
import { useUtils } from '@/utils/utils';
import {
  StyledHypeButton,
  StyledImageMethodCashout,
  StyledSeparator,
  StyledTypographyCheckBox,
  StyledTypographyHead,
  StyledTypographyTable,
  StyledWithdrawCardContainer,
  WithdrawCardWithAmount,
} from '../CashoutPopup.styles';

interface Props {
  title: string;
  note: string;
  imageMethod: string;
  backgroundImageMethod: string;
  currency?: string;
  withdrawalFee: number;
  cards: WithdrawCardWithAmount[];
  isLoading: boolean;
  errorMessage: string | null;
  country: string;
  brandName: string;
  exchangeRate: number;
  onWithdraw: (
    payload: Record<string, unknown> & { amount: number }
  ) => Promise<void>;
}

const GiftCardCashout: React.FC<Props> = ({
  title,
  imageMethod,
  backgroundImageMethod,
  currency,
  note,
  withdrawalFee,
  cards,
  isLoading,
  errorMessage,
  onWithdraw,
  country,
  brandName,
  exchangeRate,
}) => {
  const t = useTranslations('');
  const { convertCurrency, getCurrencySymbol } = useUtils();
  const [isNonRefundable, setIsNonRefundable] = useState(false);
  const [amountCashout, setAmountCashout] = useState(0);
  const [netAmountCashout, setNetAmountCashout] = useState(0);
  const [selectedIndexCard, setSelectedIndexCard] = useState<number | null>(
    null
  );
  const [isWithdrawEnabled, setIsWithdrawEnabled] = useState(false);

  const handleWithdraw = () => {
    onWithdraw({ amount: amountCashout, brandName, exchangeRate, currencyCode: currency });
  };

  useEffect(() => {
    const withdrawEnabled = isNonRefundable && netAmountCashout > 0;
    setIsWithdrawEnabled(withdrawEnabled);
  }, [isNonRefundable, netAmountCashout]);

  return (
    <>
      <Box display="flex" flexDirection="column" gap="20px">
        <Typography fontSize={20} fontWeight={900} textTransform="uppercase">
          {title} GIFT CARD
        </Typography>
        <Box display="flex" width="100%" alignItems="center" gap="20px">
          <StyledImageMethodCashout background={backgroundImageMethod}>
            <Image
              src={imageMethod}
              alt={title}
              title={title}
              fill
              sizes="130px"
              style={{ objectFit: 'cover' }}
            />
          </StyledImageMethodCashout>
          <Box>
            <StyledTypographyHead>
              {t('cashout_popup.currency')}: <span>{currency}</span>
            </StyledTypographyHead>
            <StyledTypographyHead>
              <span>{t('cashout_popup.note')}:</span> {t(note, { country })}
            </StyledTypographyHead>
          </Box>
        </Box>
      </Box>

      <Box display="flex" flexDirection="column" gap="10px" marginTop="20px">
        <Typography fontSize="20px" fontWeight={700}>
          {t('cashout_popup.select_an_amount')}:
        </Typography>
        <StyledWithdrawCardContainer>
          {cards.map(({ background, imagesrc, amount }, index) => (
            <WithdrawCard
              key={index}
              selected={selectedIndexCard === index}
              title={`${amount}${getCurrencySymbol(currency || '')}`}
              background={background}
              imagesrc={imagesrc}
              onClick={() => {
                setAmountCashout(amount);
                setNetAmountCashout(
                  Math.max(0, amount - amount * withdrawalFee)
                );
                setSelectedIndexCard(index);
              }}
            />
          ))}
        </StyledWithdrawCardContainer>
      </Box>

      <Box display="flex" flexDirection="column" marginTop="20px" gap="10px">
        <StyledSeparator />
        <Box display="flex" justifyContent="space-between">
          <StyledTypographyTable color="#A7B1F4">
            {t('cashout_popup.withdrawal_fee')}
          </StyledTypographyTable>
          <StyledTypographyTable color="#91FF4D">
            {withdrawalFee === 0 ? t('free') : `${withdrawalFee * 100}%`}
          </StyledTypographyTable>
        </Box>
        <Box display="flex" justifyContent="space-between">
          <StyledTypographyTable>
            {t('cashout_popup.amount')}
          </StyledTypographyTable>
          <StyledTypographyTable>${convertCurrency(amountCashout, exchangeRate)}</StyledTypographyTable>
        </Box>
        <StyledSeparator />
        <Box display="flex" justifyContent="space-between">
          <StyledTypographyTable>
            {t('cashout_popup.you_will_receive')}
          </StyledTypographyTable>
          <StyledTypographyTable>${convertCurrency(netAmountCashout, exchangeRate)}</StyledTypographyTable>
        </Box>
      </Box>

      <Box
        display="flex"
        flexDirection="column"
        marginTop="20px"
        gap="10px"
        paddingLeft="11px"
      >
        <HypeCheckbox
          checked={isNonRefundable}
          onChange={() => setIsNonRefundable((prev) => !prev)}
          label={
            <StyledTypographyCheckBox>
              {t('cashout_popup.i_understand_my_order')}
            </StyledTypographyCheckBox>
          }
        />
      </Box>

      <Box display="flex" flexDirection="column" gap="5px" marginTop="20px">
        {errorMessage && (
          <Typography fontSize="16px" fontWeight={500} color="error">
            {t(errorMessage)}
          </Typography>
        )}
        <StyledHypeButton
          texttransform="uppercase"
          variant="contained"
          color="success"
          disabled={!isWithdrawEnabled || isLoading}
          onClick={handleWithdraw}
          isLoading={isLoading}
        >
          {t('cashout_popup.withdrawal')}
        </StyledHypeButton>
      </Box>
    </>
  );
};

export { GiftCardCashout };
