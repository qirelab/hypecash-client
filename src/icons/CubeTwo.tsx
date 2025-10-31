import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgCubeTwo = ({ fill = '#000', size = 20, width, height, ...props }: CustomSVGProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={width || size}
    height={height || size}
    {...props}
  >
    {/* eslint-disable-next-line max-len */}
    <path fill={fill} d="M15 2.5H5A2.5 2.5 0 0 0 2.5 5v10A2.5 2.5 0 0 0 5 17.5h10a2.5 2.5 0 0 0 2.5-2.5V5A2.5 2.5 0 0 0 15 2.5ZM8.437 9.375a.937.937 0 1 1 0-1.875.937.937 0 0 1 0 1.875Zm3.126 3.125a.937.937 0 1 1 0-1.875.937.937 0 0 1 0 1.875Z" />
  </svg>

);
export default SvgCubeTwo;
