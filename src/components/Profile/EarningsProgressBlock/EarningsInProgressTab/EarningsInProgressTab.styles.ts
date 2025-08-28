import { Box, styled } from '@mui/material';
import HypeTable from '@/components/Common/HypeTable/HypeTable';
import { Row } from '../EarningsProgressBlock.styles';

export interface EarningsInProgressTabProps {
isCardView: boolean;
setCardView: (value: boolean) => void;
}

export const StyledHypeTable = styled(HypeTable<Row>)(() => ({
  '& .MuiTableCell-root .MuiTypography-root': {
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  '& svg': {
    minWidth: '20px',
    minHeight: '20px',
    flexShrink: 0,
  },
  '& .MuiTableBody-root tr:last-child td': {
    borderBottom: 'none',
  },
  '@media (max-width: 1024px)': {
    '& .MuiTableCell-root:nth-of-type(1)': {
      textAlign: 'left',
    },
    '& .MuiTableCell-root:nth-of-type(2)': {
      textAlign: 'center',
    },
    '& .MuiTableCell-root:last-of-type': {
      textAlign: 'right',
    },
  },
}));

export const StyledCardContainer = styled(Box)(() => ({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '20px',
  '@media (max-width: 1024px)': {
    gap: '10px',
  },
}));

export const StyledCard = styled(Box)(() => ({
  width: '160px',
  '@media (max-width: 1024px)': {
    width: '145px',
  },
}));