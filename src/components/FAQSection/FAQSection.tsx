import * as React from 'react';
import HypeAccordion from '../Common/HypeAccordion/HypeAccordion';
import { FAQsectionProps, StyledBackgroundContainer } from './FAQSection.styles';

export default function FAQSection({ data, compact = false, ...props }: FAQsectionProps) {
  return (
    <StyledBackgroundContainer compact={compact} {...props}>
      {data.map(({ id, title, content }) => (
        <HypeAccordion key={id} title={title} content={content} />
      ))}
    </StyledBackgroundContainer>
  );
}
