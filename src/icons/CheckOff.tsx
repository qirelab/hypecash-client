import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgCheckOff = ({ fill = '#91FF4D', size = 32, width, height, ...props }: CustomSVGProps) => (
  <svg
    preserveAspectRatio="none"
    viewBox="0 0 20 20"
    xmlns="http://www.w3.org/2000/svg"
    width={width || size}
    height={height || size}
    {...props}
  >
    <rect fill="transparent" width={19} height={19} x={0.5} y={0.5} stroke={fill} rx={3.5} />
  </svg>
);
export default SvgCheckOff;
