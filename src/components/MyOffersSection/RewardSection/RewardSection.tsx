import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useDispatch } from 'react-redux';
import { AxiosError, AxiosResponse } from 'axios';
import { AndroidLogo, AppleLogo, Desktop, Play } from '@/icons';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import TaskSection from '@/components/Offers/OfferDetailsPopup/TaskSection/TaskSection';
import { openModal } from '@/store/slice/modal';
import OfferDetailsPopup from '@/components/Offers/OfferDetailsPopup/OfferDetailsPopup';
import { showSnackbar } from '@/app/[locale]/HypeSnackbarProvider';
import { handleOfferFetch } from '@/api/offer';
import { OfferWithTasks } from '@/components/Offers/OfferCard/OfferCard.styles';
import {
  OfferDetailsProps, StyledBackgroundContainer,
  StyledOfferCardBoxImage, StyledTypeContainer,
} from './RewardSection.style';


const RewardSection: React.FC<OfferDetailsProps> = ({
  id, name, status, image, price, isAndroid, isDesktop, isIos, tasks, ...props
}) => {
  const t = useTranslations();
  const dispatch = useDispatch();
  const handleClick = async () => {
    try {
      const { data }: AxiosResponse<OfferWithTasks> = await handleOfferFetch(id);
      if (!data) {
        return;
      }
      const {
        name, image, price, popularity, gameUrl, tasks,
        description, requirements, type,
        status, partner, isAndroid, isIos, isDesktop,
      } = data;
      dispatch(openModal({
        content: <OfferDetailsPopup
          id={id}
          name={name}
          image={image}
          price={price}
          popularity={popularity}
          gameUrl={gameUrl}
          tasks={tasks}
          description={description}
          requirements={requirements}
          type={type}
          status={status}
          provider={partner}
          isAndroid={isAndroid}
          isDesktop={isDesktop}
          isIos={isIos}
          hiddenDetails
        />,
        id: 'offer-details-popup',
      }));
    } catch (error) {
      if (error instanceof AxiosError) {
        showSnackbar(error.response?.data?.message || error.message, 'error');
      }
    }
  };
  return (
    <Box display="flex" gap="20px" {...props}>
      <Box
        bgcolor="#3E4479"
        maxWidth="310px"
        width="100%"
        borderRadius="16px"
        padding="10px"
        display="flex"
        flexDirection="column"
        gap="10px"
        boxShadow="4px 4px 9px 0px #00000017"
        height="215px"
      >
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
            maxWidth="60px"
            width="100%"
            height="45px"
            display="flex"
            alignItems="center"
            justifyContent="center"
            borderRadius="4px"
            overflow="hidden"
            padding="5px"
          >
            <Typography
              fontWeight={900}
              color="success"
              whiteSpace="nowrap"
              overflow="hidden"
              textOverflow="ellipsis"
            >
              ${price / 1000}
            </Typography>
          </Box>
          <Box
            display="flex"
            flexDirection="column"
            justifyContent="space-between"
            maxWidth="160px"
            overflow="hidden"
            flexGrow={1}
          >
            <Typography fontWeight={700} textOverflow="ellipsis" overflow="hidden">{name}</Typography>
            <Typography fontSize="14px" fontWeight={500} color="success">{t('reward_details')}</Typography>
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
      </Box>
      <Box display="flex" flexDirection="column" gap="20px" width="100%">
        <Typography fontSize="20px" fontWeight={900}>{t('rewards')}</Typography>
        <Box display="flex" flexDirection="column" gap="10px">
          {tasks.map(({ id, price, description, status: taskStatus }) => (
            <TaskSection key={id} price={price} offerStatus={status} description={description} status={taskStatus} />
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default RewardSection;
