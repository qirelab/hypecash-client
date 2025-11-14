import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgLockReward = ({ fill = '#91FF4D', size = 40, width, height, ...props }: CustomSVGProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={width || size}
    height={height || size}
    {...props}
    fill="none">
    <rect width="39" height="39" x=".5" y=".5" fill={fill} fillOpacity=".2" rx="7.5" />
    <rect width="39" height="39" x=".5" y=".5" stroke="#91FF4D" rx="7.5" />
    <path fill="#91FF4D"
      /* eslint-disable-next-line max-len */
      d="M27.5 15.5h-3v-2.25a4.5 4.5 0 1 0-9 0v2.25h-3A1.5 1.5 0 0 0 11 17v10.5a1.5 1.5 0 0 0 1.5 1.5h15a1.5 1.5 0 0 0 1.5-1.5V17a1.5 1.5 0 0 0-1.5-1.5ZM17 13.25a3 3 0 0 1 6 0v2.25h-6v-2.25ZM25.25 26h-10.5a.75.75 0 1 1 0-1.5h10.5a.75.75 0 1 1 0 1.5Zm0-3h-10.5a.75.75 0 1 1 0-1.5h10.5a.75.75 0 1 1 0 1.5Zm0-3h-10.5a.75.75 0 1 1 0-1.5h10.5a.75.75 0 1 1 0 1.5Z" />
  </svg>
);
export default SvgLockReward;
