import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgCurrencyCircleDollar = ({ fill = '#070C16', size = 24, width, height, ...props }: CustomSVGProps) => (
  <svg
    preserveAspectRatio="none"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    width={width || size}
    height={height || size}
    {...props}
  >
    <path
      fill={fill}
      /* eslint-disable-next-line max-len */
      d="M12 0a12 12 0 1 0 12 12A12.013 12.013 0 0 0 12 0m1.385 17.539h-.462v.922a.923.923 0 0 1-1.846 0v-.922H9.23a.923.923 0 0 1 0-1.847h4.154a1.385 1.385 0 0 0 0-2.769h-2.77a3.23 3.23 0 0 1 0-6.461h.462v-.924a.923.923 0 0 1 1.846 0v.924h1.846a.923.923 0 0 1 0 1.846h-4.154a1.385 1.385 0 0 0 0 2.769h2.77a3.23 3.23 0 1 1 0 6.461"
    />
  </svg>
);
export default SvgCurrencyCircleDollar;
