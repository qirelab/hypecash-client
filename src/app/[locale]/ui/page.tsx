'use client';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { Avatar, Box, Card, CardActions, CardContent, CardHeader, ListItem, ListItemAvatar, ListItemIcon, ListItemText, Typography } from '@mui/material';
import HypeModal from '@/components/Common/HypeModal/HypeModal';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import HypeInput from '@/components/Common/TextField/HypeTextField';
import { ArrowRight, CaretDown, CaretUp, Message, Money, PiggyBank } from '@/icons';
import HypeCheckbox from '@/components/Common/Checkbox/HypeCheckbox';
import HypeRadio from '@/components/Common/HypeRadioButton/HypeRadio';
import HypeListButton from '@/components/Common/HypeList/HypeList';
import HypeChip from '@/components/Common/Chip/HypeChip';
import HypeCard from '@/components/Common/HypeCard/HypeCard';
import { LimitedTypography } from '@/components/Common/HypeCard/HypeCard.styles';

export default function UiPage() {
  const t = useTranslations('ui');
  const [open, setOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const handleClick = () => {
    setOpenMenu(!openMenu);
  };

  return (
    <Box
      className="bg-darkblue-700"
      display='flex'
      flexDirection='column'
      alignItems='center'
      gap='32px'
      padding='32px'
    >
      <Box display='flex' gap='16px' alignItems='center'>
        <HypeButton texttransform="uppercase" variant="contained" color="success" width="150px" height="40px" borderradius="8px">
          {t('sign_in')}
        </HypeButton>
        <HypeInput
          placeholder={t('input_placeholder')}
          inputType="text"
          leftIcon={<Message size="24px" />}
          rightIcon={t('input_button')}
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

      <Box display='flex' gap='16px' alignItems='center'>
        <HypeCheckbox label={<Typography>{t('checkbox_agreement')}</Typography>} />
        <HypeRadio />
      </Box>

      <Box display='flex' flexDirection='column' width='300px'>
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

      <Box display='flex' gap='16px' alignItems='center'>
        <HypeChip label="$1,600" size="medium" backgroundcolor="#3E4479" textcolor="white" />
        <HypeChip label="145" size="small" color="success" />
      </Box>

      <Box display='flex' gap='16px' alignItems='center'>
        <HypeCard width='360px' align='center'>
          <CardContent >
            <Box>
              <Money />
              <Typography>Title</Typography>
            </Box>
            <LimitedTypography
              maxHeight='172px'
              isExpanded={isExpanded}
            >
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.              </LimitedTypography>
          </CardContent>
          <CardActions>
            <HypeButton
              color='success'
              onClick={() => setIsExpanded((prev) => !prev)}
            >
              {isExpanded ? 'Show less' : 'Show more'}
            </HypeButton>
          </CardActions>
        </HypeCard>
        <HypeCard width='360px'>
          <CardContent >
            <Box>
              <Money />
              <Typography>Title</Typography>
            </Box>
            <Typography>But I must explain to you how all this mistaken idea of denouncing pleasure
            </Typography>
          </CardContent>
          <CardActions>
            <HypeButton color='success' endIcon={<ArrowRight size='20px' fill='#91FF4D' />}>
              Text Btn
            </HypeButton>
          </CardActions>
        </HypeCard>
        <HypeCard width='360px' type='feedback'>
          <CardContent>
            <Box>
              <Money />
              <Typography>This is the best GPT site i've.</Typography>
            </Box>
            <Typography>
              But I must explain to you how all this mistaken idea of denouncing pleasure
            </Typography>
          </CardContent>
          <CardActions>
            <ListItem alignItems="center">
              {/* Аватар */}
              <ListItemAvatar>
                <Avatar alt="John" src="/path-to-avatar-image.jpg" />
              </ListItemAvatar>

              {/* Текст */}
              <ListItemText
                primary="John"
                secondary="November 5"
              />
            </ListItem>
          </CardActions>
        </HypeCard>
      </Box>
    </Box>

  );
}
