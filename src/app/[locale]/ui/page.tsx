'use client';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { Box, ListItemIcon, ListItemText, MenuItem, Typography } from '@mui/material';
import HypeModal from '@/components/Common/HypeModal/HypeModal';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import HypeInput from '@/components/Common/TextField/HypeTextField';
import { Alien, CaretDown, CaretUp, Message, Money, PiggyBank, Star, RocketLaunch, Lock } from '@/icons';
import HypeCheckbox from '@/components/Common/Checkbox/HypeCheckbox';
import HypeRadio from '@/components/Common/HypeRadioButton/HypeRadio';
import HypeListButton from '@/components/Common/HypeList/HypeList';
import HypeChip from '@/components/Common/Chip/HypeChip';
import HypeAlert from '@/components/Common/HypeAlert/HypeAlert';
import HypeSelect from '@/components/Common/HypeSelect/HypeSelect';
import HypeLinearProgress from '@/components/Common/HypeLinearProgress/HypeLinearProgress';
import HypePagination from '@/components/Common/HypePagination/HypePagination';
import HypeAvatar from '@/components/Common/HypeAvatar/HypeAvatar';
import HypeTooltip from '@/components/Common/HypeTooltip/HypeTooltip';
import HypeSwitch from '@/components/Common/HypeSwitch/HypeSwitch';

export default function UiPage() {
  const t = useTranslations('ui');
  const [open, setOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(false);

  const handleClick = () => {
    setOpenMenu(!openMenu);
  };

  return (
    <Box
      className="bg-darkblue-700"
      display="flex"
      flexDirection="column"
      alignItems="center"
      gap="32px"
      padding="32px"
    >
      <Box display="flex" gap="16px" alignItems="center">
        <HypeButton
          texttransform="uppercase"
          variant="contained"
          color="success"
          width="150px"
          height="40px"
          borderradius="8px"
        >
          {t('sign_in')}
        </HypeButton>
        <HypeInput
          placeholder={t('input_amount_placeholder')}
          inputType="text"
          leftIcon={<Message size="24px" />}
          rightIcon={t('input_amount_button')}
          backgroundcolor="#1C2147"
        />
      </Box>

      <Box>
        <HypeButton onClick={() => setOpen(true)}>Test modal</HypeButton>
        <HypeModal open={open} onClose={() => setOpen(false)}>
          <Box width="300px">
            <Typography fontSize="19px" fontWeight="900">
              Hello
            </Typography>
            <Typography textAlign="center">
              The evening mist enveloped the city as an old cat, curled up
              in a ball on the windowsill, gazed thoughtfully out the
              window. The leaves of the trees, softly rustling, fell
              to the ground, creating a melodic rhythm, as if someone
              was invisibly playing the strings of autumn. In the
              distance, the lights reflected in the river, like the
              eyes of a wise old man. Everything seemed calm, yet there
              was a slight sense of unease in the air, as if the world
              was preparing for something big and important
            </Typography>
          </Box>
        </HypeModal>
      </Box>

      <Box display="flex" gap="16px" alignItems="center">
        <HypeCheckbox label={<Typography>I agree</Typography>} />
        <HypeRadio />
      </Box>
      <Box display="flex" flexDirection="column" width="300px">
        <HypeListButton color="success">
          <ListItemIcon>
            <Money />
          </ListItemIcon>
          <ListItemText primary={t('list_button_games')} />
        </HypeListButton>
        <HypeListButton onClick={handleClick}>
          <ListItemIcon>
            <PiggyBank />
          </ListItemIcon>
          <ListItemText primary={t('list_button_games')} />
          {openMenu ? <CaretUp /> : <CaretDown />}
        </HypeListButton>
      </Box>

      <Box display="flex" gap="16px" alignItems="center">
        <HypeChip label="$1,600" size="medium" backgroundcolor="#3E4479" textcolor="white" />
        <HypeChip label="145" size="small" color="success" />
      </Box>

      <Box display="flex" gap="16px" flexDirection="column" >
        <HypeAlert severity="success" width="470px">Successful password change</HypeAlert>
        <HypeAlert severity="info" width="470px">
          Stake.us crypto withdrawals are sent within a few minutes.
          Minimum cashout to Stake.us is $0.10. We recommend you withdraw to a verified account.
        </HypeAlert>
      </Box>
      <Box>
        <HypeSelect width="210px" height="40px" defaultValue={20}>
          <MenuItem value={10}><Alien />Most Popular</MenuItem>
          <MenuItem value={20}><Star />Most Popular</MenuItem>
          <MenuItem value={30}><RocketLaunch />Most Popular</MenuItem>
        </HypeSelect>
      </Box>

      <HypeLinearProgress variant="determinate" value={50} />
      <HypePagination count={10} shape="rounded" />
      <HypeAvatar size="128px">NK</HypeAvatar>
      <HypeTooltip variant="dark" placement="left-start" title={t('tooltip.reach_level_100_to_unlock')}>
        <Lock size="36px" fill="white"/>
      </HypeTooltip>
      <HypeTooltip variant="light" placement="top" title={t('tooltip.survey_partners_connect')}>
        <Lock size="36px" fill="white"/>
      </HypeTooltip>
      <HypeSwitch />
    </Box>
  );
}
