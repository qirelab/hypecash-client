'use client';
import { useTranslations } from 'next-intl';
import { Typography } from '@mui/material';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import HypeCheckbox from '@/components/Common/Checkbox/HypeCheckbox';
import HypeRadio from '@/components/Common/HypeRadioButton/HypeRadio';
import HypeChip from '@/components/Common/Chip/HypeChipe';


export default function UiPage() {
  const t = useTranslations('ui');
  return (
    <div className="bg-darkblue-700">
      <HypeButton texttransform="uppercase" variant="contained"
        color="success" width="150px" height="40px" borderradius="8px">
        {t('sign_in')}
      </HypeButton>
      <HypeCheckbox color="error" label={<Typography>{t('checkbox_label1')}</Typography>} />
      <HypeRadio/>
      <HypeChip label="$1,600" size="medium" backgroundcolor="#3E4479" textcolor="white"/>
      <HypeChip label="145" size="small" color="success"/>
    </div>
  );
}