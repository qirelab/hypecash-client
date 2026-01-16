'use client';

import React from 'react';
import SevenDayStreakData from '@/store/static/Rewards/SevenDayStreak.json';
import StepsLineItem from './StepsLineItem/StepsLineItem';
import { StepsLineBlockProps, StyledContainer, StyledSeparator } from './StepsLineBlock.styles';

const StepsLineBlock: React.FC<StepsLineBlockProps> = ({ currentDay, completed, ...props }) => {

  return (
    <StyledContainer {...props}>
      {
        SevenDayStreakData.map(({ day, rewardCoins, randomReward }, index, arr) => (
          <React.Fragment key={day}>
            <StepsLineItem day={day} rewardCoins={rewardCoins} randomReward={randomReward} active={day <= currentDay} />
            {index < arr.length - 1 && <StyledSeparator active={(day < currentDay) || (day === currentDay && completed)} />}
          </React.Fragment>
        ))
      }
    </StyledContainer>
  );
};

export default StepsLineBlock;
