import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useDispatch } from 'react-redux';
import { handleWithdraw } from '@/api/cashout';
import { closeModal, openModal } from '@/store/slice/modal';
import { useAuthStore } from '@/hooks/use-auth-store';
import { showSnackbar } from '@/app/[locale]/HypeSnackbarProvider';
import { useUtils } from '@/utils/utils';
import CashoutResultPopup from '../Cashout/CashoutResultPopup/CashoutResultPopup';
import {
  CashoutPopupProps,
  StyledCashoutPopupContainer,
} from './CashoutPopup.styles';
import { CryptoCashout } from './Crypto/CryptoCashout';
import { GiftCardCashout } from './GiftCard/GiftCardCashout';
import { DefaultCashout } from './Default/DefaultCashout';

const CashoutPopup: React.FC<CashoutPopupProps> = ({
  currency = 'USD',
  isGiftCardPopup = false,
  method,
  brandName = '',
  availabilityFee,
  exchangeRate,
  ...props
}) => {
  const t = useTranslations('');
  const dispatch = useDispatch();
  const { convertCurrency } = useUtils();
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const { user } = useAuthStore();

  const isCryptoCashout = ['btc', 'ltc', 'eth', 'dgc'].includes(method);
  const defaultCashout = !isCryptoCashout && !isGiftCardPopup;

  const handleSubmit = async (
    payload: Record<string, unknown> & { amount: number }
  ) => {
    setErrorMessage(null);

    if (user!.balance / 1000 < (payload.currency === 'USD' ? payload.amount : convertCurrency(payload.amount, exchangeRate))) {
      setErrorMessage(t('cashout_popup.insufficient_balance_to_withdraw'));
      return;
    }

    try {
      setIsLoading(true);
      await handleWithdraw(method, payload);
      if (method === 'gift-card') {
        dispatch(
          openModal({
            id: 'cashout-result-popup',
            content: <CashoutResultPopup title="success" description="your_gift_card_is_on_its_way" />,
          })
        );
      } else {
        showSnackbar(t('successfully'), 'success');
      }
      dispatch(closeModal('cashout-popup'));
    } catch {
      dispatch(closeModal('cashout-popup'));
      dispatch(
        openModal({
          id: 'cashout-result-popup',
          content: <CashoutResultPopup title="something_went_wrong" description="you_not_have_enough" />,
        })
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <StyledCashoutPopupContainer>
      {defaultCashout && (
        <DefaultCashout
          onWithdraw={handleSubmit}
          userEmail={user?.email || ''}
          isLoading={isLoading}
          errorMessage={errorMessage}
          {...props}
        />
      )}
      {isCryptoCashout && (
        <CryptoCashout
          onWithdraw={handleSubmit}
          isLoading={isLoading}
          errorMessage={errorMessage}
          method={method}
          currency={currency}
          balance={user?.balance || 0}
          {...props}
        />
      )}
      {isGiftCardPopup && (
        <GiftCardCashout
          brandName={brandName}
          availabilityFee={availabilityFee}
          onWithdraw={handleSubmit}
          isLoading={isLoading}
          errorMessage={errorMessage}
          exchangeRate={exchangeRate}
          currency={currency}
          {...props}
        />
      )}
    </StyledCashoutPopupContainer>
  );
};

export default CashoutPopup;
