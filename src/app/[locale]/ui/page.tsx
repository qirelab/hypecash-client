'use client';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { Box, FormControl, InputLabel, ListItemIcon, MenuItem, Select, Typography } from '@mui/material';
import HypeModal from '@/components/Common/HypeModal/HypeModal';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import HypeInput from '@/components/Common/TextField/HypeTextField';
import { Alien, Message, Star } from '@/icons';
import HypeCheckbox from '@/components/Common/Checkbox/HypeCheckbox';
import HypeRadio from '@/components/Common/HypeRadioButton/HypeRadio';
import HypeFormControl from '@/components/Common/HypeSelect/HypeSelect';
import { HypeInputLabel, HypeMenu } from '@/components/Common/HypeSelect/HypeSelect.styles';

export default function UiPage() {
  const t = useTranslations('ui');
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-darkblue-700">
      <HypeButton texttransform="uppercase" variant="contained"
        color="success" width="150px" height="40px" borderradius="8px">
        {t('sign_in')}
      </HypeButton>
      <HypeInput
        placeholder={t('input_placeholder')}
        inputType="text"
        leftIcon={<Message size="24px" />}
        rightIcon={t('input_button')}
        backgroundcolor="#1C2147"
      />
      <>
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
      </>
      <HypeCheckbox color="error" label={<Typography>{t('checkbox_label1')}</Typography>} />
      <HypeRadio />
      sadda
      <HypeFormControl>
          <HypeMenu value={10}><Alien></Alien>Ten</HypeMenu>
          <HypeMenu value={20}>Twenty</HypeMenu>
          <HypeMenu value={30}>Thirty</HypeMenu>
      </HypeFormControl>
    </div>
  );
}