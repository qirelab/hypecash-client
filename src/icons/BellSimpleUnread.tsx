import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgBellSimpleUnread = ({ fill = '#070C16', size = 32, width, height, ...props }: CustomSVGProps) => (
  <svg
    preserveAspectRatio="none"
    viewBox="0 0 32 33"
    xmlns="http://www.w3.org/2000/svg"
    width={width || size}
    height={height || size}
    {...props}
  >
    <path
      fill={fill}
      fillRule="evenodd"
      /* eslint-disable-next-line max-len */
      d="M20.095 4.377A9.998 9.998 0 0 0 6 13.5c0 4.418-1.032 7.797-1.726 8.993A2 2 0 0 0 6 25.5h20a2 2 0 0 0 1.725-3.008h.001C27.031 21.298 26 17.917 26 13.5q0-.695-.095-1.376a5 5 0 0 1-5.81-7.747m.612 24.83A1 1 0 0 0 20 27.5h-8a1 1 0 0 0 0 2h8a1 1 0 0 0 .707-.293"
      clipRule="evenodd"
    />
    <circle cx={24} cy={7.5} r={4} fill="#FF9123" />
  </svg>
);
export default SvgBellSimpleUnread;
