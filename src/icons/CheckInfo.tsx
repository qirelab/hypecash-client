import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgCheckInfo = ({ fill = '#FF8D8D', size = 32, width, height, ...props }: CustomSVGProps) => (
  <svg
    preserveAspectRatio="none"
    viewBox="0 0 16 16"
    xmlns="http://www.w3.org/2000/svg"
    width={width || size}
    height={height || size}
    {...props}
  >
    <rect
      width={15}
      height={15}
      x={0.5}
      y={0.5}
      fill="transparent"
      fillOpacity={0.1}
      rx={7.5}
    />
    <rect fill="transparent" width={15} height={15} x={0.5} y={0.5} stroke={fill} rx={7.5} />
  </svg>
);
export default SvgCheckInfo;
