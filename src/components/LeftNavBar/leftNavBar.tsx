'use client';
import React, { useMemo } from 'react';
import { DrawerProps, List, ListItemIcon, ListItemText } from '@mui/material';
import { CaretDown, CaretUp, Menu } from '@/icons';
import HypeListButton from '@/components/Common/HypeList/HypeList';
import { HypeDropdownCollapse } from '@/components/Common/HypeList/HypeList.styles';
import Icon from '@/components/Common/Icon/Icon';
import { setOpenTabletMenu } from '@/store/slice/LeftTabletMenu';
import { useDeviceDetect } from '@/hooks/use-device-detect';
import { StyledDrawer, StyledHypeListButton, StyledListItemText } from './LeftNavBar.styles';
import { useNavBarLogic } from './useNavBarLogic';

const LeftNavBar: React.FC<DrawerProps> = ({ ...props }) => {
  const { desktopOS, isDesktop } = useDeviceDetect();

  const {
    handleMenuItemClick, toggleMenu,
    buttonColors, status,
    t, openMenus, isOpenMenu,
    isTablet, dispatch,
    getFilteredNavBarData, isColorMenuButton,
  } = useNavBarLogic();

  const filteredData = useMemo(() => {
    return getFilteredNavBarData();
  }, [status, isTablet]);

  const withRightPadding = isDesktop && ['windows', 'linux'].includes(desktopOS) && isOpenMenu;

  return (
    <StyledDrawer variant="persistent" ModalProps={{}} withRightPadding={withRightPadding} open {...props}>
      {isTablet && status === 'authenticated' &&
        <StyledHypeListButton
          isLoggedIn={status === 'authenticated'}
          color={isColorMenuButton ? 'success' : 'default'}
          onClick={() => {
            dispatch(setOpenTabletMenu(!isOpenMenu));
          }}>
          <ListItemIcon>
            <Menu />
          </ListItemIcon>
        </StyledHypeListButton>
      }
      {filteredData.map(({ id, title, url, icon, links }) => (
        <div key={id}>
          <StyledHypeListButton
            isLoggedIn={status === 'authenticated'}
            color={buttonColors[url]}
            onClick={() => {
              if (links.length > 0) toggleMenu(id);
              else handleMenuItemClick(url);
            }}>
            <ListItemIcon>
              <Icon name={icon} />
            </ListItemIcon>
            <StyledListItemText primary={t(title)} />
            {links.length > 0 && !isTablet && (openMenus[id] ? <CaretUp /> : <CaretDown />)}
          </StyledHypeListButton>
          {links.length > 0 && (
            <HypeDropdownCollapse in={openMenus[id]} timeout="auto" unmountOnExit>
              <List disablePadding>
                {links.map(({ id: linkId, title: linkTitle, query }) => (
                  <HypeListButton key={linkId}
                    color={buttonColors[url + query]}
                    onClick={() => handleMenuItemClick(url, query)}
                  >
                    <ListItemText primary={t(linkTitle)} />
                  </HypeListButton>
                ))}
              </List>
            </HypeDropdownCollapse>
          )}
        </div>
      ))}
    </StyledDrawer>
  );
};

export default LeftNavBar;
