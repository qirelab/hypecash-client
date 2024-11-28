'use client';
import { useTranslations } from 'next-intl';
import { Typography } from '@mui/material';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import HypeCheckbox from '@/components/Common/Checkbox/HypeCheckbox';


export default function UiPage() {
  const t = useTranslations('ui');
  return (
    <div className="bg-darkblue-700">
      <HypeButton texttransform="uppercase" variant="contained"
        color="success" width="200px" height="200px" borderradius="20px">
        {t('sign_in')}
      </HypeButton>

      <HypeCheckbox color="error" label={<Typography>{t('checkbox_label1')}</Typography>} />
    </div>
  );
}