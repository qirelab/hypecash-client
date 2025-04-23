import React from 'react';
import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import HypeTable from '@/components/Common/HypeTable/HypeTable';
import { ColumnDefinition } from '@/components/Common/HypeTable/HypeTable.styles';
import { Offer } from '@/icons';
import HypeTabs from '@/components/Common/HypeTabs/HypeTabs';
import { StyledTabPanel } from '@/components/Common/HypeTabs/HypeTabs.styles';
import { DataItem, Row, StyledContainer, WithdrawalTabProps } from './EarningsTab.styles';

const EarningsTab: React.FC<WithdrawalTabProps> = ({ data }) => {
  const t = useTranslations();
  const earningsColumns: ColumnDefinition<Row>[] = [
    { key: 'name', label: t('offer_name'), align: 'left' },
    { key: 'reward', label: t('reward'), align: 'left' },
    { key: 'status', label: t('reward_status'), align: 'left' },
    { key: 'partner', label: t('offer_partner'), align: 'left' },
    { key: 'date', label: t('date'), align: 'right' },
  ];
  const transformDataToRows = (data: DataItem[]): Row[] =>
    data.map(({ name, amount, status, partner, date }) => ({
      name: (
        <Box display="flex" alignItems="center" gap={1}>
          <Offer />
          <Typography fontWeight={700}>{name}</Typography>
        </Box>
      ),
      reward: `$${(amount / 1000).toFixed(2)}`,
      status: (
        status == 'paid' ?
          <Typography color="success" fontWeight={700}>{t('paid')}</Typography>
          : <Typography color="#EFC045" fontWeight={700}>{t('pending')}</Typography>
      ),
      partner: (
        <Box display="flex" alignItems="center" gap={1}>
          <Offer />
          <Typography fontWeight={700}>{partner}</Typography>
        </Box>
      ),
      date: new Date(date).toLocaleDateString('ru-RU', {
        day: '2-digit',
        month: '2-digit',
        year: '2-digit',
      }),
    }));
  const earningsRows = transformDataToRows(data);

  return (
    <StyledContainer display="flex" flexDirection="column" gap="40px">
      <HypeTabs
        tabs={[
          { label: t('offers'), value: '1' },
        ]}
      >
        <StyledTabPanel value="1" padding="0">
          <HypeTable
            name={t('offers_have_been_completed')}
            columns={earningsColumns}
            rows={earningsRows}
            cellwidth="220px"
          />
        </StyledTabPanel>
      </HypeTabs>
    </StyledContainer>
  );
};

export default EarningsTab;
