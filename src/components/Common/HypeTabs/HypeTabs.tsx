import * as React from 'react';
import TabContext from '@mui/lab/TabContext';
import { Tab } from '@mui/material';
import { HypeTabsProps, StyledTabList } from './HypeTabs.styles';

export default function HypeTabs({ tabs, children, ...props }: HypeTabsProps) {
  const [value, setValue] = React.useState('1');

  const handleChange = (newValue: string) => {
    setValue(newValue);
  };

  return (
    <TabContext value={value} {...props}>
      <StyledTabList onChange={(_, newValue) => handleChange(newValue)}>
        {tabs.map(({ value, label }) => (
          <Tab key={value} label={label} value={value} />
        ))}
      </StyledTabList>
      {children}
    </TabContext>
  );
}
