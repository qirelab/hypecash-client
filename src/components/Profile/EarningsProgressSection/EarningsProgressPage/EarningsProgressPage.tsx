import { Box, Typography } from '@mui/material';
import { ArrowLeft } from '@/icons';
import EarningsInProgressTab from '../EarningsInProgressTab/EarningsInProgressTab';
import EarningsTab from '../EarningsTab/EarningsTab';
import WithdrawalTab from '../WithdrawalTab/WithdrawalTab';
import { EarningsProgressPageProps, StyledBackButton } from './EarningProgressPage.styles';

const EarningsProgressPage: React.FC<EarningsProgressPageProps> = ({ type }) => {
  const getTitle = () => {
    switch (type) {
      case 'earnings-in-progress': return 'Earnings In Progress';
      case 'earnings': return 'Earnings';
      case 'withdrawals': return 'Withdrawals';
      case 'surveys': return 'Surveys In Progress';
    }
  };

  const getContent = () => {
    switch (type) {
      case 'earnings-in-progress':
        return <EarningsInProgressTab isCardView={false} setCardView={() => { }} forceTableView />;
      case 'earnings':
        return <EarningsTab />;
      case 'withdrawals':
        return <WithdrawalTab />;
      case 'surveys':
        return null;
    }
  };

  return (
    <Box bgcolor="#4D54924D" minHeight="100vh" padding="20px 16px">
      <Box display="flex" alignItems="center" gap="10px" marginBottom="20px">
        <StyledBackButton onClick={() => window.location.href = '/dashboard/profile'}>
          <ArrowLeft fill="#FFFFFF" width={20} height={20} />
        </StyledBackButton>
        <Typography color="#FFFFFF" fontWeight={700} fontSize="20px">{getTitle()}</Typography>
      </Box>

      {getContent()}
    </Box>
  );
};

export default EarningsProgressPage;