import * as React from 'react';
import { useTranslations } from 'next-intl';
import { Accordion, AccordionDetails, AccordionSummary } from '@mui/material';
import { Plus } from '@/icons';
import {
  HypeAccordionProps,
  StylesAccordionItemTypography, StylesAccordionSummaryTypography,
} from './HypeAccordion.styles';

const HypeAccordion: React.FC<HypeAccordionProps> = ({
  title,
  content,
  ...props
}) => {
  const t = useTranslations();
  return (
    <Accordion {...props} disableGutters>
      <AccordionSummary expandIcon={<Plus size="24px" fill="#91FF4D" />}>
        <StylesAccordionSummaryTypography>{t(title)}</StylesAccordionSummaryTypography>
      </AccordionSummary>
      <AccordionDetails>
        <StylesAccordionItemTypography>{t(content)}</StylesAccordionItemTypography>
      </AccordionDetails>
    </Accordion>
  );
};

export default HypeAccordion;
