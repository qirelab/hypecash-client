import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const CardDisplay = ({ fill = '#070C16', size = 28, width, height, ...props }: CustomSVGProps) => (
  <svg
    preserveAspectRatio="none"
    viewBox="0 0 28 28"
    xmlns="http://www.w3.org/2000/svg"
    width={width || size}
    height={height || size}
    {...props}
  >
    <path
      fill={fill}
      /* eslint-disable-next-line max-len */
      d="M21.875 3.9375H6.125C5.54484 3.9375 4.98844 4.16797 4.5782 4.5782C4.16797 4.98844 3.9375 5.54484 3.9375 6.125V21.875C3.9375 22.4552 4.16797 23.0116 4.5782 23.4218C4.98844 23.832 5.54484 24.0625 6.125 24.0625H21.875C22.4552 24.0625 23.0116 23.832 23.4218 23.4218C23.832 23.0116 24.0625 22.4552 24.0625 21.875V6.125C24.0625 5.54484 23.832 4.98844 23.4218 4.5782C23.0116 4.16797 22.4552 3.9375 21.875 3.9375ZM21.4375 12.6875H15.3125V6.5625H21.4375V12.6875ZM12.6875 6.5625V12.6875H6.5625V6.5625H12.6875ZM6.5625 15.3125H12.6875V21.4375H6.5625V15.3125ZM15.3125 21.4375V15.3125H21.4375V21.4375H15.3125Z"
    />
  </svg>
);

export default CardDisplay;