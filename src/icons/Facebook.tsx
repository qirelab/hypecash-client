import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgFacebook = ({ size = 32, width, height, ...props }: CustomSVGProps) => (
  <svg
    preserveAspectRatio="none"
    viewBox="0 0 29 28"
    xmlns="http://www.w3.org/2000/svg"
    width={width || size}
    height={height || size}
    {...props}
  >
    <rect width={28} height={28} x={0.5} fill="#fff" rx={14} />
    <mask
      id="facebook_svg__a"
      width={29}
      height={28}
      x={0}
      y={0}
      maskUnits="userSpaceOnUse"
      style={{
        maskType: 'alpha',
      }}
    >
      <rect width={28} height={28} x={0.5} fill="#fff" rx={14} />
    </mask>
    <g mask="url(#facebook_svg__a)">
      <path
        fill="#2B65FB"
        /* eslint-disable-next-line max-len */
        d="M13.668 31V18.136H11.14v-4h2.528V12.6q0-1.92.608-3.136a3.9 3.9 0 0 1 1.92-1.824q1.312-.576 3.328-.576h2.784v3.968H20.1q-.735 0-1.184.224-.416.225-.576.704-.16.448-.16 1.12v1.056h4.128v4H18.18V31z"
      />
    </g>
  </svg>
);
export default SvgFacebook;
