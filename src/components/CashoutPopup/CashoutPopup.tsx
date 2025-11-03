import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useDispatch } from 'react-redux';
import { handleWithdraw } from '@/api/cashout';
import { closeModal, openModal } from '@/store/slice/modal';
import { useAuthStore } from '@/hooks/use-auth-store';
import { showSnackbar } from '@/app/[locale]/HypeSnackbarProvider';
import CashoutErrorPopup from '../Cashout/CashoutErrorPopup/CashoutErrorPopup';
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
  ...props
}) => {
  const t = useTranslations('');
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const { user } = useAuthStore();

  const isCryptoCashout = ['btc', 'ltc', 'eth', 'dgc'].includes(method);
  const defaultCashout = !isCryptoCashout && !isGiftCardPopup;

  const handleSubmit = async (
    payload: Record<string, unknown> & { amount: number }
  ) => {
    setErrorMessage(null);

    if (user!.balance / 1000 < payload.amount) {
      setErrorMessage(t('cashout_popup.insufficient_balance_to_withdraw'));
      return;
    }

    try {
      setIsLoading(true);
      await handleWithdraw(method, payload);
      showSnackbar(t('successfully'), 'success');
      dispatch(closeModal('cashout-popup'));
    } catch {
      dispatch(closeModal('cashout-popup'));
      dispatch(
        openModal({
          id: 'cashout-error-popup',
          content: <CashoutErrorPopup />,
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
          onWithdraw={handleSubmit}
          isLoading={isLoading}
          errorMessage={errorMessage}
          {...props}
        />
      )}
    </StyledCashoutPopupContainer>
  );
};

export default CashoutPopup;
