import { styled } from '@mui/material/styles';
import MuiAccordionSummary, {
  accordionSummaryClasses,
} from '@mui/material/AccordionSummary';
import MuiAccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import Accordion from '@mui/material/Accordion';
import { Box } from '@mui/material';

export interface FAQItem {
  id: number;
  title: string;
  content: string;
}

export interface FAQsectionProps {
  data: FAQItem[];
}

export const StyledAccordion = styled(Accordion)(() => ({
  backgroundColor: '#1c1f44',
  '&:not(:last-child)': {
    borderBottom: 0,
  },
  '&::before': {
    display: 'none',
  },
  '&:first-of-type': {
    borderTopLeftRadius: '20px',
    borderTopRightRadius: '20px',
    '& .MuiAccordionSummary-root': {
      borderTopLeftRadius: '20px',
      borderTopRightRadius: '20px',
    },
  },
  '&:last-of-type': {
    borderBottomLeftRadius: '20px',
    borderBottomRightRadius: '20px',
    '& .MuiAccordionDetails-root': {
      borderBottomLeftRadius: '20px',
      borderBottomRightRadius: '20px',
    },
    '& .MuiAccordionSummary-root': {
      borderBottomLeftRadius: '20px',
      borderBottomRightRadius: '20px',
      '&::before': {
        border: 'none',
      },
    },
  },
}));

export const StyledAccordionSummary = styled(MuiAccordionSummary)(() => ({
  position: 'relative',
  backgroundColor: '#242954',
  '&::before': {
    content: '""',
    position: 'absolute',
    bottom: '0px',
    left: '20px',
    right: '0px',
    borderBottom: '1px solid #2d3362',
  },
  padding: '0 20px',
  [`& .${accordionSummaryClasses.expandIconWrapper}.${accordionSummaryClasses.expanded}`]: {
    transform: 'rotate(45deg)',
  },
  [`& .${accordionSummaryClasses.content}`]: {
    margin: '20px 0',
    'span': {
      fonstSize: '20px',
    },
  },
}));

export const AccordionDetails = styled(MuiAccordionDetails)(() => ({
  backgroundColor: '#1c1f44',
  padding: '20px',
}));

export const StylesAccordionItemTypography = styled(Typography)(() => ({
  color: '#A7B1F4',
  borderLeft: '2px solid #91FF4D',
  paddingLeft: '10px',
}));

export const StylesAccordionSummaryTypography = styled(Typography)(() => ({
  fontSize: '20px',
  fontWeight: 700,
  lineHeight: '28px',
}));

export const StyledBackgroundContainer = styled(Box)(() => ({
  padding: '2px',
  borderRadius: '20px',
  background: 'linear-gradient(180deg, #292f5b, #242954)',
}));