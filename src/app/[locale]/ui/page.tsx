import { Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import HypeCheckbox from '@/components/Common/Checkbox/HypeCheckbox';

export default function UiPage() {
  const t = useTranslations('ui');
  return (
    <div className="bg-darkblue-700">
      <HypeCheckbox color="success" label={<Typography color="primary">{t('checkbox_label1')} <span style={{color: '#91FF4D'}}>{t('checkbox_label2')}</span></Typography>}></HypeCheckbox>
    </div>
  );
}