import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgMenu = ({ fill = '#070C16', size = 24, width, height, ...props }: CustomSVGProps) => (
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
      d="M2.188 10a.937.937 0 0 0 .937.938h7.5a.938.938 0 0 0 0-1.876h-7.5a.937.937 0 0 0-.937.938m8.437-4.062h-7.5a.937.937 0 1 1 0-1.875h7.5a.937.937 0 0 1 0 1.875m-7.5 8.125h13.75a.938.938 0 0 1 0 1.874H3.125a.938.938 0 0 1 0-1.874"
    />
  </svg>
);
export default SvgMenu;
