'use client';
import { Box, BoxProps, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import React from 'react';
import { Link } from '@/i18n/routing';
import HypeLanguageDropdown from '@/components/Common/HypeLanguageDropdown/HypeLanguageDropdown';
import { languages } from '@/components/Common/HypeLanguageDropdown/language';
import {
  StyledBoxContainerFooter,
  StyledBoxLogoContainerFooter,
  StyledLinkContainerFooter,
  StyledLinkItemFooter,
} from './Footer.styles';
import linksData from './linksData.json';

const Footer: React.FC<BoxProps> = ({ ...props }) => {
  const tAppBar = useTranslations('app_bar');
  const tAuth = useTranslations('auth_block');
  const tFooter = useTranslations('footer');

  return (
    <footer>
      <StyledBoxContainerFooter
        {...props}
      >
        <Box>
          <StyledBoxLogoContainerFooter
          >
            <img
              src="/images/logo.png"
              alt="logo"
            />
            <Typography
              fontWeight={900}
              fontSize={40}
            >
              {tAppBar('brand.hype')}<span>{tAppBar('brand.cash')}</span>
            </Typography>
          </StyledBoxLogoContainerFooter>
        </Box>
        <Box
          display="flex"
          gap="40px"
          flexWrap="nowrap"
        >
          <StyledLinkContainerFooter alignItems="center">
            <Typography component="h4">{tFooter('language')}</Typography>
            <HypeLanguageDropdown size="medium" langs={languages}></HypeLanguageDropdown>
          </StyledLinkContainerFooter>
          <StyledLinkContainerFooter alignItems="start">
            <Typography
              component="h4"
              marginBottom="8px"
            >
              {tFooter('about.title')}
            </Typography>
            <ul>
              {linksData.about.map(({ href, tFooterKey, useTAuth }) => (
                <li key={href}>
                  <Link href={href}>
                    <StyledLinkItemFooter>{useTAuth ? tAuth(tFooterKey) : tFooter(tFooterKey)}</StyledLinkItemFooter>
                  </Link>
                </li>
              ))}
            </ul>
          </StyledLinkContainerFooter>
          <StyledLinkContainerFooter alignItems="start">
            <Typography
              component="h4"
              marginBottom="8px"
            >
              {tFooter('support.title')}
            </Typography>
            <ul>
              {linksData.support.map(({ href, tFooterKey }) => (
                <li key={href}>
                  <Link href={href}>
                    <StyledLinkItemFooter>{tFooter(tFooterKey)}</StyledLinkItemFooter>
                  </Link>
                </li>
              ))}
            </ul>
          </StyledLinkContainerFooter>
        </Box>
      </StyledBoxContainerFooter>
    </footer>
  );
};

export default Footer;
