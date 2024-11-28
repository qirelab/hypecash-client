import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgSketchLogo = ({ fill = '#070C16', size = 32, width, height, ...props }: CustomSVGProps) => (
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
      d="m19.219 7.713-4.375-5a.63.63 0 0 0-.469-.213h-8.75a.63.63 0 0 0-.469.213l-4.375 5a.625.625 0 0 0 .014.839l8.75 9.375a.625.625 0 0 0 .914 0l8.75-9.375a.625.625 0 0 0 .01-.839M17.373 7.5h-3.31L11.25 3.75h2.842zM5.827 8.75l2.354 5.885L2.688 8.75zm8.347 0h3.138l-5.492 5.885zm-8.265-5H8.75L5.938 7.5h-3.31z"
    />
  </svg>
);
export default SvgSketchLogo;
