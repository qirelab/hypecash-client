import { ChangeEvent, useState } from 'react';
import { Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import Link from 'next/link';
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
  const [error, setError] = useState(false);
  const errorText = error ? t('bonus_code_invalid') : '';

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const code = e.target.value;
    setBonusCode(code);
  };

  const handleApply = async () => {
    // update when BE api will be implemented
    setIsLoading(true);
    try {
      await new Promise((res) => setTimeout(res, 1500));
    } catch {
      setError(true);
    } finally {
      setIsLoading(false);
    }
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
        placeholder="Bonus code"
        righticon={
          <StyledHypeButtonInput
            disableRipple
            color="success"
            onClick={handleApply}
            disabled={isLoading}
          >
            {t('apply')}
          </StyledHypeButtonInput>
        }
        backgroundcolor="#1C2147"
        onChange={handleChange}
        disabled={isLoading}
        error={error}
        helperText={errorText}
      />
    </StyledBlockContainer>
  );
};

export default BonusCodesBlock;
