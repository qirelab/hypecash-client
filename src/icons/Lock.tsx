import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgLock = ({ fill = '#070C16', size = 32, width, height, ...props }: CustomSVGProps) => (
  <svg
    preserveAspectRatio="none"
    viewBox="0 0 24 24"
    width={width || size}
    height={height || size}
    {...props}
  >
    <path
      fill={fill}
      /* eslint-disable-next-line max-len */
      d="M17.833 9.333H15.5V7.556c0-.943-.369-1.848-1.025-2.515A3.47 3.47 0 0 0 12 4c-.928 0-1.819.375-2.475 1.041A3.58 3.58 0 0 0 8.5 7.556v1.777H6.167c-.31 0-.606.125-.825.347a1.2 1.2 0 0 0-.342.838v8.297c0 .314.123.616.342.838s.515.347.825.347h11.666c.31 0 .607-.125.825-.347.22-.222.342-.524.342-.838v-8.297c0-.314-.123-.615-.342-.838a1.16 1.16 0 0 0-.825-.347M12 15.556a.87.87 0 0 1-.486-.15.903.903 0 0 1-.133-1.368.87.87 0 0 1 .954-.193.899.899 0 0 1 .284 1.45.87.87 0 0 1-.619.26m2.333-6.223H9.667V7.556c0-.63.245-1.232.683-1.677A2.32 2.32 0 0 1 12 5.185c.619 0 1.212.25 1.65.694a2.4 2.4 0 0 1 .683 1.677z"
    />
  </svg>
);
export default SvgLock;
