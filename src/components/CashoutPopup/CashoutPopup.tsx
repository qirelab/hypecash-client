import React, { ChangeEvent, useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { useDispatch } from 'react-redux';
import { Box, Typography } from '@mui/material';
import WithdrawCard from '@/components/WithdrawSection/WithdrawBlock/WithdrawCard/WithdrawCard';
import HypeCheckbox from '@/components/Common/HypeCheckbox/HypeCheckbox';
import { validateEmail } from '@/utils/serverUtils';
import { handleWithdrawPayPal } from '@/api/cashout';
import { closeModal, openModal } from '@/store/slice/modal';
import { useAuthStore } from '@/hooks/use-auth-store';
import { showSnackbar } from '@/app/[locale]/HypeSnackbarProvider';
import CashoutErrorPopup from '../Cashout/CashoutErrorPopup/CashoutErrorPopup';
import {
  CashoutPopupProps,
  StyledCashoutPopupContainer,
  StyledHypeButton, StyledHypeButtonInput,
  StyledHypeInputAccount, StyledImageMethodCashout,
  StyledSeparator, StyledTypographyCheckBox,
  StyledTypographyHead, StyledTypographyPolicy,
  StyledTypographyTable,
  StyledWithdrawCardContainer,
} from './CashoutPopup.styles';

const CashoutPopup: React.FC<CashoutPopupProps> = (
  {
    title,
    currency = 'USD',
    withdrawalFee,
    backgroundImageMethod,
    imageMethod,
    note,
    cards,
    isGiftCardPopup = false,
    ...props
  }) => {
  const t = useTranslations('');
  const dispatch = useDispatch();
  const { user } = useAuthStore();
  const [isNonRefundable, setIsNonRefundable] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [amountCashout, setAmountCashout] = useState(0);
  const [netAmountCashout, setNetAmountCashout] = useState(0);
  const [selectedIndexCard, setSelectedIndexCard] = useState<number | null>(null);
  const [isWithdrawEnabled, setIsWithdrawEnabled] = useState(false);
  const [canReceivePayments, setCanReceivePayments] = useState(false);
  const [emailCashoutEdit, setEmailCashoutEdit] = useState(false);
  const [emailCashout, setEmailCashout] = useState(user?.email || '');
  const [attemptCount, setAttemptCount] = useState(0);
  const [emailCashoutError, setEmailCashoutError] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSaveOrEditClick = () => {
    if (emailCashoutEdit) {
      setAttemptCount(prev => ++prev);
      const error = validateEmail(emailCashout);
      if (error) {
        setEmailCashoutError(error);
        return;
      };
    } else {
      setAttemptCount(0);
    }
    setEmailCashoutEdit(prev => !prev);
  };

  const handleEmailCashoutChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (attemptCount > 0) setEmailCashoutError(validateEmail(value));
    setEmailCashout(value);
  };

  useEffect(() => {
    if (!user) return setIsWithdrawEnabled(false);

    const withdrawEnabled = isNonRefundable && netAmountCashout > 0 &&
      (isGiftCardPopup || (canReceivePayments && !emailCashoutEdit));

    setIsWithdrawEnabled(withdrawEnabled);
  }, [isNonRefundable, netAmountCashout, isGiftCardPopup, canReceivePayments, emailCashoutEdit]);

  const handleWithdraw = async () => {
    setErrorMessage(null);
    if (user!.balance / 1000 < amountCashout) {
      setErrorMessage(t('cashout_popup.insufficient_balance_to_withdraw'));
      return;
    }
    try {
      setIsLoading(true);
      await handleWithdrawPayPal(emailCashout, amountCashout * 1000);
      showSnackbar(t('successfully'), 'success');
      dispatch(closeModal('cashout-popup'));
    } catch {
      dispatch(closeModal('cashout-popup'));
      dispatch(
        openModal({
          id: 'cashout-error-popup',
          content: (
            <CashoutErrorPopup />
          ),
        })
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <StyledCashoutPopupContainer {...props}>
      <Box display="flex" flexDirection="column" gap="20px">
        <Typography fontSize={20} fontWeight={900} textTransform="uppercase">
          {title}
        </Typography>
        <Box display="flex" width="100%" alignItems="center" gap="20px">
          <StyledImageMethodCashout background={backgroundImageMethod}>
            <img src={imageMethod} alt="brand icon" title="brand icon" />
          </StyledImageMethodCashout>
          <Box>
            <StyledTypographyHead>
              {t('cashout_popup.currency')}: <span>{currency}</span>
            </StyledTypographyHead>
            <StyledTypographyHead>
              <span>{t('cashout_popup.note')}:</span> {t(note)}
            </StyledTypographyHead>
          </Box>
        </Box>
      </Box>
      <Box display="flex" flexDirection="column" gap="10px" marginTop="20px">
        <Typography fontSize="20px" fontWeight={700}>
          {t('cashout_popup.select_an_amount')}:
        </Typography>
        <StyledWithdrawCardContainer>
          {(cards.map(({ title, background, imagesrc, amount }, index) => (
            <WithdrawCard key={index}
              selected={selectedIndexCard === index}
              title={title}
              background={background}
              imagesrc={imagesrc}
              onClick={() => {
                setAmountCashout(amount);
                setNetAmountCashout(Math.max(0, amount - amount * withdrawalFee));
                setSelectedIndexCard(index);
              }}
            />
          )))}
        </StyledWithdrawCardContainer>
      </Box>
      {
        !isGiftCardPopup &&
        <Box display="flex" flexDirection="column" marginTop="20px">
          <Typography fontSize="20px" fontWeight={700}>
            {t('cashout_popup.paypal_account')}
          </Typography>
          <StyledHypeInputAccount
            disabled={!emailCashoutEdit}
            value={emailCashout}
            inputType="text"
            placeholder="example@gmail.com"
            righticon={
              <StyledHypeButtonInput disableRipple color="success"
                onClick={handleSaveOrEditClick}>
                {emailCashoutEdit ? t('save') : t('edit')}
              </StyledHypeButtonInput>}
            backgroundcolor="#1C2147"
            onChange={handleEmailCashoutChange}
            error={!!emailCashoutError}
          />
          {emailCashoutError && (
            <Typography color="error" marginTop="10px" variant="body2" textAlign="left">
              {t(emailCashoutError)}
            </Typography>
          )}
          <Box
            bgcolor="rgba(145, 255, 77, 0.2)"
            border="1px solid #91FF4D"
            width="100%" borderRadius="8px"
            padding="7px 10px" marginTop="20px"
          >
            <Typography fontSize="16px" fontWeight={500} color="#91FF4D">
              {t('cashout_popup.your_reward_will_be_sent')}
            </Typography>
          </Box>
        </Box>
      }
      <Box display="flex" flexDirection="column" marginTop="20px" gap="10px">
        <StyledSeparator />
        <Box display="flex" justifyContent="space-between">
          <StyledTypographyTable color="#A7B1F4">{t('cashout_popup.withdrawal_fee')}</StyledTypographyTable>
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
          <StyledTypographyTable>{t('cashout_popup.you_will_receive')}</StyledTypographyTable>
          <StyledTypographyTable>${netAmountCashout}</StyledTypographyTable>
        </Box>
      </Box>
      <Box display="flex" flexDirection="column" marginTop="20px" gap="10px" paddingLeft="11px">
        {
          !isGiftCardPopup &&
          <HypeCheckbox
            checked={canReceivePayments}
            onChange={() => setCanReceivePayments(prev => !prev)}
            label={
              <StyledTypographyCheckBox>
                {t('cashout_popup.i_confirm_this_paypal')}
              </StyledTypographyCheckBox>
            }
          />
        }
        <HypeCheckbox
          checked={isNonRefundable}
          onChange={() => setIsNonRefundable(prev => !prev)}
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
      <StyledTypographyPolicy>
        {t('cashout_popup.the_merchants_represented_are_not_sponsors')}
        <span>
          {t('cashout_popup.paypal_is_not_a_sponsor')}
        </span>
      </StyledTypographyPolicy>
    </StyledCashoutPopupContainer>
  );
};

export default CashoutPopup;
