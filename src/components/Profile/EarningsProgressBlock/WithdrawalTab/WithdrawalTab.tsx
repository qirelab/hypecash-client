import React, { JSX, useEffect, useState } from 'react';
import { Box, Typography, useMediaQuery } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useDispatch } from 'react-redux';
import { openModal } from '@/store/slice/modal';
import { ColumnDefinition } from '@/components/Common/HypeTable/HypeTable.styles';
import { useUtils } from '@/utils/utils';
import Icon from '@/components/Common/Icon/Icon';
import { handleGetUserCashouts } from '@/api/user';
import DetailsButton from '../DetailsButton/DetailsButton';
import EarningDetailsPopup from '../EarningDetailsPopup/EarningDetailsPopup';
import { Cashout, Row, StyledContainer, StyledHypeTable, StyledTypographyContainer } from './WithdrawalTab.styles';

const WithdrawalTab: React.FC = () => {
  const t = useTranslations();
  const { getTimeAgo } = useUtils();
  const [cashouts, setCashouts] = useState<Cashout[]>([]);
  const { mapWithdrawlsStatusToStatusTable } = useUtils();
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchCashouts = async () => {
      const data = await handleGetUserCashouts();
      setCashouts(data.data);
    };

    fetchCashouts();
  }, []);

  const getWithdrawlStatusLabel = (status: string): JSX.Element => {
    const { icon, colorText, name } = mapWithdrawlsStatusToStatusTable(status);

    return (
      <Box display="flex" alignItems="center" gap="10px" justifyContent="flex-end">
        <Typography color={colorText} fontWeight={700}>{t(name)}</Typography>
        <Icon name={icon} size="24px" />
      </Box>
    );
  };

  const isMobile = useMediaQuery('(max-width: 1024px)');

  const openWithdrawalDetails = (cashout: Cashout) => {
    const { method, amount, email, transactionId, completedAt, status } = cashout;

    dispatch(openModal({
      content: (
        <EarningDetailsPopup
          id={transactionId}
          name={`${method} Withdrawal`}
          image={`/images/withdraw/${method.toLowerCase()}.png`}
          reward={amount}
          date={new Date(completedAt).toLocaleDateString(navigator.language, {
            day: '2-digit',
            month: '2-digit',
            year: '2-digit',
          })}
          emailAddress={email}
          transactionId={transactionId}
          withdrawalStatus={status}
        />
      ),
      id: 'withdrawal-details',
      fullScreenOnMobile: false,
      withoutBackButton: true,
    }));
  };

  const baseColumns: ColumnDefinition<Row>[] = [
    { key: 'type', label: t('type'), align: 'left' },
    {
      key: 'reward',
      label: t('reward'),
      align: isMobile ? 'center' : 'left',
    },
  ];

  const extraColumns: ColumnDefinition<Row>[] = isMobile ? [
    { key: 'details', label: '', align: 'right' },
  ] : [
    { key: 'email', label: `Email/${t('address')}`, align: 'left' },
    { key: 'transactionId', label: t('transaction_id'), align: 'left' },
    { key: 'date', label: t('date'), align: 'left' },
    { key: 'status', label: t('status'), align: 'right' },
  ];

  const withdrawalColumns: ColumnDefinition<Row>[] = [
    ...baseColumns,
    ...extraColumns,
  ];

  const transformDataToRows = (data: Cashout[], isMobileView: boolean): Row[] =>
    data.map((cashout) => {
      const { method, amount, email, transactionId, completedAt, status } = cashout;

      return {
        type: (
          <Box display="flex" alignItems="center" gap={1}>
            <Icon name={method} fill="white" />
            <Typography fontWeight={700}>{method}</Typography>
          </Box>
        ),
        reward: `$${(amount / 1000).toFixed(2)}`,
        email: email,
        transactionId: transactionId,
        date: getTimeAgo(new Date(completedAt).getTime()),
        status: getWithdrawlStatusLabel(status),
        ...(isMobileView && {
          details: (
            <Box display="flex" justifyContent="flex-end">
              <DetailsButton size="small" onClick={() => openWithdrawalDetails(cashout)} />
            </Box>
          ),
        }),
      };
    });
  const withdrawalRows = transformDataToRows(cashouts, isMobile);

  return (
    <StyledContainer>
      <StyledTypographyContainer>
        <Typography fontWeight={500} color="primary.light">
          {t('all_your_withdrawls')}
        </Typography>
      </StyledTypographyContainer>
      <StyledHypeTable
        name={t('withdrawals')}
        columns={withdrawalColumns}
        rows={withdrawalRows}
      />
    </StyledContainer>
  );
};

export default WithdrawalTab;
