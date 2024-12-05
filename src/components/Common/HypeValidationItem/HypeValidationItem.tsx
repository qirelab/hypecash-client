import React, { useEffect, useState } from 'react';
import { ListItemIcon, Typography } from '@mui/material';
import { CheckError, CheckInfo, CheckSuccess } from '@/icons';
import { StyledListItem, ValidationItemProps } from './HypeValidationItem.styles';

const ValidationItem: React.FC<ValidationItemProps> = ({ state, rule }) => {
  const [currentColor, setCurrentColor] = useState('#A7B1F4');
  const [IconComponent, setIconComponent] = useState(() => CheckInfo);

  const getColorAndIcon = () => {
      switch (state) {
          case 'error':
              setCurrentColor('#FF8D8D');
              setIconComponent(() => CheckError);
              break;
          case 'info':
              setCurrentColor('#A7B1F4');
              setIconComponent(() => CheckInfo);
              break;
          case 'success':
              setCurrentColor('#91FF4D');
              setIconComponent(() => CheckSuccess);
              break;
      }
  };

  useEffect(() => {
      getColorAndIcon();
  }, [state]);

  return (
      <StyledListItem>
          <ListItemIcon>
              <IconComponent size="16px" fill={currentColor} />
          </ListItemIcon>
          <Typography color={currentColor}>{rule}</Typography>
      </StyledListItem>
  );
};

export default ValidationItem;