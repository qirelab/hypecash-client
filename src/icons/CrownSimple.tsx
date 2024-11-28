import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgCrownSimple = ({ fill = '#070C16', size = 32, width, height, ...props }: CustomSVGProps) => (
  <svg
    preserveAspectRatio="none"
    viewBox="0 0 20 20"
    xmlns="http://www.w3.org/2000/svg"
    width={width || size}
    height={height || size}
    {...props}
  >
    <path
      fill={fill}
      /* eslint-disable-next-line max-len */
      d="M18.73 7.095q.001.012-.005.025l-1.772 8.115a1.25 1.25 0 0 1-1.228 1.015H4.275a1.25 1.25 0 0 1-1.228-1.015L1.275 7.12q-.002-.013-.005-.025a1.25 1.25 0 0 1 2.167-1.049l2.631 2.835L8.865 2.61V2.6a1.25 1.25 0 0 1 2.27 0v.008l2.797 6.272 2.63-2.835a1.25 1.25 0 0 1 2.165 1.049z"
    />
  </svg>
);
export default SvgCrownSimple;
