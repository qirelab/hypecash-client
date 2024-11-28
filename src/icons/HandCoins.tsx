import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgHandCoins = ({ fill = '#070C16', size = 32, width, height, ...props }: CustomSVGProps) => (
  <svg
    preserveAspectRatio="none"
    viewBox="0 0 32 32"
    xmlns="http://www.w3.org/2000/svg"
    width={width || size}
    height={height || size}
    {...props}
  >
    <g clipPath="url(#HandCoins_svg__a)">
      <path
        fill={fill}
        /* eslint-disable-next-line max-len */
        d="M29.095 17.235a3.55 3.55 0 0 0-3.079-.61L21.5 17.657V17.5a4 4 0 0 0-4-4h-6.257a4.47 4.47 0 0 0-3.182 1.318L5.375 17.5H2.5A2.5 2.5 0 0 0 0 20v5a2.5 2.5 0 0 0 2.5 2.5H15q.185 0 .364-.045l8-2q.114-.029.223-.075l4.853-2.067a1 1 0 0 0 .084-.038 3.577 3.577 0 0 0 .571-6.04M4.5 24.5H3v-4h1.5zm22.71-3.924-4.689 2-7.706 1.924H7.5v-4.875l2.682-2.683a1.5 1.5 0 0 1 1.06-.442H17.5a1 1 0 0 1 0 2H14a1.5 1.5 0 1 0 0 3h4q.17 0 .336-.038l8.375-1.926.059-.015a.576.576 0 0 1 .44 1.055M20.5 12.5q.325 0 .648-.043a5 5 0 1 0 3.708-7.414A5 5 0 1 0 20.5 12.5m5-4.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4m-5-2.5a2 2 0 0 1 1.617.822A5 5 0 0 0 20.526 9.5H20.5a2 2 0 0 1 0-4"
      />
    </g>
    <defs>
      <clipPath id="HandCoins_svg__a">
        <path fill="#fff" d="M0 0h32v32H0z" />
      </clipPath>
    </defs>
  </svg>
);
export default SvgHandCoins;
