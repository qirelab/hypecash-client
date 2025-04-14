import React from 'react';
import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import HypeTable from '@/components/Common/HypeTable/HypeTable';
import { ColumnDefinition } from '@/components/Common/HypeTable/HypeTable.styles';
import { useUtils } from '@/utils/utils';
import Icon from '@/components/Common/Icon/Icon';
import { DataItem, Row, WithdrawalTabProps } from './WithdrawalTab.styles';

const WithdrawalTab: React.FC<WithdrawalTabProps> = ({ data }) => {
  const t = useTranslations();
  const { getTimeAgo } = useUtils();
  const withdrawalColumns: ColumnDefinition<Row>[] = [
    { key: 'type', label: t('type'), align: 'left' },
    { key: 'reward', label: t('reward'), align: 'left' },
    { key: 'email', label: `Email/${t('address')}`, align: 'left' },
    { key: 'transactionId', label: t('transaction_id'), align: 'left' },
    { key: 'date', label: t('date'), align: 'left' },
    { key: 'status', label: t('status'), align: 'right' },
  ];
  const transformDataToRows = (data: DataItem[]): Row[] =>
    data.map(({ method, amount, email, transactionId, date, status }) => ({
      type: (
        <Box display="flex" alignItems="center" gap={1}>
          <Icon name={method} fill="white" />
          <Typography fontWeight={700}>{method}</Typography>
        </Box>
      ),
      reward: `$${(amount / 1000).toFixed(2)}`,
      email: email,
      transactionId: transactionId,
      date: getTimeAgo(new Date(date).getTime()),
      status: (
        status == 'paid' ?
          <Typography color="success" fontWeight={700}>{t('paid')}</Typography>
          : <Typography color="#EFC045" fontWeight={700}>{t('pending')}</Typography>
      ),
    }));
  const earningsInProgressRows = transformDataToRows(data);

  return (
    <Box display="flex" flexDirection="column" gap="40px">
      <Box display="flex" justifyContent="space-between">
        <Typography fontWeight={500} color="primary.light">
          {t('all_your_withdrawls')}
        </Typography>
      </Box>
      <HypeTable
        name={t('withdrawals')}
        columns={withdrawalColumns}
        rows={earningsInProgressRows}
        cellwidth="220px"
      />
    </Box>
  );
};

export default WithdrawalTab;
