import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgHeadset = ({ fill = '#91FF4D', size = 32, width, height, ...props }: CustomSVGProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={width || size}
    height={height || size}
    fill={fill}
    {...props}
  >
    {/* eslint-disable-next-line max-len */}
    <path fill="#A7B1F4" d="M29 16v10a5 5 0 0 1-5 5h-7a1 1 0 0 1 0-2h7a3 3 0 0 0 3-3h-3a3 3 0 0 1-3-3v-5a3 3 0 0 1 3-3h2.956A11 11 0 0 0 8.25 8.192 10.911 10.911 0 0 0 5.045 15H8a3 3 0 0 1 3 3v5a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-7a13.014 13.014 0 0 1 22.236-9.168A12.928 12.928 0 0 1 29 16Z" />
  </svg>

);
export default SvgHeadset;
