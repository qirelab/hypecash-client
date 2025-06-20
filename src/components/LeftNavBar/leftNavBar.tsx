'use client';
import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { DrawerProps, List, ListItemIcon, ListItemText } from '@mui/material';
import { CaretDown, CaretUp } from '@/icons';
import { setSelectedNavBarItem } from '@/store/slice/leftNavBar';
import { RootState } from '@/store/store';
import { useAuthStore } from '@/hooks/use-auth-store';
import HypeListButton from '@/components/Common/HypeList/HypeList';
import { HypeDropdownCollapse } from '@/components/Common/HypeList/HypeList.styles';
import { usePathname, useRouter } from '@/i18n/routing';
import LeftNavBarData from '@/store/static/LeftNavBar.json';
import Icon from '@/components/Common/Icon/Icon';
import { StyledDrawer, StyledHypeListButton } from './LeftNavBar.styles';

const LeftNavBar: React.FC<DrawerProps> = ({ ...props }) => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const { status } = useAuthStore();
  const t = useTranslations();
  const dispatch = useDispatch();
  const [openMenus, setOpenMenus] = useState<{ [key: string]: boolean }>({});
  const { section, sectionElement } = useSelector((state: RootState) => state.leftNavBarSliceMode);

  const getButtonColor = (id: string, item: string, subItem?: string): 'success' | 'default' => {
    if (section === item) {
      setOpenMenus((prev) => ({
        ...prev,
        [id]: true,
      }));

      return (!subItem || sectionElement === subItem) ? 'success' : 'default';
    }
    return 'default';
  };

  const handleMenuItemClick = (url: string, query?: string) => {
    dispatch(setSelectedNavBarItem([url, query || null]));

    if (query === '/dashboard/my-offers') {
      router.push(`${query}`);
    } else {
      router.push(query ? `${url}?tab=${query}` : url);
    }
  };

  const toggleMenu = (id: string) => {
    setOpenMenus((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  useEffect(() => {
    let sectionElement = searchParams.get('tab');
    const pathParts = pathname.split('/').filter(Boolean);
    const isProtectedRoute = /\/dashboard/.test(pathname);
    let section;
    if (pathname.includes('/my-offers')) {
      section = 'dashboard/offers';
      sectionElement = '/dashboard/my-offers';
    } else if (isProtectedRoute) {
      section = 'dashboard/' + pathParts[1];
    }
    else
      section = pathParts[0] || null;

    dispatch(setSelectedNavBarItem([`/${section}`, sectionElement]));
  }, [pathname]);

  const buttonColors = useMemo(() => {
    return LeftNavBarData.reduce((acc, { url, links, id }) => {
      acc[url] = getButtonColor(id, url);
      if (links && links.length > 0) {
        links.forEach(({ query }) => {
          acc[url + query] = getButtonColor(id, url, query);
        });
      }

      return acc;
    }, {} as { [key: string]: 'success' | 'default' });
  }, [section, sectionElement]);

  return (
    <StyledDrawer variant="persistent" open {...props}>
      {LeftNavBarData
        .filter(({ mode }) =>
          mode === 'shared' ||
          (status === 'authenticated'
            ? mode === 'authenticated'
            : mode === 'unauthenticated')
        )
        .filter(({ title }) => {
          const hidden = ['surveys', 'leaderboard', 'rewards', 'affiliates'];
          const isFeatureEnabled = process.env.NEXT_PUBLIC_FEATURE_X_ENABLED === 'true';
          return isFeatureEnabled || !hidden.includes(title);
        })
        .map(({ id, title, url, icon, links }) => (
          <div key={id}>
            <StyledHypeListButton
              color={buttonColors[url]}
              onClick={() => {
                if (links.length > 0) toggleMenu(id);
                else handleMenuItemClick(url);
              }}>
              <ListItemIcon>
                <Icon name={icon} />
              </ListItemIcon>
              <ListItemText primary={t(title)} />
              {links.length > 0 && (openMenus[id] ? <CaretUp /> : <CaretDown />)}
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
