'use client';
import { useTranslations } from 'next-intl';
import HypeButton from '@/components/Common/HypeButton/HypeButton';

export default function UiPage() {
  const t = useTranslations('ui');
  return (
    <div className="bg-darkblue-700">
      <HypeButton texttransform="uppercase" variant="contained"
        color="success" width="200px" height="200px" borderradius="20px">
        {t('sign_in')}
      </HypeButton>
    </div>
  );
}