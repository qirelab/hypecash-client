'use client';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { Box, CardActions, CardContent, Collapse, Grid2, List, 
  ListItem, ListItemAvatar, ListItemIcon, ListItemText, 
  MenuItem, styled, Typography } from '@mui/material';
import HypeModal from '@/components/Common/HypeModal/HypeModal';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import HypeInput from '@/components/Common/HypeTextField/HypeTextField';
import { Alien, CaretDown, CaretUp, Message, Money, PiggyBank, 
  Star, RocketLaunch, Lock, Google,
  Info, ArrowRight } from '@/icons';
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
import OfferCard from '@/components/Offers/OfferCard/OfferCard';

export default function OffersPage() {

  return (
    <OfferCard/>
  );
}