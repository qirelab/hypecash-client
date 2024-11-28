import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgCheckSuccess = ({ fill = '#91FF4D', size = 32, width, height, ...props }: CustomSVGProps) => (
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
      fillOpacity={0.1}
      rx={7.5}
    />
    <rect fill="transparent" width={15} height={15} x={0.5} y={0.5} stroke={fill} rx={7.5} />
    <path
      fill={fill}
      stroke={fill}
      strokeWidth={0.2}
      /* eslint-disable-next-line max-len */
      d="m6.969 11.844 5.929-5.93v.001l.072-.07a.664.664 0 0 0 0-.939l-.071.071a.564.564 0 0 0-.797 0l-.07-.07-5.532 5.53L4.344 8.28a.663.663 0 1 0-.939.939l2.625 2.625a.66.66 0 0 0 .939 0Z"
    />
  </svg>
);
export default SvgCheckSuccess;
