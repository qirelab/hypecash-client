import { ChangeEvent, useState } from 'react';
import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import {
  StyledHypeButton,
  StyledHypeButtonInput,
  StyledHypeInputAccount,
  StyledSeparator,
  StyledTypographyTable,
  WithdrawCardWithAmount,
} from '../CashoutPopup.styles';

interface Props {
  title: string;
  note: string;
  currency: string;
  withdrawalFee: number;
  cards: WithdrawCardWithAmount[];
  isLoading: boolean;
  errorMessage: string | null;
  method: string;
  balance: number;
  onWithdraw: (payload: Record<string, unknown> & { amount: number }) => Promise<void>;
}

// need to add translations
const CryptoCashout: React.FC<Props> = ({
  title,
  note,
  currency,
  withdrawalFee,
  isLoading,
  errorMessage,
  method,
  balance,
  onWithdraw,
}) => {
  const t = useTranslations('');
  const [amountCashout, setAmountCashout] = useState(0);
  const [netAmountCashout, setNetAmountCashout] = useState(0);
  const [cryptoAddress, setCryptoAddress] = useState('');

  const handleWithdraw = () => {
    onWithdraw({ amount: amountCashout });
  };

  const handleChangeAmount = (e: ChangeEvent<HTMLInputElement>) => {
    const rawAmount = e.target.value;
    const amount = Number(rawAmount.replace(/[^0-9]/g, '')); // need to create money-input for handling values properly
    setAmountCashout(amount);
    setNetAmountCashout(Math.max(0, amount - amount * withdrawalFee));
  };

  const handleSetMaxAmount = () => {
    const amount = balance / 1000;
    setAmountCashout(amount);
    setNetAmountCashout(Math.max(0, amount - amount * withdrawalFee));
  };

  return (
    <>
      <Box display="flex" flexDirection="column" gap="20px">
        <Typography fontSize={20} fontWeight={900} textTransform="uppercase">
          {title}
        </Typography>
        <Box
          bgcolor="rgba(145, 255, 77, 0.2)"
          border="1px solid #91FF4D"
          width="100%"
          borderRadius="8px"
          padding="7px 10px"
          marginTop="20px"
        >
          <Typography fontSize="16px" fontWeight={500} color="#91FF4D">
            {note}
          </Typography>
        </Box>
      </Box>

      <Box display="flex" flexDirection="column" marginTop="20px">
        <Typography fontSize="20px" fontWeight={700}>
          {title} Address
        </Typography>
        <StyledHypeInputAccount
          value={cryptoAddress}
          inputType="text"
          placeholder={`Enter ${title} Address`}
          backgroundcolor="#1C2147"
          onChange={(e) => setCryptoAddress(e.target.value)}
          helperText={`The ${title} Address for your ${title} Wallet.`}
        />
      </Box>

      <Box display="flex" flexDirection="column" marginTop="20px">
        <Typography fontSize="20px" fontWeight={700}>
          Amount in {currency}
        </Typography>
        <StyledHypeInputAccount
          value={amountCashout}
          inputType="text"
          backgroundcolor="#1C2147"
          onChange={handleChangeAmount}
          helperText={`Enter the amount you wish to withdraw.`}
          righticon={(
            <StyledHypeButtonInput
              disableRipple
              color="success"
              onClick={handleSetMaxAmount}
            >
              Max amount
            </StyledHypeButtonInput>
          )}
        />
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
          <StyledTypographyTable>{t('cashout_popup.amount')}</StyledTypographyTable>
          <StyledTypographyTable>${amountCashout}</StyledTypographyTable>
        </Box>

        <StyledSeparator />

        <Box display="flex" justifyContent="space-between">
          <StyledTypographyTable>
            {t('cashout_popup.you_will_receive')} ({method.toUpperCase()})
          </StyledTypographyTable>
          <StyledTypographyTable>{netAmountCashout}</StyledTypographyTable>
        </Box>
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
          disabled={isLoading || !cryptoAddress || amountCashout === 0}
          onClick={handleWithdraw}
          isLoading={isLoading}
        >
          {t('cashout_popup.withdrawal')}
        </StyledHypeButton>
      </Box>
    </>
  );
};

export { CryptoCashout };
