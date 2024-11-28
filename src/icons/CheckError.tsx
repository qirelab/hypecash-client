import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgCheckError = ({ fill = '#FF8D8D', size = 32, width, height, ...props }: CustomSVGProps) => (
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
    <path
      fill={fill}
      stroke={fill}
      strokeWidth={0.2}
      /* eslint-disable-next-line max-len */
      d="M10.906 4.155 8 7.062 5.095 4.155a.664.664 0 0 0-.939.939L7.062 8l-2.907 2.905a.664.664 0 0 0 .939.939L8 8.938l2.905 2.907a.663.663 0 1 0 .939-.939L8.938 8l2.907-2.907a.664.664 0 0 0-.939-.938Z"
    />
  </svg>
);
export default SvgCheckError;
