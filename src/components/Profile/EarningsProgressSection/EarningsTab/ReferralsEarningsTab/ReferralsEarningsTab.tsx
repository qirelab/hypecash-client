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
        name={t('offers_have_been_completed')}
        columns={offerEarningsColumns}
        rows={offerEarningsRows}
        isLoading={isFetching}
      />
    </>
  );
};