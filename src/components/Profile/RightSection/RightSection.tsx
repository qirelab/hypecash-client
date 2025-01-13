import React from 'react';
import StatisticBlock from '../StatisticBlock/StatisticBlock';
import { RightSectionProps, StyledContainer } from './RightSection.styles';

const RightSection: React.FC<RightSectionProps> = ({ data }) => {
  return (
    <StyledContainer>
      {data.map(({title, subtitle, icon}, index) => (
        <StatisticBlock 
          key={index} 
          title={title} 
          subtitle={subtitle} 
          icon={icon} 
        />
      ))}
    </StyledContainer>
  );
};

export default RightSection;
