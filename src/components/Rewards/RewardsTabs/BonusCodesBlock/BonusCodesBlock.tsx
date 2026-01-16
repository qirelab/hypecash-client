import { ChangeEvent, useState } from 'react';
import { Typography } from '@mui/material';
import { AxiosError } from 'axios';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import Link from 'next/link';
import { handleBonusCode } from '@/api/rewards';
import {
  StyledBlockContainer,
  StyledSocialsContainer,
  StyledInput,
  StyledHypeButtonInput,
} from './BonusCodesBlock.styles';

const SOCIALS = [
  {
    href: 'https://facebook.com',
    alt: 'facebook',
    src: '/images/fb.png',
  },
  {
    href: 'https://instagram.com',
    alt: 'instagram',
    src: '/images/instagram.png',
  },
  {
    href: 'https://x.com',
    alt: 'x.com',
    src: '/images/xcom.png',
  },
];

const BonusCodesBlock: React.FC = () => {
  const t = useTranslations();
  const [bonusCode, setBonusCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorText, setErrorText] = useState('');

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const code = e.target.value;
    setBonusCode(code);
  };

  const handleApply = async () => {
    setIsLoading(true);
    try {
      await handleBonusCode(bonusCode);
      setErrorText('');
    } catch (error) {
      if (error instanceof AxiosError) {
        if (error.status === 400 || error.status === 404) setErrorText(`*${t('bonus_code_invalid')}`);
        if (error.status === 409) setErrorText(`*${t('bonus_code_used')}`);
      };
    } finally {
      setIsLoading(false);
    };
  };

  return (
    <StyledBlockContainer>
      <Typography
        fontWeight={700}
        fontSize="24px"
        textAlign="center"
        color="#FFF"
      >
        {t('have_bonus_code')}
      </Typography>
      <Typography
        fontWeight={700}
        fontSize="16px"
        color="#A7B1F4"
        textAlign="center"
        marginTop="10px"
      >
        {t('follow_socials')}
      </Typography>
      <StyledSocialsContainer>
        {SOCIALS.map(({ href, alt, src }) => (
          <Link key={alt} href={href} target="_blank" prefetch={false}>
            <Image src={src} alt={alt} width={48} height={48} />
          </Link>
        ))}
      </StyledSocialsContainer>
      <StyledInput
        value={bonusCode}
        inputType="text"
        placeholder={t('bonus_code_placeholder')}
        righticon={
          <StyledHypeButtonInput
            disableRipple
            color="success"
            onClick={handleApply}
          >
            {t('apply')}
          </StyledHypeButtonInput>
        }
        backgroundcolor="#1C2147"
        onChange={handleChange}
        disabled={isLoading}
        error={Boolean(errorText)}
        helperText={errorText}
      />
    </StyledBlockContainer>
  );
};

export default BonusCodesBlock;
