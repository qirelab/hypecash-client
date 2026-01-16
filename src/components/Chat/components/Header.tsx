import { useState, type MouseEvent } from 'react';
import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useDispatch } from 'react-redux';
import Image from 'next/image';
import { ArrowRightSecond, Headset, Online, Lock, Close } from '@/icons';
import { closeChat } from '@/store/slice/chat';
import { useBreakpoint } from '@/hooks/use-breakpoint';
import { StyledHeaderMenu, StyledHelpCenterButton, StyledMenu, StyledMenuItem } from './Header.styles';

interface Props {
  onlineCount: number;
  onHelpCenterClick: () => void;
}

const Header: React.FC<Props> = ({ onlineCount = 1, onHelpCenterClick }) => {
  const t = useTranslations();
  const dispatch = useDispatch();
  const { width } = useBreakpoint();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const menuOpen = Boolean(anchorEl);
  const showCloseButton = width >= 1024 && width <= 1458;

  const handleOpenMenu = (event: MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  const handleChannelClick = (channel: 'general' | 'vip') => () => {
    console.log({ channel });
  };

  const handleCloseChat = () => {
    dispatch(closeChat());
  };

  return (
    <Box display="flex" alignItems="center" height="100%">
      <Typography fontWeight={700} display="flex" alignItems="center" gap="10px">
        <Online size={16} />{onlineCount} {t('online')}
      </Typography>
      <Box display="flex" gap="4px" ml="auto" height="44px">
        <StyledHeaderMenu id="menu-button" variant="outlined" onClick={handleOpenMenu}>
          <Image src="/images/general-chat.svg" alt="general-chat-icon" width={36} height={36} />
          <ArrowRightSecond size={24} />
        </StyledHeaderMenu>
        <StyledHelpCenterButton variant="outlined" onClick={onHelpCenterClick}><Headset /></StyledHelpCenterButton>
        {showCloseButton && <StyledHelpCenterButton variant="outlined" onClick={handleCloseChat}>
          <Close fill="#A7B1F4" />
        </StyledHelpCenterButton>}
      </Box>
      <StyledMenu
        anchorEl={anchorEl}
        open={menuOpen}
        onClose={handleCloseMenu}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
      >
        <StyledMenuItem onClick={handleChannelClick('general')}>
          <Image src="/images/general-chat.svg" alt="general-chat-icon" width={28} height={28} />
          <Typography fontWeight={700}>General (2000)</Typography>
        </StyledMenuItem>
        <StyledMenuItem onClick={handleChannelClick('vip')}>
          <Image src="/images/vip-chat.svg" alt="vip-chat-icon" width={28} height={28} />
          <Typography fontWeight={700}>Vip (35)</Typography>
          <Lock size={20} fill="#A7B1F4" />
        </StyledMenuItem>
      </StyledMenu>
    </Box>
  );
};

export default Header;
