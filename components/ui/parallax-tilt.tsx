'use client';

import { useState, useRef, useEffect } from 'react';

interface ParallaxTiltProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}

const ParallaxTilt: React.FC<ParallaxTiltProps> = ({ 
  children, 
  className = '', 
  maxTilt = 15 
}) => {
  const [transform, setTransform] = useState('');
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = element.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      const deltaX = (e.clientX - centerX) / (rect.width / 2);
      const deltaY = (e.clientY - centerY) / (rect.height / 2);
      
      const rotateX = Math.max(-maxTilt, Math.min(maxTilt, deltaY * maxTilt));
      const rotateY = Math.max(-maxTilt, Math.min(maxTilt, -deltaX * maxTilt));
      
      setTransform(`
        perspective(1000px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        scale(1.05)
      `);
    };

    const handleMouseLeave = () => {
      setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)');
    };

    element.addEventListener('mousemove', handleMouseMove);
    element.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      element.removeEventListener('mousemove', handleMouseMove);
      element.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [maxTilt]);

  return (
    <div
      ref={elementRef}
      className={className}
      style={{
        transform,
        transition: 'transform 0.1s cubic-bezier(0.23, 1, 0.32, 1)',
      }}
    >
      {children}
    </div>
  );
};

export default ParallaxTilt;
