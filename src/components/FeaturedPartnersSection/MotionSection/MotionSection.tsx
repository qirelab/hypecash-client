import React, { useEffect, useRef } from 'react';
import { Box } from '@mui/material';
import { motion, useAnimation } from 'framer-motion';
import { MotionSectionProps, StyledImageBgContainer, StyledMotionContainer } from './MotionSection.styles';

const MotionSection: React.FC<MotionSectionProps> = ({ images }) => {
  const controls = useAnimation();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const animate = async () => {
      if (!containerRef.current) return;

      const containerWidth = containerRef.current.offsetWidth;
      const contentWidth = containerRef.current.scrollWidth;

      const distance = contentWidth - containerWidth;

      while (true) { // eslint-disable-line no-constant-condition
        await controls.start({
          x: -distance,
          transition: { duration: 5, ease: 'easeInOut' },
        });
        await controls.start({
          x: 0,
          transition: { duration: 5, ease: 'easeInOut' },
        });
      }
    };

    animate();
  }, [controls]);

  return (
    <Box overflow="hidden" display="flex" justifyContent="center">
      <StyledMotionContainer
        ref={containerRef}
        animate={controls}
      >
        {images.map((src, index) => (
          <StyledImageBgContainer key={index}>
            <motion.img
              src={src}
              alt={`image-${index}`}
              width={80}
              height={80}
            />
          </StyledImageBgContainer>
        ))}
      </StyledMotionContainer>
    </Box>
  );
};

export default MotionSection;
