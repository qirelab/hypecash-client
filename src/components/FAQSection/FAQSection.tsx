import * as React from 'react';
import { Plus } from '@/icons';
import {
  AccordionDetails, FAQsectionProps, StyledAccordion, StyledAccordionSummary,
  StyledBackgroundContainer,
  StylesAccordionItemTypography, StylesAccordionSummaryTypography,
} from './FAQSection.styles';

export default function FAQSection({ data }: FAQsectionProps) {
  return (
    <StyledBackgroundContainer>
      {data.map(({ id, title, content }) => (
        <StyledAccordion key={id} disableGutters elevation={0} square>
          <StyledAccordionSummary expandIcon={<Plus size="24px" fill="#91FF4D" />}>
            <StylesAccordionSummaryTypography>{title}</StylesAccordionSummaryTypography>
          </StyledAccordionSummary>
          <AccordionDetails>
            <StylesAccordionItemTypography>{content}</StylesAccordionItemTypography>
          </AccordionDetails>
        </StyledAccordion>
      ))}
    </StyledBackgroundContainer>
  );
}
