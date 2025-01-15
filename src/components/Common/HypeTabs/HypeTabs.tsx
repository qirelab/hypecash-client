import * as React from 'react';
import { Tab } from '@mui/material';
import TabContext from '@mui/lab/TabContext';
import { HypeTabsProps, StyledTabList } from './HypeTabs.styles';

export default function HypeTabs({ tabs, children }: HypeTabsProps) {
  const [value, setValue] = React.useState('1');

  const handleChange = (newValue: string) => {
    setValue(newValue);
  };

  return (
    <TabContext value={value}>
      <StyledTabList onChange={(_, newValue) => handleChange(newValue)}>
        {tabs.map(({value, label}) => (
          <Tab key={value} label={label} value={value} />
        ))}
      </StyledTabList>
      {children}
    </TabContext>
  );
}
