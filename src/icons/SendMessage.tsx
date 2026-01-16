import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgSendMessage = ({ fill = '#070C16', size = 24, width, height, ...props }: CustomSVGProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={width || size}
    height={height || size}
    {...props}>
    {/* eslint-disable-next-line max-len */}
    <path fill={fill} d="M21.694 4.157v.014l-5.457 17.994a1.489 1.489 0 0 1-1.441 1.085 1.487 1.487 0 0 1-1.352-.858l-3.413-7.003a.375.375 0 0 1 .072-.43l5.43-5.43a.75.75 0 0 0-1.06-1.06L9.04 13.9a.376.376 0 0 1-.43.072L1.602 10.56a1.5 1.5 0 0 1 .234-2.794L19.829 2.31h.014a1.5 1.5 0 0 1 1.85 1.847Z" />
  </svg>

);
export default SvgSendMessage;
