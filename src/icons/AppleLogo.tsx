import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgAppleLogo = ({ fill = '#FFFFFF', size = 32, width, height, ...props }: CustomSVGProps) => (
  <svg
    viewBox="0 0 20 20"
    preserveAspectRatio="none"
    xmlns="http://www.w3.org/2000/svg"
    width={width || size}
    height={height || size}
    {...props}
  >
    <g clipPath="url(#AppleLogo_svg__a)">
      <path
        fill={fill}
        /* eslint-disable-next-line max-len */
        d="M10.018 2.344A3.125 3.125 0 0 1 13.047 0h.078a.625.625 0 1 1 0 1.25h-.078a1.875 1.875 0 0 0-1.816 1.406.625.625 0 1 1-1.21-.312zm7.427 10.905a.63.63 0 0 0-.218-.265c-1.326-.911-1.602-2.465-1.602-3.609 0-1.38 1.052-2.583 1.68-3.177a.625.625 0 0 0 0-.908c-.99-.935-2.632-1.54-4.18-1.54-1.112.001-2.2.33-3.125.948a5.59 5.59 0 0 0-7.087.71A5.83 5.83 0 0 0 1.25 9.64a9.92 9.92 0 0 0 3.136 7.01 3.1 3.1 0 0 0 2.144.849h6.85a3.1 3.1 0 0 0 2.275-.982 9.8 9.8 0 0 0 1.393-1.922c.548-1.002.478-1.158.397-1.347"
      />
    </g>
    <defs>
      <clipPath id="AppleLogo_svg__a">
        <path fill="#000" d="M0 0h20v20H0z" />
      </clipPath>
    </defs>
  </svg>
);
export default SvgAppleLogo;
