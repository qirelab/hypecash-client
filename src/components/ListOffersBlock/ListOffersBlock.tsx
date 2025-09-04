'use client';
import React, { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Box, Typography } from '@mui/material';
import { CaretLeft, CaretRight, Info, LockLaminated, Question } from '@/icons';
import HypeTooltip from '@/components/Common/HypeTooltip/HypeTooltip';
import {
  ListOffersBlockProps, StyledBlockedBoxContainer,
  StyledBlockedItemsContainer, StyledButton,
  StyledIcon,
  StyledIconContainer, StyledLink, StyledList,
  StyledListOffersBlockContainer,
  StyledListOffersBlockContainerInner,
  StyledNavButtonsContainer,
  StyledNavContainer,
  StyledNoItemsContainer,
  StyledTitle,
} from './ListOffersBlock.styles';

const ListOffersBlock: React.FC<ListOffersBlockProps> = ({
  children, tooltip, href, countBlocked,
  title, icon, nothingTitle, nothingSubtitile,
  blockedTitle, blockedSubtitle, blocked = false,
  onScrollEnd, hideNavButtonsOnTablet = false,
  hideViewAllOnTablet = true, viewAllButtonVariant = 'primary',
  hideViewAll = false, hideNavButtons = false,
  capitalizeBoldMobileHeading = false, ...props
}) => {
  const [disableLeftButton, setDisableLeftButton] = useState(blocked);
  const [disableRightButton, setDisableRightButton] = useState(blocked);
  const t = useTranslations();
  const listRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (!listRef.current) return;

    const { scrollLeft, scrollWidth, clientWidth } = listRef.current;

    let scrollAmount = 350;
    const minScroll = direction === 'left' ?
      scrollLeft - scrollAmount :
      scrollWidth - scrollLeft - clientWidth - scrollAmount;

    if (minScroll < 200 && minScroll > 0) {
      scrollAmount = scrollAmount + minScroll;
    }

    listRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  const handleScroll = () => {
    if (!listRef.current) return;

    const { scrollLeft, scrollWidth, clientWidth } = listRef.current;
    const minScrollRight = scrollWidth - scrollLeft - clientWidth;
    if (minScrollRight < 5 && onScrollEnd) {
      onScrollEnd();
    }
    setDisableLeftButton(scrollLeft < 5);
    setDisableRightButton(minScrollRight < 5);
  };

  useEffect(() => {
    setDisableLeftButton(blocked);
    setDisableRightButton(blocked);
  }, [blocked]);

  useEffect(() => {
    const currentListRef = listRef.current;

    if (currentListRef) {
      currentListRef.addEventListener('scroll', handleScroll);

      setTimeout(() => {
        handleScroll();
      }, 0);
    }
    window.addEventListener('resize', handleScroll);
    if (React.Children.toArray(children).length === 0) {
      setDisableLeftButton(true);
      setDisableRightButton(true);
    }

    return () => {
      if (currentListRef) {
        currentListRef.removeEventListener('scroll', handleScroll);
      }
    };
  }, [children]);

  return (
    <StyledListOffersBlockContainer
      {...props}
      isEmpty={React.Children.toArray(children).length === 0}
    >
      <StyledListOffersBlockContainerInner
        justifyContent={(title || icon) ? 'space-between' : 'flex-end'}>
        {(title || icon) && (<Box display="flex" gap="10px" alignItems="center">
          {icon && <StyledIcon name={icon} size={32} fill="#91FF4D" />}
          {title &&
            <StyledTitle
              capitalizeBoldMobileHeading={capitalizeBoldMobileHeading}>
              {t(title)}
            </StyledTitle>
          }
          {tooltip &&
            <HypeTooltip variant="light" placement="top" title={t(tooltip)}>
              <Question size="24px" fill="#A7B1F4" />
            </HypeTooltip>
          }
        </Box>)}
        <StyledNavContainer
          isEmpty={React.Children.toArray(children).length === 0}
        >
          {href && !hideViewAll &&
            <StyledLink href={href}
              variant={viewAllButtonVariant}
              hideViewAllOnTablet={hideViewAllOnTablet}>
              {t('view_all')}
            </StyledLink>
          }
          {!hideNavButtons &&
            <StyledNavButtonsContainer hideNavButtonsOnTablet={hideNavButtonsOnTablet}>
              <StyledButton
                variant="contained"
                startIcon={<CaretLeft fill="#91FF4D" width="6px" height="12px" />}
                onClick={() => scroll('left')}
                disabled={disableLeftButton}
              />
              <StyledButton
                variant="contained"
                startIcon={<CaretRight fill="#91FF4D" width="6px" height="12px" />}
                onClick={() => scroll('right')}
                disabled={disableRightButton}
              />
            </StyledNavButtonsContainer>
          }
        </StyledNavContainer>
      </StyledListOffersBlockContainerInner>
      {React.Children.toArray(children).length > 0 ?
        <Box width="100%" height="100%">
          <StyledList ref={listRef}>
            {React.Children.toArray(children)[0]}
            <StyledBlockedItemsContainer blocked={blocked}>
              {React.Children.toArray(children).slice(1)}
              {blocked &&
                <StyledBlockedBoxContainer>
                  <StyledIconContainer>
                    <LockLaminated size="24px" fill="#91FF4D" />
                  </StyledIconContainer>
                  <Typography
                    fontWeight={700}
                    fontSize="20px"
                    lineHeight="28px"
                    textAlign="center"
                  >
                    {countBlocked}{' '}{t(blockedTitle as string)}
                  </Typography>
                  <Typography
                    fontWeight={500}
                    fontSize="16px"
                    lineHeight="28px"
                    color="#A7B1F4"
                    textAlign="center"
                  >
                    {t(blockedSubtitle as string)}
                  </Typography>
                </StyledBlockedBoxContainer>}
            </StyledBlockedItemsContainer>
          </StyledList>
        </Box> :
        <StyledNoItemsContainer>
          <StyledIconContainer>
            <Info size="24px" fill="#91FF4D" />
          </StyledIconContainer>
          <Typography fontWeight={700} fontSize="20px" lineHeight="28px">
            {t(nothingTitle)}
          </Typography>
          {nothingSubtitile &&
            (<Typography
              fontWeight={500}
              fontSize="16px"
              lineHeight="28px"
              color="#A7B1F4"
              textAlign="center"
            >
              {t(nothingSubtitile)}
            </Typography>)}
        </StyledNoItemsContainer>
      }
    </StyledListOffersBlockContainer>
  );
};

export default ListOffersBlock;