import React from 'react';
import { Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { StyledContainer, StyledHypeTable, StyledTypographyContainer } from './WithdrawalTab.styles';
import { useWithdrawalTabLogic } from './useWithdrawalTabLogic';

const WithdrawalTab: React.FC = () => {
  const t = useTranslations();
  const { withdrawalColumns, withdrawalRows } = useWithdrawalTabLogic();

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
