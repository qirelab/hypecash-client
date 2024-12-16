import { Box, Typography } from '@mui/material';
import { AndroidLogo, AppleLogo, Desktop } from '@/icons';
import HypeCheckbox from '@/components/Common/HypeCheckbox/HypeCheckbox';
import { FilterCheckboxProps, PlatformConfig, PlatformType, StyledCheckboxContainer } from './FilterSection.styles';


const platformConfigs: Record<PlatformType, PlatformConfig> = {
  android: {
    logo: <AndroidLogo size="20px" fill="#A7B1F4" />,
    label: 'Android',
  },
  ios: {
    logo: <AppleLogo size="20px" fill="#A7B1F4" />,
    label: 'iOS',
  },
  desktop: {
    logo: <Desktop size="20px" fill="#A7B1F4" />,
    label: 'Desktop',
  },
};

const FilterCheckbox: React.FC<FilterCheckboxProps & {
  checked: boolean;
  onChange: (checked: boolean) => void;
}> = ({ checked, onChange, ...props }) => {
  const platform = props.isAndroid
    ? 'android'
    : props.isIos
      ? 'ios'
      : props.isDesktop
        ? 'desktop'
        : null;
  if (!platform) {
    return null;
  }
  const { logo, label } = platformConfigs[platform];
  return (
    <StyledCheckboxContainer>
      <Box display="flex" alignItems="center" gap="10px">
        {logo}
        <Typography variant="subtitle1" fontWeight={500}>
          {label}
        </Typography>
      </Box>
      <HypeCheckbox color="success"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
    </StyledCheckboxContainer>
  );
};

export default FilterCheckbox;