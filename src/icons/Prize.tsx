import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgPrize = ({ size = 21, width, height, ...props }: CustomSVGProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={width || size}
    height={height || size}
    fill="none"
    viewBox="0 0 28 28"
    {...props}
  >
    <g clipPath="url(#a)">
      <path fill="#3e4479" d="M0 0h28v28H0z" />
      {/* eslint-disable-next-line max-len */}
      <path fill="#a7b1f4" d="M19.5 10.5h-2.192q.037-.03.073-.063A1.85 1.85 0 0 0 18 9.098 2.04 2.04 0 0 0 15.903 7a1.85 1.85 0 0 0-1.34.62c-.234.27-.424.575-.563.904-.14-.329-.33-.634-.562-.905a1.85 1.85 0 0 0-1.34-.62A2.04 2.04 0 0 0 10 9.099a1.85 1.85 0 0 0 .62 1.34l.073.062H8.5a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1v4a1 1 0 0 0 1 1h3.75a.25.25 0 0 0 .25-.25V13.5h-5v-2h5v2h1v-2h5v2h-5v5.75a.25.25 0 0 0 .25.25h3.75a1 1 0 0 0 1-1v-4a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1m-8.218-.813A.86.86 0 0 1 11 9.062 1.04 1.04 0 0 1 12.037 8h.03a.86.86 0 0 1 .626.281c.524.593.709 1.575.774 2.183-.61-.065-1.592-.25-2.185-.777m5.437 0c-.593.525-1.577.71-2.187.775.074-.656.28-1.618.78-2.18A.86.86 0 0 1 15.939 8h.03A1.04 1.04 0 0 1 17 9.067a.86.86 0 0 1-.282.62z" />
    </g>
    <defs>
      <clipPath id="a">
        <rect width="28" height="28" fill="#fff" rx="14" />
      </clipPath>
    </defs>
  </svg>
);
export default SvgPrize;
