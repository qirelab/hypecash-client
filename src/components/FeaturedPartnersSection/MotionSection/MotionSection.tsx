'use client';
import React, { useEffect } from 'react';
import { useAnimate } from 'framer-motion';
import { MotionSectionProps, StyledContainer, StyledImageBgContainer, StyledMotionContainer } from './MotionSection.styles';

const MotionSection: React.FC<MotionSectionProps> = ({ images }) => {
  const [scope, animate] = useAnimate();

  useEffect(() => {
    const containerWidth = scope.current.offsetWidth;
    const contentWidth = scope.current.scrollWidth;
    const distance = contentWidth - containerWidth;

    animate(scope.current,
      { x: -distance },
      { duration: 4, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }
    );
  }, []);

  return (
    <StyledContainer>
      <StyledMotionContainer
        ref={scope}
      >
        {images.map((src, index) => (
          <StyledImageBgContainer key={index}>
            <img
              src={src}
              alt={`image-${index}`}
              width={80}
              height={80}
            />
          </StyledImageBgContainer>
        ))}
      </StyledMotionContainer>
    </StyledContainer>
  );
};

export default MotionSection;
