import React from 'react';
import ProfileStatisticData from '@/store/static/ProfileStatisticSection.json';
import StatisticBlock from '../../StatisticBlock/StatisticBlock';
import { ProfileStatsBlockProps, StyledContainer } from './ProfileStatsBlock.styles';

const ProfileStatsBlock: React.FC<ProfileStatsBlockProps> = ({
  last30days, earning, countCompletedOffers, countUserReffer,
}) => {
  const statisticsMap: Record<string, string | number> = {
    earning: `$${(earning / 1000).toFixed(2)}`,
    last30days: `$${(last30days / 1000).toFixed(2)}`,
    countUserReffer,
    countCompletedOffers,
  };

  return (
    <StyledContainer>
      {ProfileStatisticData.map(({ key, subtitle, icon }, index) => (
        <StatisticBlock
          key={index}
          title={statisticsMap[key]?.toString() ?? ''}
          subtitle={subtitle}
          icon={icon}
        />
      ))}
    </StyledContainer>
  );
};

export default ProfileStatsBlock;
