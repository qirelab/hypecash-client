'use client';
import { Box, BoxProps, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import React from 'react';
import { usePathname } from 'next/navigation';
import { Link } from '@/i18n/routing';
import { useBreakpoint } from '@/hooks/use-breakpoint';
import HypeLanguageDropdown from '@/components/Common/HypeLanguageDropdown/HypeLanguageDropdown';
import languagesData from '@/store/static/Languages.json';
import linksData from './linksData.json';
import {
  StyledBoxContainerFooter,
  StyledBoxLogoContainerFooter,
  StyledLinkContainerFooter,
  StyledLinkItemFooter,
  StyledLinksContainer,
  StyledLinkTitle,
  StyledTextLogo,
} from './Footer.styles';

const Footer: React.FC<BoxProps> = ({ ...props }) => {
  const pathname = usePathname();
  const tAuth = useTranslations('auth_block');
  const tFooter = useTranslations('footer');
  const { isTablet } = useBreakpoint();
  const hiddenLinks = ['/how-it-works', '/faq', '/business-inquiries', '/support', '/blog'];
  const hideFooter = isTablet && pathname.includes('/chat');

  if (hideFooter) return null;

  return (
    <footer>
      <StyledBoxContainerFooter
        {...props}
      >
        <Box>
          <StyledBoxLogoContainerFooter>
            <img
              src="/images/logo-new.svg"
              alt="logo"
            />
            <StyledTextLogo>
              Hype<span>Cash</span>
            </StyledTextLogo>
          </StyledBoxLogoContainerFooter>
        </Box>
        <StyledLinksContainer>
          {process.env.NEXT_PUBLIC_FEATURE_X_ENABLED === 'true' &&
            <StyledLinkContainerFooter alignItems="center">
              <Typography component="h4" marginBottom="8px">{tFooter('language')}</Typography>
              <HypeLanguageDropdown size="medium" langs={languagesData} />
            </StyledLinkContainerFooter>
          }
          <StyledLinkContainerFooter alignItems="start">
            <StyledLinkTitle
              component="h4"
            >
              {tFooter('about.title')}
            </StyledLinkTitle>
            <ul>
              {linksData.about
                .filter(({ href }) => {
                  const isFeatureEnabled = process.env.NEXT_PUBLIC_FEATURE_X_ENABLED === 'true';
                  return isFeatureEnabled || !hiddenLinks.includes(href);
                })
                .map(({ href, tFooterKey, useTAuth }) => (
                  <li key={href}>
                    <Link href={href}>
                      <StyledLinkItemFooter>{useTAuth ? tAuth(tFooterKey) : tFooter(tFooterKey)}</StyledLinkItemFooter>
                    </Link>
                  </li>
                ))}
            </ul>
          </StyledLinkContainerFooter>
          {process.env.NEXT_PUBLIC_FEATURE_X_ENABLED === 'true' &&
            <StyledLinkContainerFooter alignItems="start">
              <StyledLinkTitle
                component="h4"
              >
                {tFooter('support.title')}
              </StyledLinkTitle>
              <ul>
                {linksData.support
                  .filter(({ href }) => {
                    const isFeatureEnabled = process.env.NEXT_PUBLIC_FEATURE_X_ENABLED === 'true';
                    return isFeatureEnabled || !hiddenLinks.includes(href);
                  })
                  .map(({ href, tFooterKey }) => (
                    <li key={href}>
                      <Link href={href}>
                        <StyledLinkItemFooter>{tFooter(tFooterKey)}</StyledLinkItemFooter>
                      </Link>
                    </li>
                  ))}
              </ul>
            </StyledLinkContainerFooter>
          }
        </StyledLinksContainer>
      </StyledBoxContainerFooter>
    </footer>
  );
};

export default Footer;
