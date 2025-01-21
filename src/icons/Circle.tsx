import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgCircle = ({ fill = '#070C16', size = 12, width, height, ...props }: CustomSVGProps) => (
  <svg
    preserveAspectRatio="none"
    viewBox="0 0 12 13"
    xmlns="http://www.w3.org/2000/svg"
    width={width || size}
    height={height || size}
    {...props}
  >
    <circle cx="6" cy="6.5" r="6" fill={fill} />
  </svg>
);
export default SvgCircle;
