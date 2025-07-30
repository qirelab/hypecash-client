import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/routing';
import { RootState } from '@/store/store';
import { useAuthStore } from '@/hooks/use-auth-store';
import { setSelectedNavBarItem } from '@/store/slice/leftNavBar';
import LeftNavBarData from '@/store/static/LeftNavBar.json';
import { setOpenTabletMenu } from '@/store/slice/LeftTabletMenu';

export function useNavBarLogic() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const { status } = useAuthStore();
  const t = useTranslations();
  const appBarT = useTranslations('app_bar');
  const dispatch = useDispatch();
  const [openMenus, setOpenMenus] = useState<{ [key: string]: boolean }>({});
  const { section, sectionElement } = useSelector((state: RootState) => state.leftNavBarSliceMode);
  const { isOpenMenu } = useSelector((state: RootState) => state.leftTabletMenuSliceMode);
  const [isColorMenuButton, setColorMenuButton] = useState(false);
  const [isTablet, setIsTablet] = useState(false);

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
    if (isTablet) dispatch(setOpenTabletMenu(false));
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

  const buttonColors = useMemo(() => {
    let hasSuccessTabletMenuItem = false;

    const result = LeftNavBarData.reduce((acc, { url, links, id, onTabletLeft }) => {
      acc[url] = getButtonColor(id, url);
      if (onTabletLeft && acc[url] === 'success') {
        hasSuccessTabletMenuItem = true;
      }
      if (links && links.length > 0) {
        links.forEach(({ query }) => {
          acc[url + query] = getButtonColor(id, url, query);
        });
      }

      return acc;
    }, {} as { [key: string]: 'success' | 'default' });

    setColorMenuButton(hasSuccessTabletMenuItem);
    return result;
  }, [section, sectionElement]);

  const getFilteredNavBarData = (isLeftTabletNavBar: boolean = false) => {
    let data = LeftNavBarData.filter(({ mode }) =>
      mode === 'shared' ||
      (status === 'authenticated'
        ? mode === 'authenticated'
        : mode === 'unauthenticated')
    );

    if (!process.env.NEXT_PUBLIC_FEATURE_X_ENABLED || process.env.NEXT_PUBLIC_FEATURE_X_ENABLED !== 'true') {
      const hidden = ['surveys', 'leaderboard', 'rewards', 'affiliates'];
      data = data.filter(({ title }) => !hidden.includes(title));
    }

    if (!isTablet) {
      data = data.filter(({ onDesktop }) => onDesktop)
        .sort((a, b) => {
          const orderA = a.orderDesktop ?? Infinity;
          const orderB = b.orderDesktop ?? Infinity;
          return orderA - orderB;
        });
    }

    if (isTablet && !isLeftTabletNavBar) {
      data = data
        .filter(({ onTablet }) => onTablet)
        .sort((a, b) => {
          const orderA = a.orderTablet ?? Infinity;
          const orderB = b.orderTablet ?? Infinity;
          return orderA - orderB;
        });
    }

    if (isTablet && isLeftTabletNavBar) {
      data = data
        .filter(({ onTabletLeft }) => onTabletLeft)
        .sort((a, b) => {
          const orderA = a.orderTabletLeft ?? Infinity;
          const orderB = b.orderTabletLeft ?? Infinity;
          return orderA - orderB;
        });
    }

    return data;
  };

  useEffect(() => {
    let sectionElement = searchParams.get('tab');
    const pathParts = pathname.split('/').filter(Boolean);
    const isProtectedRoute = /\/dashboard/.test(pathname);
    let section;
    if (pathname.includes('/my-offers')) {
      if (!isTablet) {
        section = 'dashboard/offers';
        sectionElement = '/dashboard/my-offers';
      } else {
        section = 'dashboard/my-offers';
      }
    } else if (isProtectedRoute) {
      section = 'dashboard/' + pathParts[1];
    }
    else
      section = pathParts[0] || null;

    dispatch(setSelectedNavBarItem([`/${section}`, sectionElement]));
  }, [pathname, isTablet]);

  useEffect(() => {
    document.body.style.overflow = isOpenMenu ? 'hidden' : '';
    document.body.style.paddingRight = isOpenMenu ? '14px' : '';

    return () => {
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
    };
  }, [isOpenMenu]);

  useEffect(() => {
    const handleResize = () => {
      setIsTablet(window.innerWidth <= 1024);
      if (window.innerWidth > 1024) dispatch(setOpenTabletMenu(false));
    };
    handleResize();

    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return {
    getFilteredNavBarData,
    searchParams,
    getButtonColor,
    handleMenuItemClick,
    toggleMenu,
    buttonColors,
    pathname,
    status,
    t, appBarT,
    openMenus,
    isOpenMenu,
    isTablet,
    setIsTablet,
    dispatch,
    isColorMenuButton,
  };
}