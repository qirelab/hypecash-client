'use client';
import React, { useMemo } from 'react';
import { Box, DrawerProps, ListItemIcon, ListItemText, Typography } from '@mui/material';
import Icon from '@/components/Common/Icon/Icon';
import { setOpenTabletMenu } from '@/store/slice/LeftTabletMenu';
import languagesData from '@/store/static/Languages.json';
import { useNavBarLogic } from '../LeftNavBar/useNavBarLogic';
import HypeLanguageDropdown from '../Common/HypeLanguageDropdown/HypeLanguageDropdown';
import {
  StyledBackground, StyledDrawer,
  StyledHypeListButton, StyledLanguageDropdownContainer,
  StyledLink,
} from './LeftTabletMenu.styles';

const LeftTabletMenu: React.FC<DrawerProps> = ({ ...props }) => {
  const {
    handleMenuItemClick,
    buttonColors, status, t,
    isOpenMenu, isTablet, dispatch,
    getFilteredNavBarData, appBarT,
  } = useNavBarLogic();

  const filteredData = useMemo(() => {
    return getFilteredNavBarData(true);
  }, [status, isTablet]);

  return (
    <>
      <StyledDrawer variant="persistent" open={isOpenMenu} {...props}>
        <Box width="100%" height="100%" display="flex" flexDirection="column">
          <StyledLink href="/" passHref>
            <img src="/images/logo-new.svg" alt="logo" />
            <Typography
              fontWeight={900}
              fontSize="24px" color="#FFF">
              {appBarT('brand.hype')}<span>{appBarT('brand.cash')}</span>
            </Typography>
          </StyledLink>
          {filteredData.map(({ id, title, url, icon }) => (
            <StyledHypeListButton
              key={id}
              color={buttonColors[url]}
              onClick={() => {
                if (url === '') return;
                handleMenuItemClick(url);
              }}>
              <ListItemIcon>
                <Icon name={icon} />
              </ListItemIcon>
              <ListItemText primary={t(title)} />
            </StyledHypeListButton>
          ))}
          {isOpenMenu &&
            <StyledLanguageDropdownContainer>
              <HypeLanguageDropdown size="small" isTabletMenu={true} langs={languagesData} />
            </StyledLanguageDropdownContainer>
          }
        </Box>
      </StyledDrawer>
      <StyledBackground isOpenMenu={isOpenMenu} onClick={() => dispatch(setOpenTabletMenu(false))} />
    </>
  );
};

export default LeftTabletMenu;
