'use client';
import React, { useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { DrawerProps, List, ListItemIcon, ListItemText } from '@mui/material';
import { CaretDown, CaretUp, CrownSimple, MoneyWavy, Notepad, PiggyBank, SketchLogo, Tag, UsersThree } from '@/icons';
import { setSelectedNavBarItem } from '@/store/slice/leftNavBar';
import { RootState } from '@/store/store';
import { useAuthStore } from '@/hooks/use-auth-store';
import HypeListButton from '../Common/HypeList/HypeList';
import { HypeDropdownCollapse } from '../Common/HypeList/HypeList.styles';
import HypeChip from '../Common/HypeChip/HypeChip';
import { StyledDrawer, StyledHypeListButton } from './LeftNavBar.styles';

const LeftNavBar: React.FC<DrawerProps> = ({ ...props }) => {
  const { status } = useAuthStore();
  const [openMenu, setOpenMenu] = useState(false);
  const dispatch = useDispatch();
  const { section, sectionElement } = useSelector((state: RootState) => state.leftNavBarSliceMode);

  const handleClick = () => setOpenMenu(!openMenu);

  const getButtonColor = (item: string, subItem?: string): 'success' | 'default' =>
    section === item && (!subItem || sectionElement === subItem) ? 'success' : 'default';

  const handleMenuItemClick = (item: string, subItem?: string) => {
    dispatch(setSelectedNavBarItem([item, subItem || null]));
  };

  const buttonColors = useMemo(() => {
    return {
      earn: getButtonColor('earn'),
      offers: getButtonColor('offers'),
      surveys: getButtonColor('surveys'),
      cashout: getButtonColor('cashout'),
      leaderboard: getButtonColor('leaderboard'),
      rewards: getButtonColor('rewards'),
      affiliates: getButtonColor('affiliates'),
      myOffers: getButtonColor('offers', 'my offers'),
      allOffers: getButtonColor('offers', 'all'),
      gameOffers: getButtonColor('offers', 'game'),
      otherOffers: getButtonColor('offers', 'other'),
    };
  }, [section, sectionElement]);

  return (
    <StyledDrawer variant="persistent" open {...props}>
      <StyledHypeListButton
        color={buttonColors.earn}
        onClick={() => handleMenuItemClick('earn')}
      >
        <ListItemIcon>
          <PiggyBank />
        </ListItemIcon>
        <ListItemText primary="earn" />
      </StyledHypeListButton>
      {status === 'authenticated' && (
        <>
          <StyledHypeListButton
            onClick={() => handleClick()}
            color={buttonColors.offers}
          >
            <ListItemIcon>
              <Tag />
            </ListItemIcon>
            <ListItemText primary="offers" />
            {openMenu ? <CaretUp /> : <CaretDown />}
          </StyledHypeListButton>

          <HypeDropdownCollapse in={openMenu} timeout="auto" unmountOnExit>
            <List disablePadding>
              <HypeListButton
                color={buttonColors.myOffers}
                onClick={() => handleMenuItemClick('offers', 'my offers')}
              >
                <ListItemText primary="my offers" />
              </HypeListButton>
              <HypeListButton
                color={buttonColors.allOffers}
                onClick={() => handleMenuItemClick('offers', 'all')}
              >
                <ListItemText primary="all" />
                <HypeChip label="145" size="small" color={buttonColors.allOffers} />
              </HypeListButton>
              <HypeListButton
                color={buttonColors.gameOffers}
                onClick={() => handleMenuItemClick('offers', 'game')}
              >
                <ListItemText primary="game" />
                <HypeChip label="145" size="small" color={buttonColors.gameOffers} />
              </HypeListButton>
              <HypeListButton
                color={buttonColors.otherOffers}
                onClick={() => handleMenuItemClick('offers', 'other')}
              >
                <ListItemText primary="other" />
                <HypeChip label="145" size="small" color={buttonColors.otherOffers} />
              </HypeListButton>
            </List>
          </HypeDropdownCollapse>

          <StyledHypeListButton
            color={buttonColors.surveys}
            onClick={() => handleMenuItemClick('surveys')}
          >
            <ListItemIcon>
              <Notepad />
            </ListItemIcon>
            <ListItemText primary="surveys" />
          </StyledHypeListButton>
        </>
      )}

      <StyledHypeListButton
        color={buttonColors.cashout}
        onClick={() => handleMenuItemClick('cashout')}
      >
        <ListItemIcon>
          <MoneyWavy />
        </ListItemIcon>
        <ListItemText primary="cashout" />
      </StyledHypeListButton>

      {status === 'authenticated' && (
        <>
          <StyledHypeListButton
            color={buttonColors.leaderboard}
            onClick={() => handleMenuItemClick('leaderboard')}
          >
            <ListItemIcon>
              <CrownSimple />
            </ListItemIcon>
            <ListItemText primary="leaderboard" />
          </StyledHypeListButton>

          <StyledHypeListButton
            color={buttonColors.rewards}
            onClick={() => handleMenuItemClick('rewards')}
          >
            <ListItemIcon>
              <SketchLogo />
            </ListItemIcon>
            <ListItemText primary="rewards" />
          </StyledHypeListButton>

          <StyledHypeListButton
            color={buttonColors.affiliates}
            onClick={() => handleMenuItemClick('affiliates')}
          >
            <ListItemIcon>
              <UsersThree />
            </ListItemIcon>
            <ListItemText primary="affiliates" />
          </StyledHypeListButton>
        </>)}
    </StyledDrawer>
  );
};

export default LeftNavBar;
