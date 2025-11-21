'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { StyledHypeTable } from './ReferralsEarningsTab.styles';
import { useOfferEarningsTabLogic } from './useReferralsEarningsTabLogic';

export const ReferralsEarningsTab: React.FC = () => {
  const t = useTranslations();
  const {
    offerEarningsColumns,
    offerEarningsRows,
    isFetching,
    tabletAreaRef,
  } = useOfferEarningsTabLogic();

  return (
    <>
      <StyledHypeTable
        ref={tabletAreaRef}
        name={t('referral_earnings')}
        columns={offerEarningsColumns}
        rows={offerEarningsRows}
        isLoading={isFetching}
      />
    </>
  );
};