import { Drawer, ListItemText, styled } from '@mui/material';
import HypeListButton from '../Common/HypeList/HypeList';

export const StyledDrawer = styled(Drawer, {
  shouldForwardProp: (prop: string) => !['withRightPadding'].includes(prop),
})<{ withRightPadding: boolean }>(({ withRightPadding }) => ({
  '& .MuiDrawer-paper': {
    background: 'none',
    color: '#fff',
    width: '256px',
    border: 'none',
    top: '167px',
    bottom: 'auto',
    height: 'calc(100vh - 167px)',
    overflowY: 'auto',
    overflowX: 'hidden',
    msOverflowStyle: 'none',
    scrollbarWidth: 'none',
    '&::-webkit-scrollbar': {
      display: 'none',
    },
  },
  '@media (width <= 1024px)': {
    '& .MuiDrawer-paper': {
      paddingRight: withRightPadding ? '14px' : '0px',
      background: '#3E4479',
      borderTop: 'solid 1px #4E548A',
      height: 'auto',
      width: '100%',
      top: 'auto',
      bottom: 0,
      left: 0,
      right: 0,
      flexDirection: 'row',
      overflowY: 'hidden',
      '& > div': {
        flex: 1,
        position: 'relative',
        '&:not(:last-child)::after': {
          content: '""',
          right: 0,
          top: '50%',
          transform: 'translateY(-50%)',
          width: '1px',
          height: '24px',
          position: 'absolute',
          background: '#4E548A',
        },
      },
    },
  },
}));

export const StyledHypeListButton = styled(HypeListButton)<{ isLoggedIn?: boolean }>(({ isLoggedIn }) => ({
  flexGrow: 0,
  height: '60px',
  '@media (width <= 1024px)': {
    width: '100%',
    height: '48px',
    justifyContent: 'center',
    '& > .MuiListItemText-root': {
      flex: 'unset',
    },
    ...(isLoggedIn && {
      flexDirection: 'column',
      padding: 'unset',
      alingItems: 'center',
      justifyContent: 'center',
      '& .MuiTypography-root': {
        fontSize: '10px',
        marginTop: '5px',
      },
      '& > .MuiListItemIcon-root, & > .MuiListItemText-root': {
        marginRight: 'unset',
        marginTop: 'unset',
        marginBottom: 'unset',
        flex: 'none',
      },
      '& > svg': {
        display: 'none',
      },
    }),
  },
}));

export const StyledListItemText = styled(ListItemText)(() => ({
  '@media (width <= 470px)': {
    '& .MuiTypography-root': {
      fontSize: '8px !important',
    },
  },
}));
