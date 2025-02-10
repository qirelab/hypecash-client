/* eslint-disable max-lines */
'use client';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import {
  Box, CardActions, CardContent, Grid2, List,
  ListItem, ListItemAvatar, ListItemIcon, ListItemText,
  MenuItem, styled, Typography,
} from '@mui/material';
import languagesData from '@/store/static/Languages.json';
import HypeModal from '@/components/Common/HypeModal/HypeModal';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import HypeInput from '@/components/Common/HypeTextField/HypeTextField';
import {
  Alien, CaretDown, CaretUp, Message, Money, PiggyBank,
  Star, RocketLaunch, Lock, Google,
  Info, ArrowRight,
} from '@/icons';
import HypeCheckbox from '@/components/Common/HypeCheckbox/HypeCheckbox';
import HypeRadio from '@/components/Common/HypeRadioButton/HypeRadio';
import HypeListButton from '@/components/Common/HypeList/HypeList';
import HypeChip from '@/components/Common/HypeChip/HypeChip';
import HypeCard from '@/components/Common/HypeCard/HypeCard';
import { LimitedTypography } from '@/components/Common/HypeCard/HypeCard.styles';
import HypeAlert from '@/components/Common/HypeAlert/HypeAlert';
import HypeSelect from '@/components/Common/HypeSelect/HypeSelect';
import HypeLinearProgress from '@/components/Common/HypeLinearProgress/HypeLinearProgress';
import HypePagination from '@/components/Common/HypePagination/HypePagination';
import HypeAvatar from '@/components/Common/HypeAvatar/HypeAvatar';
import HypeTooltip from '@/components/Common/HypeTooltip/HypeTooltip';
import HypeSwitch from '@/components/Common/HypeSwitch/HypeSwitch';
import { HypeDropdownCollapse } from '@/components/Common/HypeList/HypeList.styles';
import { ColumnDefinition } from '@/components/Common/HypeTable/HypeTable.styles';
import HypeTable from '@/components/Common/HypeTable/HypeTable';
import HypeLanguageDropdown from '@/components/Common/HypeLanguageDropdown/HypeLanguageDropdown';
import { LiveAccount } from '@/components/Common/HypeLiveAccounts/HypeLiveAccounts.styles';
import HypeLiveAccounts from '@/components/Common/HypeLiveAccounts/HypeLiveAccounts';
import { openModal } from '@/store/slice/modal';
import EmailInstructionsPopup from '@/components/EmailInstructionsPopup/EmailInstructionsPopup';
import PasswordChangedPopup from '@/components/PasswordChangedPopup/PasswordChangedPopup';
import ChangePasswordPopup from '@/components/ChangePasswordPopup/ChangePasswordPopup';

//TODO for liveAccounts block
const data: LiveAccount[] = [
  {
    src: 'https://images.unsplash.com/photo-1502657877623-f66bf489d236',
    name: 'Nikita',
    money: '1,600$',
    method: 'Visa',
    time: '55 seconds ago',
  },
  {
    src: 'https://images.unsplash.com/photo-1527549993586-dff825b37782',
    name: 'Maks',
    money: '1,600$',
    method: 'PayPal',
    time: '55 seconds ago',
  },
  {
    src: 'https://images.unsplash.com/photo-1532614338840-ab30cf10ed36',
    name: 'Polina',
    money: '1,600$',
    method: 'PayPal',
    time: '55 seconds ago',
  },
  {
    // src: 'https://images.unsplash.com/photo-1502657877623-f66bf489d236',
    name: 'Nikita',
    money: '1,600$',
    method: 'Visa',
    time: '55 seconds ago',
  },
  {
    src: 'https://images.unsplash.com/photo-1527549993586-dff825b37782',
    name: 'Maks',
    money: '1,600$',
    method: 'PayPal',
    time: '55 seconds ago',
  },
  {
    //src: 'https://images.unsplash.com/photo-1532614338840-ab30cf10ed36',
    name: 'Polina',
    money: '1,600$',
    method: 'PayPal',
    time: '55 seconds ago',
  },
];

const StyledGrid2 = styled(Grid2)(() => ({
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
  justifyContent: 'start',
  alignItems: 'start',
  padding: '15px',
  border: '1px solid grey',
  borderRadius: '15px',
}));

const StyledTypography = styled(Typography)(() => ({
  fontWeight: 900,
  fontSize: '20px',
}));

export default function UiPage() {
  const t = useTranslations('ui');
  const [openMenu, setOpenMenu] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const dispatch = useDispatch();

  const handleClick = () => {
    setOpenMenu(!openMenu);
  };

  interface Row {
    type: JSX.Element;
    reward: string;
    email: string;
    transaction: string;
    date: string;
    status: JSX.Element;
  }

  const columns: ColumnDefinition<Row>[] = [
    { key: 'type', label: 'Type', align: 'left' },
    { key: 'reward', label: 'Reward', align: 'left' },
    { key: 'email', label: 'Email/Adress', align: 'left' },
    { key: 'transaction', label: 'Transaction ID', align: 'left' },
    { key: 'date', label: 'Date', align: 'right' },
    { key: 'status', label: 'Status', align: 'right' },
  ];

  const rows = [
    {
      type: <Box display="flex" alignItems="center" gap={1}>
        <HypeAvatar size="28px" />
        <Typography fontWeight={700}>Name</Typography>
      </Box>,
      reward: '$0.16',
      email: 'example@gmail.com',
      transaction: '93939393',
      date: '2 days ago',
      status: <Typography color="success" fontWeight={700}>Name</Typography>,
    },
    {
      type: <Box display="flex" alignItems="center" gap={1}>
        <HypeAvatar size="28px" />
        <Typography fontWeight={700}>Name</Typography>
      </Box>,
      reward: '$0.16',
      email: 'example@gmail.com',
      transaction: '93939393',
      date: '2 days ago',
      status: <Typography color="success" fontWeight={700}>Name</Typography>,
    },
  ];

  return (
    <>
      <Box
        className="bg-darkblue-700"
        display="flex"
        flexDirection="column"
        alignItems="center"
        gap="32px"
        padding="32px"
      >
        <Grid2 container spacing={2} rowSpacing={1} border="1px solid grey" borderRadius="15px" width="1100px" padding="10px">
          <StyledGrid2 size={6} height="250px">
            <StyledTypography>Change password popup</StyledTypography>
            <Box>
              <HypeButton
                onClick={() => dispatch(openModal(
                  { content: <ChangePasswordPopup />, id: 'change-password' }
                ))}
                texttransform="uppercase"
                variant="contained"
                color="success"
                width="150px"
                height="40px"
                borderradius="8px"
              >
                Test modal
              </HypeButton>
              <HypeModal />
            </Box>
          </StyledGrid2>
          <StyledGrid2 size={6} height="250px">
            <StyledTypography>Password changed popup</StyledTypography>
            <Box>
              <HypeButton
                onClick={() => dispatch(openModal(
                  { content: <PasswordChangedPopup />, id: 'password-changed' }
                ))}
                texttransform="uppercase"
                variant="contained"
                color="success"
                width="150px"
                height="40px"
                borderradius="8px"
              >
                Test modal
              </HypeButton>
              <HypeModal />
            </Box>
          </StyledGrid2>
          <StyledGrid2 size={6} height="250px">
            <StyledTypography>Email instructions modal</StyledTypography>
            <Box>
              <HypeButton
                onClick={() => dispatch(openModal(
                  { content: <EmailInstructionsPopup email="nikita@gmail.com" />, id: 'email-instructions' }
                ))}
                texttransform="uppercase"
                variant="contained"
                color="success"
                width="150px"
                height="40px"
                borderradius="8px"
              >
                Test modal
              </HypeButton>
              <HypeModal />
            </Box>
          </StyledGrid2>
          <StyledGrid2 size={6} height="250px">
            <HypeLiveAccounts cards={data} />
          </StyledGrid2>
          <StyledGrid2 size={6}>
            <HypeLiveAccounts cards={data} variant="row" />
          </StyledGrid2>
          <StyledGrid2 size={6}>
            <StyledTypography>Button</StyledTypography>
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
            <HypeButton
              texttransform="uppercase"
              variant="contained"
              color="success"
              width="150px"
              height="40px"
              borderradius="8px"
              disabled
            >
              {t('sign_in')}
            </HypeButton>
            <HypeButton
              texttransform="uppercase"
              variant="contained"
              color="secondary"
              width="200px"
              height="60px"
              borderradius="20px"
              startIcon={<Google size="24px" />}
            >
              Google
            </HypeButton>
            <HypeButton
              texttransform="uppercase"
              variant="contained"
              color="secondary"
              width="60px"
              height="60px"
              borderradius="20px"
              startIcon={<PiggyBank size="34px" fill="white" />}
            />
          </StyledGrid2>
          <StyledGrid2 size={6}>
            <StyledTypography>Input</StyledTypography>
            <HypeInput
              placeholder={t('input_amount_placeholder')}
              inputType="text"
              lefticon={<Message size="24px" />}
              righticon={t('input_amount_button')}
              backgroundcolor="#1C2147"
            />
            <HypeInput
              placeholder={t('input_amount_placeholder')}
              inputType="password"
              error={true}
              lefticon={<Message size="24px" />}
              backgroundcolor="#1C2147"
            />
          </StyledGrid2>
          <StyledGrid2 size={6}>
            <StyledTypography>Modal</StyledTypography>
            <Box>
              <HypeButton
                onClick={() => dispatch(openModal({ content: 'Welcome', id: 'test-modal' }))}
                texttransform="uppercase"
                variant="contained"
                color="success"
                width="150px"
                height="40px"
                borderradius="8px"
              >
                Test modal
              </HypeButton>
              <HypeModal />
            </Box>
          </StyledGrid2>
          <StyledGrid2 size={6}>
            <StyledTypography>Checkbox</StyledTypography>
            <HypeCheckbox label={<Typography>I agree</Typography>} />
            <HypeCheckbox color="error" label={<Typography>I agree</Typography>} />
          </StyledGrid2>
          <StyledGrid2 size={6}>
            <StyledTypography>Radio</StyledTypography>
            <HypeRadio />
          </StyledGrid2>
          <StyledGrid2 size={6}>
            <StyledTypography>List Button</StyledTypography>
            <HypeListButton color="success">
              <ListItemIcon>
                <Money />
              </ListItemIcon>
              <ListItemText primary={t('list_button_games')} />
            </HypeListButton>
            <HypeListButton onClick={handleClick} color="success">
              <ListItemIcon>
                <PiggyBank />
              </ListItemIcon>
              <ListItemText primary={t('list_button_games')} />
              {openMenu ? <CaretUp /> : <CaretDown />}
            </HypeListButton>
            <HypeDropdownCollapse in={openMenu} timeout="auto" unmountOnExit>
              <List disablePadding>
                <HypeListButton>
                  <ListItemText primary={t('list_button_games')} />
                </HypeListButton>
                <HypeListButton>
                  <ListItemText primary={t('list_button_games')} />
                  <HypeChip label="145" size="small" />
                </HypeListButton>
                <HypeListButton color="success">
                  <ListItemText primary={t('list_button_games')} />
                  <HypeChip label="145" size="small" color="success" />
                </HypeListButton>
              </List>
            </HypeDropdownCollapse>
          </StyledGrid2>
          <StyledGrid2 size={6}>
            <StyledTypography>Chip</StyledTypography>
            <HypeChip label="$1,600" size="medium" backgroundcolor="#3E4479" textcolor="white" />
            <HypeChip label="145" size="small" color="success" />
            <HypeChip label="10$" size="small" />
          </StyledGrid2>
          <StyledGrid2 size={6}>
            <StyledTypography>Alert</StyledTypography>
            <HypeAlert severity="success" width="470px">Successful password change</HypeAlert>
            <HypeAlert severity="error" width="470px">Unsuccessful password change</HypeAlert>
            <HypeAlert severity="info" width="470px">
              Stake.us crypto withdrawals are sent within a few minutes.
            </HypeAlert>
          </StyledGrid2>
          <StyledGrid2 size={6}>
            <StyledTypography>Select</StyledTypography>
            <HypeSelect width="210px" height="40px" defaultValue={20}>
              <MenuItem value={10}><Alien />Most Popular</MenuItem>
              <MenuItem value={20}><Star />Most Popular</MenuItem>
              <MenuItem value={30}><RocketLaunch />Most Popular</MenuItem>
            </HypeSelect>
          </StyledGrid2>
          <StyledGrid2 size={6}>
            <StyledTypography>Linear Progress</StyledTypography>
            <HypeLinearProgress variant="determinate" value={50} />
          </StyledGrid2>
          <StyledGrid2 size={6}>
            <StyledTypography>Pagination</StyledTypography>
            <HypePagination count={10} shape="rounded" />
          </StyledGrid2>
          <StyledGrid2 size={6}>
            <StyledTypography>Avatar</StyledTypography>
            <HypeAvatar size="128px">NK</HypeAvatar>
            <HypeAvatar size="40px" showborder={false} />
          </StyledGrid2>
          <StyledGrid2 size={6}>
            <StyledTypography>Tooltip</StyledTypography>
            <HypeTooltip variant="dark" placement="left-start" title={t('tooltip.reach_level_100_to_unlock')}>
              <Lock size="36px" fill="white" />
            </HypeTooltip>
            <HypeTooltip variant="light" placement="top" title={t('tooltip.survey_partners_connect')}>
              <Info size="32px" fill="white" />
            </HypeTooltip>
          </StyledGrid2>
          <StyledGrid2 size={6}>
            <StyledTypography>Switch</StyledTypography>
            <HypeSwitch />
          </StyledGrid2>
          <StyledGrid2 size={6}>
            <StyledTypography>Category block</StyledTypography>
            <HypeCard width="360px" align="center">
              <CardContent>
                <Box>
                  <Money />
                  <Typography>Title</Typography>
                </Box>
                <LimitedTypography
                  maxheight="172px"
                  isExpanded={isExpanded}
                >
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                  sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                  Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                  sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                  Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                </LimitedTypography>
              </CardContent>
              <CardActions>
                <HypeButton
                  color="success"
                  onClick={() => setIsExpanded((prev) => !prev)}
                  disableRipple
                >
                  {isExpanded ? t('vision_button_off') : t('vision_button_on')}
                </HypeButton>
              </CardActions>
            </HypeCard>
            <HypeCard width="360px">
              <CardContent>
                <Box>
                  <Money />
                  <Typography>Title</Typography>
                </Box>
                <Typography>But I must explain to you how all this mistaken idea of denouncing pleasure
                </Typography>
              </CardContent>
              <CardActions>
                <HypeButton
                  color="success"
                  endIcon={<ArrowRight size="20px" fill="#91FF4D" />}
                  disableRipple
                >
                  Text Btn
                </HypeButton>
              </CardActions>
            </HypeCard>
            <HypeCard width="355px" type="feedback">
              <CardContent>
                <Box>
                  <img src="/images/feedback.png" alt="feedback" />
                  <Typography>This is the best GPT site i have.</Typography>
                </Box>
                <Typography>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                  sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </Typography>
              </CardContent>
              <CardActions>
                <ListItem alignItems="center">
                  <ListItemAvatar>
                    <HypeAvatar size="32px" showborder={false} />
                  </ListItemAvatar>
                  <ListItemText
                    primary="John"
                    secondary="November 5"
                  />
                </ListItem>
              </CardActions>
            </HypeCard>
          </StyledGrid2>
          <StyledGrid2 size={6}></StyledGrid2>
          <StyledGrid2 size={12}>
            <HypeTable name="windraws" columns={columns} rows={rows} cellwidth="184px" />
          </StyledGrid2>
        </Grid2>
        <HypeLanguageDropdown size="small" langs={languagesData} />
        <HypeLanguageDropdown size="medium" langs={languagesData} />
      </Box>
    </>
  );
}