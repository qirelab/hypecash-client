import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgRocketLaunch = ({ fill = '#070C16', size = 32, width, height, ...props }: CustomSVGProps) => (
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
      d="M7.957 14.933c-.352.77-1.528 2.567-4.832 2.567a.625.625 0 0 1-.625-.625c0-3.304 1.797-4.48 2.567-4.832a.625.625 0 1 1 .519 1.138c-.502.229-1.611.965-1.806 3.04 2.074-.196 2.812-1.305 3.04-1.807a.626.626 0 1 1 1.137.519m9.531-11.25a1.25 1.25 0 0 0-1.172-1.172c-.982-.059-3.494.031-5.578 2.115L6.875 8.492a.625.625 0 0 1-.885-.883l2.075-2.076A.313.313 0 0 0 7.845 5H5.808a1.24 1.24 0 0 0-.887.366l-2.68 2.681a1.25 1.25 0 0 0 .709 2.122l3.005.42 3.454 3.453.42 3.007a1.245 1.245 0 0 0 1.24 1.075 1.24 1.24 0 0 0 .883-.366l2.681-2.68a1.25 1.25 0 0 0 .366-.886v-2.036a.313.313 0 0 0-.534-.22l-2.075 2.074a.627.627 0 0 1-.915-.033.64.64 0 0 1 .047-.867l3.849-3.849c2.085-2.084 2.175-4.596 2.116-5.58z"
    />
  </svg>
);
export default SvgRocketLaunch;
