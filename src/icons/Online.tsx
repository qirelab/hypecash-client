import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgOnline = ({ fill = '#91FF4D', size = 32, width, height, ...props }: CustomSVGProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={width || size}
    height={height || size}
    fill={fill}
    {...props}
  >
    <circle cx="8" cy="8" r="8" fill="#91FF4D" fillOpacity=".2" /><circle cx="8" cy="8" r="5" fill="#91FF4D" />
  </svg>
);
export default SvgOnline;
