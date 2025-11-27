import { useState } from 'react';
import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useDispatch } from 'react-redux';
import { AxiosError } from 'axios';
import { AndroidLogo, AppleLogo, Desktop, Play } from '@/icons';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import TaskSection from '@/components/Offers/OfferDetailsPopup/TaskSection/TaskSection';
import { openModal } from '@/store/slice/modal';
import { useSession } from '@/hooks/use-session';
import { useDeviceDetect } from '@/hooks/use-device-detect';
import QROfferPopup from '@/components/Offers/QROfferPopup/QROfferPopup';
import { showSnackbar } from '@/app/[locale]/HypeSnackbarProvider';
import {
  AnimatedTasksContainer,
  MoreButtonContainer,
  OfferDetailsProps, StyledBackgroundContainer,
  StyledHypeButton, StyledOfferCardBoxImage,
  StyledRewardSectionContainer, StyledRewardSectionInnerContainer,
  StyledTasksContainer, StyledTypeContainer,
} from './RewardSection.style';

const RewardSection: React.FC<OfferDetailsProps> = ({
  gameId, //must deleted, only for test
  id, name, status, image, price, isAndroid, isDesktop, isIos, tasks, description, ...props
}) => {
  const t = useTranslations();
  const dispatch = useDispatch();
  const [showAllTasks, setShowAllTasks] = useState(false);
  const { user } = useSession();
  const {
    isAndroid: isDeviceAndroid, isIOS: isDeviceIOS,
    isDesktop: isDeviceDesktop,
  } = useDeviceDetect();
  const apiUrl = `${process.env.NEXT_PUBLIC_SERVER}/offers/${id}/redirect/users/${user?.uid}`;
  const hideMoreButton = tasks.length <= 5;

  const handleClick = async () => {
    try {
      if (!user) return;
      if ((isDeviceDesktop && isDesktop) ||
        (isDeviceAndroid && isAndroid) ||
        (isDeviceIOS && isIos)) {
        window.open(apiUrl, '_blank', 'noopener,noreferrer');
        return;
      }
      dispatch(openModal({
        content: (
          <QROfferPopup
            name={name}
            description={description}
            price={price}
            image={image}
            apiUrl={apiUrl}
            isAndroid={isAndroid}
            isDesktop={isDesktop}
            isIos={isIos}
          />
        ),
        id: 'qr-offer',
      }));

    } catch (error) {
      if (error instanceof AxiosError) {
        showSnackbar(error.response?.data?.message || error.message, 'error');
      }
    }
  };
  return (
    <StyledRewardSectionContainer {...props}>
      <StyledRewardSectionInnerContainer>
        <StyledBackgroundContainer position="relative">
          <StyledTypeContainer>
            {isAndroid && <AndroidLogo size="20px" fill="white" />}
            {isIos && <AppleLogo size="20px" fill="white" />}
            {isDesktop && <Desktop size="20px" fill="white" />}
          </StyledTypeContainer>
          <StyledOfferCardBoxImage imagesrc={image} />
        </StyledBackgroundContainer>
        <Box display="flex" gap="10px" width="100%">
          <Box
            bgcolor="#91FF4D33"
            height="45px"
            display="flex"
            alignItems="center"
            justifyContent="center"
            borderRadius="4px"
            padding="10px"
          >
            <Typography
              fontWeight={900}
              color="success"
              whiteSpace="nowrap"
            >
              ${price / 1000}
            </Typography>
          </Box>
          <Box
            display="flex"
            flexDirection="column"
            justifyContent="space-between"
            overflow="hidden"
            flex={1}
          >
            <Typography
              fontWeight={700} textOverflow="ellipsis"
              overflow="hidden" whiteSpace="nowrap">
              {name}
            </Typography>
            <Typography
              fontSize="14px" fontWeight={500} color="success"
              textOverflow="ellipsis" overflow="hidden" whiteSpace="nowrap">
              {t('reward_details')}
            </Typography>
          </Box>
          <Box width="46px" flexShrink={0}>
            <HypeButton
              color="success"
              variant="outlined"
              width="100%"
              height="46px"
              borderradius="50%"
              backgroundcolor="#91FF4D33"
              startIcon={<Play size="24px" fill="#91FF4D" />}
              onClick={handleClick}
            />
          </Box>
        </Box>
      </StyledRewardSectionInnerContainer>
      <Box display="flex" flexDirection="column" gap="20px" width="100%">
        <Typography fontSize="20px" fontWeight={900}>{t('rewards')}</Typography>
        <StyledTasksContainer>
          {tasks.slice(0, 3).map(({ id, price, description, status: taskStatus, taskId }) => (
            <TaskSection
              taskId={taskId}
              key={id}
              price={price}
              offerStatus={status}
              description={description}
              status={taskStatus}
              gameId={gameId}
            />
          ))}
          <AnimatedTasksContainer expanded={showAllTasks || hideMoreButton}>
            <Box display="flex" flexDirection="column" gap="10px">
              {tasks.slice(3).map(({ id, price, description, status: taskStatus, taskId }) => (
                <TaskSection
                  taskId={taskId}
                  key={id}
                  price={price}
                  offerStatus={status}
                  description={description}
                  status={taskStatus}
                  gameId={gameId}
                />
              ))}
            </Box>
          </AnimatedTasksContainer>
        </StyledTasksContainer>
      </Box>
      {!hideMoreButton &&
        <MoreButtonContainer>
          <StyledHypeButton
            variant="text"
            color="success"
            disableRipple
            onClick={() => setShowAllTasks(prev => !prev)}
          >
            {showAllTasks ? t('hide_details') : t('more_details')}
          </StyledHypeButton>
        </MoreButtonContainer>
      }
    </StyledRewardSectionContainer>
  );
};

export default RewardSection;
