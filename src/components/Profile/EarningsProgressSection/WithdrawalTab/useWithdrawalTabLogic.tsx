import { useTranslations } from 'next-intl';
import { useDispatch } from 'react-redux';
import { JSX, useEffect, useState } from 'react';
import { Box, Typography } from '@mui/material';
import { ColumnDefinition } from '@/components/Common/HypeTable/HypeTable.styles';
import { useBreakpoint } from '@/hooks/use-breakpoint';
import { handleGetUserCashouts } from '@/api/user';
import { useUtils } from '@/utils/utils';
import { openModal } from '@/store/slice/modal';
import Icon from '@/components/Common/Icon/Icon';
import DetailsButton from '../DetailsButton/DetailsButton';
import EarningDetailsPopup from '../EarningDetailsPopup/EarningDetailsPopup';
import { Cashout, Row } from './WithdrawalTab.styles';

export function useWithdrawalTabLogic() {
  const t = useTranslations();
  const dispatch = useDispatch();
  const { isTablet } = useBreakpoint();
  const [cashouts, setCashouts] = useState<Cashout[]>([]);
  const { mapWithdrawlsStatusToStatusTable, getTimeAgo, capitalize } = useUtils();

  const baseColumns: ColumnDefinition<Row>[] = [
    { key: 'type', label: t('type'), align: 'left' },
    {
      key: 'reward',
      label: t('reward'),
      align: isTablet ? 'center' : 'left',
    },
  ];
  const extraColumnsDesktop: ColumnDefinition<Row>[] = [
    { key: 'email', label: `Email/${t('address')}`, align: 'left' },
    { key: 'transactionId', label: t('transaction_id'), align: 'left' },
    { key: 'date', label: t('date'), align: 'left' },
    { key: 'status', label: t('status'), align: 'right' },
  ];
  const extraColumnsTablet: ColumnDefinition<Row>[] = [
    { key: 'details', label: '', align: 'right' },
  ];
  const extraColumns: ColumnDefinition<Row>[] = isTablet
    ? extraColumnsTablet
    : extraColumnsDesktop;

  const withdrawalColumns: ColumnDefinition<Row>[] = [
    ...baseColumns,
    ...extraColumns,
  ];

  const openWithdrawalDetails = (cashout: Cashout) => {
    const { method, amount, email, transactionId, completedAt, status } = cashout;
    const { name: withdrawalStatus, colorText } = mapWithdrawlsStatusToStatusTable(status);

    dispatch(openModal({
      content: (
        <EarningDetailsPopup
          id={transactionId}
          name={capitalize(method)}
          image={`/images/withdraw/${method.toLowerCase()}.png`}
          reward={amount}
          date={new Date(completedAt).toLocaleDateString(navigator.language, {
            day: '2-digit',
            month: '2-digit',
            year: '2-digit',
          })}
          emailAddress={email}
          transactionId={transactionId}
          withdrawalStatus={capitalize(withdrawalStatus)}
          withdrawalStatusColor={colorText}
        />
      ),
      id: 'withdrawal-details',
      fullScreenOnMobile: false,
      withoutBackButton: true,
    }));
  };

  const getWithdrawlStatusLabel = (status: string): JSX.Element => {
    const { icon, colorText, name } = mapWithdrawlsStatusToStatusTable(status);

    return (
      <Box display="flex" alignItems="center" gap="10px" justifyContent="flex-end">
        <Typography color={colorText} fontWeight={700}>{t(name)}</Typography>
        <Icon name={icon} size="24px" />
      </Box>
    );
  };

  const transformDataToRows = (data: Cashout[]): Row[] =>
    data.map((cashout) => {
      const { method, amount, email, transactionId, completedAt, status } = cashout;

      return {
        type: (
          <Box display="flex" alignItems="center" gap={1}>
            <Icon name={method} fill="white" size="28px" />
            <Typography fontWeight={700}>{capitalize(method)}</Typography>
          </Box>
        ),
        reward: `$${(amount / 1000).toFixed(2)}`,
        email: email,
        transactionId: transactionId,
        date: getTimeAgo(new Date(completedAt).getTime()),
        status: getWithdrawlStatusLabel(status),
        details: (
          <Box display="flex" justifyContent="flex-end">
            <DetailsButton size="small" onClick={() => openWithdrawalDetails(cashout)} />
          </Box>
        ),
      };
    });

  useEffect(() => {
    const fetchCashouts = async () => {
      const data = await handleGetUserCashouts();
      setCashouts(data.data);
    };

    fetchCashouts();
  }, []);

  const withdrawalRows = transformDataToRows(cashouts);
  return {
    withdrawalColumns,
    withdrawalRows,
  };
}