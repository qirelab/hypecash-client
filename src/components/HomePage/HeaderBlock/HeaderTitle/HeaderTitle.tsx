import React from 'react';
import { Typography, Box } from '@mui/material';
import { useTranslations } from 'next-intl';
import { StyledSubTitle } from './HeaderTitle.styles';

const HeaderTitle: React.FC = () => {
    const t = useTranslations('HeaderBlock.title');
    const offersCount = 190;
    const offerEarning = 15.0;
    return (
        <Box>
            <Typography variant="h1" textTransform="uppercase" textAlign="center">
                <Typography component="span" color="success" variant="inherit">
                    {t('get_paid')}
                </Typography>{' '}
                {t('for_testing')}
            </Typography>
            <Box display="flex" gap="20px" justifyContent="center" alignItems="center" marginTop="20px">
                <StyledSubTitle>
                    {t('earn_up_to')}{' '}
                    <Typography component="span" variant="inherit" color="white">
                        ${offerEarning.toFixed(2)}
                    </Typography>{' '}
                    {t('per_offer')}
                </StyledSubTitle>
                <Box display="flex" flexDirection="row" alignItems="center" gap="8px" >
                    <Box borderRadius="50%" width="6px" height="6px" sx={{ backgroundColor: 'success.main' }} />
                    <StyledSubTitle>
                        <Typography component="span" variant="inherit" color="white">
                            {offersCount}
                        </Typography>{' '}
                        {t('available_offers_now')}
                    </StyledSubTitle>
                </Box>
            </Box>
        </Box>
    );
};

export default HeaderTitle;