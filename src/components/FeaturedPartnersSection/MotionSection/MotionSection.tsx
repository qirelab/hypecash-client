'use client';
import React, { useEffect } from 'react';
import { useAnimate } from 'framer-motion';
import { MotionSectionProps, StyledContainer, StyledImageBgContainer, StyledMotionContainer } from './MotionSection.styles';

const MotionSection: React.FC<MotionSectionProps> = ({ images }) => {
  const [scope, animate] = useAnimate();

  useEffect(() => {
    window.addEventListener('resize', setDistanceAnimation);

    return () => window.removeEventListener('resize', setDistanceAnimation);
  }, []);

  const setDistanceAnimation = () => {
    const containerWidth = scope.current.offsetWidth;
    const contentWidth = scope.current.scrollWidth;
    const distance = contentWidth - containerWidth;
    return distance;
  };

  useEffect(() => {
    setDistanceAnimation();
    animate(scope.current,
      { x: -setDistanceAnimation() },
      { duration: 5, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }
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
            />
          </StyledImageBgContainer>
        ))}
      </StyledMotionContainer>
    </StyledContainer>
  );
};

export default MotionSection;
