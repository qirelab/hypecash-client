import { useTranslations } from 'next-intl';
import { Email } from '@mui/icons-material';
import HypeInput from '@/components/Common/TextField/HypeTextField';

export default function UiPage() {
  const t = useTranslations('ui');
  return (
    <div className="bg-darkblue-700">
      <HypeInput
        placeholder="Enter your email"
        inputType="text"
        leftIcon={<Email />}
        rightIcon={t('input_button')}
        backgroundcolor="#1C2147"
        errorState={false}
      />
    </div>
  );
}