import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgFlagBannerFold = ({ fill = '#070C16', size = 32, width, height, ...props }: CustomSVGProps) => (
  <svg
    preserveAspectRatio="none"
    viewBox="0 0 32 32"
    xmlns="http://www.w3.org/2000/svg"
    width={width || size}
    height={height || size}
    {...props}
  >
    <path
      fill={fill}
      /* eslint-disable-next-line max-len */
      d="M30.261 5.188a1.5 1.5 0 0 0-1.26-.688H19a1.5 1.5 0 0 0-1.366.875L16.67 7.5H3.5a1.5 1.5 0 0 0-1.11 2.509L6.473 14.5 2.39 18.991A1.5 1.5 0 0 0 3.5 21.5h9.136A1.5 1.5 0 0 0 14 20.625l.964-2.125h6.704l-4.035 8.875a1.502 1.502 0 1 0 2.732 1.25l10-22a1.5 1.5 0 0 0-.104-1.437M6.891 18.5l2.72-2.991a1.5 1.5 0 0 0 0-2.018L6.89 10.5h8.415l-3.636 8zm16.143-3H16.33l3.636-8h6.704z"
    />
  </svg>
);
export default SvgFlagBannerFold;
