import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgPiggyBank = ({ fill = '#070C16', size = 32, width, height, ...props }: CustomSVGProps) => (
  <svg
    preserveAspectRatio="none"
    viewBox="0 0 20 20"
    xmlns="http://www.w3.org/2000/svg"
    width={width || size}
    height={height || size}
    {...props}
  >
    <g clipPath="url(#PiggyBank_svg__a)">
      <path
        fill={fill}
        /* eslint-disable-next-line max-len */
        d="m17.656 6.881-.097-.234a6.87 6.87 0 0 0-2.357-2.89h1.673a.625.625 0 1 0 0-1.25H8.75a6.884 6.884 0 0 0-6.853 6.327A2.5 2.5 0 0 0 0 11.25a.625.625 0 1 0 1.25 0 1.25 1.25 0 0 1 .67-1.106 6.85 6.85 0 0 0 1.674 3.78l.981 2.746a1.25 1.25 0 0 0 1.178.83h.994a1.25 1.25 0 0 0 1.177-.83l.15-.42h4.477l.15.42a1.25 1.25 0 0 0 1.177.83h.994a1.25 1.25 0 0 0 1.177-.83l1.267-3.545h.184a1.875 1.875 0 0 0 1.875-1.875v-2.5a1.875 1.875 0 0 0-1.719-1.869m-5.781-1.256H8.75a.625.625 0 0 1 0-1.25h3.125a.625.625 0 1 1 0 1.25M14.063 10a.937.937 0 1 1 0-1.874.937.937 0 0 1 0 1.874"
      />
    </g>
    <defs>
      <clipPath id="PiggyBank_svg__a">
        <path fill="#fff" d="M0 0h20v20H0z" />
      </clipPath>
    </defs>
  </svg>
);
export default SvgPiggyBank;
