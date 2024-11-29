'use client';
import { useTranslations } from 'next-intl';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import HypeInput from '@/components/Common/TextField/HypeTextField';
import { Message } from '@/icons';

export default function UiPage() {
  const t = useTranslations('ui');
  return (
    <div className="bg-darkblue-700">
      <HypeButton texttransform="uppercase" variant="contained"
        color="success" width="200px" height="200px" borderradius="20px">
        {t('sign_in')}
      </HypeButton>

      <HypeInput
        placeholder={t('input_placeholder')}
        inputType="text"
        leftIcon={<Message size="24px"/>}
        rightIcon={t('input_button')}
        backgroundcolor="#1C2147"
      />
    </div>
  );
}