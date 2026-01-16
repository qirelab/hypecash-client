import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgPointGift = ({ fill = '#EFC045', size = 21, width, height, ...props }: CustomSVGProps) => (
  <svg
    preserveAspectRatio="none"
    viewBox="0 0 21 21"
    xmlns="http://www.w3.org/2000/svg"
    width={width || size}
    height={height || size}
    {...props}
  >
    <rect width={size} height={size} fill={fill} rx={10.5} />
    <path
      fill="#070C16"
      /* eslint-disable-next-line max-len */
      d="M14.969 7.656h-1.782l.06-.05a1.5 1.5 0 0 0 .503-1.089 1.656 1.656 0 0 0-1.704-1.705 1.5 1.5 0 0 0-1.089.504c-.19.22-.344.468-.457.735a2.8 2.8 0 0 0-.457-.735 1.5 1.5 0 0 0-1.089-.504A1.656 1.656 0 0 0 7.25 6.517a1.5 1.5 0 0 0 .503 1.088l.06.051H6.03a.81.81 0 0 0-.812.813v1.625a.813.813 0 0 0 .812.812v3.25a.813.813 0 0 0 .813.813H9.89a.203.203 0 0 0 .203-.203v-4.672H6.03V8.469h4.063v1.625h.812V8.469h4.063v1.625h-4.063v4.672a.203.203 0 0 0 .203.203h3.047a.813.813 0 0 0 .813-.813v-3.25a.813.813 0 0 0 .812-.812V8.469a.813.813 0 0 0-.812-.813m-6.677-.66a.7.7 0 0 1-.229-.508.844.844 0 0 1 .842-.863h.025a.7.7 0 0 1 .508.228c.426.482.576 1.28.629 1.774-.496-.053-1.294-.203-1.775-.63m4.418 0c-.482.427-1.282.577-1.778.63.06-.534.228-1.315.634-1.772a.7.7 0 0 1 .508-.229h.025a.844.844 0 0 1 .838.867.7.7 0 0 1-.228.504"
    />
  </svg>
);
export default SvgPointGift;
