'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { StyledHypeTable } from './OfferEarningsTab.styles';
import { useOfferEarningsTabLogic } from './useOfferEarningsTabLogic';

export const OfferEarningsTab: React.FC = () => {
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