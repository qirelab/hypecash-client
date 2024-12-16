import { Box, styled } from '@mui/system';

export const StyledCheckboxContainer = styled(Box)(() => ({
  height: '42px',
  width: '150px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  backgroundColor: '#4D54924D',
  borderRadius: '8px',
  padding: '10px',
}));

export type FilterCheckboxProps =
  | { isAndroid: true; isIos?: never; isDesktop?: never }
  | { isIos: true; isAndroid?: never; isDesktop?: never }
  | { isDesktop: true; isAndroid?: never; isIos?: never };

export type PlatformType = 'android' | 'ios' | 'desktop';

export interface PlatformConfig {
  logo: React.ReactNode;
  label: string;
}