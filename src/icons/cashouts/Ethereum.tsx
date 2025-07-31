import React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgEthereum = ({ size = 60, width, height, ...props }: CustomSVGProps) => (
  <svg
    viewBox="0 0 61 61"
    xmlns="http://www.w3.org/2000/svg"
    xmlnsXlink="http://www.w3.org/1999/xlink"
    width={width || size}
    height={height || size}
    {...props}
  >
    <image
      href="/images/partners/svg/ethereum.svg"
      width="60"
      height="60"
    />
  </svg>
);
export default SvgEthereum;
