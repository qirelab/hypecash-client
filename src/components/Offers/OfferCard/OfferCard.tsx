import React from "react";
import { Typography, Box, styled } from "@mui/material";
import { AndroidLogo, AppleLogo, Desktop, Play } from "@/icons";

const CardContainer = styled(Box)(() => ({
    backgroundColor: "#3E4479",
    height: '248px',
    '&:hover': {
        backgroundColor: "#4E548A",
    }
}));

const StyledCardMedia = styled(Box)<{ backgroundimage: string }>(({ backgroundimage }) => ({
    backgroundImage: `url(${backgroundimage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    height: '136px',
    borderRadius: '14px',
    display: 'flex',
    justifyContent: 'right',
    position: 'relative',
    overflow: 'hidden',
    '&:hover': {
        '& > div:last-child': {
            opacity: 1,
        }
    }
}));

const IconContainer = styled(Box)(() => ({
    backdropFilter: "blur(12px)",
    backgroundColor: "#4D54924D",
    borderRadius: "0 14px 0 4px",
    padding: '4px 10px',
    width: '100px',
    height: '28px',
    display: 'flex',
    gap: '10px'
}));

const HoverContainer = styled(Box)(() => ({
    backdropFilter: "blur(12px)",
    backgroundColor: 'transparent',
    opacity: 0,
    transition: 'opacity 0.3s ease',
}));

const PlayButton = styled(Box)(() => ({
    backgroundColor: '#91FF4D33',
}));

const OfferCard = () => {
    return (
        <CardContainer
            display='flex'
            flexDirection='column'
            gap='10px'
            boxShadow="4px 4px 9px rgba(0, 0, 0, 0.09)"
            width='160px'
            borderRadius='16px'
            padding='12px'
        >
            <StyledCardMedia backgroundimage="/images/game.png" >
                <IconContainer>
                    <AndroidLogo size='20px' fill="white" />
                    <AppleLogo size='20px' fill="white" />
                    <Desktop size='20px' fill="white" />
                </IconContainer>
                <HoverContainer display='flex' flexDirection='column' position='absolute' width='100%' height='100%' zIndex='1' justifyContent='center' alignItems='center' gap='10px'>
                    <PlayButton border="1px solid #91FF4D" borderRadius='50%' width="60px" height="60px" display='flex' justifyContent='center' alignItems='center'>
                        <Play size='24px' fill="#91FF4D" />
                    </PlayButton>
                    <Typography color="success" variant="subtitle1" fontWeight={500}>Start game</Typography>
                </HoverContainer>
            </StyledCardMedia>
            <Box display='flex' flexDirection='column' gap='5px'>
                <Typography variant="subtitle1" fontWeight={700} lineHeight='21.82px'>
                    Name
                </Typography>
                <Typography variant="body2" color="text.secondary" fontWeight={500} lineHeight='19.1px'>
                    Other
                </Typography>
            </Box>
            <Typography variant="subtitle1" fontWeight={700} lineHeight='21.82px'>$65.00</Typography>
        </CardContainer >
    );
};

export default OfferCard;
