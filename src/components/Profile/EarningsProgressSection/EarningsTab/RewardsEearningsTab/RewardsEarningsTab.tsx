'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { StyledHypeTable } from './RewardsEarningsTab.styles';
import { useReardsEarningsTabLogic } from './useRewardsEarningsTabLogic';

export const RewardsEarningsTab: React.FC = () => {
  const t = useTranslations();
  const { rewardEarningsColumns,
    rewardEarningsRows,
    isFetching,
    tabletAreaRef } = useReardsEarningsTabLogic();

  return (
    <>
      <StyledHypeTable
        ref={tabletAreaRef}
        name={t('rewards')}
        columns={rewardEarningsColumns}
        rows={rewardEarningsRows}
        isLoading={isFetching}
      />
    </>
  );
};
