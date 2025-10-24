import * as React from 'react';
import TabContext from '@mui/lab/TabContext';
import { Tab } from '@mui/material';
import { HypeTabsProps, StyledHeaderContainer, StyledTabList } from './HypeTabs.styles';

export default function HypeTabs({ tabs, children, header, value: controlledValue, onTabChange, ...props }: HypeTabsProps) {
  const [internalValue, setInternalValue] = React.useState('1');

  const isControlled = controlledValue !== undefined;
  const value = isControlled ? controlledValue : internalValue;

  const handleChange = (newValue: string) => {
    if (!isControlled) {
      setInternalValue(newValue);
    }
    onTabChange?.(newValue);
  };

  return (
    <TabContext value={value} {...props}>
      <StyledHeaderContainer>
        {header && header}
        <StyledTabList onChange={(_, newValue) => handleChange(newValue)}>
          {tabs.map(({ value, label }) => (
            <Tab key={value} label={label} value={value} />
          ))}
        </StyledTabList>
      </StyledHeaderContainer>
      {children}
    </TabContext>
  );
}
