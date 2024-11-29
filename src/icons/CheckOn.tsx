import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgCheckOn = ({ fill = '#070C16', size = 32, width, height, ...props }: CustomSVGProps) => (
  <svg
    preserveAspectRatio="none"
    viewBox="0 0 20 20"
    xmlns="http://www.w3.org/2000/svg"
    width={width || size}
    height={height || size}
    {...props}
  >
    <rect fill={fill} width={19} height={19} x={0.5} y={0.5} rx={3.5} />
    <path
      fill="black"
      /* eslint-disable-next-line max-len */
      d="m16.53 7.03-8 8a.75.75 0 0 1-1.062 0l-3.5-3.5a.751.751 0 0 1 1.063-1.062L8 13.438l7.47-7.469a.751.751 0 0 1 1.062 1.063z"
    />
  </svg>
);
export default SvgCheckOn;
